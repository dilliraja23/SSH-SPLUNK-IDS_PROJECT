
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from config import settings, setup_logging
from database.database import engine, Base
from routers import (
    health_router,
    auth_router,
    dashboard_router,
    alerts_router,
    splunk_router,
    notifications_router,
    settings_router
)

# Setup logging
setup_logging()

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(title=settings.APP_NAME, version=settings.APP_VERSION)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    # Turn Pydantic's nested error list into one plain sentence,
    # so the frontend can just show it directly to the user.
    first_error = exc.errors()[0]
    message = first_error.get("msg", "Invalid input")
    if message.startswith("Value error, "):
        message = message[len("Value error, "):]
    return JSONResponse(status_code=422, content={"detail": message})


@app.get("/")
async def root():
    return {"message": f"{settings.APP_NAME} API is running"}


# Include routers
app.include_router(health_router)
app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(alerts_router)
app.include_router(splunk_router)
app.include_router(notifications_router)
app.include_router(settings_router)


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

