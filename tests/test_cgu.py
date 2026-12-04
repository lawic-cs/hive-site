import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
import mock_supabase
from mock_supabase import DB
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp, logged):
    ctx = await b.new_context(viewport=vp)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    await ctx.route("https://fonts.**/**", lambda r: r.abort())
    await ctx.route("https://www.clarity.ms/**", lambda r: r.fulfill(status=200, content_type="text/javascript", body="window.__clarityCalls=[];"))
    if logged:
        await ctx.add_init_script("localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session()))
    return ctx

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        vp = {"width": 1440, "height": 900}
        db = DB(); ctx = await ctx_for(b, db, vp, False); page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(B + "compte.html"); await page.wait_for_timeout(600)
        print("case:", await page.inner_text("#form-auth .check-line"), "| lien:", await page.get_attribute("#form-auth .check-line a", "href"))
        print("bandeau clarity:", (await page.inner_text(".consent")).replace("\n"," | "), "| lien:", await page.get_attribute(".consent a", "href"))
        await page.screenshot(path=_SHOTS + "/inscription-cgu.png")
        # CGU
        await page.goto(B + "cgu.html"); await page.wait_for_timeout(500)
        print("cgu titres:", await page.eval_on_selector_all(".legal h2", "e=>e.map(x=>x.innerText)"), "| contact:", await page.inner_text("[data-contact]"))
        await page.click(".consent [data-consent=oui]"); await page.wait_for_timeout(300)
        print("choix après accepter:", await page.evaluate("localStorage.getItem('hive.consentement')"), "| clarity chargé:", await page.evaluate("!!window.clarity"))
        await page.click("[data-consent-reset]"); await page.wait_for_timeout(700)
        print("après changer mon choix:", await page.evaluate("localStorage.getItem('hive.consentement')"), "| bandeau revenu:", await page.locator(".consent").count())
        await page.screenshot(path=_SHOTS + "/cgu.png", full_page=True)
        print("erreurs:", errs); await ctx.close()
        # Formulaire : durée + métier « Autre »
        for etape, champ in (("criteres", "duree"), ("parcours", "metier_vise")):
            db = DB(); db.profil.update({"etape": etape, "statut_compte": "en attente", "metier_vise": None, "motif": "les deux"})
            ctx = await ctx_for(b, db, vp, True); page = await ctx.new_page(); errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            await page.goto(B + "compte.html"); await page.wait_for_timeout(700)
            if etape == "criteres":
                print("options durée:", await page.eval_on_selector_all("[name=duree] option", "e=>e.map(x=>x.textContent)"), "| valeur:", await page.input_value("[name=duree]"))
            else:
                print("label:", await page.inner_text("label.field-l:has([name=metier_vise])"))
                print("champ autre caché:", await page.locator("[data-metier-autre]").is_hidden())
                await page.select_option("[name=domaine]", "autre"); await page.wait_for_timeout(100)
                print("après Autre -> visible:", await page.locator("[data-metier-autre]").is_visible(), "| requis:", await page.evaluate("document.querySelector('[name=metier_autre]').required"))
                print("  textes:", (await page.inner_text("[data-metier-autre]")).replace("\n"," | "))
                await page.screenshot(path=_SHOTS + "/metier-autre.png", full_page=True)
                await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/test"); await page.select_option("[name=annee_actuelle]", "M1")
                await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
                print("envoi sans métier bloqué:", db.profil.get("etape"), "| validité:", await page.evaluate("document.querySelector('[name=metier_autre]').validity.valueMissing"))
                await page.fill("[name=metier_autre]", "Private equity")
                await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(700)
                print("enregistré:", db.profil.get("metier_vise"), "|", db.profil.get("etape"))
                # retour en édition : valeur libre pré-remplie
                db.profil.update({"etape": "parcours"}); await page.goto(B + "compte.html"); await page.wait_for_timeout(700)
                print("réouverture:", await page.input_value("[name=domaine]"), "/", await page.input_value("[name=metier_autre]"), "| visible:", await page.locator("[data-metier-autre]").is_visible())
                await page.select_option("[name=domaine]", "ma"); await page.wait_for_timeout(100)
                print("repasse M&A -> caché:", await page.locator("[data-metier-autre]").is_hidden(), "| requis:", await page.evaluate("document.querySelector('[name=metier_autre]').required"))
            print("erreurs:", errs); await ctx.close()
        await b.close()
asyncio.run(main())
