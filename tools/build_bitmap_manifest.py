#!/usr/bin/env python3
"""Build append-only Safal with Sandeep bitmap manifest.

Run from repository root:
  python tools/build_bitmap_manifest.py
Optional:
  python tools/build_bitmap_manifest.py --root . --target 12485

The script never edits source tests or existing question data. It preserves duplicates
because identity is based on source + occurrence, not question text.
"""
import argparse, json, re, sys
from pathlib import Path

HTML_ROOT = Path("PYQ-EXAM-TEST")
JSON_SOURCES = [
    Path("questions.json"), Path("practice.json"), Path("book.json"),
    Path("mains.json"), Path("pyqtopic.json"), Path("exams.json"),
    Path("g180.json"), Path("mapped.json"), Path("mb1.json"),
    Path("mb2.json"), Path("mb34.json"), Path("mb5a.json"),
    Path("mb5b.json"), Path("mb6.json"), Path("mb6b.json"),
    Path("ncert.json"), Path("pbq.json"), Path("science.json"),
    Path("stat.json"), Path("v2m.json"),
]
OUT = Path("bitmap/manifest.json")
HTML_INDEX = HTML_ROOT / "exam-index.json"

def extract_js_array(source, name):
    m = re.search(r"\b(?:const|let|var)\s+" + re.escape(name) + r"\s*=\s*", source)
    if not m:
        raise ValueError(f"Could not find {name} array")
    start = source.find("[", m.end())
    if start < 0:
        raise ValueError(f"{name} is not an array")
    depth, quoted, escaped = 0, False, False
    for i in range(start, len(source)):
        ch = source[i]
        if quoted:
            if escaped: escaped = False
            elif ch == "\\": escaped = True
            elif ch == '"': quoted = False
            continue
        if ch == '"': quoted = True
        elif ch == "[": depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                return json.loads(source[start:i+1])
    raise ValueError(f"Unclosed {name} array")

def question_list(value, label):
    """Collect question occurrences from supported legacy JSON layouts."""
    found = []
    def walk(node, path="root"):
        if isinstance(node, list):
            for i, item in enumerate(node, 1):
                walk(item, f"{path}/{i}")
        elif isinstance(node, dict):
            for key, child in node.items():
                if key in ("questions", "qs", "pre", "mains") and isinstance(child, list):
                    for i, question in enumerate(child, 1):
                        found.append((question, f"{path}/{key}/{i}"))
                elif isinstance(child, (dict, list)):
                    walk(child, f"{path}/{key}")
    if isinstance(value, list):
        for i, item in enumerate(value, 1):
            found.append((item, f"root/{i}"))
    elif isinstance(value, dict):
        walk(value)
    if not found:
        raise ValueError(f"No question arrays found: {label}")
    return found

def stable_key(item, fallback):
    if isinstance(item, tuple):
        item, tuple_key = item
        return item, str(tuple_key)
    if not isinstance(item, dict):
        return {"raw": item}, str(fallback)
    return item, str(item.get("id") or item.get("qid") or fallback)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".")
    ap.add_argument("--target", type=int, default=None)
    args = ap.parse_args()
    root = Path(args.root)
    index_path = root / HTML_INDEX
    if not index_path.exists():
        raise SystemExit(f"Missing {index_path}")
    index = json.loads(index_path.read_text(encoding="utf-8"))
    previous_path = root / OUT
    previous = json.loads(previous_path.read_text(encoding="utf-8")) if previous_path.exists() else {}
    old_tests = {x["source_key"]: x for x in previous.get("tests", [])}
    old_occ = {x["occurrence_key"]: x for x in previous.get("questions", [])}
    tests, questions = [], []
    next_position = max([x.get("position", 0) for x in old_occ.values()] or [0]) + 1
    test_number = max([int(re.sub(r"\D", "", x.get("bitmap_id", "0")) or 0) for x in old_tests.values()] or [0]) + 1

    sources = []
    for entry in index.get("files", []):
        rel = HTML_ROOT / entry["path"]
        sources.append(("html", rel, entry.get("title") or rel.name, entry))
    for rel in JSON_SOURCES:
        if (root / rel).exists():
            sources.append(("json", rel, rel.name, {}))

    for kind, rel, title, metadata in sources:
        full = root / rel
        if kind == "html":
            html = full.read_text(encoding="utf-8")
            items = extract_js_array(html, "QUESTIONS")
        else:
            data = json.loads(full.read_text(encoding="utf-8"))
            items = question_list(data, str(rel))
        source_key = rel.as_posix()
        print(f"SOURCE_COUNT {source_key} {len(items)}")
        old_test = old_tests.get(source_key)
        bitmap_id = old_test["bitmap_id"] if old_test else f"SWSS-BM-{test_number:05d}"
        if not old_test: test_number += 1
        tests.append({
            "bitmap_id": bitmap_id, "source_key": source_key, "title": title,
            "source_type": kind, "question_count": len(items),
            "source_sha256": __import__("hashlib").sha256(full.read_bytes()).hexdigest()
        })
        duplicate_seen = {}
        for idx, raw in enumerate(items, 1):
            item, local_id = stable_key(raw, idx)
            if isinstance(item, dict) and (item.get("id") or item.get("qid")):
                identity = "id:" + str(item.get("id") or item.get("qid"))
            else:
                canonical = json.dumps(item, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
                identity = "hash:" + __import__("hashlib").sha256(canonical.encode("utf-8")).hexdigest()
            duplicate_seen[identity] = duplicate_seen.get(identity, 0) + 1
            occurrence_key = f"{source_key}::{identity}::occurrence-{duplicate_seen[identity]}"
            old = old_occ.get(occurrence_key)
            if old:
                position = old["position"]
                position_id = old["question_position_id"]
            else:
                position = next_position
                position_id = f"SWSS-QP-{position:06d}"
                next_position += 1
            questions.append({
                "question_position_id": position_id, "position": position,
                "bitmap_id": bitmap_id, "position_in_test": idx,
                "occurrence_key": occurrence_key, "original_question_id": item.get("id") if isinstance(item, dict) else None,
                "source_file": source_key
            })

    questions.sort(key=lambda x: x["position"])
    count = len(questions)
    manifest = {
        "schema_version": 1, "encoding_version": 1,
        "policy": "append-only; duplicate occurrences retained; never renumber existing positions",
        "target_question_positions": args.target,
        "actual_question_positions": count,
        "target_reached": (count == args.target) if args.target is not None else None,
        "tests": tests, "questions": questions
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(json.dumps({
        "tests": len(tests), "question_positions": count,
        "target": args.target, "target_reached": (count == args.target) if args.target is not None else None,
        "output": str(OUT), "next_position": next_position
    }, ensure_ascii=False, indent=2))
    if args.target is not None and count != args.target:
        print("WARNING: extracted count differs from target; inspect source inventory before upload.", file=sys.stderr)

if __name__ == "__main__":
    main()
