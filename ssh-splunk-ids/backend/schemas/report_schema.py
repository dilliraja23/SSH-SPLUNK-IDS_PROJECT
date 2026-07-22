
from pydantic import BaseModel
from typing import Optional


class SearchQuery(BaseModel):
    query: str
    earliest_time: Optional[str] = "-24h"
    latest_time: Optional[str] = "now"


class SearchResponse(BaseModel):
    results: list
    count: int

