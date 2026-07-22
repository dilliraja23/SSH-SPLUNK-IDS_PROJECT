
from pydantic import BaseModel
from typing import List, Dict, Any


class DashboardStats(BaseModel):
    total_alerts: int
    critical_alerts: int
    high_alerts: int
    unique_sources: int
    top_ips: List[Dict[str, Any]]

