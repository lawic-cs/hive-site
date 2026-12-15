"""Recherche de logement (15/12) : dates passées refusées, zone du stage d'abord, bandeau « quand chercher »."""
import asyncio, sys, os, datetime
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from playwright.async_api import async_playwright
from mock_supabase import DB
import test_zone as TZ
OK = KO = 0
def verif(nom, cond, detail=""):
    global OK, KO
    if cond: OK += 1; print("✔", nom)
    else: KO += 1; print("✘", nom, detail)
def jour(n): return (datetime.date.today() + datetime.timedelta(days=n)).isoformat()

async def dates_passees(b):
    db = DB(admin=True); db.profil.update({"motif": "logement"})  # Mon appartement : fermé aux élèves depuis le 04/12, ouvert à l'admin
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "mon-appartement.html"); await page.wait_for_selector("[data-depart]", timeout=15000)
    await page.click("[data-depart]"); await page.wait_for_selector('input[name="dispo_le"]')
    f = 'dialog form'
    await page.fill('input[name="dispo_le"]', jour(-3))
    await page.evaluate("f => { const x = document.querySelector(f); x.querySelectorAll('[required]').forEach(i => { if (i.type === 'checkbox') i.checked = true; else if (!i.value) i.value = i.tagName === 'SELECT' ? (i.options[1] || {}).value : 'Lyon'; }); x.requestSubmit(); }", f)
    await page.wait_for_timeout(300)
    msg = await page.eval_on_selector('input[name="dispo_le"]', "i => i.validationMessage")
    verif("départ à une date passée : refusé avec un message clair", "déjà passée" in msg and not db.offres, (msg, len(db.offres)))
    verif("champ date : min = aujourd'hui", await page.get_attribute('input[name="dispo_le"]', "min") == jour(0))
    verif("aucune erreur", not errs, errs); await ctx.close()

async def zone_stage(b):
    for cas, debut, attendu in [("stage à venir", jour(40), "ton lieu de stage · Lyon"), ("stage commencé", jour(-10), "KEDGE")]:
        db = DB(); db.profil.update({"motif": "logement", "zone_type": "stage", "stage_lieu": "Lyon", "stage_lat": 45.764, "stage_lon": 4.8357, "stage_debut": debut, "date_entree": jour(40)})
        ctx, page, errs = await TZ.ctx_for(b, db)
        await page.goto(TZ.B + "index.html"); await page.wait_for_selector(".zone-barre__texte", timeout=15000)
        t = await page.inner_text(".zone-barre__texte")
        verif("zone, " + cas + " : « " + attendu + " »", "Recherche autour de" in t and attendu in t, t)
        verif("zone, " + cas + " : aucune erreur", not errs, errs); await ctx.close()
    # Signer un stage depuis Mon parcours : la recherche passe autour du stage, entrée = début du stage
    db = DB(); db.profil.update({"motif": "les deux", "zone_type": "campus", "annee_actuelle": "M1"})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "parcours.html"); await page.wait_for_selector("[data-stage-open]", timeout=15000, state="attached")
    await page.evaluate("document.querySelector('[data-stage-open]').click()")
    await page.wait_for_selector("#stage-form")
    await page.evaluate("""d => { const f = document.getElementById('stage-form'); const i = f.stage_lieu; i.value = 'Lyon'; i.dataset.lat = '45.764'; i.dataset.lon = '4.8357';
        f.debut.value = d; f.signe.checked = true; f.requestSubmit(); }""", jour(60))
    await page.wait_for_timeout(800)
    verif("stage signé : zone « stage » et date d'entrée = début du stage", db.profil.get("zone_type") == "stage" and db.profil.get("date_entree") == jour(60), (db.profil.get("zone_type"), db.profil.get("date_entree")))
    verif("stage signé : aucune erreur", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=TZ._CHROME, args=["--no-sandbox"])
        await dates_passees(b)
        await zone_stage(b)
        print("BILAN recherche : %d OK, %d KO" % (OK, KO))
asyncio.run(main())
