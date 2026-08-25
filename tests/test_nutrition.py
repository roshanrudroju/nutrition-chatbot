from app.services.nutrition import (
    calculate_bmi,
    calculate_bmr,
    calculate_calorie_requirement,
    calculate_macros
)


def test_bmi():

    result = calculate_bmi(
        weight_kg=70,
        height_cm=175
    )

    assert result["bmi"] > 0
    assert "category" in result


def test_bmr():

    result = calculate_bmr(
        age=25,
        sex="male",
        weight_kg=70,
        height_cm=175
    )

    assert result > 0


def test_calorie_requirement():

    result = calculate_calorie_requirement(
        age=25,
        sex="male",
        weight_kg=70,
        height_cm=175,
        activity_level="moderate",
        goal="maintain"
    )

    assert result["bmr"] > 0
    assert result["tdee"] > 0
    assert result["target_calories"] > 0


def test_macros():

    result = calculate_macros(
        calories=2000
    )

    assert result["protein_g"] > 0
    assert result["carbs_g"] > 0
    assert result["fat_g"] > 0