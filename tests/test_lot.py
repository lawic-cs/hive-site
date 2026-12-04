import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
import mock_supabase
from mock_supabase import DB
import test_adresse as TA
B = ("file://" + _ROOT + "/")
PNG = open(_ROOT + "/assets/img/studio.png","rb").read()
async def fake(route):
    u = route.request.url
    h = {"Access-Control-Allow-Origin": "*"}
    if "nominatim" in u and "/search" in u: return await route.fulfill(status=200, content_type="application/json", headers=h, body=json.dumps([{"lat": "49.03", "lon": "2.07"}]))
    if "routing.openstreetmap.de" in u:
        d = 1500 if "bike" in u else 1080
        return await route.fulfill(status=200, content_type="application/json", headers=h, body=json.dumps({"routes": [{"duration": d, "distance": 9000}]}))
    return await route.fulfill(status=200, content_type="image/png", body=PNG)

async def ctx_for(b, db, vp, logged):
    ctx = await b.new_context(viewport=vp)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    await ctx.route("https://fonts.**/**", lambda r: r.abort())
    await ctx.route("https://data.geopf.fr/**", TA.fake)
    for pat in ("https://nominatim.openstreetmap.org/**", "https://routing.openstreetmap.de/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://tile.openstreetmap.org/**"):
        await ctx.route(pat, fake)
    init = "localStorage.setItem('hive.consentement','\"non\"');"
    if logged: init += "localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session())
    await ctx.add_init_script(init)
    return ctx

async def page_of(ctx):
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    page.on("console", lambda m: errs.append("console: " + m.text) if m.type == "error" and "Failed to load resource" not in m.text else None)
    return page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        D = {"width": 1440, "height": 900}
        # 1. Visiteur
        db = DB(); ctx = await ctx_for(b, db, D, False); page, errs = await page_of(ctx)
        await page.goto(B + "index.html"); await page.wait_for_timeout(800)
        print("VISITEUR carte profil:", (await page.inner_text("[data-profil-carte]")).replace("\n", " / "), "| eyebrow:", await page.inner_text(".page-head .eyebrow"))
        print("  nav:", await page.eval_on_selector_all(".sidebar nav a", "e=>e.map(a=>a.innerText.replace(/\\n/g,' ')+(a.classList.contains('is-soon')?' [grisé]':''))"))
        print("  autour sur Logements:", await page.locator("#autour-campus").count(), "| cta:", await page.locator(".proposer-cta").count())
        await page.click(".sidebar [data-bientot=marche]", force=True); await page.wait_for_timeout(300)
        print("  clic marché ->", await page.inner_text(".toast"), "| url:", page.url.split("/")[-1], "| clics base:", len(db.interets))
        await page.screenshot(path=_SHOTS + "/lot-visiteur.png")
        await page.goto(B + "marche.html"); await page.wait_for_timeout(700)
        print("  marche.html direct:", (await page.inner_text(".page")).replace("\n", " / ")[:110])
        await page.goto(B + "proposer.html"); await page.wait_for_timeout(500)
        await page.fill("[name=prenom]", "Jean"); await page.fill("[name=nom]", "Dupont"); await page.fill("[name=ville]", "Marseille")
        await page.check("[name=consentement]"); await page.click("#form-proposer [type=submit]"); await page.wait_for_timeout(200)
        print("  proposer sans téléphone -> envoyé ?", len(db.offres))
        await page.fill("[name=telephone]", "0600000000"); await page.click("#form-proposer [type=submit]"); await page.wait_for_timeout(400)
        print("  proposer envoyé:", (await page.inner_text("#proposer")).split("\n")[0], "| base:", db.offres[-1]["source"], db.offres[-1]["nom"])
        await page.screenshot(path=_SHOTS + "/lot-proposer.png", full_page=True)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(500)
        await page.click("[data-mode=connexion]"); await page.wait_for_timeout(100)
        print("  lien mot de passe oublié:", await page.locator("[data-oubli]").count())
        print("  erreurs:", errs); await ctx.close()

        # 2. Élève validé
        db = DB(); db.profil.update({"programme_type": "PGE", "annee_etude": "M1", "majeure": "Finance"}); ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "index.html"); await page.wait_for_timeout(1200)
        print("VALIDÉ carte profil:", (await page.inner_text("[data-profil-carte]")).replace("\n", " / "), "| eyebrow:", await page.inner_text(".page-head .eyebrow"))
        print("  ordre pertinence:", await page.eval_on_selector_all("#liste .listing__title", "e=>e.map(x=>x.innerText.slice(0,14))"))
        print("  compat 1re carte:", await page.eval_on_selector_all("#liste .listing >> nth=0", "e=>[...e[0].querySelectorAll('.compat__tag')].map(x=>x.innerText)"))
        await page.select_option("#tri", "trajet"); await page.wait_for_timeout(200)
        print("  ordre distance:", await page.eval_on_selector_all("#liste .listing__title", "e=>e.map(x=>x.innerText.slice(0,14))"))
        await page.screenshot(path=_SHOTS + "/lot-valide.png")
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1200)
        print("  fiche campus:", await page.inner_text("[data-trajet-campus]"))
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        print("  compte: départ", await page.locator("[data-depart]").count(), "| supprimer", await page.locator("[data-supprimer]").count(), "| récap campus:", "KEDGE" in await page.inner_text("#compte"))
        await page.goto(B + "mon-appartement.html"); await page.wait_for_timeout(900)
        print("  mon appartement:", (await page.inner_text(".page")).replace("\n", " / ")[:160])
        await page.click("[data-depart]"); await page.wait_for_timeout(200)
        await page.fill("#form-depart [name=dispo_le]", "2027-01-31"); await page.fill("#form-depart [name=ville]", "Marseille"); await page.fill("#form-depart [name=adresse]", "Rue de Rome, 6e")
        await page.check("#form-depart [name=consentement]"); await page.click("#form-depart [type=submit]"); await page.wait_for_timeout(400)
        print("  départ envoyé:", await page.inner_text("dialog[open] h2"), "| base:", db.offres[-1]["source"], db.offres[-1]["dispo_le"])
        await page.keyboard.press("Escape")
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        # critères : campus autre
        await page.click("[data-edit=infos]"); await page.wait_for_timeout(200)
        print("  options campus:", await page.eval_on_selector_all("[name=campus_id] option", "e=>e.map(o=>o.textContent)"))
        await page.select_option("[name=campus_id]", "autre"); await page.wait_for_timeout(100)
        print("  champs autre visibles:", await page.locator("[data-campus-autre]").is_visible())
        await page.fill("[name=campus_nom]", "ESSEC · Cergy"); await page.type("[name=campus_lieu]", "12 rue de rome", delay=15); await page.wait_for_timeout(600)
        await page.click("[data-campus-autre] .adresse__liste [role=option] >> nth=0"); await page.wait_for_timeout(100)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(700)
        print("  campus proposé:", db.campus[-1]["nom"], db.campus[-1]["statut"], "| profil.campus_id = nouveau:", db.profil["campus_id"] == db.campus[-1]["id"])
        print("  récap après:", [l for l in (await page.inner_text("#compte")).split("\n") if "ESSEC" in l][:1])
        # dossier : visale
        await page.click("[data-edit=dossier]"); await page.wait_for_timeout(200)
        print("  visa visible (Visale):", await page.locator("[data-visale]").is_visible())
        await page.select_option("[name=garantie]", "Garant familial"); await page.wait_for_timeout(100)
        print("  visa caché (garant):", await page.locator("[data-visale]").is_hidden())
        # suppression
        await page.click("[data-supprimer]"); await page.wait_for_timeout(200)
        await page.click("#form-suppr [type=submit]"); await page.wait_for_timeout(700)
        print("  après suppression:", (await page.inner_text("#compte")).split("\n")[0], "| statut:", db.profil["statut_compte"])
        await page.screenshot(path=_SHOTS + "/lot-supprime.png")
        print("  erreurs:", errs); await ctx.close()

        # 3. Admin
        db = DB(statut="en attente", etape="en attente", admin=True)
        db.offres.append({"id": "o1", "source": "proprietaire", "nom": "Mme Martin", "email": "m@x.fr", "telephone": None, "ville": "Marseille", "type": "T2", "statut": "nouveau", "created_at": "2026-11-30T09:00:00Z", "consentement": True})
        db.campus.append({"id": "c2", "nom": "ESSEC · Cergy", "lieu": "Cergy", "lat": None, "lon": None, "statut": "proposé", "propose_par": mock_supabase.UID, "created_at": "2026-11-30T09:00:00Z"})
        db.interets += [{"rubrique": "marche"}, {"rubrique": "marche"}, {"rubrique": "investir"}]
        ctx = await ctx_for(b, db, D, True); page, errs = await page_of(ctx)
        await page.goto(B + "marche.html"); await page.wait_for_timeout(800)
        print("ADMIN marche.html:", (await page.inner_text(".page h1")), "| nav grisée:", await page.locator(".sidebar .is-soon").count())
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1000)
        print("  compteurs:", await page.eval_on_selector_all(".stat-chip", "e=>e.map(x=>x.innerText.replace(/\\n/g,''))"))
        print("  sections:", await page.eval_on_selector_all("#admin h2", "e=>e.map(x=>x.innerText)"))
        await page.click("[data-valider]"); await page.wait_for_timeout(600)
        print("  toast validation:", await page.inner_text(".toast") if await page.locator(".toast").count() else "?", "| bouton mail restant:", await page.locator("[data-prevenu], a[href^='mailto:'][href*='valid']").count())
        await page.click("[data-campus-ok]"); await page.wait_for_timeout(600)
        print("  campus validé:", [c["statut"] for c in db.campus if c["id"] == "c2"], [c.get("lat") for c in db.campus if c["id"] == "c2"])
        await page.select_option("[data-statut-offre]", "en cours"); await page.wait_for_timeout(300)
        print("  offre statut:", db.offres[0]["statut"], "| intérêts:", (await page.inner_text("#admin > section:last-child")).replace("\n", " / "))
        await page.screenshot(path=_SHOTS + "/lot-admin.png", full_page=True)
        print("  erreurs:", errs); await ctx.close()
        await b.close()
if __name__ == "__main__": asyncio.run(main())
