
from fastapi import APIRouter, Depends
from middleware import get_current_user
from services import get_dashboard_stats

router = APIRouter(tags=["Dashboard"], dependencies=[Depends(get_current_user)])


@router.get("/stats/dashboard")
async def get_stats():
    return get_dashboard_stats()

