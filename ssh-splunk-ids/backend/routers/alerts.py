
from fastapi import APIRouter, Depends
from middleware import get_current_user
from services import get_alerts

router = APIRouter(tags=["Alerts"], dependencies=[Depends(get_current_user)])


@router.get("/alerts")
async def get_all_alerts():
    return get_alerts()

