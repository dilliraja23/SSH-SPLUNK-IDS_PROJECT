from pydantic import BaseModel, field_validator
from .user_schema import UserResponse


class LoginRequest(BaseModel):
    username: str
    password: str

    @field_validator("username")
    @classmethod
    def clean_username(cls, v: str) -> str:
        return v.strip()


class LoginResponse(BaseModel):
    token: str
    token_type: str
    user: UserResponse
