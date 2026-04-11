import logging
import time

from fastapi import APIRouter, HTTPException

logger = logging.getLogger(__name__)

from app.models.schemas import QueryRequest, QueryResponse
from app.services.clickhouse import execute_query
from app.services.llm import generate_sql

router = APIRouter(prefix="/api")


@router.post("/query", response_model=QueryResponse)
async def run_query(request: QueryRequest):
    # Step 1: Natural language → ClickHouse SQL via GPT-5 CFG
    try:
        sql = await generate_sql(request.natural_language)
    except Exception as e:
        logger.exception("LLM error for query %r", request.natural_language)
        raise HTTPException(status_code=502, detail=f"LLM error: {e}")

    # Step 2: Execute against ClickHouse
    try:
        t0 = time.monotonic()
        columns, rows = execute_query(sql)
        elapsed_ms = (time.monotonic() - t0) * 1000
    except AssertionError as e:
        raise HTTPException(status_code=400, detail=f"Query validation failed: {e}")
    except Exception as e:
        msg = str(e)
        if "timeout" in msg.lower() or "timed out" in msg.lower():
            raise HTTPException(status_code=504, detail=f"Query timed out: {msg}")
        raise HTTPException(status_code=400, detail=f"ClickHouse error: {msg}")

    return QueryResponse(
        generated_sql=sql,
        columns=columns,
        rows=rows,
        row_count=len(rows),
        execution_time_ms=round(elapsed_ms, 2),
    )
