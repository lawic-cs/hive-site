"""Fiche logement (15/12) : « Autour du logement » mesure la distance à la zone de recherche choisie, pas toujours au campus."""
import asyncio, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from mock_supabase import DB
import test_zone as TZ
OK = KO = 0
def verif(nom, cond, detail=""):
    global OK, KO
    if cond: OK += 1; print("✔", nom)
    else: KO += 1; print("✘", nom, detail)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=TZ._CHROME, args=["--no-sandbox"])
        for cas, zone, attendu in [
            ("campus", {"zone_type": "campus", "zone_lat": None, "zone_lon": None, "zone_label": None}, "KEDGE"),
            ("autre endroit", {"zone_type": "autre", "zone_lat": 48.8566, "zone_lon": 2.3522, "zone_label": "Kedge Business School Paris, Paris"}, "Kedge Business School Paris"),
        ]:
            db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente", "motif": "logement"}); db.profil.update(zone)
            ctx, page, errs = await TZ.ctx_for(b, db)
            import mock_supabase as M
            await page.goto(TZ.B + "logement.html?id=" + M.LOGS[0]["id"]); await page.wait_for_selector("[data-trajet-campus] strong", timeout=15000)
            nom = await page.inner_text("[data-trajet-campus] strong")
            verif("fiche, zone " + cas + " : distance à « " + attendu + " »", attendu in nom, nom)
            verif("fiche, zone " + cas + " : aucune erreur", not errs, errs)
            await ctx.close()
        print("BILAN fiche zone : %d OK, %d KO" % (OK, KO))
asyncio.run(main())
