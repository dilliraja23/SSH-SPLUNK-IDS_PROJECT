
from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from database.database import get_db
from schemas import LoginRequest, LoginResponse, UserCreate
from services import UserService

router = APIRouter(tags=["Authentication"])


@router.post("/register", response_model=LoginResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Registering now returns a token immediately, so the user is
    # signed in right after creating their account (no extra login step).
    return UserService.register_user(db, user)


@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    result = UserService.login_user(db, request.username, request.password)
    if not result:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    return result
