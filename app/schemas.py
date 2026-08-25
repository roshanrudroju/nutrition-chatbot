from typing import Optional

from pydantic import BaseModel


class UserProfileRequest(BaseModel):

    age: int
    sex: str
    height_cm: float
    weight_kg: float
    activity_level: str
    goal: str = "maintain"
    dietary_preference: Optional[str] = None


class ChatRequest(BaseModel):

    user_id: Optional[int] = None
    message: str


class ChatResponse(BaseModel):

    intent: str
    confidence: float
    response: str