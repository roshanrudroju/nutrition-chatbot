import random
from typing import Any, Dict, List, Optional

from ..data.meals import MEALS
from .nutrition import calculate_calorie_requirement


MEAL_DISTRIBUTION = {
    "breakfast": 0.25,
    "lunch": 0.35,
    "dinner": 0.30,
}

SNACK_DISTRIBUTION = 0.10


def normalize_text(
    value: Optional[str],
) -> str:
    if not value:
        return ""

    return value.strip().lower()


def get_protein_target(
    weight_kg: float,
    goal: str,
) -> int:
    normalized_goal = normalize_text(
        goal
    )

    if normalized_goal == "lose":
        multiplier = 1.8

    elif normalized_goal == "gain":
        multiplier = 1.7

    else:
        multiplier = 1.6

    return round(
        weight_kg * multiplier
    )


def get_meals(
    dietary_preference: Optional[str] = None,
    meal_type: Optional[str] = None,
) -> List[Dict[str, Any]]:
    """
    Return meals filtered by dietary preference
    and/or meal type.

    Both arguments remain optional so this stays
    compatible with the original tests.
    """

    preference = normalize_text(
        dietary_preference
    )

    normalized_meal_type = normalize_text(
        meal_type
    )

    matches = []

    for meal in MEALS:
        current_type = normalize_text(
            meal.get("type")
        )

        if (
            normalized_meal_type
            and current_type
            != normalized_meal_type
        ):
            continue

        diets = [
            normalize_text(
                diet
            )
            for diet in meal.get(
                "diet",
                []
            )
        ]

        if (
            preference
            and preference
            not in diets
        ):
            continue

        matches.append(
            meal
        )

    return matches


def serving_multiplier(
    base_calories: float,
    target_calories: float,
) -> float:
    """
    Select a practical portion multiplier.
    """

    if base_calories <= 0:
        return 1.0

    desired = (
        target_calories
        / base_calories
    )

    options = [
        0.75,
        1.0,
        1.25,
        1.5,
    ]

    return min(
        options,
        key=lambda option:
            abs(
                option - desired
            ),
    )


def portion_label(
    multiplier: float,
) -> str:
    if multiplier == 0.75:
        return (
            "Slightly smaller portion"
        )

    if multiplier == 1.25:
        return (
            "Slightly larger portion"
        )

    if multiplier == 1.5:
        return (
            "Large portion"
        )

    return (
        "Standard portion"
    )


def prepare_meal_option(
    meal: Dict[str, Any],
    target_calories: float,
) -> Dict[str, Any]:
    """
    Scale one meal toward the target calories and
    return adjusted nutrition information.
    """

    base_calories = float(
        meal.get(
            "calories",
            0,
        )
    )

    base_protein = float(
        meal.get(
            "protein",
            0,
        )
    )

    base_carbs = float(
        meal.get(
            "carbs",
            0,
        )
    )

    base_fat = float(
        meal.get(
            "fat",
            0,
        )
    )

    multiplier = serving_multiplier(
        base_calories,
        target_calories,
    )

    adjusted_calories = round(
        base_calories
        * multiplier
    )

    adjusted_protein = round(
        base_protein
        * multiplier
    )

    adjusted_carbs = round(
        base_carbs
        * multiplier
    )

    adjusted_fat = round(
        base_fat
        * multiplier
    )

    return {
        "name":
            meal.get(
                "name",
                "Meal",
            ),

        "description":
            meal.get(
                "description",
                "",
            ),

        "calories":
            adjusted_calories,

        "protein":
            adjusted_protein,

        "carbs":
            adjusted_carbs,

        "fat":
            adjusted_fat,

        "portion":
            portion_label(
                multiplier
            ),

        "base_serving_multiplier":
            multiplier,
    }


def choose_options(
    meals: List[Dict[str, Any]],
    target_calories: float,
    number_of_options: int = 3,
    randomizer: Optional[
        random.Random
    ] = None,
) -> List[Dict[str, Any]]:
    """
    Choose realistic meal options near the
    requested calorie target.
    """

    if not meals:
        return []

    if randomizer is None:
        randomizer = (
            random.Random()
        )

    prepared = [
        prepare_meal_option(
            meal,
            target_calories,
        )
        for meal in meals
    ]

    prepared.sort(
        key=lambda meal:
            abs(
                meal["calories"]
                - target_calories
            )
    )

    candidate_count = min(
        len(prepared),
        max(
            number_of_options * 3,
            number_of_options,
        ),
    )

    candidates = prepared[
        :candidate_count
    ]

    randomizer.shuffle(
        candidates
    )

    return candidates[
        :number_of_options
    ]


def create_weekly_meal_plan(
    age: int,
    sex: str,
    weight_kg: float,
    height_cm: float,
    activity_level: str,
    goal: str,
    dietary_preference: str,
    user_id: Optional[int] = None,
) -> Dict[str, Any]:
    """
    Create a personalized seven-day meal plan.

    Every day contains:
    - 3 breakfast choices
    - 3 lunch choices
    - 3 dinner choices
    - 3 snack choices
    """

    calorie_result = (
        calculate_calorie_requirement(
            age=age,
            sex=sex,
            weight_kg=weight_kg,
            height_cm=height_cm,
            activity_level=activity_level,
            goal=goal,
        )
    )

    target_calories = int(
        calorie_result[
            "target_calories"
        ]
    )

    protein_target = (
        get_protein_target(
            weight_kg,
            goal,
        )
    )

    breakfast_target = round(
        target_calories
        * MEAL_DISTRIBUTION[
            "breakfast"
        ]
    )

    lunch_target = round(
        target_calories
        * MEAL_DISTRIBUTION[
            "lunch"
        ]
    )

    dinner_target = round(
        target_calories
        * MEAL_DISTRIBUTION[
            "dinner"
        ]
    )

    snack_target = round(
        target_calories
        * SNACK_DISTRIBUTION
    )

    breakfasts = get_meals(
        dietary_preference=
            dietary_preference,

        meal_type=
            "breakfast",
    )

    lunches = get_meals(
        dietary_preference=
            dietary_preference,

        meal_type=
            "lunch",
    )

    dinners = get_meals(
        dietary_preference=
            dietary_preference,

        meal_type=
            "dinner",
    )

    snacks = get_meals(
        dietary_preference=
            dietary_preference,

        meal_type=
            "snack",
    )

    if not breakfasts:
        raise ValueError(
            "No breakfast meals are available "
            "for this dietary preference."
        )

    if not lunches:
        raise ValueError(
            "No lunch meals are available "
            "for this dietary preference."
        )

    if not dinners:
        raise ValueError(
            "No dinner meals are available "
            "for this dietary preference."
        )

    if not snacks:
        raise ValueError(
            "No snack options are available "
            "for this dietary preference."
        )

    days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
    ]

    weekly_plan = []

    seed = (
        user_id
        if user_id is not None
        else 1
    )

    for index, day in enumerate(
        days
    ):
        randomizer = random.Random(
            seed * 1000
            + index * 137
        )

        breakfast_options = (
            choose_options(
                breakfasts,
                breakfast_target,
                3,
                randomizer,
            )
        )

        lunch_options = (
            choose_options(
                lunches,
                lunch_target,
                3,
                randomizer,
            )
        )

        dinner_options = (
            choose_options(
                dinners,
                dinner_target,
                3,
                randomizer,
            )
        )

        snack_options = (
            choose_options(
                snacks,
                snack_target,
                3,
                randomizer,
            )
        )

        weekly_plan.append(
            {
                "day":
                    day,

                "breakfast": {
                    "target_calories":
                        breakfast_target,

                    "options":
                        breakfast_options,
                },

                "lunch": {
                    "target_calories":
                        lunch_target,

                    "options":
                        lunch_options,
                },

                "dinner": {
                    "target_calories":
                        dinner_target,

                    "options":
                        dinner_options,
                },

                "snack": {
                    "target_calories":
                        snack_target,

                    "options":
                        snack_options,
                },
            }
        )

    return {
        "profile_summary": {
            "age":
                age,

            "sex":
                sex,

            "height_cm":
                height_cm,

            "weight_kg":
                weight_kg,

            "activity_level":
                activity_level,

            "goal":
                goal,

            "dietary_preference":
                dietary_preference,
        },

        "nutrition_targets": {
            "bmr":
                calorie_result.get(
                    "bmr"
                ),

            "tdee":
                calorie_result.get(
                    "tdee"
                ),

            "target_calories":
                target_calories,

            "target_protein_g":
                protein_target,

            "snack_calorie_budget":
                snack_target,
        },

        "meal_targets": {
            "breakfast":
                breakfast_target,

            "lunch":
                lunch_target,

            "dinner":
                dinner_target,

            "snack":
                snack_target,
        },

        "week":
            weekly_plan,

        "note": (
            "Calorie and protein targets are "
            "general estimates for meal planning "
            "and are not medical nutrition advice."
        ),
    }


def create_daily_meal_plan(
    dietary_preference: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Preserve the older daily endpoint so the
    existing application remains compatible.
    """

    preference = (
        dietary_preference
        or "standard"
    )

    breakfasts = get_meals(
        dietary_preference=
            preference,

        meal_type=
            "breakfast",
    )

    lunches = get_meals(
        dietary_preference=
            preference,

        meal_type=
            "lunch",
    )

    dinners = get_meals(
        dietary_preference=
            preference,

        meal_type=
            "dinner",
    )

    return {
        "dietary_preference":
            preference,

        "breakfast":
            breakfasts[0]
            if breakfasts
            else None,

        "lunch":
            lunches[0]
            if lunches
            else None,

        "dinner":
            dinners[0]
            if dinners
            else None,
    }