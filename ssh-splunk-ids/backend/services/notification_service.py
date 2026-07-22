
from utils import read_settings, write_settings


def get_notification_settings():
    default_settings = {
        "email": "soc@example.com",
        "webhook": "https://hooks.example.com/splunk/ssh-alerts",
    }
    return read_settings("notification_settings.json", default_settings)


def save_notification_settings(settings_data: dict):
    return write_settings("notification_settings.json", settings_data)

