
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from typing import Optional
from middleware import get_current_user
from services import get_system_settings, save_system_settings, test_splunk_connection

router = APIRouter(tags=["Settings"], dependencies=[Depends(get_current_user)])


class SystemSettingsRequest(BaseModel):
    splunkHost: str
    splunkToken: str
    index: str
    appName: str
    sigmaMultiplier: int
    bruteforceThreshold: int


class SystemSettingsTestRequest(BaseModel):
    splunkHost: str
    splunkToken: str


@router.get("/system-settings")
async def get_settings():
    return get_system_settings()


@router.post("/system-settings")
async def save_settings(request: SystemSettingsRequest):
    payload = request.model_dump()
    save_system_settings(payload)
    return {"message": "System settings saved", **payload}


@router.post("/system-settings/test")
async def test_settings(request: SystemSettingsTestRequest):
    return test_splunk_connection(request.splunkHost, request.splunkToken)

