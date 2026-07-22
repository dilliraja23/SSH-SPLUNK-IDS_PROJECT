
from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from database.database import get_db
from schemas import LoginRequest, LoginResponse, UserCreate, UserResponse
from services import UserService

router = APIRouter(tags=["Authentication"])


@router.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    return UserService.register_user(db, user)


@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    result = UserService.login_user(db, request.username, request.password)
    if not result:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password"
        )
    return result

