
from .health import router as health_router
from .auth import router as auth_router
from .dashboard import router as dashboard_router
from .alerts import router as alerts_router
from .splunk import router as splunk_router
from .reports import router as reports_router
from .incidents import router as incidents_router
from .users import router as users_router
from .notifications import router as notifications_router
from .settings import router as settings_router
from .ssh_logs import router as ssh_logs_router

__all__ = [
    "health_router",
    "auth_router",
    "dashboard_router",
    "alerts_router",
    "splunk_router",
    "reports_router",
    "incidents_router",
    "users_router",
    "notifications_router",
    "settings_router",
    "ssh_logs_router"
]

