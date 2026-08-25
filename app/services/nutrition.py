def calculate_bmi(
    weight_kg: float,
    height_cm: float
) -> dict:

    if weight_kg <= 0:
        raise ValueError(
            "Weight must be greater than zero."
        )

    if height_cm <= 0:
        raise ValueError(
            "Height must be greater than zero."
        )

    height_m = height_cm / 100

    bmi = weight_kg / (height_m ** 2)

    if bmi < 18.5:
        category = "Underweight"

    elif bmi < 25:
        category = "Normal range"

    elif bmi < 30:
        category = "Overweight"

    else:
        category = "Obesity"

    return {
        "bmi": round(bmi, 2),
        "category": category
    }


def calculate_bmr(
    age: int,
    sex: str,
    weight_kg: float,
    height_cm: float
) -> float:

    if age <= 0:
        raise ValueError(
            "Age must be greater than zero."
        )

    if weight_kg <= 0:
        raise ValueError(
            "Weight must be greater than zero."
        )

    if height_cm <= 0:
        raise ValueError(
            "Height must be greater than zero."
        )

    sex = sex.lower()

    if sex == "male":

        bmr = (
            10 * weight_kg
            + 6.25 * height_cm
            - 5 * age
            + 5
        )

    elif sex == "female":

        bmr = (
            10 * weight_kg
            + 6.25 * height_cm
            - 5 * age
            - 161
        )

    else:
        raise ValueError(
            "Sex must be 'male' or 'female'."
        )

    return round(bmr, 2)


ACTIVITY_FACTORS = {
    "sedentary": 1.2,
    "light": 1.375,
    "moderate": 1.55,
    "active": 1.725,
    "very_active": 1.9
}


def calculate_calorie_requirement(
    age: int,
    sex: str,
    weight_kg: float,
    height_cm: float,
    activity_level: str,
    goal: str = "maintain"
) -> dict:

    bmr = calculate_bmr(
        age=age,
        sex=sex,
        weight_kg=weight_kg,
        height_cm=height_cm
    )

    activity_level = activity_level.lower()

    if activity_level not in ACTIVITY_FACTORS:
        raise ValueError(
            "Invalid activity level. "
            "Use: sedentary, light, moderate, "
            "active, or very_active."
        )

    tdee = bmr * ACTIVITY_FACTORS[
        activity_level
    ]

    goal = goal.lower()

    if goal == "lose":
        target = tdee - 500

    elif goal == "gain":
        target = tdee + 300

    else:
        target = tdee

    return {
        "bmr": round(bmr),
        "tdee": round(tdee),
        "target_calories": round(target)
    }


def calculate_macros(
    calories: int,
    protein_ratio: float = 0.30,
    carb_ratio: float = 0.40,
    fat_ratio: float = 0.30
) -> dict:

    protein_calories = (
        calories * protein_ratio
    )

    carb_calories = (
        calories * carb_ratio
    )

    fat_calories = (
        calories * fat_ratio
    )

    protein = protein_calories / 4
    carbs = carb_calories / 4
    fat = fat_calories / 9

    return {
        "protein_g": round(protein),
        "carbs_g": round(carbs),
        "fat_g": round(fat)
    }