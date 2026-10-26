
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from middleware import get_current_user
from services import get_notification_settings, save_notification_settings

router = APIRouter(tags=["Notifications"], dependencies=[Depends(get_current_user)])


class NotificationSettingsRequest(BaseModel):
    email: str
    webhook: str


@router.get("/notification-settings")
async def get_settings():
    return get_notification_settings()


@router.post("/notification-settings")
async def save_settings(request: NotificationSettingsRequest):
    payload = request.model_dump()
    save_notification_settings(payload)
    return {"message": "Notification settings saved", **payload}

