
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from schemas.user_schema import UserCreate, UserResponse
from repositories.user_repository import UserRepository
from config.security import verify_password, create_access_token


class UserService:
    @staticmethod
    def register_user(db: Session, user: UserCreate):
        # Check if username already exists
        db_user = UserRepository.get_user_by_username(db, username=user.username)
        if db_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Username already registered"
            )
        # Check if email already exists (if provided)
        if user.email:
            db_user = UserRepository.get_user_by_email(db, email=user.email)
            if db_user:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already registered"
                )
        # Create new user
        return UserRepository.create_user(db=db, user=user)

    @staticmethod
    def authenticate_user(db: Session, username: str, password: str):
        user = UserRepository.get_user_by_username(db, username=username)
        if not user:
            return None
        if not verify_password(password, user.hashed_password):
            return None
        return user

    @staticmethod
    def login_user(db: Session, username: str, password: str):
        user = UserService.authenticate_user(db, username, password)
        if not user:
            return None
        access_token = create_access_token(data={"sub": user.username})
        return {
            "token": access_token,
            "token_type": "bearer",
            "user": UserResponse.model_validate(user)
        }
