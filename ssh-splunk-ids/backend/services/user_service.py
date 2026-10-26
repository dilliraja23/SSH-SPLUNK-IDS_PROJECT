
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from schemas.user_schema import UserCreate, UserResponse
from repositories.user_repository import UserRepository
from config.security import verify_password, create_access_token


class UserService:
    @staticmethod
    def _build_login_payload(user):
        access_token = create_access_token(data={"sub": user.username})
        return {
            "token": access_token,
            "token_type": "bearer",
            "user": UserResponse.model_validate(user)
        }

    @staticmethod
    def register_user(db: Session, user: UserCreate):
        # Check if username already exists
        if UserRepository.get_user_by_username(db, username=user.username):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="That username is already taken. Try signing in instead."
            )
        # Check if email already exists (if provided)
        if user.email and UserRepository.get_user_by_email(db, email=user.email):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="That email is already registered. Try signing in instead."
            )
        # Create new user, then log them straight in (no extra step needed)
        db_user = UserRepository.create_user(db=db, user=user)
        return UserService._build_login_payload(db_user)

    @staticmethod
    def authenticate_user(db: Session, username: str, password: str):
        # --- TEMPORARY: accepts ANY password for prototyping purposes. ---
        # This intentionally does NOT check the password at all. Anyone can
        # sign in as any username. Replace this with a real check (the
        # commented block below) before this app is used with real users.
        user = UserRepository.get_user_by_username(db, username=username)
        if not user:
            # First time seeing this username — create the account on the fly
            # so login "just works" without a separate sign-up step.
            user = UserRepository.create_user(
                db, UserCreate(username=username, password=password)
            )
        return user

        # --- Real check, to restore later: ---
        # user = UserRepository.get_user_by_username(db, username=username)
        # if not user:
        #     return None
        # if not verify_password(password, user.hashed_password):
        #     return None
        # return user

    @staticmethod
    def login_user(db: Session, username: str, password: str):
        user = UserService.authenticate_user(db, username, password)
        if not user:
            return None
        return UserService._build_login_payload(user)
