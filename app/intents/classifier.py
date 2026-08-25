INTENT_KEYWORDS = {

    "bmi": [
        "bmi",
        "body mass index"
    ],

    "calorie_requirement": [
        "calorie",
        "calories",
        "daily calories",
        "calorie requirement",
        "how many calories"
    ],

    "dietary_preference": [
        "vegan",
        "vegetarian",
        "keto",
        "ketogenic",
        "liquid diet"
    ],

    "weight_management": [
        "lose weight",
        "weight loss",
        "gain weight",
        "weight gain",
        "maintain weight"
    ],

    "meal_planning": [
        "meal plan",
        "meal planning",
        "breakfast",
        "lunch",
        "dinner",
        "healthy meal"
    ],

    "snacks": [
        "snack",
        "snacks"
    ],

    "beverages": [
        "drink",
        "drinks",
        "beverage",
        "beverages",
        "water",
        "coffee",
        "tea"
    ],

    "exercise_nutrition": [
        "workout",
        "exercise",
        "pre workout",
        "post workout",
        "recovery"
    ],

    "general_nutrition": [
        "protein",
        "carbohydrate",
        "carbs",
        "fat",
        "fiber",
        "vitamin",
        "vitamins",
        "minerals",
        "nutrition"
    ]
}


def classify_intent(message: str):

    text = message.lower()

    best_intent = "unknown"
    best_score = 0

    for intent, keywords in INTENT_KEYWORDS.items():

        score = 0

        for keyword in keywords:

            if keyword in text:
                score += 1

        if score > best_score:
            best_score = score
            best_intent = intent

    total_keywords = max(
        len(INTENT_KEYWORDS.get(best_intent, [])),
        1
    )

    confidence = best_score / total_keywords

    return (
        best_intent,
        round(confidence, 2)
    )