
from pydantic import BaseModel
from typing import List


class Alert(BaseModel):
    id: int
    type: str
    severity: str
    src_ip: str
    count: int
    time: str


class AlertsResponse(BaseModel):
    alerts: List[Alert]

