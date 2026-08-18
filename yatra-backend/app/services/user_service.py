from typing import List, Optional
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserCreate
from app.repositories import user_repository


def create_user(db: Session, user_in: UserCreate) -> User:
    return user_repository.create_user(db, user_in)


def get_all_users(db: Session) -> List[User]:
    return user_repository.get_all_users(db)


def get_user_by_id(db: Session, user_id: int) -> Optional[User]:
    return user_repository.get_user_by_id(db, user_id)
