import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
from test_lot import ctx_for, page_of, B

def nouveau(db):
    db.profil.update({"motif": None, "etape": "criteres", "statut_compte": "en attente", "prenom": None, "nom": None, "programme": None, "campus_id": None,
                      "budget_max": None, "date_entree": None, "garantie": None, "dossier_lien": None, "metier_vise": None, "linkedin_url": None, "statut_recherche": "je recherche"})

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        D = {"width": 1440, "height": 900}
        # A. Parcours seul, métier non listé
        db = DB(); nouveau(db); ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        print("A bienvenue:", await page.inner_text("#compte h2"), "| stepper:", await page.eval_on_selector_all(".stepper li", "e=>e.map(x=>x.innerText.replace(/\\n/g,' '))"))
        await page.screenshot(path=_SHOTS + "/i-bienvenue.png", full_page=True)
        await page.click("label:has([value=parcours])")
        await page.fill("[name=prenom]", "Inès"); await page.fill("[name=nom]", "Martin"); await page.fill("[name=programme_type]", "PGE"); await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance")
        await page.select_option("[name=campus_id]", index=1)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(700)
        print("  étape suivante:", db.profil["etape"], db.profil["motif"], "|", await page.inner_text("#compte h2"), "| stepper:", await page.eval_on_selector_all(".stepper li", "e=>e.map(x=>x.innerText.replace(/\\n/g,' '))"))
        await page.select_option("[name=domaine]", "autre"); await page.fill("[name=metier_autre]", "Private equity"); await page.select_option("[name=annee_actuelle]", "M1"); await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/ines")
        print("  bouton:", await page.inner_text("#form-etape [type=submit]"))
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        txt = await page.inner_text("#compte")
        print("  fin:", db.profil["etape"], "|", [l for l in txt.split("\n") if l.strip()][:9])
        await page.screenshot(path=_SHOTS + "/i-parcours-pret.png", full_page=True)
        await page.goto(B + "parcours.html"); await page.wait_for_timeout(800)
        print("  parcours démo:", (await page.inner_text(".demo-bandeau")).replace("\n", " / ") if await page.locator(".demo-bandeau").count() else "AUCUN")
        await page.goto(B + "index.html"); await page.wait_for_timeout(800)
        print("  bandeau logements:", (await page.inner_text("#bandeau")).replace("\n", " / "))
        await page.click("#bandeau .btn"); await page.wait_for_timeout(900)
        print("  ajout logement ->", db.profil["motif"], db.profil["etape"], "|", await page.inner_text("#compte h2"))
        print("  erreurs:", errs); await ctx.close()

        # B. Logement, dossier plus tard
        db = DB(); nouveau(db); ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        await page.click("label:has([value=logement])")
        await page.fill("[name=prenom]", "Léo"); await page.fill("[name=nom]", "Durand"); await page.fill("[name=programme_type]", "PGE"); await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance"); await page.select_option("[name=campus_id]", index=1)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(700)
        await page.fill("[name=budget_max]", "800"); await page.fill("[name=date_entree]", "2027-02-01")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(700)
        print("B étape:", db.profil["etape"], "| plus tard:", await page.locator("[data-plus-tard]").count(), "| bouton:", await page.inner_text("#form-etape [type=submit]"))
        await page.click("[data-plus-tard]"); await page.wait_for_timeout(900)
        txt = await page.inner_text("#compte")
        print("  fin:", db.profil["etape"], "| jauge:", [l for l in txt.split("\n") if "Profil complété" in l], "| alerte dossier:", await page.locator(".alerte-dossier").count(), "| incitation:", await page.locator(".incitation").count())
        print("  carte profil:", (await page.inner_text("[data-profil-carte]")).replace("\n", " / "), "| liseré:", await page.evaluate("document.querySelector('[data-profil-carte]').classList.contains('is-alerte')"))
        await page.screenshot(path=_SHOTS + "/i-logement-attente.png", full_page=True)
        await page.click(".alerte-dossier [data-completer]"); await page.wait_for_timeout(700)
        print("  compléter dossier ->", db.profil["etape"], "|", await page.inner_text("#compte h2"))
        print("  erreurs:", errs); await ctx.close()

        # C. Validé sans dossier : alerte au moment de postuler ; ORS
        db = DB(); db.profil.update({"motif": "les deux", "dossier_lien": None})
        ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1300)
        print("C campus (ORS):", (await page.inner_text("[data-trajet-campus]")).replace("\n", " / "), "| appels ORS:", getattr(db, "ors_appels", 0))
        await page.fill("[data-trajet] [name=arrivee]", "Vieux-Port"); await page.keyboard.press("Escape"); await page.click("[data-trajet] [type=submit]"); await page.wait_for_timeout(600)
        print("  trajet perso:", (await page.inner_text(".trajet__res")).replace("\n", " / "))
        await page.click("[data-postuler]"); await page.wait_for_timeout(300)
        print("  alerte postuler:", await page.locator("dialog[open] .alerte-ligne").count())
        print("  erreurs:", errs); await ctx.close()
        db = DB(); db.ors = False; ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1300)
        print("  sans clé ORS (repli):", (await page.inner_text("[data-trajet-campus]")).replace("\n", " / "), "| erreurs:", errs); await ctx.close()

        # D. Admin
        db = DB(statut="en attente", etape="en attente", admin=True); db.profil.update({"motif": "parcours", "metier_vise": "Private equity"})
        ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1000)
        print("D tags à valider:", await page.eval_on_selector_all("#a-valider .tags-ligne .tag", "e=>e.map(x=>x.innerText)"), "| erreurs:", errs)
        await ctx.close()
        await b.close()
if __name__ == "__main__": asyncio.run(main())
