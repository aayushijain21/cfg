from typing import Any
from pydantic import BaseModel


class QueryRequest(BaseModel):
    natural_language: str


class QueryResponse(BaseModel):
    generated_sql: str
    columns: list[str]
    rows: list[list[Any]]
    row_count: int
    execution_time_ms: float
