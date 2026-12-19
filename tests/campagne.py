import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
"""Campagne de tests utilisateurs Hive : logement et parcours, tous profils (site local + faux Supabase)."""
import asyncio, sys, json, re, os, traceback
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB, UID, LOGS
import test_adresse as TA

B = ("file://" + _ROOT + "/")
SHOTS = _os.path.join(_SHOTS, "campagne")
os.makedirs(SHOTS, exist_ok=True)
D = {"width": 1440, "height": 900}
MOB = {"width": 360, "height": 780}

class Rapport:
    def __init__(self): self.rows = []
    def add(self, statut, profil, cas, detail=""):
        self.rows.append({"statut": statut, "profil": profil, "cas": cas, "detail": str(detail)[:400]})
        print(("✔" if statut == "OK" else "✘" if statut == "KO" else "•"), profil, "|", cas, "|", str(detail)[:220], flush=True)
    def check(self, profil, cas, cond, detail=""): self.add("OK" if cond else "KO", profil, cas, detail)
    def note(self, profil, cas, detail): self.add("NOTE", profil, cas, detail)
R = Rapport()

async def ctx_for(b, db, vp=D, logged=True, extra=""):
    ctx = await b.new_context(viewport=vp)
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://www.clarity.ms/**", "https://d36vnx92dgl2c5.cloudfront.net/**"):
        await ctx.route(pat, lambda r: r.abort())
    await ctx.route("https://data.geopf.fr/**", TA.fake)
    init = "localStorage.setItem('hive.consentement','\"non\"');" + extra
    if logged: init += "localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session())
    await ctx.add_init_script(init)
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append("JS: " + str(e)[:200]))
    page.on("console", lambda m: errs.append("console: " + m.text[:200]) if m.type == "error" and "Failed to load resource" not in m.text and "ERR_" not in m.text else None)
    return ctx, page, errs

async def etape(profil, cas, coro):
    try:
        await coro
    except Exception as e:
        R.add("KO", profil, cas, "exception : " + str(e).split("\n")[0][:300])

async def txt(page, sel):
    return (await page.inner_text(sel)).replace("\n", " | ") if await page.locator(sel).count() else ""

async def debord(page):
    return await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")

def non_geres(db):
    return [r for r in db.requests if r[0] in ("GET", "POST", "PATCH", "DELETE") and r[1].startswith("/rest/") and not any(t in r[1] for t in
            ("campus", "logements", "interets", "parcours_elements", "signalements", "profils", "propositions", "candidatures", "rpc/"))]

def fin(profil, errs, db=None):
    R.check(profil, "aucune erreur JavaScript", not errs, errs[:3])
    if db is not None:
        R.check(profil, "aucune écriture refusée par les droits de la base", not getattr(db, "refus", []), getattr(db, "refus", []))
        ng = non_geres(db)
        if ng: R.note(profil, "appels base non simulés", sorted({r[0] + " " + r[1] for r in ng}))

def nouveau(db):
    db.profil.update({"motif": None, "etape": "criteres", "statut_compte": "en attente", "prenom": None, "nom": None, "programme": None, "campus_id": None,
                      "budget_max": None, "date_entree": None, "garantie": None, "dossier_lien": None, "metier_vise": None, "linkedin_url": None,
                      "annee_actuelle": None, "statut_recherche": "je recherche"})

# =====================================================================================  LOGEMENT
async def immo_visiteur(b):
    P = "Logement · visiteur"
    db = DB(logged=False); ctx, page, errs = await ctx_for(b, db, logged=False)
    async def s1():
        import base64
        png = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==")
        await ctx.route("https://d36vnx92dgl2c5.cloudfront.net/**", lambda r: r.fulfill(status=200, content_type="image/png", body=png))
        await page.goto(B + "index.html"); await page.wait_for_selector(".liste-floue", timeout=15000); await page.wait_for_timeout(500)
        n = await page.locator(".liste-floue__cartes .listing").count()
        nl = await page.locator("#liste > .listing--visiteur").count()
        R.check(P, "3 annonces lisibles + 4 floutées + message pour se connecter", nl == 3 and n == 4 and await page.locator(".liste-floue .flou-message").count() == 1, f"{nl} lisibles, {n} floutées")
        R.check(P, "menu : pas de « Mon appartement » sans compte", await page.locator(".sidebar [data-connecte]:not([hidden]), .topbar [data-connecte]:not([hidden])").count() == 0)
        srcs = await page.eval_on_selector_all("#liste img", "l => l.map(i => i.getAttribute('src'))")
        R.check(P, "chaque carte (lisible ou floutée) a une photo différente", len(srcs) == 7 and len(set(srcs)) == 7, len(set(srcs)))
        await ctx.unroute("https://d36vnx92dgl2c5.cloudfront.net/**")
        await ctx.route("https://d36vnx92dgl2c5.cloudfront.net/**", lambda r: r.abort())
        lis = await txt(page, "#liste > .listing--visiteur >> nth=0")
        R.check(P, "annonce lisible : type, surface, prix, meublé, disponibilité", all(w in lis for w in ("T1 bis", "m²", "750", "Meublé", "Disponib")), lis)
        html = await page.evaluate("document.documentElement.outerHTML")
        sens = [l for l in LOGS if l["vitrine"]]
        fuite = [v for l in sens for v in (l.get("arrondissement"), l.get("quartier"), str(l.get("lat")), str(l.get("lon")), l["id"]) if v and v != "None" and v in html]
        R.check(P, "ni adresse, ni arrondissement, ni quartier, ni coordonnées dans le HTML", not fuite, fuite[:3])
        corps = await page.evaluate("(() => { const s = document.getElementById('campus-visiteur'); const o = s ? s.innerHTML : ''; if (s) s.innerHTML = ''; const t = document.body.innerText; if (s) s.innerHTML = o; return t; })()")
        R.check(P, "rien sur Marseille, KEDGE ni le campus (avant le choix du campus)", not any(w in corps for w in ("Marseille", "KEDGE", "Luminy", "arrondissement", "Autour du campus", " km")), [w for w in ("Marseille", "KEDGE", "Luminy", " km") if w in corps])
        R.check(P, "vitrine : 5, 15 et 30 min de ton campus", all(("À %d min" % m) in corps for m in (5, 15, 30)) and await page.locator("#campus-visiteur").count() == 1)
        R.note(P, "carte profil", await txt(page, "[data-profil-carte]"))
        await page.screenshot(path=SHOTS + "/immo-visiteur.png")
        await page.click("#liste > .listing--visiteur >> nth=1"); await page.wait_for_timeout(300)
        R.check(P, "clic sur une annonce lisible : fenêtre Créer mon compte / Me connecter", "index.html" in page.url and await page.locator("dialog.dialog--compte[open] a[href*='compte.html']").count() == 2)
        await page.screenshot(path=SHOTS + "/immo-visiteur-clic.png")
        await page.click("dialog.dialog--compte [data-fermer]"); await page.wait_for_timeout(200)
        R.check(P, "fenêtre refermée", await page.locator("dialog.dialog--compte[open]").count() == 0)
    await etape(P, "page Logements", s1())
    async def s2():
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1200)
        corps = await page.evaluate("document.body.innerText")
        R.check(P, "lien direct vers une annonce : message, aucune info", "se découvrent avec un compte" in corps and not any(w in corps for w in ("Marseille", "T1 bis", "750")))
        await page.click(".flou-message a.btn >> nth=0"); await page.wait_for_selector("#form-auth", timeout=10000)
        R.check(P, "« Créer mon compte » : inscription avec explication", "depuis=annonce" in page.url and bool(await txt(page, ".alerte-ligne--info")))
    await etape(P, "clic sur une annonce", s2())
    async def s3():
        await page.goto(B + "index.html"); await page.wait_for_timeout(600)
        for k in ("marche", "investir"):
            await page.click(f".sidebar [data-bientot={k}]", force=True); await page.wait_for_timeout(250)
            R.check(P, f"menu {k} grisé : message, pas de navigation", "index.html" in page.url, await txt(page, ".toast"))
    await etape(P, "menus grisés", s3())
    async def s4():
        await page.goto(B + "proposer.html"); await page.wait_for_timeout(500)
        await page.click("#form-proposer [type=submit]"); await page.wait_for_timeout(200)
        R.check(P, "proposer vide : refusé", not db.offres)
        for k, v in {"prenom": "Marie", "nom": "Curie", "ville": "Lyon", "telephone": "0600000000", "message": "Studio meublé à Lyon 7e"}.items():
            await page.fill(f"#form-proposer [name={k}]", v)
        await page.check("#form-proposer [name=consentement]")
        await page.click("#form-proposer [type=submit]"); await page.wait_for_timeout(500)
        R.check(P, "proposer un logement (formulaire simplifié) envoyé", len(db.offres) == 1 and db.offres[0]["source"] == "contact", db.offres[-1] if db.offres else None)
        await page.screenshot(path=SHOTS + "/immo-proposer.png", full_page=True)
    await etape(P, "proposer un logement", s4())
    async def s5():
        await page.goto(B + "compte.html"); await page.wait_for_selector("#form-auth", timeout=10000)
        await page.fill("#form-auth [name=email]", "pas-un-email"); await page.fill("#form-auth [name=password]", "123")
        await page.click("#form-auth [type=submit]"); await page.wait_for_timeout(300)
        valide = await page.evaluate("document.querySelector('#form-auth').checkValidity()")
        R.check(P, "inscription refusée (email invalide, mot de passe court, CGU non cochées)", not db.logged and not valide, await txt(page, "#auth-erreur"))
        await page.click("[data-mode=connexion]"); await page.wait_for_timeout(150)
        R.check(P, "connexion : lien « mot de passe oublié »", await page.locator("[data-oubli]").count() == 1)
    await etape(P, "écran compte", s5())
    fin(P, errs, db); await ctx.close()

async def immo_inscription(b):
    P = "Logement · inscription"
    db = DB(); nouveau(db); ctx, page, errs = await ctx_for(b, db)
    async def s1():
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(200)
        R.check(P, "Bienvenue vide : bloqué", db.profil["etape"] == "criteres" and not db.profil.get("motif"), await txt(page, "#form-etape .form-error"))
        await page.click("label:has([value=logement])")
        await page.fill("[name=prenom]", "Léo"); await page.fill("[name=nom]", "Durand"); await page.fill("[name=programme_type]", "PGE"); await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance")
        await page.select_option("[name=campus_id]", "autre"); await page.wait_for_timeout(100)
        await page.fill("[name=campus_nom]", "Université Paris Dauphine-PSL"); await page.fill("[name=campus_lieu]", "Paris 16e")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
        R.check(P, "autre campus sans adresse choisie dans la liste : bloqué", not any(c["statut"] == "proposé" for c in db.campus), await txt(page, "#form-etape .form-error"))
        await page.fill("[name=campus_lieu]", ""); await page.type("[name=campus_lieu]", "12 rue de rome", delay=15); await page.wait_for_timeout(600)
        await page.click("[data-campus-autre] .adresse__liste [role=option] >> nth=0"); await page.wait_for_timeout(100)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        R.check(P, "campus proposé placé sur la carte", any(c["statut"] == "proposé" and c.get("lat") for c in db.campus), [(c["nom"], c.get("lat")) for c in db.campus if c["statut"] == "proposé"])
        R.check(P, "Bienvenue : motif logement + autre campus proposé", db.profil["motif"] == "logement" and any(c["statut"] == "proposé" for c in db.campus), f"motif={db.profil['motif']} campus={[c['nom'] + ' (' + c['statut'] + ')' for c in db.campus]}")
        R.note(P, "écran critères", (await txt(page, "#compte h2")) + " · zone : " + str(await page.eval_on_selector_all("#form-etape .zone-choix .choice", "e=>e.map(x=>(x.querySelector('input').checked?'[x] ':'')+x.innerText.split('\\n')[0])")))
    await etape(P, "Bienvenue", s1())
    async def s2():
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
        R.check(P, "critères vides : bloqué", db.profil.get("budget_max") is None, await txt(page, "#form-etape .form-error"))
        await page.fill("#form-etape [name=budget_max]", "750"); await page.fill("#form-etape [name=date_entree]", "2027-02-01")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        R.check(P, "critères enregistrés", db.profil.get("budget_max") == 750 and db.profil.get("zone_type") in ("campus", None), f"budget={db.profil.get('budget_max')} zone={db.profil.get('zone_type')} {db.profil.get('zone_rayon_km')} km · étape={db.profil['etape']}")
    await etape(P, "Critères", s2())
    async def s3():
        R.note(P, "écran dossier", await txt(page, "#compte h2"))
        if await page.locator("#form-etape [name=garantie]").count():
            opts = await page.eval_on_selector_all("#form-etape [name=garantie] option", "e=>e.map(o=>o.value)")
            await page.select_option("#form-etape [name=garantie]", "Visale" if "Visale" in opts else opts[-1]); await page.wait_for_timeout(150)
            if await page.locator("#form-etape [name=visale_visa]").count():
                await page.select_option("#form-etape [name=visale_visa]", "obtenu")
            await page.fill("#form-etape [name=dossier_lien]", "pas-un-lien")
            await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
            R.check(P, "lien DossierFacile invalide refusé", db.profil.get("dossier_lien") in (None, ""), await txt(page, "#form-etape .form-error"))
            await page.fill("#form-etape [name=dossier_lien]", "https://www.dossierfacile.logement.gouv.fr/file/abc123")
            await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(900)
        R.check(P, "dossier complet → en attente de validation", db.profil["etape"] == "en attente", f"étape={db.profil['etape']} garantie={db.profil.get('garantie')} dossier={db.profil.get('dossier_lien')}")
        R.note(P, "écran d'attente", (await page.inner_text("#compte"))[:260].replace("\n", " | "))
        await page.screenshot(path=SHOTS + "/immo-attente.png", full_page=True)
    await etape(P, "Dossier", s3())
    async def s4():
        await page.goto(B + "index.html"); await page.wait_for_timeout(1200)
        R.note(P, "Logements en attente de validation", (await page.inner_text("main"))[:260].replace("\n", " | "))
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1000)
        R.note(P, "fiche annonce en attente", page.url.split("/")[-1] + " · " + (await page.inner_text("main"))[:200].replace("\n", " | "))
    await etape(P, "compte en attente", s4())
    fin(P, errs, db); await ctx.close()

async def immo_valide(b):
    P = "Logement · élève validé"
    db = DB(); db.profil.update({"motif": "logement", "dossier_lien": "https://www.dossierfacile.logement.gouv.fr/file/x", "metier_vise": None})
    ctx, page, errs = await ctx_for(b, db)
    async def s1():
        await page.goto(B + "index.html"); await page.wait_for_selector("#zone-barre .zone-barre__texte", timeout=15000); await page.wait_for_timeout(600)
        n = await page.locator("#liste .listing").count()
        R.check(P, "annonces dans la zone (campus, 12 km)", n >= 1, f"{n} annonces · {await txt(page, '#nb-logements')} · {await txt(page, '.plus-loin')}")
        tags = await page.eval_on_selector_all("#liste .listing >> nth=0", "e=>[...e[0].querySelectorAll('.compat__tag')].map(x=>x.innerText)")
        R.check(P, "badges de compatibilité (budget, distance, date)", len(tags) >= 2, tags)
        for v in ("trajet", "pertinence"):
            if await page.locator(f"#tri option[value={v}]").count():
                await page.select_option("#tri", v); await page.wait_for_timeout(200)
        R.check(P, "tri sans erreur", True, await page.eval_on_selector_all("#liste .listing__title", "e=>e.map(x=>x.innerText.slice(0,18))"))
        if await page.locator("[data-loin]").count():
            await page.click("[data-loin]"); await page.wait_for_timeout(200)
            R.check(P, "afficher les logements plus loin", await page.locator("#liste .listing").count() > n, await txt(page, "#nb-logements"))
        props = await page.locator("[data-reponse=oui]").count()
        R.note(P, "propositions de Hive", f"{props} bouton(s) Oui")
        if props:
            await page.click("[data-reponse=oui] >> nth=0"); await page.wait_for_timeout(500)
            R.check(P, "proposition acceptée → candidature", len(db.cands) == 1, db.props[0].get("reponse"))
        await page.screenshot(path=SHOTS + "/immo-valide.png")
    await etape(P, "page Logements", s1())
    async def s2():
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1500)
        R.check(P, "fiche : trajet campus calculé", "min" in await txt(page, "[data-trajet-campus]"), await txt(page, "[data-trajet-campus]"))
        await page.type("[data-trajet] [name=arrivee]", "12 rue de ro", delay=20); await page.wait_for_timeout(600)
        sugg = await page.locator("[data-trajet] [role=option]").count()
        R.check(P, "trajet perso : liste d'adresses", sugg > 0, f"{sugg} suggestions")
        if sugg: await page.click("[data-trajet] [role=option] >> nth=0")
        await page.keyboard.press("Escape"); await page.click("[data-trajet] [type=submit]"); await page.wait_for_timeout(700)
        R.check(P, "trajet perso calculé", bool(await txt(page, ".trajet__res")), await txt(page, ".trajet__res"))
        R.check(P, "logement déjà accepté via proposition : bouton « Candidature envoyée »", await page.locator("[data-postuler]").count() == 0, await txt(page, ".booking .is-sent"))
        autre = next(l["id"] for l in LOGS if l["id"] != "tnl-87474486" and l.get("statut", "disponible") != "loué")
        await page.goto(B + "logement.html?id=" + autre); await page.wait_for_timeout(1200)
        n0 = len(db.cands)
        await page.click("[data-postuler]"); await page.wait_for_timeout(300)
        if await page.locator("dialog[open] [name=message]").count(): await page.fill("dialog[open] [name=message]", "Bonjour, je suis disponible pour une visite.")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(600)
        R.check(P, "postuler → candidature enregistrée", len(db.cands) == n0 + 1, db.cands[-1] if db.cands else None)
        await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        R.note(P, "bouton après candidature", await txt(page, "[data-postuler]") or (await page.inner_text(".fiche, main"))[:120])
        await page.screenshot(path=SHOTS + "/immo-fiche.png", full_page=True)
        await page.goto(B + "logement.html?id=inexistant"); await page.wait_for_timeout(1000)
        R.note(P, "annonce introuvable", (await page.inner_text("main"))[:160].replace("\n", " | "))
    await etape(P, "fiche annonce et candidature", s2())
    async def s3():
        ids = [l["id"] for l in LOGS][:7]
        db.cands = [{"id": f"c{i}", "logement_id": ids[i % len(ids)], "type": "candidature", "statut": "envoyée", "created_at": f"2026-11-{10 + i}T10:00:00Z"} for i in range(7)]
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1200)
        vis = await page.locator(".cand:visible").count()
        R.check(P, "Mes candidatures : 5 visibles sur 7", vis == 5, f"{vis} visibles")
        await page.click("[data-voir-plus]"); await page.wait_for_timeout(200)
        vis2 = await page.locator(".cand:visible").count()
        lib = await txt(page, "[data-voir-plus]")
        await page.click("[data-voir-plus]"); await page.wait_for_timeout(200)
        R.check(P, "Voir + / Voir −", vis2 == 7 and await page.locator(".cand:visible").count() == 5, f"déplié {vis2} · bouton « {lib} »")
        await page.click("[data-edit=criteres]"); await page.wait_for_timeout(250)
        await page.click("#form-etape label:has-text('Un autre endroit')"); await page.wait_for_timeout(100)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(300)
        R.check(P, "autre endroit sans adresse : refusé", db.profil.get("zone_type") != "autre", await txt(page, "#form-etape .form-error"))
        await page.type("#form-etape [name=zone_adresse]", "12 rue de ro", delay=20); await page.wait_for_timeout(600)
        await page.click("#form-etape .adresse__liste [role=option] >> nth=0")
        await page.fill("#form-etape [name=budget_max]", "450")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(600)
        R.check(P, "critères : autre endroit + budget bas enregistrés", db.profil.get("zone_type") == "autre" and db.profil.get("budget_max") == 450, f"{db.profil.get('zone_label')} · {db.profil.get('zone_rayon_km')} km")
        await page.goto(B + "index.html"); await page.wait_for_timeout(1200)
        R.note(P, "logements avec zone à Paris et budget 450 €", f"{await txt(page, '#nb-logements')} · {await txt(page, '#liste .empty')} · {await txt(page, '.plus-loin')}")
        if await page.locator("[data-loin]").count():
            await page.click("[data-loin]"); await page.wait_for_timeout(200)
            R.note(P, "badges avec budget 450 €", await page.eval_on_selector_all("#liste .listing >> nth=0", "e=>[...e[0].querySelectorAll('.compat__tag')].map(x=>x.innerText)"))
    await etape(P, "compte : candidatures et critères", s3())
    async def s4():
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
        R.check(P, "compte : plus de « Je quitte mon logement »", await page.locator("[data-depart]").count() == 0)
        await page.goto(B + "mon-appartement.html"); await page.wait_for_timeout(1000)
        nav = await page.eval_on_selector_all(".sidebar nav a:not([hidden])", "e=>e.map(a=>a.innerText.trim())")
        R.check(P, "menu : « Mon appartement » visible une fois connecté, marqué Bientôt", any(x.startswith("Mon appartement") and "Bientôt" in x for x in nav), nav)
        R.check(P, "Mon appartement fermé aux élèves : « arrive bientôt », rien d'autre (04/12)", "Mon appartement arrive bientôt" in await txt(page, ".page") and await page.locator("[data-depart], #autour-campus .around__item").count() == 0, await txt(page, ".page"))
        await page.click(".sidebar [data-bientot=appartement]", force=True); await page.wait_for_timeout(250)
        R.check(P, "clic sur Mon appartement : message, pas de navigation, clic compté", "Mon appartement arrive bientôt" in await txt(page, ".toast") and any(x.get("rubrique") == "appartement" for x in db.interets), db.interets[-1:] )
        db.admin = True
        await page.goto(B + "mon-appartement.html"); await page.wait_for_timeout(1000)
        R.check(P, "Mon appartement (admin) : Autour du campus", await page.locator("#autour-campus:not([hidden]) .around__item").count() > 0 or await page.locator("#autour-attente").count() == 1, await txt(page, ".page"))
        await page.click("[data-depart]"); await page.wait_for_timeout(200)
        await page.fill("#form-depart [name=dispo_le]", "2027-01-31"); await page.fill("#form-depart [name=ville]", "Marseille"); await page.fill("#form-depart [name=adresse]", "Rue de Rome, 6e")
        await page.check("#form-depart [name=consentement]"); await page.click("#form-depart [type=submit]"); await page.wait_for_timeout(400)
        R.check(P, "« Je quitte mon logement » envoyé", db.offres and db.offres[-1]["source"] == "eleve", db.offres[-1] if db.offres else None)
        await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        db.admin = False
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
        await page.click("[data-supprimer]"); await page.wait_for_timeout(250)
        R.note(P, "fenêtre de suppression", (await page.inner_text("dialog[open]"))[:200].replace("\n", " | "))
        btn = page.locator("dialog[open] [type=submit], dialog[open] .btn--danger").first
        await btn.click(); await page.wait_for_timeout(900)
        R.check(P, "suppression : compte archivé", db.profil["statut_compte"] == "archivé", f"statut={db.profil['statut_compte']} · {page.url.split('/')[-1]}")
    await etape(P, "quitter son logement, supprimer son compte", s4())
    fin(P, errs, db); await ctx.close()

async def immo_campus_sans_coord(b):
    P = "Logement · élève validé, campus proposé (sans coordonnées)"
    db = DB(); cid = "c-sans"
    db.campus.append({"id": cid, "nom": "Université Paris Dauphine-PSL", "lieu": "Paris 16e", "lat": None, "lon": None, "statut": "proposé", "autour": None, "propose_par": UID, "created_at": "2026-12-01T09:00:00Z"})
    db.profil.update({"motif": "logement", "campus_id": cid, "zone_type": None})
    ctx, page, errs = await ctx_for(b, db)
    async def s():
        await page.goto(B + "index.html"); await page.wait_for_timeout(2000)
        R.note(P, "barre de zone et liste", f"{await txt(page, '#zone-barre')} · {await txt(page, '#nb-logements')} · {await page.locator('#liste .listing').count()} annonces · {await txt(page, '.plus-loin')}")
        await page.goto(B + "logement.html?id=tnl-87474486"); await page.wait_for_timeout(1500)
        R.note(P, "fiche : trajet campus", await txt(page, "[data-trajet-campus]"))
    await etape(P, "logements", s())
    fin(P, errs, db); await ctx.close()

async def immo_autre_ville(b):
    """Élève d'un autre campus (ESSEC Cergy) : rien de Marseille ni de KEDGE, tout suit son campus"""
    cid = "c-essec"
    for statut in ("validé", "en attente"):
        P = f"Logement · élève ESSEC Cergy ({statut})"
        db = DB(statut=statut, etape="en attente")
        db.campus.append({"id": cid, "nom": "ESSEC Business School · Cergy", "lieu": "3 avenue Bernard Hirsch, 95000 Cergy", "lat": 49.0336, "lon": 2.0753, "statut": "validé", "autour": None, "propose_par": None, "created_at": "2026-12-01T09:00:00Z"})
        db.profil.update({"motif": "les deux", "campus_id": cid, "zone_type": None, "metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": "M1"})
        ctx, page, errs = await ctx_for(b, db)
        async def s(statut=statut, P=P, page=page):
            await page.goto(B + "index.html"); await page.wait_for_timeout(2000)
            liste = await txt(page, "#liste")
            main = " ".join([await page.eval_on_selector(sel, "e => e.hidden ? '' : e.innerText") if await page.locator(sel).count() else "" for sel in ("#liste", "#zone-barre", "#autour-campus", "#nb-logements")])
            R.check(P, "aucune annonce de Marseille affichée", await page.locator("#liste .listing").count() == 0 and await page.locator(".plus-loin").count() == 0, liste[:160])
            R.check(P, "message qui parle de son campus", "ESSEC Cergy" in liste, liste[:160])
            R.check(P, "rien sur KEDGE, Luminy ou Marseille (liste, zone, autour du campus)", not any(m in main for m in ("KEDGE", "Luminy", "Marseille")), main[:160])
            await page.goto(B + "mon-appartement.html"); await page.wait_for_timeout(1000)
            ap = await txt(page, ".page")
            R.check(P, "Mon appartement : « arrive bientôt », rien sur Marseille", "arrive bientôt" in ap and not any(m in ap for m in ("KEDGE", "Luminy", "Marseille")), ap[:160])
            await page.goto(B + "index.html"); await page.wait_for_timeout(1500)
            if statut == "validé":
                await page.click("[data-zone-modifier]"); await page.wait_for_timeout(300)
                zl = await txt(page, ".zone-choix")
                ph = await page.eval_on_selector("[name=zone_adresse]", "e => e.placeholder")
                R.check(P, "zone : « Près de mon campus · ESSEC Cergy », exemple à Cergy", "ESSEC Cergy" in zl and "Cergy" in ph, f"{zl[:80]} · {ph}")
                await page.goto(B + "explorer.html"); await page.wait_for_timeout(1500)
                ex = await page.inner_text("#resultats")
                R.check(P, "Explorer : exemples à son école et sa ville", "anciens de ESSEC" in ex and "Cergy" in ex and "KEDGE" not in ex and "Marseille" not in ex)
                R.check(P, "Explorer M&A : livre Mastering Private Equity", "Mastering Private Equity" in ex and "IFRS" not in ex)
                await page.goto(B + "parcours.html"); await page.wait_for_timeout(1500)
                R.check(P, "avis Hive calculé pour son école (Top 3)", "Top 3" in await page.eval_on_selector("#pourquoi", "e => e.textContent"))
        await etape(P, "logements, zone, Explorer, parcours", s())
        fin(P, errs, db); await ctx.close()

async def immo_mobile(b):
    P = "Logement · téléphone"
    db = DB(); db.profil.update({"motif": "les deux"}); ctx, page, errs = await ctx_for(b, db, MOB)
    for url in ("index.html", "logement.html?id=tnl-87474486", "compte.html", "mon-appartement.html", "proposer.html", "cgu.html"):
        async def s(url=url):
            await page.goto(B + url); await page.wait_for_timeout(1300)
            o = await debord(page)
            R.check(P, f"{url} sans débordement horizontal", o <= 0, f"{o}px")
            await page.screenshot(path=SHOTS + "/mob-" + url.split(".")[0] + ".png", full_page=True)
        await etape(P, url, s())
    fin(P, errs, db); await ctx.close()
    db = DB(logged=False); ctx, page, errs = await ctx_for(b, db, MOB, logged=False)
    async def s2():
        await page.goto(B + "index.html"); await page.wait_for_timeout(1200)
        R.check(P, "visiteur index sans débordement", await debord(page) <= 0)
    await etape(P, "visiteur", s2())
    fin(P + " (visiteur)", errs); await ctx.close()

# =====================================================================================  PARCOURS
async def parcours_apercu(b):
    P = "Parcours · visiteur (aperçu)"
    db = DB(logged=False); ctx, page, errs = await ctx_for(b, db, logged=False)
    async def s1():
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#apercu-jauge .apercu__invite", timeout=20000)
        R.check(P, "aucune école présélectionnée (plus de KEDGE par défaut)", await page.eval_on_selector("#apercu-ecole", "e => e.value") == "", await txt(page, "#apercu-jauge"))
        opts = await page.eval_on_selector_all("#apercu-ecole option", "l => l.map(o => o.value)")
        libs = await page.eval_on_selector_all("#apercu-ecole option, #apercu-ecole optgroup", "l => l.map(o => o.label || o.textContent)")
        R.check(P, "écoles : liste simple dans l'ordre du classement, puis universités, puis Autre école",
                await page.locator("#apercu-ecole optgroup").count() == 0 and not any("Top" in x for x in libs) and len(opts) == 24
                and opts[1:4] == ["HEC", "ESSEC", "ESCP"] and opts[10] == "KEDGE" and opts[20] == "INSEEC" and opts[21:] == ["Université Paris Dauphine-PSL", "Autre université ou IAE", "autre"]
                and libs[-1] == "Autre école", ", ".join(opts[1:6]) + " … " + ", ".join(opts[-4:]))
        await page.select_option("#apercu-ecole", "KEDGE"); await page.wait_for_selector("#apercu-jauge .jauge-avis", timeout=5000)
        res = await page.evaluate("""async () => {
          const ec = document.querySelector('#apercu-ecole'), po = document.querySelector('#apercu-poste'), an = document.querySelector('#apercu-annee');
          const postes = [...po.options].map(o => o.value), annees = [...an.options].map(o => o.value), ecoles = [...ec.options].map(o => o.value).filter(Boolean);
          const out = { combos: 0, sansEtape: [], horsBornes: [], erreurs: [], niveaux: {} };
          function lire() { const t = document.querySelector('#apercu-jauge .jauge-avis__niveau'); const m = t && t.textContent.match(/(\\d+)\\/100/); return m ? +m[1] : null; }
          for (const e of ['KEDGE', 'HEC', 'autre']) for (const p of postes) for (const a of annees) {
            ec.value = e; po.value = p; an.value = a;
            try { document.querySelector('#apercu').dispatchEvent(new Event('change', { bubbles: true })); } catch (x) { out.erreurs.push(p + ' ' + a + ' ' + x.message); }
            const s = lire(); out.combos++;
            if (s === null || s < 5 || s > 95) out.horsBornes.push(e + ' ' + p + ' ' + a + ' ' + s);
            if (!document.querySelector('#apercu-etape strong')) out.sansEtape.push(p);
            const niv = document.querySelector('#apercu-jauge .jauge-avis__niveau strong').textContent;
            out.niveaux[niv] = (out.niveaux[niv] || 0) + 1;
          }
          for (const e of ecoles) { ec.value = e; po.value = 'ma-mid'; an.value = 'M1'; document.querySelector('#apercu').dispatchEvent(new Event('change', { bubbles: true })); if (lire() === null) out.horsBornes.push('école ' + e); }
          out.ecoles = ecoles.length; out.postes = postes.length; out.annees = annees.length;
          out.sansEtape = [...new Set(out.sansEtape)];
          return out;
        }""")
        R.check(P, f"{res['combos']} combinaisons école × poste × année sans erreur", not res["erreurs"] and not res["horsBornes"], res["erreurs"][:3] + res["horsBornes"][:3])
        R.check(P, "une première étape pour chaque poste", not res["sansEtape"], res["sansEtape"][:5])
        R.note(P, "répartition des avis (KEDGE, HEC, autre école ; toutes années)", res["niveaux"])
        R.check(P, f"{res['ecoles']} écoles dans la liste", res["ecoles"] >= 23, res["ecoles"])
        R.check(P, "parcours flouté inactif + encart compte", await page.eval_on_selector("#parcours-complet", "e=>e.inert") and await page.locator("[data-cta-apercu]").count() == 1)
    await etape(P, "aperçu complet", s1())
    async def s2():
        await page.goto(B + "explorer.html"); await page.wait_for_selector(".zone-floue .flou-message", timeout=15000)
        R.check(P, "Explorer réservé aux inscrits (flouté, inactif, message)", await page.eval_on_selector("#resultats", "e=>e.inert") and await page.eval_on_selector("#filtres", "e=>e.inert"), await txt(page, ".zone-floue h2"))
    await etape(P, "Explorer", s2())
    fin(P, errs, db); await ctx.close()

async def parcours_inscription(b):
    P = "Parcours · inscription"
    for variante in ("poste listé", "autre domaine"):
        db = DB(); nouveau(db); ctx, page, errs = await ctx_for(b, db)
        async def s():
            await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
            await page.click("label:has([value=parcours])")
            await page.fill("[name=prenom]", "Inès"); await page.fill("[name=nom]", "Martin"); await page.fill("[name=programme_type]", "PGE"); await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance")
            await page.select_option("[name=campus_id]", index=1)
            await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
            await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(200)
            R.check(P, f"{variante} : étape parcours vide bloquée", db.profil["etape"] != "en attente", await txt(page, "#form-etape .form-error"))
            if variante == "poste listé":
                await page.select_option("[name=domaine]", "ma"); await page.wait_for_timeout(100)
                await page.select_option("[name=metier_vise]", "ma-small")
            else:
                await page.select_option("[name=domaine]", "autre"); await page.wait_for_timeout(100)
                await page.fill("[name=metier_autre]", "Juriste d'affaires")
            await page.select_option("[name=annee_actuelle]", "L3")
            jauge = await txt(page, "[data-jauge-form]")
            await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/ines-martin")
            await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(900)
            R.check(P, f"{variante} : inscription terminée", db.profil["etape"] == "en attente", f"métier={db.profil.get('metier_vise')} · année={db.profil.get('annee_actuelle')} · jauge : {jauge[:90]}")
        await etape(P, variante, s())
        fin(P + " · " + variante, errs, db); await ctx.close()

async def parcours_annees(b):
    for annee in ("L3", "M1", "C1", "C2", "M2", "diplome"):
        P = f"Parcours · élève en {annee}"
        db = DB(); db.profil.update({"motif": "parcours", "metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": annee})
        ctx, page, errs = await ctx_for(b, db)
        async def s():
            await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=20000); await page.wait_for_timeout(300)
            acts = await page.eval_on_selector_all("#actions .action-carte__texte strong", "e=>e.map(x=>x.textContent)")
            ans = await page.eval_on_selector_all("#annees .year", "e=>e.map(x=>x.querySelector('.year__label').textContent+' '+x.querySelector('.year__status').textContent.trim())")
            av = await txt(page, "#jauge .jauge-avis__niveau")
            R.check(P, "3 actions, années et avis affichés", len(acts) == 3 and len(ans) >= 4 and av, f"avis {av} · actions {acts}")
            R.note(P, "années", ans)
            R.check(P, "période ouverte (3 options) + échelle + savoir-faire", all([await page.locator(s0).count() for s0 in ("#options-contenu .level", "#echelle li", "#savoirs-contenu .savoir-btn")]))
            R.note(P, "dates clés", (await txt(page, "#dates")) or "aucune (seulement en M&A pour un M1)")
            await page.screenshot(path=SHOTS + f"/parcours-{annee}.png")
        await etape(P, "affichage", s())
        fin(P, errs, db); await ctx.close()

async def parcours_interactions(b):
    P = "Parcours · élève M1 qui remplit tout"
    db = DB(); db.profil.update({"motif": "parcours", "metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": "M1", "rappel_hebdo": False})
    ctx, page, errs = await ctx_for(b, db)
    async def s1():
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=20000)
        av0 = await txt(page, "#jauge .jauge-avis__niveau")
        for cat, champs in (("stage", {"titre": "Analyste Transaction Services", "structure": "EY Marseille"}), ("formation", {"titre": "Rosenbaum et Pearl"}),
                            ("networking", {"titre": "Afterwork M&A KEDGE", "personnes": "6"}), ("certificat", {"titre": "TOEIC 945"})):
            await page.click('#annees [data-annee="M1"]'); await page.wait_for_timeout(200)
            await page.click(f'dialog[open] [data-ajout="{cat}"]'); await page.wait_for_timeout(200)
            for k, v in champs.items(): await page.fill(f"dialog[open] [name={k}]", v)
            if cat == "stage": await page.select_option("dialog[open] [name=poste_id]", "ts-b4")
            await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
            await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        cats = sorted(e["categorie"] for e in db.elements)
        R.check(P, "ajout d'un stage, d'une formation, d'un networking, d'un certificat", cats == ["certificat", "formation", "networking", "stage"], cats)
        await page.click('#annees [data-annee="M1"]'); await page.wait_for_timeout(200)
        await page.click("dialog[open] [data-modifier] >> nth=0"); await page.wait_for_timeout(200)
        await page.fill("dialog[open] [name=titre]", "Analyste TS (modifié)"); await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        R.check(P, "modifier un élément", any("modifié" in e["titre"] for e in db.elements))
        await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        await page.click('#annees [data-annee="M1"]'); await page.wait_for_timeout(200)
        n0 = len(db.elements)
        page.once("dialog", lambda d: asyncio.ensure_future(d.accept()))
        await page.click("dialog[open] [data-retirer] >> nth=-1"); await page.wait_for_timeout(500)
        R.check(P, "retirer un élément", len(db.elements) == n0 - 1, f"{n0} → {len(db.elements)}")
        await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        for i in range(2):
            for _ in range(2): await page.click(f'#savoirs-contenu [data-savoir="{i}"]'); await page.wait_for_timeout(300)
        await page.wait_for_timeout(900)  # enregistrement 500 ms après le dernier clic (19/12)
        R.check(P, "savoir-faire passés à « maîtrisé »", sum(1 for e in db.elements if e["categorie"] == "savoir" and e.get("statut") == "maitrise") == 2)
        av1 = await txt(page, "#jauge .jauge-avis__niveau")
        R.check(P, "l'avis monte avec le travail", int(re.search(r"(\d+)/100", av1).group(1)) > int(re.search(r"(\d+)/100", av0).group(1)), f"{av0} → {av1}")
    await etape(P, "historique et savoir-faire", s1())
    async def s2():
        if await page.locator("[data-action-faite]").count():
            t = await page.inner_text("#actions .action-carte__texte strong >> nth=0")
            await page.click("[data-action-faite] >> nth=0"); await page.wait_for_timeout(300)
            R.note(P, "« C'est fait » sur la 1re action", t + " → " + ((await page.inner_text("dialog[open]"))[:120].replace("\n", " | ") if await page.locator("dialog[open]").count() else "pas de fenêtre"))
            await page.keyboard.press("Escape"); await page.wait_for_timeout(100)
        await page.click("#voir-objectifs"); await page.wait_for_timeout(200)
        R.check(P, "voir toutes les recommandations", await page.locator("#objectifs .action-carte").count() > 3, f"{await page.locator('#objectifs .action-carte').count()} recommandations")
        await page.click("#voir-objectifs"); await page.wait_for_timeout(100)
        await page.click('[data-periode="C1"]'); await page.wait_for_timeout(150)
        haut = (await page.inner_text('#options-contenu [data-choix="0"] strong')).strip()
        await page.click('#options-contenu [data-choix="0"]'); await page.wait_for_timeout(400)
        pc = db.profil.get("parcours_choix") or {}
        R.check(P, "choisir l'option Haut en césure P1 (enregistré dans le profil, par intitulé)", any((v or {}).get("p1") == haut for v in pc.values()), pc)
        await page.click("[data-signaler] >> nth=0"); await page.wait_for_timeout(200)
        await page.fill("dialog[open] [name=message]", "Test : une date me semble fausse"); await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        R.check(P, "signaler une erreur", any(x["type"] == "erreur" for x in db.signaux))
        await page.keyboard.press("Escape")
        await page.click("[data-retour-periode]"); await page.wait_for_timeout(200)
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(200)
        vide_bloque = not any(x["type"] == "retour" for x in db.signaux)
        await page.fill("dialog[open] [name=message]", "Pas de stage trouvé pour juillet"); await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        R.check(P, "expliquer une difficulté (message vide refusé)", vide_bloque and any(x["type"] == "retour" for x in db.signaux))
        await page.keyboard.press("Escape")
        await page.check("[data-rappel]"); await page.wait_for_timeout(1800)
        R.check(P, "rappel du lundi activé + liste à faire enregistrée", db.profil.get("rappel_hebdo") is True and len(db.profil.get("parcours_a_faire") or []) >= 3)
    await etape(P, "actions, options, signalement, difficulté, rappel", s2())
    async def s3():
        await page.click("[data-stage-open]"); await page.wait_for_timeout(100)
        await page.click("#stage [type=submit]"); await page.wait_for_timeout(200)
        R.check(P, "stage signé vide : refusé", not db.profil.get("stage_debut"), await txt(page, "#stage-erreur"))
        await page.type("#stage [name=stage_lieu]", "12 rue de rome paris", delay=15); await page.wait_for_timeout(600)
        await page.click("#stage .adresse__liste [role=option] >> nth=0")
        await page.fill("#stage [name=entreprise]", "Cambon Partners"); await page.fill("#stage [name=debut]", "2027-07-01"); await page.check("#stage [name=signe]")
        await page.click("#stage [type=submit]"); await page.wait_for_timeout(600)
        await page.click("[data-stage-recherche]"); await page.wait_for_timeout(500)
        R.check(P, "stage signé → recherche de logement autour du stage", db.profil.get("zone_type") == "stage" and db.profil.get("stage_debut") == "2027-07-01", f"{db.profil.get('stage_lieu')} · motif {db.profil.get('motif')}")
        R.check(P, "panneau trajectoire caché par défaut", await page.eval_on_selector("#trajectoire", "e => e.hidden"))
        await page.click("[data-traj-open]"); await page.wait_for_timeout(150)
        R.check(P, "« Modifier » ouvre le panneau juste sous le bandeau Objectif, sans 2e avis Hive",
                not await page.eval_on_selector("#trajectoire", "e => e.hidden") and await page.eval_on_selector("#trajectoire", "e => e.previousElementSibling.id") == "objectif"
                and await page.locator("#jauge-choix .jauge-avis__niveau").count() == 0 and await page.locator("#jauge .jauge-avis__niveau").count() == 1)
        await page.click("[data-traj-close]"); await page.wait_for_timeout(100)
        R.check(P, "« Annuler » referme le panneau", await page.eval_on_selector("#trajectoire", "e => e.hidden"))
        await page.click("[data-traj-open]"); await page.wait_for_timeout(150)
        await page.select_option("#choix-metier", "brand"); await page.select_option("#choix-annee", "C1"); await page.wait_for_timeout(150)
        jc = await txt(page, "#jauge-choix .jauge-avis__niveau")
        R.check(P, "poste changé : avis recalculé en direct dans le panneau", bool(jc), jc)
        await page.click("[data-recalc]"); await page.wait_for_timeout(600)
        R.check(P, "modifier ma trajectoire (Brand Manager, césure P1)", db.profil.get("metier_vise") == "Brand Manager" and db.profil.get("annee_actuelle") == "C1", f"jauge avant validation : {jc} · bandeau : {await txt(page, '#bandeau-parcours strong')}")
        R.check(P, "« Recalculer » referme le panneau", await page.eval_on_selector("#trajectoire", "e => e.hidden"))
        await page.screenshot(path=SHOTS + "/parcours-apres-tout.png", full_page=True)
    await etape(P, "stage signé et trajectoire", s3())
    fin(P, errs, db); await ctx.close()

async def parcours_preparation(b):
    """Ta préparation : les 6 piliers du poste visé (piliers.js), cible et progression tirées de l'historique"""
    P = "Parcours · Ta préparation (M&A Mid Cap)"
    db = DB(); db.profil.update({"motif": "parcours", "metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": "M1"})
    ctx, page, errs = await ctx_for(b, db)
    async def s():
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#preparation .pilier", timeout=20000)
        noms = await page.eval_on_selector_all("#preparation .pilier h3", "l => l.map(x => x.innerText)")
        R.check(P, "6 piliers", noms == ["Maîtrise technique", "Networking opérationnel", "Networking RH", "Livres", "Formations", "Événements"], noms)
        mt = await page.eval_on_selector_all("[data-pilier=maitrise] .savoirs__nom", "l => l.map(x => x.innerText)")
        R.check(P, "3 maîtrises du poste", mt == ["Modélisation LBO", "Valorisation", "Merge model"], mt)
        cons = await txt(page, "[data-pilier=maitrise] .pilier__conseil")
        R.check(P, "conseil : formation reconnue puis livre (ceux du poste)", "formation reconnue" in cons and "Training You" in cons and "Vernimmen" in cons, cons)
        liens = await page.eval_on_selector_all("[data-pilier=livres] a", "l => l.map(x => x.href)")
        R.check(P, "3 livres du poste avec lien Amazon direct (pas une recherche)", len(liens) == 3 and all(("amazon.fr/dp/" in h and "tag=hivepartnersh-21" in h) or "link.amazon" in h for h in liens), liens)
        await page.evaluate("document.addEventListener('click', e => { if (e.target.closest('a[target=_blank]')) e.preventDefault(); }, true)")
        await page.click("[data-pilier=livres] a >> nth=0"); await page.click("[data-pilier=formations] a >> nth=0"); await page.wait_for_timeout(300)
        sites = await page.eval_on_selector_all("[data-pilier=formations] a, [data-pilier=evenements] a[data-clic]", "l => l.map(x => x.href)")
        R.check(P, "formations et événements nommés : lien vers leur site, clics comptés (livre, formation)", any("trainy.co" in h for h in sites) and [x["type"] for x in db.sortants][:2] == ["livre", "formation"], (sites, db.sortants))
        ev = await txt(page, "[data-pilier=evenements]")
        R.check(P, "2 événements proposés ce semestre, « dépend du lieu »", await page.locator("[data-pilier=evenements] li").count() == 2 and "dépend du lieu" in ev, ev[:160])
        R.check(P, "networking : conseil de commencer par les événements", "événements networking" in await txt(page, "[data-pilier=operationnels]"))
        for _ in range(2): await page.click("[data-pil-savoir='0']"); await page.wait_for_timeout(300)
        await page.wait_for_timeout(900)
        R.check(P, "maîtrise passée à « maîtrisé » (savoir-faire)", any(e["categorie"] == "savoir" and e["titre"] == "Modélisation LBO" and e.get("statut") == "maitrise" for e in db.elements))
        await page.click("[data-pil-ajout=rh]"); await page.wait_for_timeout(200)
        R.check(P, "formulaire networking : sous-type RH proposé et choisi", await page.input_value("dialog[open] [name=sous_type]") == "Échange avec un recruteur (RH)")
        await page.fill("dialog[open] [name=titre]", "Chargée de recrutement Rothschild"); await page.fill("dialog[open] [name=personnes]", "2")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(500)
        R.check(P, "échange RH compté (2 / 3)", "2" in await txt(page, "[data-pilier=rh] .pilier__compte"), await txt(page, "[data-pilier=rh] .pilier__compte"))
        db.elements.append({"id": "old-1", "user_id": db.profil["id"], "categorie": "networking", "periode": "M1", "sous_type": "Message à un ancien", "titre": "Ancien KEDGE", "personnes": 1, "created_at": "2026-10-01T10:00:00Z"})
        await page.click("[data-pil-livre='0']"); await page.wait_for_timeout(200)
        R.check(P, "« C'est fait » sur un livre : formulaire prérempli (Livre)", await page.input_value("dialog[open] [name=sous_type]") == "Livre" and await page.input_value("dialog[open] [name=titre]") == "Finance d'entreprise, le Vernimmen (Quiry, Le Fur)")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(500)
        R.check(P, "livre lu : 1 / 3, ancien sous-type compté en opérationnel", "1" in await txt(page, "[data-pilier=livres] .pilier__compte") and await page.locator("[data-pilier=livres] li.is-fait").count() == 1
                and "1" in await txt(page, "[data-pilier=operationnels] .pilier__compte"), await txt(page, "[data-pilier=operationnels] .pilier__compte"))
        evs = await page.eval_on_selector_all("[data-pilier=evenements] li span", "l => l.map(x => x.innerText)")
        R.check(P, "2 événements différents, tirés du poste ou de sa famille (rotation par semestre)", len(set(evs)) == 2, evs)
        lien = await page.get_attribute("[data-pilier=evenements] a[href*='explorer.html']", "href")
        R.check(P, "lien vers tous les événements dans Explorer", bool(lien) and "type=" in lien, lien)
        await page.goto(B + lien); await page.wait_for_selector("#resultats .result", timeout=15000); await page.wait_for_timeout(300)
        presse = await page.eval_on_selector('[data-group="type"][aria-pressed="true"]', "e => e.dataset.value")
        genres = await page.eval_on_selector_all("#resultats .result .eyebrow", "l => l.map(x => x.textContent)")
        fiche = await txt(page, "#resultats .result >> nth=0")
        R.check(P, "Explorer : filtre Événements actif, seulement des événements", presse == "Événements" and genres and all(g.startswith("Événement") for g in genres), f"{presse} · {len(genres)} fiches")
        R.check(P, "fiche événement : date, lieu, prix, pour qui, exemple", all(w in fiche for w in ("Date à confirmer", " · ", "Pour :", "Exemple")) and not "ton école" in fiche, fiche[:200])
        titres = await page.eval_on_selector_all("#resultats .result__title", "l => l.map(x => x.innerText)")
        R.check(P, "événements du poste M&A (Reyzo, afterwork M&A), pas ceux du marketing", any("Reyzo" in t for t in titres) and any("Afterwork" in t and "M&A" in t for t in titres) and not any("Brandstorm" in t for t in titres), titres)
        db.profil["metier_vise"] = "Consultant Transaction Services · Big Four"
        await page.goto(B + lien); await page.wait_for_selector("#resultats .result", timeout=15000); await page.wait_for_timeout(300)
        dog = await page.eval_on_selector_all("#resultats .result", "l => l.map(x => x.innerText).filter(t => t.includes('Dogfinance'))")
        R.check(P, "événement vérifié (Dogfinance Connect, poste TS) : vraie date, sans « Exemple »", len(dog) == 1 and "17 h 30" in dog[0] and "Exemple" not in dog[0], dog[:1])
        db.profil["metier_vise"] = "Analyste M&A · Mid Cap"
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#preparation .pilier", timeout=20000)
        sl = await txt(page, "#savoirs .seuils-langues")
        R.check(P, "seuils de langue près des savoir-faire anglais et orthographe", all(w in sl for w in ("TOEIC 785", "945", "TOEFL 72", "Voltaire 500", "700")), sl)
        sv = await page.eval_on_selector("#savoirs", "e => e.textContent")
        R.check(P, "savoir-faire M&A : Merge model ajouté, les autres gardés", all(w in sv for w in ("Merge model", "Modélisation LBO", "Valorisation : DCF", "Analyse des états financiers", "Questions fit")), sv[:200])
        await page.screenshot(path=SHOTS + "/parcours-preparation.png", full_page=True)
    await etape(P, "piliers", s())
    fin(P, errs, db); await ctx.close()

async def parcours_cas_limites(b):
    cas = [
        ("métier « Autre » (Juriste d'affaires)", {"metier_vise": "Juriste d'affaires", "annee_actuelle": "M1"}),
        ("poste théorique (Data Analyst, M2)", {"metier_vise": "Data Analyst", "annee_actuelle": "M2"}),
        ("poste rare depuis le Top 3 (Responsable production)", {"metier_vise": "Responsable production", "annee_actuelle": "L3"}),
        ("ancienne valeur « Trading »", {"metier_vise": "Trading", "annee_actuelle": "C2"}),
        ("année non renseignée", {"metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": None}),
        ("rien de renseigné", {"metier_vise": None, "annee_actuelle": None}),
        ("motif logement seulement", {"motif": "logement", "metier_vise": None, "annee_actuelle": None}),
    ]
    for lib, maj in cas:
        P = "Parcours · " + lib
        db = DB(); db.profil.update(dict({"motif": "parcours"}, **maj)); ctx, page, errs = await ctx_for(b, db)
        async def s():
            await page.goto(B + "parcours.html"); await page.wait_for_timeout(2500)
            if "Autre" in P: R.check(P, "avis marqué comme parcours exemple", "parcours exemple" in await txt(page, "#jauge"), await txt(page, "#jauge .help"))
            band = await txt(page, "#bandeau-parcours")
            R.check(P, "aucune mention « théorique », « démo » ou « arrive bientôt »", not any(m in band.lower() for m in ("théorique", "démo", "arrive bientôt", "seul le parcours")), band)
            R.check(P, "page affichée", await page.locator("#actions .action-carte").count() == 3, f"bandeau : {await txt(page, '#bandeau-parcours strong')} · panneau trajectoire ouvert : {not await page.eval_on_selector('#trajectoire', 'e=>e.hidden')} · avis : {await txt(page, '#jauge .jauge-avis__niveau')}")
        await etape(P, "affichage", s())
        fin(P, errs, db); await ctx.close()

async def parcours_en_attente(b):
    """Compte pas encore validé : socle commun seulement (TOEIC, Voltaire, réseau de base), parcours sur mesure flouté"""
    for lib, metier in (("poste de la base (Brand Manager)", "Brand Manager"), ("métier « Autre » (Juriste d'affaires)", "Juriste d'affaires"), ("métier non renseigné", None)):
        P = "Parcours · compte en attente · " + lib
        db = DB(statut="en attente", etape="en attente"); db.profil.update({"motif": "parcours", "metier_vise": metier, "annee_actuelle": "M1"})
        ctx, page, errs = await ctx_for(b, db)
        async def s():
            await page.goto(B + "parcours.html"); await page.wait_for_timeout(2000)
            band = await txt(page, "#bandeau-parcours")
            R.check(P, "bandeau « parcours sur mesure en préparation »", "en préparation" in band, band)
            acts = await txt(page, "#actions")
            R.check(P, "3 bases : TOEIC, Voltaire, réseau", "TOEIC" in acts and "Voltaire" in acts and "personnes" in acts, acts[:160])
            await page.click("#voir-objectifs"); await page.wait_for_timeout(150)
            toutes = await txt(page, "#objectifs")
            R.check(P, "aucune action propre au métier (stage, formation, livre)", not any(m in toutes for m in ("Décrocher", "Lire ", "Suivre ", "Préparer ", "Amazon")), toutes[:200])
            sav = await page.eval_on_selector_all("#savoirs .savoirs__nom", "l => l.map(x => x.innerText)")
            R.check(P, "savoir-faire communs seulement", sav == ["Anglais professionnel", "Français écrit (orthographe)", "CV d'une page et pitch de 2 minutes"], sav)
            R.check(P, "parcours sur mesure flouté et inactif", await page.eval_on_selector("#parcours-complet", "e => e.hasAttribute('inert') && !!e.closest('.flou-zone')"))
            R.check(P, "« Modifier ma trajectoire » masqué", await page.eval_on_selector("[data-traj-open]", "e => e.hidden"))
            R.check(P, "« Ta préparation » (piliers du poste) masquée avant validation", await page.eval_on_selector("#preparation", "e => e.hidden && !e.innerHTML"))
            await page.click("#objectifs [data-action-faite='0']"); await page.wait_for_timeout(300)
            await page.click("dialog [type=submit]"); await page.wait_for_timeout(700)
            R.check(P, "TOEIC « C'est fait » enregistré dans l'historique", any(e.get("categorie") == "certificat" and "TOEIC" in (e.get("titre") or "") for e in db.elements), [e.get("titre") for e in db.elements])
        await etape(P, "affichage", s())
        fin(P, errs, db); await ctx.close()

async def parcours_admin(b):
    P = "Espace Hive · admin"
    db = DB(statut="en attente", etape="en attente", admin=True); db.profil.update({"motif": "les deux", "metier_vise": "Chargé de mission patrimoine", "annee_actuelle": "M1"})
    db.offres.append({"id": "o1", "source": "agence", "nom": "Jean", "agence": "TNL", "ville": "Marseille", "statut": "nouveau", "created_at": "2026-11-30T10:00:00Z"})
    db.campus.append({"id": "c2", "nom": "Université Paris Dauphine-PSL", "lieu": "Paris", "statut": "proposé", "lat": None, "lon": None, "autour": None, "propose_par": UID, "created_at": "2026-12-01T09:00:00Z"})
    db.signaux.append({"id": "s1", "user_id": UID, "type": "retour", "page": "parcours", "element": "Césure P1", "message": "Pas de stage", "statut": "nouveau", "created_at": "2026-12-01T09:00:00Z"})
    ctx, page, errs = await ctx_for(b, db)
    async def s():
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1500)
        R.note(P, "compteurs", await page.eval_on_selector_all(".stat-chip", "e=>e.map(x=>x.innerText.replace(/\\n/g,' '))"))
        await page.click("[data-valider] >> nth=0"); await page.wait_for_timeout(700)
        R.check(P, "valider un compte", db.profil["statut_compte"] == "validé")
        await page.wait_for_timeout(500)
        if await page.locator("[data-statut-offre]").count():
            await page.select_option("[data-statut-offre] >> nth=0", index=1); await page.wait_for_timeout(300)
            R.check(P, "changer le statut d'un logement proposé", db.offres[0]["statut"] != "nouveau", db.offres[0]["statut"])
        if await page.locator("[data-campus-ok]").count():
            await page.click("[data-campus-ok] >> nth=0"); await page.wait_for_timeout(400)
            R.check(P, "valider un campus proposé", any(c["id"] == "c2" and c["statut"] == "validé" for c in db.campus))
        await page.select_option("[data-statut-signal] >> nth=0", "traité"); await page.wait_for_timeout(300)
        R.check(P, "difficulté marquée traitée", db.signaux[0]["statut"] == "traité")
        await page.select_option('[data-rattacher-poste="0"]', "ma-regional"); await page.click('[data-rattacher="0"]'); await page.wait_for_timeout(600)
        R.check(P, "rattacher un métier « Autre »", db.profil["metier_vise"] == "Analyste Corporate Finance · M&A régional" and db.profil.get("metier_autre") == "Chargé de mission patrimoine")
        if await page.locator("#form-prop").count():
            await page.select_option("#form-prop [name=user_id]", index=1); await page.select_option("#form-prop [name=logement_id]", index=1)
            n0 = len(db.props); await page.click("#form-prop [type=submit]"); await page.wait_for_timeout(500)
            R.check(P, "proposer un logement à un élève", len(db.props) == n0 + 1)
        await page.screenshot(path=SHOTS + "/admin.png", full_page=True)
    await etape(P, "tâches de l'équipe", s())
    fin(P, errs, db); await ctx.close()

async def parcours_mobile(b):
    P = "Parcours · téléphone"
    db = DB(); db.profil.update({"motif": "parcours", "metier_vise": "Analyste M&A · Mid Cap", "annee_actuelle": "M1"}); ctx, page, errs = await ctx_for(b, db, MOB)
    for url in ("parcours.html", "explorer.html", "compte.html"):
        async def s(url=url):
            await page.goto(B + url); await page.wait_for_timeout(1500)
            R.check(P, f"{url} sans débordement", await debord(page) <= 0)
            await page.screenshot(path=SHOTS + "/mob-p-" + url.split(".")[0] + ".png", full_page=True)
        await etape(P, url, s())
    async def s2():
        await page.goto(B + "parcours.html"); await page.wait_for_timeout(1500)
        vis = lambda sel: page.eval_on_selector(sel, "e => !!(e.offsetWidth || e.offsetHeight)")
        R.check(P, "onglet Maintenant par défaut : Cette semaine seule", await vis("#maintenant") and not await vis("#plan") and not await vis("#savoirs"))
        await page.click("[data-onglet-btn=entretiens]"); await page.wait_for_timeout(200)
        R.check(P, "onglet Entretiens : savoir-faire et Comprendre mon objectif", await vis("#savoirs") and await vis("#comprendre") and not await vis("#maintenant"))
        await page.click("[data-onglet-btn=plan]"); await page.wait_for_timeout(200)
        R.check(P, "onglet Mon plan : frise et période ouverte juste sous son point", await vis("#plan") and await page.evaluate("(()=>{const n=document.querySelector('#annees [aria-pressed=true]'), o=document.querySelector('#options'); return !!n && o.getBoundingClientRect().top >= n.getBoundingClientRect().bottom - 1 && o.getBoundingClientRect().top - n.getBoundingClientRect().bottom < 40})()"))
        await page.screenshot(path=SHOTS + "/mob-p-plan.png", full_page=True)
        await page.click('#annees [data-annee="M1"]'); await page.wait_for_timeout(250)
        R.check(P, "fenêtre d'une année lisible sur téléphone", await page.evaluate("(()=>{const d=document.querySelector('dialog[open]'); if(!d) return false; const r=d.getBoundingClientRect(); return r.width<=360 && r.left>=0})()"))
        await page.screenshot(path=SHOTS + "/mob-p-annee.png")
    await etape(P, "fenêtre année", s2())
    fin(P, errs, db); await ctx.close()
    db = DB(statut="validé", admin=True); db.profil.update({"metier_vise": "Gestionnaire de patrimoine", "annee_actuelle": "M1"}); ctx, page, errs = await ctx_for(b, db, MOB)
    async def s3():
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1500)
        R.check(P, "Espace Hive sans débordement", await debord(page) <= 0)
    await etape(P, "admin", s3())
    fin(P + " (admin)", errs, db); await ctx.close()

async def main():
    quoi = sys.argv[1] if len(sys.argv) > 1 else "tout"
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])
        groupes = {
            "immo": [immo_visiteur, immo_inscription, immo_valide, immo_campus_sans_coord, immo_autre_ville, immo_mobile],
            "parcours": [parcours_apercu, parcours_inscription, parcours_annees, parcours_interactions, parcours_preparation, parcours_cas_limites, parcours_en_attente, parcours_admin, parcours_mobile],
        }
        for g, fns in groupes.items():
            if quoi not in ("tout", g): continue
            for fn in fns:
                try: await fn(b)
                except Exception as e: R.add("KO", fn.__name__, "plantage du scénario", traceback.format_exc().splitlines()[-1])
        await b.close()
    json.dump(R.rows, open(f"{_SHOTS}/campagne_{quoi}.json", "w"), ensure_ascii=False, indent=1)
    ok = sum(r["statut"] == "OK" for r in R.rows); ko = sum(r["statut"] == "KO" for r in R.rows)
    print(f"\nBILAN {quoi} : {ok} OK, {ko} KO, {sum(r['statut'] == 'NOTE' for r in R.rows)} notes")

if __name__ == "__main__": asyncio.run(main())
