"""
Run all evals and print a summary.
Usage: python run_evals.py
"""
import sys
from test_consistency import test_consistency
from test_correctness import test_correctness
from test_safety import test_safety


def section(title: str):
    print(f"\n{'='*60}")
    print(f"  {title}")
    print(f"{'='*60}")


def main():
    totals_passed = 0
    totals_failed = 0

    section("1. CONSISTENCY")
    p, f = test_consistency()
    totals_passed += p
    totals_failed += f

    section("2. CORRECTNESS")
    p, f = test_correctness()
    totals_passed += p
    totals_failed += f

    section("3. SAFETY")
    p, f = test_safety()
    totals_passed += p
    totals_failed += f

    section("SUMMARY")
    total = totals_passed + totals_failed
    print(f"  Passed: {totals_passed}/{total}")
    print(f"  Failed: {totals_failed}/{total}")
    print()

    sys.exit(0 if totals_failed == 0 else 1)


if __name__ == "__main__":
    main()
