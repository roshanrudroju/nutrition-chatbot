def generate_response(
    intent: str,
    message: str
) -> str:

    responses = {

        "bmi":
            "I can calculate your BMI if you provide "
            "your height and weight.",

        "calorie_requirement":
            "I can estimate your daily calorie requirements. "
            "I need your age, sex, height, weight, "
            "activity level, and goal.",

        "dietary_preference":
            "I can adapt meal recommendations to vegetarian, "
            "vegan, keto, or other dietary preferences. "
            "Tell me which foods you prefer or need to avoid.",

        "weight_management":
            "I can help with weight-loss, weight-gain, "
            "or weight-maintenance nutrition planning.",

        "meal_planning":
            "I can create a meal plan based on your "
            "dietary preferences and nutrition goals.",

        "snacks":
            "Healthy snacks can combine protein, fiber, "
            "and nutrient-dense carbohydrates. Examples "
            "include Greek yogurt with berries or fruit "
            "with nuts.",

        "beverages":
            "Water is generally a good primary beverage. "
            "Unsweetened tea and coffee can also fit into "
            "many nutrition plans.",

        "exercise_nutrition":
            "Exercise nutrition can focus on adequate "
            "energy, protein, carbohydrates, hydration, "
            "and recovery.",

        "general_nutrition":
            "I can explain nutrition topics such as "
            "protein, carbohydrates, fats, fiber, "
            "vitamins, and minerals.",

        "unknown":
            "I can help with BMI, calorie requirements, "
            "dietary preferences, weight management, "
            "meal planning, snacks, beverages, and "
            "exercise nutrition."
    }

    return responses.get(
        intent,
        responses["unknown"]
    )