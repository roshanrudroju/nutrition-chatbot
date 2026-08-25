from app.services.meal_planner import (
    create_daily_meal_plan,
    get_meals
)


def test_get_meals():

    meals = get_meals(
        dietary_preference="vegan"
    )

    assert len(meals) > 0


def test_daily_meal_plan():

    plan = create_daily_meal_plan(
        dietary_preference="vegan"
    )

    assert "breakfast" in plan
    assert "lunch" in plan
    assert "dinner" in plan