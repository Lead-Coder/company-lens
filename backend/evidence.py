"""Bounded retrieval and citation validation for filing-grounded answers."""
from __future__ import annotations

import json
import re
from typing import Any

STOP = {"what", "which", "when", "where", "does", "show", "tell", "about", "company", "filing", "data", "this", "that", "with", "from", "have", "are", "the", "and", "for", "how", "many"}


def max_depth(value: Any, limit: int = 50) -> int:
    """Measure nesting iteratively so deeply nested input cannot exhaust recursion."""
    stack = [(value, 1)]
    highest = 0
    while stack:
        item, depth = stack.pop()
        highest = max(highest, depth)
        if highest > limit:
            return highest
        if isinstance(item, dict):
            stack.extend((child, depth + 1) for child in item.values())
        elif isinstance(item, list):
            stack.extend((child, depth + 1) for child in item)
    return highest


def _flatten(value: Any, prefix: str = "") -> dict[str, Any]:
    out: dict[str, Any] = {}
    if isinstance(value, dict):
        for key, child in value.items():
            path = f"{prefix}.{key}" if prefix else str(key)
            if isinstance(child, dict):
                out.update(_flatten(child, path))
            elif not isinstance(child, list):
                out[path] = child
    return out


def retrieve_evidence(data: Any, question: str, max_items: int = 32) -> list[dict[str, Any]]:
    """Rank exact filing field/value snippets against the question tokens."""
    tokens = {x.lower() for x in re.findall(r"[\w-]+", question) if len(x) > 2 and x.lower() not in STOP}
    records: list[dict[str, Any]] = []
    visited = 0

    def visit(node: Any, path: str = "") -> None:
        nonlocal visited
        if visited > 50_000 or len(records) >= 10_000:
            return
        visited += 1
        if isinstance(node, list):
            for item in node:
                if isinstance(item, dict):
                    records.append(_flatten(item))
                visit(item, path)
        elif isinstance(node, dict):
            for key, item in node.items():
                if isinstance(item, (dict, list)):
                    visit(item, f"{path}.{key}" if path else str(key))

    visit(data)
    ranked: list[tuple[int, int, str, Any]] = []
    for row_index, row in enumerate(records, start=1):
        for field, value in row.items():
            if value is None or value == "":
                continue
            content = f"{field} {value}".lower()
            score = sum(3 if token in field.lower() else 1 for token in tokens if token in content)
            if score:
                ranked.append((score, row_index, field, value))
    ranked.sort(key=lambda x: (-x[0], x[1], x[2]))
    selected = ranked[:max_items]
    return [{"row": row, "field": field, "value": value} for _, row, field, value in selected]


def validate_citations(citations: Any, evidence: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Drop citations that do not exactly point to retrieved source evidence."""
    if not isinstance(citations, list):
        return []
    allowed = {(item["row"], item["field"], json.dumps(item["value"], sort_keys=True, ensure_ascii=False)) for item in evidence}
    checked = []
    for item in citations[:12]:
        if not isinstance(item, dict):
            continue
        try:
            candidate = (int(item["row"]), str(item["field"]), json.dumps(item.get("value"), sort_keys=True, ensure_ascii=False))
        except (KeyError, TypeError, ValueError):
            continue
        if candidate in allowed:
            checked.append({"row": candidate[0], "field": candidate[1], "value": item.get("value")})
    return checked
