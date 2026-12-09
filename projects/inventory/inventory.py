"""Read a synthetic inventory file and report proposed review candidates."""
import json
import sys
from pathlib import Path

def report(items):
    if not isinstance(items, list):
        raise ValueError("Expected a list of records")
    candidates = []
    for item in items:
        if not isinstance(item, dict):
            raise ValueError("Invalid inventory record")
        if item.get("owner") == "lab" and item.get("state") == "stopped":
            if isinstance(item.get("id"), str) and item["id"]:
                candidates.append({"id": item["id"], "reason": "Stopped, labeled lab; confirm ownership, dependencies and approval"})
    return {"count": len(items), "review_candidates": candidates, "action": "report only"}

def main():
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python inventory.py SAMPLE.json")
    try:
        items = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
        print(json.dumps(report(items), indent=2))
    except (OSError, ValueError) as error:
        raise SystemExit(f"Inventory error: {error}")

if __name__ == "__main__":
    main()
