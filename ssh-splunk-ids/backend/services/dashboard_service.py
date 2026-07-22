
from schemas import DashboardStats


def get_dashboard_stats() -> DashboardStats:
    mock_stats = {
        "total_alerts": 42,
        "critical_alerts": 5,
        "high_alerts": 12,
        "unique_sources": 28,
        "top_ips": [
            {"ip": "192.168.1.100", "count": 15},
            {"ip": "10.0.0.50", "count": 8},
            {"ip": "172.16.0.20", "count": 6}
        ]
    }
    return DashboardStats(**mock_stats)

