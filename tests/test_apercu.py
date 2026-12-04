import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp, auth=False, extra=""):
    ctx = await b.new_context(viewport=vp)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://www.clarity.ms/**", "https://data.geopf.fr/**", "https://d36vnx92dgl2c5.cloudfront.net/**"):
        await ctx.route(pat, lambda r: r.abort())
    init = "localStorage.setItem('hive.consentement','\"non\"');" + extra
    if auth: init += "localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session())
    await ctx.add_init_script(init)
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        db = DB(logged=False)
        ctx, page, errs = await ctx_for(b, db, {"width": 1440, "height": 900})
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#apercu-jauge .apercu__invite", timeout=20000); await page.select_option("#apercu-ecole", "KEDGE"); await page.wait_for_selector("#apercu-jauge .jauge-avis", timeout=5000); await page.wait_for_timeout(400)
        print("ÉCOLE:", await page.eval_on_selector("#apercu-ecole", "e=>e.value"), "| POSTE:", await page.eval_on_selector("#apercu-poste", "e=>e.value"), "| ANNÉE:", await page.eval_on_selector("#apercu-annee", "e=>e.value"))
        print("  jauge:", (await page.inner_text("#apercu-jauge")).replace("\n", " | "))
        print("  statut:", await page.inner_text("#apercu-statut"))
        print("  étape:", (await page.inner_text("#apercu-etape")).replace("\n", " | "))
        print("  flou inert:", await page.eval_on_selector("#parcours-complet", "e=>e.inert"), "| CTA:", (await page.inner_text(".flou-cta h2")), "| bouton traj caché:", await page.eval_on_selector("[data-traj-open]", "e=>e.hidden"), "| bandeau:", await page.locator("#bandeau-parcours:visible").count())
        await page.screenshot(path=_SHOTS + "/apercu-desktop.png")
        # HEC, Large Cap, L3
        await page.select_option("#apercu-ecole", "HEC"); await page.select_option("#apercu-poste", "ma-large"); await page.select_option("#apercu-annee", "L3"); await page.wait_for_timeout(300)
        print("HEC Large Cap L3:", (await page.inner_text("#apercu-jauge .jauge-avis__haut")).replace("\n", " "), "|", await page.inner_text("#apercu-statut"))
        await page.select_option("#apercu-ecole", "autre"); await page.select_option("#apercu-poste", "brand"); await page.select_option("#apercu-annee", "M1"); await page.wait_for_timeout(300)
        print("Autre école, Brand Manager, M1:", (await page.inner_text("#apercu-jauge .jauge-avis__haut")).replace("\n", " "), "|", await page.inner_text("#apercu-statut"), "|", await page.inner_text("#apercu-etape strong"))
        await page.select_option("#apercu-ecole", "KEDGE"); await page.select_option("#apercu-poste", "ma-mid"); await page.select_option("#apercu-annee", "M1"); await page.wait_for_timeout(300)
        print("  stockage:", await page.evaluate("localStorage.getItem('hive.parcours.apercu')"))
        # clic sur le flou : rien ne se passe
        try:
            await page.click("#annees", timeout=1500); print("  clic flou: possible ?!")
        except Exception: print("  clic flou: bloqué")
        print("  erreurs:", errs)
        # Création de compte depuis l'aperçu
        await page.click("[data-cta-apercu]"); await page.wait_for_selector("#form-auth", timeout=10000)
        print("COMPTE mode:", await page.eval_on_selector('[data-mode="inscription"]', "e=>e.getAttribute('aria-pressed')"))
        await page.goto(B + "explorer.html"); await page.wait_for_timeout(300)
        await page.goto(B + "compte.html#connexion"); await page.wait_for_selector("#form-auth", timeout=10000)
        print("  #connexion:", await page.eval_on_selector('[data-mode="connexion"]', "e=>e.getAttribute('aria-pressed')"))
        apercu = await page.evaluate("localStorage.getItem('hive.parcours.apercu')")
        await ctx.close()
        # Après inscription : étape Bienvenue puis parcours préremplis
        db2 = DB(statut="en attente", etape="bienvenue")
        db2.profil.update({"motif": None, "metier_vise": None, "annee_actuelle": None, "prenom": None})
        ctx, page, errs = await ctx_for(b, db2, {"width": 1440, "height": 900}, auth=True, extra="localStorage.setItem('hive.parcours.apercu', %s);" % json.dumps(apercu))
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1500)
        print("BIENVENUE motif coché:", await page.evaluate("(document.querySelector('[name=motif]:checked')||{}).value"))
        db2.profil.update({"motif": "parcours", "prenom": "Camille", "etape": "parcours"})
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1500)
        if await page.locator("#form-etape [name=domaine]").count():
            print("PARCOURS prérempli:", await page.input_value("#form-etape [name=domaine]"), await page.input_value("#form-etape [name=metier_vise]"), await page.input_value("#form-etape [name=annee_actuelle]"))
        else:
            print("PARCOURS: étape non affichée ->", (await page.inner_text("main"))[:200].replace("\n", " | "))
        print("  erreurs:", errs)
        await ctx.close()
        # Téléphone
        ctx, page, errs = await ctx_for(b, DB(logged=False), {"width": 360, "height": 780})
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#apercu-jauge .apercu__invite", timeout=20000); await page.select_option("#apercu-ecole", "KEDGE"); await page.wait_for_selector("#apercu-jauge .jauge-avis", timeout=5000); await page.wait_for_timeout(400)
        print("MOBILE débordement:", await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth"), "| erreurs:", errs)
        await page.screenshot(path=_SHOTS + "/apercu-mobile.png", full_page=True)
        await ctx.close(); await b.close()

if __name__ == "__main__": asyncio.run(main())
