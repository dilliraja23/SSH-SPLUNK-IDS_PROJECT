
from fastapi import APIRouter, Depends
from middleware import get_current_user
from schemas import SearchQuery
from services import run_splunk_search

router = APIRouter(tags=["Splunk"], dependencies=[Depends(get_current_user)])


@router.post("/search")
async def search(search_query: SearchQuery):
    return run_splunk_search(
        search_query.query,
        search_query.earliest_time,
        search_query.latest_time
    )

