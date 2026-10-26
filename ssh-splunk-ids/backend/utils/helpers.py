
import json
from pathlib import Path
from config.settings import settings


def read_settings(filename: str, default: dict):
    path = settings.STORAGE_DIR / filename
    if not path.exists():
        return default
    try:
        return json.loads(path.read_text())
    except Exception:
        return default


def write_settings(filename: str, payload: dict):
    path = settings.STORAGE_DIR / filename
    path.write_text(json.dumps(payload, indent=2))
    return payload

