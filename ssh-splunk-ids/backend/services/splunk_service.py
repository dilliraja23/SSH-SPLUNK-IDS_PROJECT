
import os
import splunklib.client as client
from fastapi import HTTPException
from config.settings import settings


def get_splunk_service():
    try:
        service = client.connect(
            host=settings.SPLUNK_HOST,
            port=settings.SPLUNK_PORT,
            username=settings.SPLUNK_USERNAME,
            password=settings.SPLUNK_PASSWORD,
            scheme=settings.SPLUNK_SCHEME,
            verify=False
        )
        return service
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to connect to Splunk: {str(e)}")


def run_splunk_search(query: str, earliest_time: str = "-24h", latest_time: str = "now"):
    try:
        service = get_splunk_service()
        search_query = query
        if not search_query.startswith("search "):
            search_query = f"search {search_query}"
        job = service.jobs.create(search_query, earliest_time=earliest_time, latest_time=latest_time)
        while not job.is_done():
            pass
        results = []
        for result in job.results():
            results.append(dict(result))
        return {"results": results, "count": len(results)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Search failed: {str(e)}")


def test_splunk_connection(host: str, token: str):
    try:
        from urllib.request import Request, urlopen
        if not host.startswith(("http://", "https://")):
            raise ValueError("The Splunk host must start with http:// or https://")
        headers = {}
        if token:
            headers["Authorization"] = f"Bearer {token}"
        req = Request(host, headers=headers)
        with urlopen(req, timeout=5) as response:
            status_code = getattr(response, "status", 200)
        return {"ok": True, "message": f"Connection successful with HTTP {status_code}"}
    except Exception as e:
        return {"ok": False, "message": f"Connection failed: {str(e)}"}

