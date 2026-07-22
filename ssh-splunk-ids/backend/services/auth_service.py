
from config import authenticate_user, create_access_token
from schemas import LoginRequest, LoginResponse


def login_user(request: LoginRequest) -> LoginResponse:
    user = authenticate_user(request.username, request.password)
    if not user:
        return None
    access_token = create_access_token(data={"sub": request.username})
    return LoginResponse(token=access_token, token_type="bearer")

