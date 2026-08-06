#!/usr/bin/env python3
"""Generate slide illustrations for the Applied AI beginner deck via ChatGPT (CDP).

Reads /tmp/placeholders.json, generates one image per placeholder, saves to
assets/beginner/<session>/<slug>.png. Resumable: skips files that already exist.

Usage:
  .venv-cdp/bin/python scripts/gen-slide-images.py [--limit N] [--only session-01]
"""
import argparse, base64, importlib.util, json, os, re, sys, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CDP_DRIVER = os.path.expanduser("~/projects/cineparty/scripts/cdp-driver.py")
_spec = importlib.util.spec_from_file_location("cdp", CDP_DRIVER)
cdp = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(cdp)

OUT_ROOT = os.path.join(ROOT, "assets", "beginner")

# Locked house style so all 35 illustrations read as one coherent set.
STYLE = (
    "Modern flat vector editorial illustration, warm and friendly, for an adult-beginner "
    "AI course slide. STRICT colour palette only: deep ink navy #1A2230, teal #0F7A6C, "
    "copper orange #B4612A, pale mint #E9F6F3, off-white background #F4F7F6. "
    "Clean geometric shapes, subtle soft shadows, generous negative space, centred composition, "
    "16:9 landscape. Inclusive and diverse people, gentle rounded friendly robots (never scary, "
    "never uncanny). No text, no lettering, no words, no letters, no numbers, no captions, "
    "no watermark, no signature, no UI chrome. Pure illustration only."
)


def slugify(s, n=48):
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s[:n].strip("-")


def new_tab(url):
    req = urllib.request.Request(f"http://localhost:9222/json/new?{url}", method="PUT")
    return json.load(urllib.request.urlopen(req))


def close_tab(tid):
    try:
        urllib.request.urlopen(f"http://localhost:9222/json/close/{tid}")
    except Exception:
        pass


def send_prompt(c, text):
    ok = c.js("""
    (() => {
      const ed = document.querySelector('#prompt-textarea, [contenteditable=true]');
      if (!ed) return 'NO_EDITOR';
      ed.focus(); return 'ok';
    })()""")
    if ok != "ok":
        return ok
    c.cmd("Input.insertText", text=text)
    time.sleep(1.5)
    return c.js("""
    (() => {
      const btn = document.querySelector('button[data-testid=send-button], button[aria-label*=end]');
      if (!btn || btn.disabled) return 'NO_SEND';
      btn.click(); return 'sent';
    })()""")


IMG_JS_FILTER = (
    "(i.src.includes('oaiusercontent') || i.src.includes('backend-api/estuary/content') "
    "|| i.src.startsWith('blob:')) && i.naturalWidth > 256"
)


def wait_for_image(c, timeout=600):
    """Wait until a generated image appears AND its src stops changing.

    We do NOT rely on the stop-button selector: on the French UI
    `button[aria-label*=top]` matches unrelated controls, so "streaming" never
    clears. Instead we poll the newest large image and treat it as done once its
    src has been stable across two consecutive polls (ChatGPT swaps the src from
    the low-res preview to the final render).
    """
    start = time.time()
    last_src, stable = None, 0
    while time.time() - start < timeout:
        state = c.js("""
        (() => {
          const imgs = [...document.querySelectorAll("img")].filter(i => %s);
          const err = document.body.innerText.match(/can't generate|unable to|violates|not able to|n'ai pas pu|error/i);
          return JSON.stringify({
            n: imgs.length,
            src: imgs.length ? imgs[imgs.length-1].src : null,
            w: imgs.length ? imgs[imgs.length-1].naturalWidth : 0,
            err: err ? err[0] : null
          });
        })()""" % IMG_JS_FILTER)
        d = json.loads(state)
        if d["n"] > 0 and d["w"] > 512:
            if d["src"] == last_src:
                stable += 1
                if stable >= 2:
                    time.sleep(2)
                    return True, None
            else:
                stable = 0
                last_src = d["src"]
        elif d["err"] and d["n"] == 0:
            return False, d["err"]
        time.sleep(5)
    return False, "timeout"


def download_last_image(c, out_path):
    data = c.js("""
    (async () => {
      const imgs = [...document.querySelectorAll("img")].filter(i => %s);
      if (!imgs.length) return 'NO_IMG';
      const r = await fetch(imgs[imgs.length-1].src);
      const b = await r.blob();
      return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
    })()""" % IMG_JS_FILTER)
    if not data or not str(data).startswith("data:"):
        return False
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(base64.b64decode(data.split(",", 1)[1]))
    return os.path.getsize(out_path) > 10000


def build_prompt(item):
    return (
        f"Create ONE illustration for a slide titled \"{item['heading']}\".\n\n"
        f"Scene to depict: {item['desc']}\n\n"
        f"Style requirements: {STYLE}"
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--limit", type=int, default=0)
    ap.add_argument("--only", default=None)
    ap.add_argument("--manifest", default="/tmp/placeholders.json")
    args = ap.parse_args()

    items = json.load(open(args.manifest, encoding="utf-8"))
    if args.only:
        items = [i for i in items if i["session"] == args.only]

    todo = []
    for it in items:
        slug = f"{slugify(it['slide'])}-{slugify(it['desc'], 30)}"
        out = os.path.join(OUT_ROOT, it["session"], slug + ".png")
        it["out"] = out
        if not os.path.exists(out):
            todo.append(it)
    if args.limit:
        todo = todo[: args.limit]

    print(f"{len(items)} placeholders, {len(todo)} to generate")
    results = []
    for n, it in enumerate(todo, 1):
        print(f"\n[{n}/{len(todo)}] {it['session']} {it['slide']}", flush=True)
        tab = new_tab("https://chatgpt.com/")
        time.sleep(9)
        try:
            c = cdp.CDP(tab["id"])
            r = send_prompt(c, build_prompt(it))
            if r != "sent":
                print("  send failed:", r); results.append((it["out"], False)); continue
            ok, err = wait_for_image(c)
            if not ok:
                print("  no image:", err); results.append((it["out"], False)); continue
            got = download_last_image(c, it["out"])
            print("  saved" if got else "  download failed", it["out"])
            results.append((it["out"], got))
        finally:
            close_tab(tab["id"])
        time.sleep(4)

    ok = sum(1 for _, g in results if g)
    print(f"\nDONE: {ok}/{len(results)} generated")
    return 0 if ok == len(results) else 1


if __name__ == "__main__":
    sys.exit(main())
