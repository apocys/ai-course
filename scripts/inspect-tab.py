#!/usr/bin/env python3
"""Inspect a ChatGPT tab: images present, streaming state, tail of text."""
import importlib.util, os, sys

spec = importlib.util.spec_from_file_location(
    "cdp", os.path.expanduser("~/projects/cineparty/scripts/cdp-driver.py"))
cdp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cdp)

c = cdp.CDP(sys.argv[1])
print(c.js("""(() => {
  const imgs=[...document.querySelectorAll('img')].map(i=>({src:i.src.slice(0,100), w:i.naturalWidth}));
  const big=imgs.filter(i=>i.w>256);
  const stop=document.querySelector('button[aria-label*=top], button[data-testid=stop-button]');
  return JSON.stringify({streaming:!!stop, bigImgs:big, allImgCount:imgs.length,
    tail: document.body.innerText.slice(-900)}, null, 1);
})()"""))
