
import os
from pathlib import Path
from dotenv import load_dotenv

load_dotenv()


class Settings:
    # Application settings
    APP_NAME: str = "SSH Splunk IDS"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True

    # JWT settings
    SECRET_KEY: str = os.getenv("SECRET_KEY", "supersecretkey123456")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60

    # Splunk settings
    SPLUNK_HOST: str = os.getenv("SPLUNK_HOST", "localhost")
    SPLUNK_PORT: int = int(os.getenv("SPLUNK_PORT", "8089"))
    SPLUNK_USERNAME: str = os.getenv("SPLUNK_USERNAME", "admin")
    SPLUNK_PASSWORD: str = os.getenv("SPLUNK_PASSWORD", "")
    SPLUNK_SCHEME: str = os.getenv("SPLUNK_SCHEME", "https")

    # Storage settings
    STORAGE_DIR: Path = Path(__file__).resolve().parent.parent / "storage" / "settings"

    # CORS settings
    ALLOWED_ORIGINS: list = ["*"]


settings = Settings()

# Ensure storage directory exists
settings.STORAGE_DIR.mkdir(parents=True, exist_ok=True)

