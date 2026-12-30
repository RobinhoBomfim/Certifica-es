"""Indicadores simples com contagens agregadas de uma mesma coorte."""
from decimal import Decimal
from typing import Sequence

def conversion_counts(stages: Sequence[tuple[str, int]]) -> list[dict]:
    if not stages:
        return []
    previous = None
    names = set()
    output = []
    for name, count in stages:
        if not isinstance(name, str) or not name.strip() or name in names:
            raise ValueError("Invalid stage name")
        if type(count) is not int or count < 0 or (previous is not None and count > previous):
            raise ValueError("Invalid count for a sequential cohort")
        rate = None if not previous else (Decimal(count) * 100 / Decimal(previous)).quantize(Decimal("0.01"))
        output.append({"stage": name, "count": count, "conversion_from_previous_pct": rate})
        names.add(name)
        previous = count
    return output
