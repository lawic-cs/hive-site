import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
B = ("file://" + _ROOT + "/")
PNG = open(_ROOT + "/assets/img/studio.png","rb").read()
FAKE_SR = """window.SpeechRecognition = window.webkitSpeechRecognition = function () { var s=this; (window.__recs=window.__recs||[]).push(s);
  this.start=function(){setTimeout(function(){s.onresult&&s.onresult({results:[[{transcript:"je suis en stage à La Joliette"}]]});},30);};
  this.stop=function(){setTimeout(function(){s.onend&&s.onend();},10);}; };"""
calls = []
async def fake(route):
    u = route.request.url; calls.append(u.split("?")[0])
    if "nominatim" in u and "/search" in u:
        return await route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps([{"lat":"43.3050","lon":"5.3660"}]))
    if "nominatim" in u and "/reverse" in u:
        return await route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps({"address":{"road":"Rue de la République","house_number":"40"}}))
    if "routing.openstreetmap.de" in u:
        return await route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin":"*"}, body=json.dumps({"routes":[{"duration":1140,"distance":1480,"geometry":{"type":"LineString","coordinates":[[5.37402,43.29926],[5.37,43.302],[5.366,43.305]]}}]}))
    return await route.fulfill(status=200, content_type="image/png", body=PNG)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        for nom, vp in (("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})):
            db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente"})
            ctx = await b.new_context(viewport=vp, has_touch=(nom=="mobile"))
            await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
            await ctx.route("https://fonts.**/**", lambda r: r.abort())
            for pat in ("https://nominatim.openstreetmap.org/**", "https://routing.openstreetmap.de/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://tile.openstreetmap.org/**"):
                await ctx.route(pat, fake)
            await ctx.add_init_script("localStorage.setItem('hive.auth', JSON.stringify(%s)); localStorage.setItem('hive.consentement','\"non\"');" % json.dumps(db.session()))
            await ctx.add_init_script(FAKE_SR)
            page = await ctx.new_page(); errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            await page.goto(B + "logement.html?id=tnl-87474427"); await page.wait_for_timeout(1200)
            print(nom, "| visite:", await page.locator("[data-visite]").count(), "| postuler:", await page.locator("[data-postuler]").count(), "| bouton photos:", await page.inner_text(".photos-btn"))
            # Lightbox
            await page.click(".gallery img >> nth=0"); await page.wait_for_timeout(200)
            print("  lightbox ouverte:", await page.evaluate("document.querySelector('.lightbox').open"), "|", await page.inner_text(".lightbox__compte"))
            await page.keyboard.press("ArrowRight"); await page.keyboard.press("ArrowRight")
            print("  après 2 flèches:", await page.inner_text(".lightbox__compte"))
            await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft"); await page.keyboard.press("ArrowLeft")
            print("  boucle arrière:", await page.inner_text(".lightbox__compte"))
            await page.screenshot(path=f"{_SHOTS}/lightbox-{nom}.png")
            await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
            print("  Échap ferme:", not await page.evaluate("document.querySelector('.lightbox').open"))
            await page.click(".photos-btn"); await page.wait_for_timeout(100)
            print("  bouton 'Voir les photos' ->", await page.inner_text(".lightbox__compte")); await page.click("[data-lb-fermer]")
            # Trajet perso
            await page.locator("[data-trajet]").scroll_into_view_if_needed()
            await page.fill("[data-trajet] [name=arrivee]", "12 rue de Rome")
            await page.wait_for_timeout(400); await page.keyboard.press("Escape")
            await page.click("[data-trajet] [type=submit]"); await page.wait_for_timeout(500)
            print("  trajet:", await page.inner_text(".trajet__res"), "| ligne:", await page.locator(".leaflet-overlay-pane path").count())
            await page.click("[data-trajet] label:has([value=velo])"); await page.click("[data-trajet] [type=submit]"); await page.wait_for_timeout(400)
            print("  vélo:", (await page.inner_text(".trajet__res"))[:40], "| routeur:", ([c.split("/")[-1] for c in calls if "routing" in c or "itineraire" in c] or ["?"])[-1])
            # clic carte -> départ
            await page.focus("[data-trajet] [name=depart]")
            box = await page.locator("#carte-fiche").bounding_box()
            await page.mouse.click(box["x"] + box["width"]*0.3, box["y"] + box["height"]*0.4); await page.wait_for_timeout(400)
            print("  clic carte départ:", await page.input_value("[data-trajet] [name=depart]"), "| marqueurs trajet:", await page.locator(".osm-pin--trajet").count())
            await page.click("[data-trajet] [type=submit]"); await page.wait_for_timeout(400)
            print("  recalcul:", (await page.inner_text(".trajet__res"))[:30])
            await page.locator("[data-trajet]").screenshot(path=f"{_SHOTS}/trajet-{nom}.png")
            await page.locator("section:has(#carte-fiche)").screenshot(path=f"{_SHOTS}/autour-{nom}.png")
            # Dictée dans Postuler
            await page.click("[data-postuler]"); await page.wait_for_timeout(200)
            print("  dictée dans Postuler:", await page.locator("#form-demande [data-dictee]").is_visible())
            await page.click("#form-demande [data-dictee]"); await page.wait_for_timeout(100); await page.click("#form-demande [data-dictee]"); await page.wait_for_timeout(100)
            print("  message dicté:", await page.input_value("#form-demande [name=message]"))
            await page.screenshot(path=f"{_SHOTS}/postuler-{nom}.png")
            print("  erreurs:", errs); await ctx.close()
        await b.close()
asyncio.run(main())
