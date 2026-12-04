import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB, UID
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, init_extra=""):
    ctx = await b.new_context(viewport={"width": 1440, "height": 900})
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://www.clarity.ms/**", "https://data.geopf.fr/**"):
        await ctx.route(pat, lambda r: r.abort())
    await ctx.add_init_script("localStorage.setItem('hive.consentement','\"non\"'); localStorage.setItem('hive.auth', JSON.stringify(%s));%s" % (json.dumps(db.session()), init_extra))
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        # 1. Élève : choix d'option et plan Explorer enregistrés dans le profil ; anciens choix du navigateur repris
        db = DB(statut="validé")
        db.profil.update({"metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": "M1", "motif": "parcours", "parcours_choix": None, "explorer_plan": None})
        ancien = "localStorage.setItem('hive.parcours.choix', JSON.stringify({ma: {p2: 2}})); localStorage.setItem('hive.plan', JSON.stringify(['lbo']));"
        ctx, page, errs = await ctx_for(b, db, ancien)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000); await page.wait_for_timeout(500)
        print("REPRISE choix:", db.profil.get("parcours_choix"))
        await page.click('[data-periode="C1"]'); await page.wait_for_timeout(100)
        await page.click('#options-contenu [data-choix="0"]'); await page.wait_for_timeout(400)
        print("CHOIX profil:", db.profil.get("parcours_choix"))
        await page.click("[data-retour-periode]"); await page.wait_for_timeout(100)
        print("RETOUR dialogue:", (await page.inner_text("dialog[open]")).replace("\n", " | ")[:260], "| radios:", await page.locator("dialog[open] [type=radio]").count())
        await page.fill("dialog[open] [name=message]", "Pas trouvé de stage pour juillet, je vise septembre")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        print("  signal:", db.signaux[-1]["type"], db.signaux[-1]["element"], "|", db.signaux[-1]["message"], "| tag:", await page.locator(".tag--retour").all_inner_texts())
        await page.goto(B + "explorer.html"); await page.wait_for_selector("#resultats .result", timeout=15000); await page.wait_for_timeout(300)
        print("PLAN repris:", db.profil.get("explorer_plan"))
        await page.click("#resultats [data-plan] >> nth=1"); await page.wait_for_timeout(400)
        print("PLAN profil:", db.profil.get("explorer_plan"), "| erreurs:", errs)
        # autre appareil : rien dans le navigateur, le choix revient du profil
        await ctx.close()
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000); await page.wait_for_timeout(300)
        print("AUTRE APPAREIL C1:", await page.inner_text('[data-periode="C1"] .brick__level'), "| C2:", await page.inner_text('[data-periode="C2"] .brick__level'), "| erreurs:", errs)
        await page.wait_for_timeout(1500)
        await ctx.close()

        # 2. Admin : bloc Parcours dans la fiche élève
        db.admin = True
        db.elements = [
            {"id": "e1", "user_id": UID, "periode": "L3", "categorie": "stage", "sous_type": "Stage", "titre": "Audit financier", "structure": "Cabinet Y · Marseille", "detail": "Revue de comptes", "created_at": "2026-11-01T10:00:00Z"},
            {"id": "e2", "user_id": UID, "periode": "M1", "categorie": "networking", "sous_type": "Événement", "titre": "Afterwork M&A", "structure": "KEDGE", "personnes": 4, "created_at": "2026-11-02T10:00:00Z"},
            {"id": "e3", "user_id": UID, "periode": "M1", "categorie": "savoir", "titre": "Modélisation LBO", "statut": "maitrise", "created_at": "2026-11-03T10:00:00Z"},
        ]
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "admin.html"); await page.wait_for_selector("#eleves", timeout=15000); await page.wait_for_timeout(500)
        await page.click("#eleves details.eleve summary"); await page.wait_for_timeout(200)
        print("ADMIN parcours:", (await page.inner_text("#eleves .admin-parcours")).replace("\n", " | "))
        print("  chips:", await page.inner_text(".stat-chips"))
        await page.locator("#eleves .admin-parcours").screenshot(path=_SHOTS + "/admin-parcours.png")
        await ctx.close()

        # 3. Métiers à trier : rattacher une saisie libre
        db.profil.update({"metier_vise": "Gestionnaire de patrimoine", "metier_autre": None})
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "admin.html"); await page.wait_for_selector("#metiers", timeout=15000); await page.wait_for_timeout(500)
        print("TRI:", (await page.inner_text("#metiers")).replace("\n", " | ")[:300])
        await page.select_option('[data-rattacher-poste="0"]', "audit-b4"); await page.click('[data-rattacher="0"]'); await page.wait_for_timeout(600)
        print("  après:", db.profil.get("metier_vise"), "| saisi:", db.profil.get("metier_autre"), "|", (await page.inner_text("#metiers")).replace("\n", " | ")[:160])
        print("  fiche:", "Saisi à l'inscription" in await page.evaluate("document.body.textContent"), "| erreurs:", errs)
        await ctx.close(); await b.close()

if __name__ == "__main__": asyncio.run(main())
