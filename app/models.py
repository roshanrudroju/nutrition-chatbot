from sqlalchemy import Column
from sqlalchemy import Float
from sqlalchemy import ForeignKey
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy.orm import relationship

from .database import Base


class UserProfile(Base):

    __tablename__ = "user_profiles"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    age = Column(
        Integer,
        nullable=False
    )

    sex = Column(
        String,
        nullable=False
    )

    height_cm = Column(
        Float,
        nullable=False
    )

    weight_kg = Column(
        Float,
        nullable=False
    )

    activity_level = Column(
        String,
        nullable=False
    )

    goal = Column(
        String,
        default="maintain"
    )

    dietary_preference = Column(
        String,
        nullable=True
    )

    conversations = relationship(
        "Conversation",
        back_populates="user"
    )


class Conversation(Base):

    __tablename__ = "conversations"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("user_profiles.id"),
        nullable=True
    )

    message = Column(
        String,
        nullable=False
    )

    intent = Column(
        String,
        nullable=False
    )

    response = Column(
        String,
        nullable=False
    )

    user = relationship(
        "UserProfile",
        back_populates="conversations"
    )