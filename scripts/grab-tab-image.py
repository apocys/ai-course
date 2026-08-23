#!/usr/bin/env python3
"""Download the newest generated image from an existing ChatGPT tab."""
import base64, importlib.util, os, sys

spec = importlib.util.spec_from_file_location(
    "cdp", os.path.expanduser("~/projects/cineparty/scripts/cdp-driver.py"))
cdp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cdp)

tab_id, out_path = sys.argv[1], sys.argv[2]
c = cdp.CDP(tab_id)
data = c.js("""
(async () => {
  const imgs = [...document.querySelectorAll("img")].filter(i =>
    (i.src.includes('oaiusercontent') || i.src.includes('backend-api/estuary/content')
     || i.src.startsWith('blob:')) && i.naturalWidth > 256);
  if (!imgs.length) return 'NO_IMG';
  const r = await fetch(imgs[imgs.length-1].src);
  const b = await r.blob();
  return await new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.readAsDataURL(b); });
})()""")
if not data or not str(data).startswith("data:"):
    print("FAILED:", str(data)[:100]); sys.exit(1)
os.makedirs(os.path.dirname(out_path), exist_ok=True)
with open(out_path, "wb") as f:
    f.write(base64.b64decode(data.split(",", 1)[1]))
print("saved", out_path, os.path.getsize(out_path), "bytes")
