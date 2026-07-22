
from fastapi import APIRouter
from services import get_splunk_service

router = APIRouter(tags=["Health"])


@router.get("/health")
async def health_check():
    try:
        service = get_splunk_service()
        service.apps
        return {"status": "healthy", "splunk_connected": True}
    except Exception as e:
        return {"status": "unhealthy", "splunk_connected": False, "error": str(e)}

