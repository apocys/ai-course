#!/usr/bin/env python3
"""Apply exact-string translations to slide decks with strict verification."""
import sys, json, io

def apply(path, pairs):
    with io.open(path, encoding="utf-8") as f:
        src = f.read()
    before_lines = src.count("\n")
    out = src
    for old, new in pairs:
        n = out.count(old)
        if n != 1:
            print("FAIL %s: pattern occurs %d times: %r" % (path, n, old[:80]))
            sys.exit(1)
        if old.count("\n") != new.count("\n"):
            print("FAIL %s: line-count delta in pattern %r" % (path, old[:80]))
            sys.exit(1)
        out = out.replace(old, new, 1)
    after_lines = out.count("\n")
    if before_lines != after_lines:
        print("FAIL %s: line count changed %d -> %d" % (path, before_lines, after_lines))
        sys.exit(1)
    with io.open(path, "w", encoding="utf-8") as f:
        f.write(out)
    print("OK %s: %d replacements, %d newlines unchanged" % (path, len(pairs), after_lines))

if __name__ == "__main__":
    spec = json.load(open(sys.argv[1], encoding="utf-8"))
    apply(spec["path"], [(p["old"], p["new"]) for p in spec["pairs"]])
