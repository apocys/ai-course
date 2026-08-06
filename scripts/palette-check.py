#!/usr/bin/env python3
"""Score an illustration against the Applied AI course palette.

Prints the dominant colours and the % of pixels close to the brand palette,
so we can objectively tell whether a generated image is on-brand instead of
relying on a vision model's impression.

Usage: palette-check.py <image.png> [more.png ...]
"""
import sys
from collections import Counter
from PIL import Image

PALETTE = {
    "ink #1A2230": (0x1A, 0x22, 0x30),
    "teal #0F7A6C": (0x0F, 0x7A, 0x6C),
    "copper #B4612A": (0xB4, 0x61, 0x2A),
    "mint #E9F6F3": (0xE9, 0xF6, 0xF3),
    "bg #F4F7F6": (0xF4, 0xF7, 0xF6),
}
TOL = 60  # euclidean distance tolerance per channel-ish


def dist(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def check(path):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    small = im.resize((160, int(160 * h / w)))
    px = list(small.getdata())
    total = len(px)

    near = Counter()
    on_brand = 0
    for p in px:
        best, bd = None, 1e9
        for name, c in PALETTE.items():
            d = dist(p, c)
            if d < bd:
                best, bd = name, d
        if bd <= TOL:
            near[best] += 1
            on_brand += 1

    print(f"\n{path}  ({w}x{h}, ratio {w/h:.2f})")
    print(f"  on-brand pixels: {100*on_brand/total:.1f}%")
    for name, n in near.most_common():
        print(f"    {name}: {100*n/total:.1f}%")
    # dominant raw colours
    dom = Counter(px).most_common(4)
    print("  dominant:", ", ".join(f"#{r:02X}{g:02X}{b:02X} {100*n/total:.0f}%" for (r, g, b), n in dom))
    return 100 * on_brand / total


if __name__ == "__main__":
    for p in sys.argv[1:]:
        check(p)
