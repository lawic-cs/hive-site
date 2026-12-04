import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
import test_adresse as TA
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp=None):
    ctx = await b.new_context(viewport=vp or {"width": 1440, "height": 900})
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://www.clarity.ms/**"):
        await ctx.route(pat, lambda r: r.abort())
    await ctx.route("https://data.geopf.fr/**", TA.fake)
    await ctx.add_init_script("localStorage.setItem('hive.consentement','\"non\"'); localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session()))
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente", "metier_vise": "Analyste M&A · Mid Cap", "motif": "parcours", "annee_actuelle": "M1", "budget_max": None})
        ctx, page, errs = await ctx_for(b, db)

        # 1. Logements : zone par défaut = campus, 12 km
        await page.goto(B + "index.html"); await page.wait_for_selector("#zone-barre .zone-barre__texte", timeout=15000); await page.wait_for_timeout(600)
        print("ZONE:", await page.inner_text("#zone-barre .zone-barre__texte"), "|", await page.inner_text("#nb-logements"), "|", await page.inner_text(".plus-loin"))
        await page.click("[data-loin]"); await page.wait_for_timeout(200)
        print("  tout afficher:", await page.inner_text("#nb-logements"), "|", await page.inner_text(".plus-loin"))
        # 2. Modifier la zone : autre endroit, 3 km
        await page.click("[data-zone-modifier]"); await page.wait_for_timeout(200)
        print("  options:", await page.eval_on_selector_all("dialog[open] .zone-choix .choice", "e=>e.map(x=>x.innerText+(x.querySelector('input').disabled?' [désactivé]':''))"))
        await page.click("dialog[open] label:has-text('Un autre endroit')")
        await page.type("dialog[open] [name=zone_adresse]", "12 rue de ro", delay=20); await page.wait_for_timeout(600)
        await page.click("dialog[open] .adresse__liste [role=option] >> nth=0")
        await page.select_option("dialog[open] [name=zone_rayon_km]", "3")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(500)
        print("  profil:", db.profil.get("zone_type"), db.profil.get("zone_label"), db.profil.get("zone_rayon_km"))
        print("  après:", await page.inner_text("#zone-barre .zone-barre__texte"), "|", await page.inner_text("#nb-logements"), "| tags:", await page.eval_on_selector_all(".compat__tag", "e=>e.slice(0,4).map(x=>x.textContent)"))
        await page.screenshot(path=_SHOTS + "/zone-logements.png", full_page=True)

        # 3. Mon parcours : stage signé, puis recherche
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000)
        await page.click("[data-stage-open]"); await page.wait_for_timeout(100)
        await page.type("#stage [name=stage_lieu]", "12 rue de rome paris", delay=15); await page.wait_for_timeout(600)
        await page.click("#stage .adresse__liste [role=option] >> nth=0")
        await page.fill("#stage [name=entreprise]", "Cambon Partners"); await page.fill("#stage [name=poste]", "Analyste M&A")
        await page.fill("#stage [name=debut]", "2027-07-01"); await page.check("#stage [name=signe]")
        await page.click("#stage [type=submit]"); await page.wait_for_timeout(600)
        print("STAGE profil:", db.profil.get("stage_lieu"), db.profil.get("stage_debut"), db.profil.get("stage_entreprise"), "| élément:", [(e["periode"], e["titre"], e.get("structure")) for e in db.elements if e["categorie"] == "stage"])
        print("  encart:", (await page.inner_text("#stage")).replace("\n", " | "))
        print("  3 actions:", await page.eval_on_selector_all("#actions .action-carte__texte strong", "e=>e.map(x=>x.textContent)"))
        await page.select_option("#stage [name=rayon_stage]", "8"); await page.click("[data-stage-recherche]"); await page.wait_for_timeout(500)
        print("  recherche:", db.profil.get("zone_type"), db.profil.get("zone_rayon_km"), db.profil.get("motif"), db.profil.get("date_entree"), "|", (await page.inner_text("#stage .stage-recherche")))
        # 4. Rappel hebdo
        await page.check("[data-rappel]"); await page.wait_for_timeout(1800)
        print("RAPPEL:", db.profil.get("rappel_hebdo"), "| à faire:", [x["titre"] for x in (db.profil.get("parcours_a_faire") or [])][:4])
        await page.screenshot(path=_SHOTS + "/zone-parcours.png", full_page=True)
        # 5. Logements autour du stage
        await page.goto(B + "index.html"); await page.wait_for_selector("#zone-barre .zone-barre__texte", timeout=15000); await page.wait_for_timeout(600)
        print("LOGEMENTS stage:", await page.inner_text("#zone-barre .zone-barre__texte"), "|", await page.inner_text("#liste .empty"), "| plus loin (au-delà de 60 km, rien) :", await page.locator(".plus-loin").count(), "| erreurs:", errs)
        # 6. Critères : la zone dans le formulaire
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1200)
        await page.click('[data-edit="criteres"]'); await page.wait_for_timeout(200)
        print("CRITÈRES zone:", await page.eval_on_selector_all("#form-etape .zone-choix .choice", "e=>e.map(x=>(x.querySelector('input').checked?'[x] ':'')+x.innerText)"), "| rayon:", await page.input_value("#form-etape [name=zone_rayon_km]"))
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(500)
        print("  enregistré:", db.profil.get("zone_type"), db.profil.get("zone_rayon_km"), "| erreurs:", errs)
        # 7. Explorer
        await page.goto(B + "explorer.html"); await page.wait_for_selector("#resultats .result", timeout=15000)
        print("EXPLORER notes:", await page.locator(".rating").count(), "| exemples:", await page.locator("#resultats .tag:text-is('Exemple')").count(), "| note:", await page.inner_text("#catalogue-note"), "| erreurs:", errs)
        await ctx.close()

        # 8. Téléphone
        ctx, page, errs = await ctx_for(b, db, {"width": 360, "height": 780})
        for url in ("index.html", "parcours.html"):
            await page.goto(B + url); await page.wait_for_timeout(1500)
            over = await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
            print("MOBILE", url, "débordement:", over, "| erreurs:", errs)
        await page.screenshot(path=_SHOTS + "/zone-parcours-mobile.png", full_page=True)
        await ctx.close(); await b.close()

if __name__ == "__main__": asyncio.run(main())
