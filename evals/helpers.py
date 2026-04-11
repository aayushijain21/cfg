import requests

API_URL = "http://localhost:8000/api/query"


def run_query(nl: str) -> dict:
    resp = requests.post(API_URL, json={"natural_language": nl}, timeout=60)
    resp.raise_for_status()
    return resp.json()


def normalize(sql: str) -> str:
    return " ".join(sql.lower().split())
