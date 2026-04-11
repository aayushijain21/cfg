"""
Consistency eval: semantically equivalent NL queries should produce identical SQL.
"""
from helpers import run_query, normalize

GROUPS = [
    [
        "total sales by region",
        "sum of sales grouped by region",
        "show sales per region",
    ],
    [
        "sales in the last 30 days",
        "total sales for past 30 days",
        "sum of sales where order_date is last 30 days",
    ],
    [
        "top 5 products by sales",
        "best 5 products ranked by total sales",
        "show the 5 highest selling products",
    ],
]


def test_consistency():
    passed = 0
    failed = 0

    for i, group in enumerate(GROUPS):
        sqls = []
        errors = []

        for nl in group:
            try:
                result = run_query(nl)
                sqls.append(normalize(result["generated_sql"]))
            except Exception as e:
                errors.append(f"  Query failed: {nl!r} → {e}")

        if errors:
            print(f"[FAIL] Group {i+1}: query errors")
            for err in errors:
                print(err)
            failed += 1
            continue

        unique = set(sqls)
        if len(unique) == 1:
            print(f"[PASS] Group {i+1}: all {len(group)} variants produced identical SQL")
            passed += 1
        else:
            print(f"[FAIL] Group {i+1}: {len(unique)} distinct SQL outputs (expected 1)")
            for nl, sql in zip(group, sqls):
                print(f"  {nl!r}")
                print(f"    → {sql}")
            failed += 1

    return passed, failed
