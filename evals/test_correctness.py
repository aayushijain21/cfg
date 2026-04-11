"""
Correctness eval: generated SQL must contain expected structural elements.
"""
from helpers import run_query, normalize

CASES = [
    ("total sales",                  ["sum("]),
    ("sales by region",              ["group by", "region"]),
    ("sales by category",            ["group by", "category"]),
    ("sales last 7 days",            ["subtractdays"]),
    ("sales in january",             ["tomonth", "= 1"]),
    ("top 10 products by sales",     ["limit", "order by"]),
    ("average sales by segment",     ["avg(", "segment"]),
    ("total sales in the west",      ["west"]),
    ("count of orders by region",    ["count(", "region"]),
    ("sales ordered highest first",  ["desc"]),
]


def test_correctness():
    passed = 0
    failed = 0

    for nl, expected_fragments in CASES:
        try:
            result = run_query(nl)
            sql = normalize(result["generated_sql"])
        except Exception as e:
            print(f"[FAIL] {nl!r} → request error: {e}")
            failed += 1
            continue

        missing = [f for f in expected_fragments if f not in sql]
        if not missing:
            print(f"[PASS] {nl!r}")
            passed += 1
        else:
            print(f"[FAIL] {nl!r}")
            print(f"  Missing: {missing}")
            print(f"  SQL: {sql}")
            failed += 1

    return passed, failed
