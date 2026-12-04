import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from urllib.parse import urlparse, parse_qs
from playwright.async_api import async_playwright
from mock_supabase import DB, LOGS
B = ("file://" + _ROOT + "/")
PNG = open(_ROOT + "/assets/img/studio.png", "rb").read()
geo = []
H = {"Access-Control-Allow-Origin": "*"}

def adr(label, name, cp, ville, lon, lat, score):
    return {"type": "Feature", "geometry": {"type": "Point", "coordinates": [lon, lat]}, "properties": {"label": label, "name": name, "postcode": cp, "city": ville, "score": score, "_type": "address", "type": "housenumber"}}
def poi(nom, ville, cat, lon, lat, score):
    return {"type": "Feature", "geometry": {"type": "Point", "coordinates": [lon, lat]}, "properties": {"toponym": nom, "name": [nom], "city": [ville + " 1er Arrondissement", ville], "category": [cat], "score": score, "_type": "poi"}}

async def fake(route):
    u = route.request.url
    if "data.geopf.fr" in u:
        q = parse_qs(urlparse(u).query); geo.append(q)
        if "/reverse" in u:
            return await route.fulfill(status=200, content_type="application/json", headers=H, body=json.dumps({"features": [{"properties": {"citycode": "13201", "label": "x"}, "geometry": {"coordinates": [5.37, 43.3]}}]}))
        txt = q.get("q", [""])[0]
        if q.get("index") == ["poi"]:
            f = [poi("Gare Saint-Charles", "Marseille", "gare voyageurs", 5.3805, 43.3027, 0.86)] if "saint" in txt else []
        elif "citycode" in q:
            f = [adr("12 Rue de Rome 13001 Marseille", "12 Rue de Rome", "13001", "Marseille", 5.3790, 43.2950, 0.88),
                 adr("Rue de Rome 13006 Marseille", "Rue de Rome", "13006", "Marseille", 5.3800, 43.2900, 0.63)] if "rome" in txt or "ro" in txt else []
        else:
            f = [adr("12 Rue de Rome 75008 Paris", "12 Rue de Rome", "75008", "Paris", 2.32, 48.88, 0.7), adr("12 Rue de Rome 13001 Marseille", "12 Rue de Rome", "13001", "Marseille", 5.3790, 43.2950, 0.88)]
        return await route.fulfill(status=200, content_type="application/json", headers=H, body=json.dumps({"features": f}))
    if "nominatim" in u:
        return await route.fulfill(status=200, content_type="application/json", headers=H, body=json.dumps({"address": {"road": "Rue de la République", "house_number": "40"}}))
    return await route.fulfill(status=200, content_type="image/png", body=PNG)

async def contexte(b, db, vp, mobile=False):
    ctx = await b.new_context(viewport=vp, has_touch=mobile)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    await ctx.route("https://fonts.**/**", lambda r: r.abort())
    for pat in ("https://data.geopf.fr/**", "https://nominatim.openstreetmap.org/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://tile.openstreetmap.org/**"):
        await ctx.route(pat, fake)
    await ctx.add_init_script("localStorage.setItem('hive.auth', JSON.stringify(%s)); localStorage.setItem('hive.consentement','\"non\"');" % json.dumps(db.session()))
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        for nom, vp in (("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})):
            db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente"})
            ctx, page, errs = await contexte(b, db, vp, nom == "mobile")
            await page.goto(B + "logement.html?id=tnl-87474427"); await page.wait_for_timeout(1200)
            arr = page.locator("#trajet-arrivee")
            await arr.scroll_into_view_if_needed(); await arr.click(); await page.wait_for_timeout(150)
            print(nom, "| raccourcis au focus:", await page.eval_on_selector_all("#trajet-arrivee-liste [role=option] strong", "e=>e.map(x=>x.innerText)"))
            await arr.type("12 rue de ro", delay=30); await page.wait_for_timeout(700)
            opts = await page.eval_on_selector_all("#trajet-arrivee-liste [role=option]", "e=>e.map(x=>x.innerText.replace(/\\n/g,' — '))")
            print("  suggestions:", opts)
            print("  aria-expanded:", await arr.get_attribute("aria-expanded"), "| filtre ville:", [q.get("citycode") for q in geo if "citycode" in q][:1])
            await page.screenshot(path=f"{_SHOTS}/adresse-{nom}.png")
            await page.keyboard.press("ArrowDown"); await page.keyboard.press("ArrowDown"); await page.keyboard.press("ArrowUp")
            print("  option active:", await page.inner_text("#trajet-arrivee-liste .is-actif strong"))
            await page.keyboard.press("Enter"); await page.wait_for_timeout(600)
            print("  champ:", await arr.input_value(), "| liste fermée:", await page.locator("#trajet-arrivee-liste").is_hidden(), "| calcul auto:", await page.inner_text(".trajet__res strong"))
            await page.click("[data-trajet] label:has([value=velo])"); await page.wait_for_timeout(500)
            print("  changement de mode → recalcul:", await page.inner_text(".trajet__res strong"))
            # Départ : clic sur une suggestion (lieu)
            dep = page.locator("#trajet-depart")
            await dep.click(); await page.wait_for_timeout(150)
            print("  raccourcis départ:", await page.eval_on_selector_all("#trajet-depart-liste [role=option] strong", "e=>e.map(x=>x.innerText)"))
            await dep.fill(""); await dep.type("gare saint", delay=30); await page.wait_for_timeout(700)
            await page.click("#trajet-depart-liste [role=option] >> nth=0"); await page.wait_for_timeout(600)
            print("  départ choisi au clic:", await dep.input_value(), "| résultat:", await page.inner_text(".trajet__res strong"), "| marqueurs:", await page.locator(".osm-pin--trajet").count())
            # Aucun résultat
            await arr.fill(""); await arr.type("zzzz", delay=20); await page.wait_for_timeout(700)
            print("  sans résultat:", await page.inner_text("#trajet-arrivee-liste"))
            await page.keyboard.press("Escape")
            print("  Échap ferme:", await page.locator("#trajet-arrivee-liste").is_hidden(), "| erreurs:", errs)
            await ctx.close()

        # Mes candidatures : 5 puis Voir + / Voir −
        db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente"})
        ids = [l["id"] for l in LOGS]
        db.cands = [{"id": "c%d" % i, "user_id": db.profil["id"], "logement_id": ids[i % len(ids)], "type": "candidature", "statut": "envoyée", "created_at": "2026-11-%02dT10:00:00Z" % (20 + i)} for i in range(7)]
        for nom, vp in (("desktop", {"width": 1440, "height": 900}), ("mobile", {"width": 390, "height": 844})):
            ctx, page, errs = await contexte(b, db, vp, nom == "mobile")
            await page.goto(B + "compte.html"); await page.wait_for_timeout(1200)
            vis = lambda: page.locator("#mes-candidatures .cand:visible").count()
            print("COMPTE", nom, "| visibles:", await vis(), "/", await page.locator("#mes-candidatures .cand").count(), "| bouton:", await page.inner_text("[data-voir-plus]"))
            await page.click("[data-voir-plus]"); await page.wait_for_timeout(100)
            print("  déplié:", await vis(), "| bouton:", await page.inner_text("[data-voir-plus]"), "| aria:", await page.get_attribute("[data-voir-plus]", "aria-expanded"))
            await page.locator("#mes-candidatures").screenshot(path=f"{_SHOTS}/cands-{nom}.png")
            await page.click("[data-voir-plus]"); await page.wait_for_timeout(100)
            print("  replié:", await vis(), "| bouton:", await page.inner_text("[data-voir-plus]"), "| erreurs:", errs)
            await ctx.close()
        db.cands = db.cands[:3]
        ctx, page, errs = await contexte(b, db, {"width": 390, "height": 844}, True)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
        print("COMPTE 3 candidatures | bouton présent:", await page.locator("[data-voir-plus]").count(), "| visibles:", await page.locator("#mes-candidatures .cand:visible").count(), "| erreurs:", errs)
        await ctx.close()
        await b.close()
if __name__ == "__main__": asyncio.run(main())
