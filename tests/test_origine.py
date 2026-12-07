# Origine des inscriptions (07/12) : UTM gardés au premier contact, envoyés avec signUp, réponse « Comment as-tu connu Hive ? »,
# affichage dans l'Espace Hive. Attendu : BILAN origine : 9 OK, 0 KO
import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__))
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
from test_lot import ctx_for, page_of, B

res = []
def check(nom, cond, detail=""):
    res.append(bool(cond)); print(("✔ " if cond else "✘ ") + nom + ("" if cond else " · " + str(detail)))

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        D = {"width": 1440, "height": 900}

        # 1. Visiteur arrivé par une pub, puis inscription
        db = DB(); ctx = await ctx_for(b, db, D, False); page, errs = await page_of(ctx)
        await page.goto(B + "index.html?utm_source=meta&utm_medium=paid&utm_campaign=logement-kedge-janv27&utm_content=carte"); await page.wait_for_timeout(700)
        o = await page.evaluate("JSON.parse(localStorage.getItem('hive.origine') || 'null')")
        check("pub : premier contact gardé", o and o.get("utm_source") == "meta" and o.get("utm_campaign") == "logement-kedge-janv27" and o.get("page") == "index.html", o)
        await page.goto(B + "parcours.html?utm_source=linkedin&utm_campaign=autre"); await page.wait_for_timeout(500)
        o = await page.evaluate("JSON.parse(localStorage.getItem('hive.origine') || 'null')")
        check("second lien dans les 30 jours : premier contact conservé", o and o.get("utm_source") == "meta", o)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(800)
        await page.fill("#form-auth [name=email]", "nouvel@exemple.fr"); await page.fill("#form-auth [name=password]", "motdepasse-test-123")
        await page.check("#form-auth [name=rgpd]")
        await page.click("#form-auth [type=submit]"); await page.wait_for_timeout(900)
        sign = [json.loads(x[3] or "{}") for x in db.requests if x[1].startswith("/auth/v1/signup")]
        meta = (sign[0].get("data") or {}) if sign else {}
        check("signUp : origine envoyée dans les métadonnées", meta.get("utm_source") == "meta" and meta.get("utm_medium") == "paid" and meta.get("utm_content") == "carte" and meta.get("origine_page") == "index.html" and meta.get("origine_le"), meta)
        o = await page.evaluate("localStorage.getItem('hive.origine')")
        check("après l'inscription : origine effacée du navigateur", o in (None, "null"), o)
        check("pas d'erreur JS (visiteur)", not [e for e in errs if "console" not in e], errs)
        await ctx.close()

        # 2. Bienvenue : « Comment as-tu connu Hive ? »
        db = DB(); db.profil.update({"motif": None, "etape": "criteres", "statut_compte": "en attente", "prenom": None, "nom": None, "programme": None, "campus_id": None})
        ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        check("Bienvenue : question affichée", await page.locator("select[name=connu_par]").count() == 1)
        await page.click("label:has([value=parcours])")
        await page.fill("[name=prenom]", "Inès"); await page.fill("[name=nom]", "Martin"); await page.fill("[name=programme_type]", "PGE")
        await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance"); await page.select_option("[name=campus_id]", index=1)
        await page.select_option("[name=connu_par]", "Instagram")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        check("Bienvenue : réponse enregistrée", db.profil.get("connu_par") == "Instagram", db.profil.get("connu_par"))
        await ctx.close()

        # 3. Espace Hive : origine dans la fiche et section Sources
        db = DB(admin=True); db.profil.update({"utm_source": "meta", "utm_medium": "paid", "utm_campaign": "logement-kedge-janv27", "utm_content": "carte",
                                               "origine_page": "index.html", "origine_le": "2026-12-07T10:00:00Z", "connu_par": "Instagram"})
        ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1200)
        txt = await page.inner_text("body")
        check("Espace Hive : section Sources des inscriptions", "Sources des inscriptions" in txt and "meta · paid · logement-kedge-janv27" in txt, txt[:300])
        tout = await page.text_content("#eleves")  # fiche repliée dans <details>
        check("Espace Hive : fiche élève avec origine et réponse", "Arrivé·e par" in tout and "(carte) · arrivé·e sur index.html" in tout and "Connu par (déclaré)" in tout, tout[:300])
        await ctx.close()
        await b.close()
    ok = sum(res); print("BILAN origine : %d OK, %d KO" % (ok, len(res) - ok))

asyncio.run(main())
