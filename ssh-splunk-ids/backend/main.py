
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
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

