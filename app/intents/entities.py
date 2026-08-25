import re


def extract_entities(message: str) -> dict:

    text = message.lower()

    entities = {}

    dietary_preferences = [
        "vegan",
        "vegetarian",
        "keto",
        "ketogenic",
        "liquid"
    ]

    for preference in dietary_preferences:

        if preference in text:
            entities["dietary_preference"] = (
                preference
            )
            break

    if "lose weight" in text:
        entities["goal"] = "lose"

    elif "gain weight" in text:
        entities["goal"] = "gain"

    elif "maintain weight" in text:
        entities["goal"] = "maintain"

    numbers = re.findall(
        r"\d+(?:\.\d+)?",
        text
    )

    if numbers:
        entities["numbers"] = [
            float(number)
            for number in numbers
        ]

    return entities