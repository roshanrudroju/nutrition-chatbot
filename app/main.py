from typing import Optional

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from .database import Base, engine, get_db
from .intents.classifier import classify_intent
from .intents.entities import extract_entities
from .models import Conversation, UserProfile
from .schemas import (
    ChatRequest,
    ChatResponse,
    UserProfileRequest,
)
from .services.meal_planner import (
    create_daily_meal_plan,
    create_weekly_meal_plan,
)
from .services.nutrition import (
    calculate_bmi,
    calculate_calorie_requirement,
)
from .services.response import generate_response


# ============================================================
# DATABASE
# ============================================================

Base.metadata.create_all(
    bind=engine
)


# ============================================================
# FASTAPI APPLICATION
# ============================================================

app = FastAPI(
    title="Nutrition Conversational Assistant",
    description=(
        "Intent-based conversational nutrition "
        "and meal-planning assistant."
    ),
    version="1.0.0",
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# ROOT / HEALTH
# ============================================================

@app.get("/")
def root():
    return {
        "application":
            "Nutrition Conversational Assistant",

        "status":
            "running",
    }


@app.get("/health")
def health():
    return {
        "status":
            "healthy",
    }


# ============================================================
# HELPER
# ============================================================

def profile_to_dict(
    user: UserProfile
):
    return {
        "user_id":
            user.id,

        "age":
            user.age,

        "sex":
            user.sex,

        "height_cm":
            user.height_cm,

        "weight_kg":
            user.weight_kg,

        "activity_level":
            user.activity_level,

        "goal":
            user.goal,

        "dietary_preference":
            user.dietary_preference,
    }


# ============================================================
# USER PROFILE - CREATE
# ============================================================

@app.post(
    "/api/profile"
)
def create_profile(
    profile: UserProfileRequest,
    db: Session = Depends(
        get_db
    ),
):
    user = UserProfile(
        age=
            profile.age,

        sex=
            profile.sex,

        height_cm=
            profile.height_cm,

        weight_kg=
            profile.weight_kg,

        activity_level=
            profile.activity_level,

        goal=
            profile.goal,

        dietary_preference=
            profile.dietary_preference,
    )

    db.add(
        user
    )

    db.commit()

    db.refresh(
        user
    )

    return {
        "message":
            "Profile created successfully.",

        "profile":
            profile_to_dict(
                user
            ),
    }


# ============================================================
# USER PROFILE - GET
# ============================================================

@app.get(
    "/api/profile/{user_id}"
)
def get_profile(
    user_id: int,
    db: Session = Depends(
        get_db
    ),
):
    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            user_id
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )

    return profile_to_dict(
        user
    )


# ============================================================
# USER PROFILE - UPDATE
# ============================================================

@app.put(
    "/api/profile/{user_id}"
)
def update_profile(
    user_id: int,
    profile: UserProfileRequest,
    db: Session = Depends(
        get_db
    ),
):
    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            user_id
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )

    user.age = (
        profile.age
    )

    user.sex = (
        profile.sex
    )

    user.height_cm = (
        profile.height_cm
    )

    user.weight_kg = (
        profile.weight_kg
    )

    user.activity_level = (
        profile.activity_level
    )

    user.goal = (
        profile.goal
    )

    user.dietary_preference = (
        profile.dietary_preference
    )

    db.commit()

    db.refresh(
        user
    )

    return {
        "message":
            "Profile updated successfully.",

        "profile":
            profile_to_dict(
                user
            ),
    }


# ============================================================
# CHAT
# ============================================================

@app.post(
    "/api/chat",
    response_model=
        ChatResponse,
)
def chat(
    request: ChatRequest,
    db: Session = Depends(
        get_db
    ),
):
    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            request.user_id
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )


    # --------------------------------------------------------
    # INTENT
    # --------------------------------------------------------

    intent, confidence = (
        classify_intent(
            request.message
        )
    )


    # --------------------------------------------------------
    # ENTITY EXTRACTION
    # --------------------------------------------------------

    entities = (
        extract_entities(
            request.message
        )
    )


    # --------------------------------------------------------
    # RESPONSE
    # --------------------------------------------------------

    response = (
        generate_response(
            intent,
            request.message,
        )
    )


    # --------------------------------------------------------
    # SAVE CONVERSATION
    # --------------------------------------------------------

    conversation = (
        Conversation(
            user_id=
                request.user_id,

            message=
                request.message,

            intent=
                intent,

            response=
                response,
        )
    )

    db.add(
        conversation
    )

    db.commit()

    db.refresh(
        conversation
    )


    return ChatResponse(
        intent=
            intent,

        confidence=
            confidence,

        response=
            response,
    )


# ============================================================
# CONVERSATION HISTORY - GET
# ============================================================

@app.get(
    "/api/conversations/{user_id}"
)
def get_conversations(
    user_id: int,
    db: Session = Depends(
        get_db
    ),
):
    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            user_id
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )


    conversations = (
        db.query(
            Conversation
        )
        .filter(
            Conversation.user_id ==
            user_id
        )
        .order_by(
            Conversation.id.asc()
        )
        .all()
    )


    return [
        {
            "id":
                conversation.id,

            "user_id":
                conversation.user_id,

            "message":
                conversation.message,

            "intent":
                conversation.intent,

            "response":
                conversation.response,
        }

        for conversation
        in conversations
    ]


# ============================================================
# CONVERSATION HISTORY - CLEAR
# ============================================================

@app.delete(
    "/api/conversations/{user_id}"
)
def clear_conversations(
    user_id: int,
    db: Session = Depends(
        get_db
    ),
):
    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            user_id
        )
        .first()
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )


    deleted_count = (
        db.query(
            Conversation
        )
        .filter(
            Conversation.user_id ==
            user_id
        )
        .delete(
            synchronize_session=False
        )
    )


    db.commit()


    return {
        "message":
            "Conversation history cleared.",

        "deleted":
            deleted_count,
    }


# ============================================================
# BMI
# ============================================================

@app.post(
    "/api/bmi"
)
def bmi(
    weight_kg: float,
    height_cm: float,
):
    if weight_kg <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "Weight must be greater than zero."
            ),
        )

    if height_cm <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "Height must be greater than zero."
            ),
        )


    return calculate_bmi(
        weight_kg=
            weight_kg,

        height_cm=
            height_cm,
    )


# ============================================================
# CALORIE REQUIREMENT
# ============================================================

@app.post(
    "/api/calories"
)
def calories(
    age: int,
    sex: str,
    weight_kg: float,
    height_cm: float,
    activity_level: str,
    goal: str = "maintain",
):
    if age <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "Age must be greater than zero."
            ),
        )

    if weight_kg <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "Weight must be greater than zero."
            ),
        )

    if height_cm <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "Height must be greater than zero."
            ),
        )


    return (
        calculate_calorie_requirement(
            age=
                age,

            sex=
                sex,

            weight_kg=
                weight_kg,

            height_cm=
                height_cm,

            activity_level=
                activity_level,

            goal=
                goal,
        )
    )


# ============================================================
# ORIGINAL DAILY MEAL PLAN
# ============================================================

@app.get(
    "/api/meal-plan"
)
def meal_plan(
    dietary_preference:
        Optional[str] = None,
):
    """
    Original meal-plan endpoint.

    Kept so the existing frontend/dashboard
    remains compatible while the weekly
    planner is introduced.
    """

    return (
        create_daily_meal_plan(
            dietary_preference=
                dietary_preference
        )
    )


# ============================================================
# PERSONALIZED WEEKLY MEAL PLAN
# ============================================================

@app.get(
    "/api/weekly-meal-plan/{user_id}"
)
def weekly_meal_plan(
    user_id: int,
    db: Session = Depends(
        get_db
    ),
):
    """
    Generate a personalized seven-day
    meal plan using the stored profile.

    Uses:

    - age
    - sex
    - weight
    - height
    - activity level
    - nutrition goal
    - dietary preference
    """


    # --------------------------------------------------------
    # FIND USER
    # --------------------------------------------------------

    user = (
        db.query(
            UserProfile
        )
        .filter(
            UserProfile.id ==
            user_id
        )
        .first()
    )


    if not user:
        raise HTTPException(
            status_code=404,
            detail=(
                "User profile not found."
            ),
        )


    # --------------------------------------------------------
    # VALIDATE PROFILE
    # --------------------------------------------------------

    if user.age <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "A valid age is required "
                "to generate a meal plan."
            ),
        )


    if user.weight_kg <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "A valid weight is required "
                "to generate a meal plan."
            ),
        )


    if user.height_cm <= 0:
        raise HTTPException(
            status_code=400,
            detail=(
                "A valid height is required "
                "to generate a meal plan."
            ),
        )


    # --------------------------------------------------------
    # GENERATE WEEK
    # --------------------------------------------------------

    try:
        plan = (
            create_weekly_meal_plan(
                age=
                    user.age,

                sex=
                    user.sex,

                weight_kg=
                    user.weight_kg,

                height_cm=
                    user.height_cm,

                activity_level=
                    user.activity_level,

                goal=
                    user.goal,

                dietary_preference=(
                    user.dietary_preference
                    or "standard"
                ),

                user_id=
                    user.id,
            )
        )

        return plan


    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(
                error
            ),
        )


    except Exception as error:

        print(
            "Weekly meal plan error:",
            error
        )

        raise HTTPException(
            status_code=500,
            detail=(
                "Unable to generate "
                "weekly meal plan."
            ),
        )