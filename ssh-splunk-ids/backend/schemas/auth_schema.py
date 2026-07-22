from pydantic import BaseModel
from .user_schema import UserResponse


class LoginRequest(BaseModel):
    username: str
    password: str


class LoginResponse(BaseModel):
    token: str
    token_type: str
    user: UserResponse
