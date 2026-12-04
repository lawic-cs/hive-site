import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, json, sys, time
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp, logged):
    ctx = await b.new_context(viewport=vp)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    await ctx.route("https://fonts.**/**", lambda r: r.abort())
    await ctx.route("https://d36vnx92dgl2c5.cloudfront.net/**", lambda r: r.abort())
    await ctx.route("https://tile.openstreetmap.org/**", lambda r: r.fulfill(status=200, content_type="image/png", body=open(_ROOT + "/assets/vendor/leaflet/images/layers.png","rb").read()))
    if logged:
        await ctx.add_init_script("localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session()))
    return ctx

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        vp = {"width": 1440, "height": 900}
        # 1. Visiteur : aperçu
        db = DB(); ctx = await ctx_for(b, db, vp, False); page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(B + "index.html"); await page.wait_for_timeout(600)
        print("visiteur:", await page.locator("#liste .listing").count(), "cartes |", (await page.inner_text("#bandeau")).replace("\n", " | ")[:90], "| carte cachée:", await page.locator(".map-wrap").is_hidden())
        print("  carte 1:", (await page.inner_text("#liste .listing >> nth=0")).replace("\n", " | "))
        await page.screenshot(path=_SHOTS + "/mvp-visiteur.png", full_page=True)
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(500)
        print("  fiche visiteur:", (await page.inner_text("#fiche")).replace("\n", " | ")[:160])
        # inscription
        await page.goto(B + "compte.html"); await page.wait_for_timeout(500)
        db.profil.update({"etape": "criteres", "statut_compte": "en attente", "prenom": None, "budget_max": None, "motif": "les deux", "garantie": None, "metier_vise": None})
        await page.fill("#form-auth [name=email]", "camille@exemple.fr"); await page.fill("#form-auth [name=password]", "motdepasse123"); await page.check("#form-auth [name=rgpd]")
        await page.click("#form-auth [type=submit]"); await page.wait_for_timeout(700)
        print("  après inscription:", (await page.inner_text("#compte")).replace("\n", " | ")[:120])
        await page.screenshot(path=_SHOTS + "/mvp-criteres.png", full_page=True)
        await page.check("#form-etape [value='en veille']"); print("  améliorations visibles:", await page.is_visible("[data-ameliorations]"))
        await page.click("text=Moins cher"); await page.fill("#form-etape [name=budget_max]", "850"); await page.fill("#form-etape [name=date_entree]", "2027-01-05")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(500)
        print("  étape:", db.profil["etape"], db.profil["ameliorations"], db.profil["statut_recherche"])
        await page.select_option("#form-etape [name=garantie]", "Visale"); await page.check("#form-etape [name=premiere_location]")
        print("  aide première location:", await page.is_visible("[data-premiere]"))
        await page.fill("#form-etape [name=dossier_lien]", "https://dossierfacile.logement.gouv.fr/file/x"); await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(500)
        print("  étape:", db.profil["etape"], db.profil["garantie"], db.profil["premiere_location"])
        await page.select_option("#form-etape [name=domaine]", "ma"); await page.select_option("#form-etape [name=metier_vise]", "ma-mid"); await page.select_option("#form-etape [name=annee_actuelle]", "M1"); await page.fill("#form-etape [name=linkedin_url]", "https://exemple.com/x")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
        print("  erreur linkedin:", await page.inner_text("#etape-erreur"))
        await page.fill("#form-etape [name=linkedin_url]", "https://www.linkedin.com/in/camille"); await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(500)
        print("  étape:", db.profil["etape"], "|", (await page.inner_text("#compte")).replace("\n", " | ")[:140])
        await page.screenshot(path=_SHOTS + "/mvp-attente.png", full_page=True)
        await page.goto(B + "index.html"); await page.wait_for_timeout(500)
        print("  index en attente:", (await page.inner_text("#bandeau")).replace("\n", " | ")[:100], "| cartes", await page.locator("#liste .listing").count())
        print("  erreurs:", errs); await ctx.close()

        # 2. Élève validé
        for label, v in [("desk", vp), ("mob", {"width": 390, "height": 844})]:
            db = DB(statut="validé"); ctx = await ctx_for(b, db, v, True); page = await ctx.new_page(); errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            await page.goto(B + "index.html"); await page.wait_for_timeout(900)
            print(label, "validé:", await page.locator("#liste .listing").count(), "logements |", await page.inner_text("#nb-logements"), "| propositions:", await page.locator(".prop").count(), "| marqueurs:", await page.locator(".osm-pin").count(), "| filtres:", await page.locator("#filtres .chip").all_inner_texts())
            await page.screenshot(path=f"{_SHOTS}/mvp-{label}-index.png", full_page=True)
            if label == "desk":
                await page.click('#filtres [data-filter="budget"]'); print("  budget 900:", await page.locator("#liste .listing").count())
                await page.click('#filtres [data-filter="budget"]')
                await page.click('.prop [data-reponse="oui"]'); await page.wait_for_timeout(300)
                print("  après oui:", (await page.inner_text(".prop")).replace("\n", " | ")[:120], "| candidatures:", len(db.cands))
                await page.goto(B + "logement.html?id=tnl-87600671"); await page.wait_for_timeout(900)
                print("  fiche:", await page.title(), "| autour:", await page.locator(".around__item").count(), "| marqueurs:", await page.locator(".osm-pin").count())
                await page.click("[data-postuler]"); await page.fill("#form-demande [name=message]", "Stage chez X"); await page.click("#form-demande [type=submit]"); await page.wait_for_timeout(300)
                print("  postuler:", (await page.inner_text("dialog")).replace("\n", " | ")[:100], "| bouton:", await page.inner_text("#booking .btn--full >> nth=0"))
                await page.keyboard.press("Escape")
                if await page.locator("[data-visite]").count():
                    await page.click("[data-visite]"); await page.fill("#form-demande [name=disponibilites]", "Samedi"); await page.click("#form-demande [type=submit]"); await page.wait_for_timeout(300)
                    print("  visite:", json.loads([r for r in db.requests if r[0] == "POST" and "candidatures" in r[1]][-1][3]))
                await page.keyboard.press("Escape")
                await page.screenshot(path=_SHOTS + "/mvp-desk-fiche.png", full_page=True)
                await page.goto(B + "compte.html"); await page.wait_for_timeout(700)
                print("  mon espace:", (await page.inner_text("#compte")).replace("\n", " | ")[:200])
                await page.click('[data-statut="en veille"]'); await page.wait_for_timeout(200); print("  statut:", db.profil["statut_recherche"])
                await page.click('[data-edit="criteres"]'); await page.fill("#form-etape [name=budget_max]", "700"); await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(400)
                print("  budget modifié:", db.profil["budget_max"], db.profil["etape"])
                await page.screenshot(path=_SHOTS + "/mvp-desk-compte.png", full_page=True)
            else:
                await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(900)
                await page.screenshot(path=_SHOTS + "/mvp-mob-fiche.png", full_page=True)
            print(label, "erreurs:", errs); await ctx.close()

        # 3. Admin
        db = DB(statut="validé", admin=True); db.profil.update({"statut_compte": "en attente", "etape": "en attente"})
        ctx = await ctx_for(b, db, vp, True); page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        await page.goto(B + "admin.html"); await page.wait_for_timeout(800)
        print("admin:", (await page.inner_text("#admin")).replace("\n", " | ")[:220])
        await page.click("[data-valider]"); await page.wait_for_timeout(400); print("  validé:", db.profil["statut_compte"])
        await page.screenshot(path=_SHOTS + "/mvp-admin.png", full_page=True)
        await page.select_option("#form-prop [name=user_id]", db.profil["id"]); await page.select_option("#form-prop [name=logement_id]", "tnl-87474427")
        await page.click("#form-prop [type=submit]"); await page.wait_for_timeout(400); print("  propositions:", len(db.props))
        print("admin erreurs:", errs)
        await b.close()
asyncio.run(main())
