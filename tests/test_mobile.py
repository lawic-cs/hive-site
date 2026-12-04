import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
from test_lot import ctx_for, page_of, B
PAGES = [("index.html", False), ("index.html", True), ("logement.html?id=tnl-87474427", True), ("logement.html?id=tnl-87474427", False), ("compte.html", False), ("compte.html", True),
         ("proposer.html", False), ("cgu.html", False), ("parcours.html", True), ("explorer.html", True), ("admin.html", True), ("marche.html", True), ("investir.html", True)]
CHECK = """() => {
  const W = document.documentElement.clientWidth, out = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el);
    if (!r.width || cs.position === 'fixed' || el.closest('.leaflet-container') || el.closest('dialog:not([open])')) return;
    if (r.right > W + 1 || r.left < -1) {
      let p = el.parentElement, clipped = false;
      while (p) { const s = getComputedStyle(p); if (/(auto|scroll|hidden)/.test(s.overflowX)) { clipped = true; break; } p = p.parentElement; }
      if (!clipped) out.push((el.className && el.className.baseVal === undefined ? '.' + String(el.className).split(' ')[0] : el.tagName) + ' ' + Math.round(r.left) + '→' + Math.round(r.right));
    }
  });
  return { scrollW: document.documentElement.scrollWidth, W, debord: [...new Set(out)].slice(0, 8) };
}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        for w in (360, 390):
            vp = {"width": w, "height": 780}
            for url, logged in PAGES:
                db = DB(admin=("admin" in url or "marche" in url or "investir" in url))
                ctx = await ctx_for(b, db, vp, logged); page, errs = await page_of(ctx)
                await page.goto(B + url); await page.wait_for_timeout(1000)
                r = await page.evaluate(CHECK)
                flag = "OK " if r["scrollW"] <= r["W"] and not r["debord"] else "!! "
                print(flag, w, url, "connecté" if logged else "visiteur", r if flag == "!! " else "", errs if errs else "")
                if w == 390: await page.screenshot(path=f"{_SHOTS}/m-{url.split('.')[0].split('?')[0]}-{'c' if logged else 'v'}.png", full_page=True)
                await ctx.close()
        await b.close()
asyncio.run(main())
