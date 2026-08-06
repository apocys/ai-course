#!/usr/bin/env python3
"""Check that the CDP-controlled Chrome is logged into chatgpt.com."""
import importlib.util, json, os, sys, time, urllib.request

CDP_DRIVER = os.path.expanduser("~/projects/cineparty/scripts/cdp-driver.py")
spec = importlib.util.spec_from_file_location("cdp", CDP_DRIVER)
cdp = importlib.util.module_from_spec(spec)
spec.loader.exec_module(cdp)

req = urllib.request.Request("http://localhost:9222/json/new?https://chatgpt.com/", method="PUT")
tab = json.load(urllib.request.urlopen(req))
time.sleep(12)
c = cdp.CDP(tab["id"])
info = c.js("""(() => {
  const ed = document.querySelector('#prompt-textarea, [contenteditable=true]');
  const t = document.body.innerText.slice(0, 400);
  return JSON.stringify({url: location.href, composer: !!ed, title: document.title, text: t});
})()""")
print(info)
with open("/tmp/chatgpt_tab.txt", "w") as f:
    f.write(tab["id"])
