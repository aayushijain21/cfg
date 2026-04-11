import logging
import openai
from app.core.config import settings
from app.services.cfg_grammar import CLICKHOUSE_SQL_GRAMMAR

logger = logging.getLogger(__name__)

client = openai.AsyncOpenAI(api_key=settings.openai_api_key)

SYSTEM_PROMPT = """You are a ClickHouse SQL expert. Convert the user's natural language request into a valid ClickHouse SELECT statement.

You must query the view: train_clean

The view has these columns:
- row_id (Int64)
- order_id (String)
- order_date (DateTime)
- ship_date (DateTime)
- ship_mode (String)
- customer_id (String)
- customer_name (String)
- segment (String)
- country (String)
- city (String)
- state (String)
- postal_code (Int64)
- region (String)
- product_id (String)
- category (String)
- sub_category (String)
- product_name (String)
- sales (Float64)

Rules:
- Always use FROM train_clean
- Use ClickHouse date functions for time filters: subtractHours(now(), N), subtractDays(now(), N)
- When using GROUP BY, always include ORDER BY on the aggregated metric DESC unless the user explicitly asks for a different order
- Output ONLY the SQL statement, nothing else."""


async def generate_sql(natural_language: str) -> str:
    response = await client.responses.create(
        model="gpt-5",
        input=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": natural_language},
        ],
        tools=[
            {
                "type": "custom",
                "name": "run_clickhouse_query",
                "description": "Generate a ClickHouse SQL SELECT query from the user's natural language request.",
                "format": {
                    "type": "grammar",
                    "syntax": "lark",
                    "definition": CLICKHOUSE_SQL_GRAMMAR,
                },
            }
        ],
        tool_choice={"type": "custom", "name": "run_clickhouse_query"},
    )

    # Log raw output to help debug response shape
    logger.info("response.output types: %s", [getattr(item, "type", type(item)) for item in response.output])
    logger.info("response.output: %s", response.output)

    # The Responses API may use "function_call" or "tool_call" depending on SDK version
    CALL_TYPES = {"custom_tool_call", "tool_call", "function_call"}
    tool_call = next(
        (item for item in response.output if getattr(item, "type", None) in CALL_TYPES),
        None,
    )
    if tool_call is None:
        raise ValueError(
            f"GPT-5 did not return a tool call. Output types: "
            f"{[getattr(item, 'type', type(item)) for item in response.output]}"
        )

    sql = tool_call.input
    if isinstance(sql, dict):
        sql = next(iter(sql.values()))

    return sql.strip()
