
from utils import read_settings, write_settings


def get_system_settings():
    default_settings = {
        "splunkHost": "https://localhost:8089",
        "splunkToken": "",
        "index": "ssh_security",
        "appName": "ssh_adaptive_ids",
        "sigmaMultiplier": 3,
        "bruteforceThreshold": 10,
    }
    return read_settings("system_settings.json", default_settings)


def save_system_settings(settings_data: dict):
    return write_settings("system_settings.json", settings_data)

