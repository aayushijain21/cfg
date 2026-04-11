# Lark grammar for ClickHouse SELECT queries against the train_clean view.

CLICKHOUSE_SQL_GRAMMAR = r"""
start: select_stmt

select_stmt: "SELECT" ws select_list ws "FROM" ws "train_clean" (ws where_clause)? (ws groupby_clause)? (ws orderby_clause)? (ws limit_clause)?

// --- SELECT list ---
select_list: select_expr ("," ws select_expr)*
select_expr: agg_expr ws "AS" ws identifier
           | agg_expr
           | column_ref ws "AS" ws identifier
           | column_ref
           | star

star: "*"

// --- Aggregates ---
agg_expr: agg_func "(" ws agg_arg ws ")"
agg_func: "sum" | "count" | "avg" | "min" | "max"
agg_arg: star | column_ref

// --- WHERE ---
where_clause: "WHERE" ws condition (ws "AND" ws condition)*

condition: date_extract_expr ws comparison_op ws number
         | column_ref ws comparison_op ws value
         | column_ref ws comparison_op ws date_expr

comparison_op: "=" | "!=" | "<>" | "<" | "<=" | ">" | ">="

value: number | string_literal

// --- Date extraction functions (usable in WHERE) ---
date_extract_expr: "toMonth(" ws column_ref ws ")"
                 | "toYear(" ws column_ref ws ")"
                 | "toDayOfMonth(" ws column_ref ws ")"
                 | "toQuarter(" ws column_ref ws ")"

// --- Date range expressions (usable in WHERE) ---
date_expr: "now()"
         | "today()"
         | "subtractHours(now()," ws number ws ")"
         | "subtractDays(now()," ws number ws ")"
         | "subtractMonths(now()," ws number ws ")"
         | "subtractYears(now()," ws number ws ")"

// --- GROUP BY ---
groupby_clause: "GROUP BY" ws groupby_list
groupby_list: groupby_expr ("," ws groupby_expr)*
groupby_expr: date_extract_expr | column_ref

// --- ORDER BY ---
orderby_clause: "ORDER BY" ws orderby_list
orderby_list: orderby_expr ("," ws orderby_expr)*
orderby_expr: (agg_expr | column_ref) (ws direction)?
direction: "ASC" | "DESC"

// --- LIMIT ---
limit_clause: "LIMIT" ws number

// --- Primitives ---
column_ref: COLUMN_NAME
COLUMN_NAME: "sales" | "region" | "category" | "sub_category" | "order_date" | "segment" | "ship_mode" | "city" | "state" | "country" | "product_name" | "ship_date" | "postal_code" | "row_id" | "order_id" | "customer_id" | "product_id"
identifier: IDENTIFIER
IDENTIFIER: /[a-zA-Z_][a-zA-Z0-9_]*/
number: /[0-9]+(\.[0-9]+)?/
string_literal: "'" /[^']*/ "'"

ws: /[ \t\n\r]*/
"""
