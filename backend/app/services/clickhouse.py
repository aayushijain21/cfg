from typing import Any

import clickhouse_connect

from app.core.config import settings


def _get_client() -> clickhouse_connect.driver.Client:
    return clickhouse_connect.get_client(
        host=settings.clickhouse_host,
        port=settings.clickhouse_port,
        username=settings.clickhouse_user,
        password=settings.clickhouse_password,
        database=settings.clickhouse_database,
        secure=settings.clickhouse_secure,
        connect_timeout=10,
        send_receive_timeout=60,
    )


def execute_query(sql: str) -> tuple[list[str], list[list[Any]]]:
    # Safety assertions — grammar already prevents DDL/DML but we validate anyway
    assert sql.strip().upper().startswith("SELECT"), "Only SELECT queries are allowed"
    assert "from train_clean" in sql.lower(), "Query must target the train_clean view"

    client = _get_client()
    try:
        result = client.query(sql)
        columns = list(result.column_names)
        rows = [list(row) for row in result.result_rows]
        return columns, rows
    finally:
        client.close()
