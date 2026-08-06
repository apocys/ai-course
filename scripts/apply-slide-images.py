#!/usr/bin/env python3
"""Replace [Image : ...] placeholders in the beginner slides with real images.

For every placeholder in beginner/session-*/slides/slides.md, if the matching
generated PNG exists in assets/beginner/<session>/, swap the bold placeholder
paragraph for a Marp image reference. The original French description is kept
as the alt text so the deck stays accessible and the intent stays reviewable.

Idempotent: running twice changes nothing (already-replaced images are skipped).

Usage:
  python3 scripts/apply-slide-images.py [--dry-run]
"""
import argparse, glob, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def slugify(s, n=48):
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s[:n].strip("-")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    replaced = missing = 0
    for path in sorted(glob.glob(os.path.join(ROOT, "beginner", "session-*", "slides", "slides.md"))):
        session = path.split(os.sep)[-3]
        md = open(path, encoding="utf-8").read()
        original = md

        # Track slide headings as we walk so slugs match the generator exactly.
        def repl(m):
            nonlocal replaced, missing
            desc = " ".join(m.group(1).split())
            before = md[: m.start()]
            slides = re.findall(r"^## (Slide[^\n]*)$", before, re.M)
            slide = slides[-1] if slides else "?"
            slug = f"{slugify(slide)}-{slugify(desc, 30)}"
            img = os.path.join(ROOT, "assets", "beginner", session, slug + ".png")
            if not os.path.exists(img):
                missing += 1
                return m.group(0)  # leave placeholder untouched
            replaced += 1
            rel = f"../../../assets/beginner/{session}/{slug}.png"
            alt = desc.replace("[", "").replace("]", "").replace('"', "'")
            return f"![bg right:40%]({rel})\n\n<!-- {alt} -->"

        md = re.sub(r"\*\*\[Image\s*:(.*?)\]\*\*", repl, md, flags=re.S)

        if md != original and not args.dry_run:
            open(path, "w", encoding="utf-8").write(md)
            print(f"updated {os.path.relpath(path, ROOT)}")

    print(f"\nreplaced={replaced} missing_assets={missing} {'(dry run)' if args.dry_run else ''}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
