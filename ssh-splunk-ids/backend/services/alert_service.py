
from schemas import Alert, AlertsResponse


def get_alerts() -> AlertsResponse:
    mock_alerts = [
        Alert(id=1, type="Brute Force", severity="High", src_ip="192.168.1.100", count=15, time="2026-07-21T10:00:00Z"),
        Alert(id=2, type="Deception Credentials", severity="Critical", src_ip="10.0.0.50", count=1, time="2026-07-21T09:30:00Z"),
        Alert(id=3, type="Adaptive Baseline", severity="Medium", src_ip="172.16.0.20", count=8, time="2026-07-21T08:45:00Z")
    ]
    return AlertsResponse(alerts=mock_alerts)

