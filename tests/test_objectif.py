import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
"""Règle du 02/12 : viser l'objectif dès qu'il est réaliste (plan Mon parcours)."""
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
B = ("file://" + _ROOT + "/")
OK, KO = [], []

def check(nom, cond, detail=""):
    (OK if cond else KO).append(nom)
    print(("✔ " if cond else "✘ ") + nom + (" | " + str(detail)[:300] if detail != "" else ""), flush=True)

async def ctx_for(b, db, vp=None):
    ctx = await b.new_context(viewport=vp or {"width": 1440, "height": 900})
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://www.clarity.ms/**"):
        await ctx.route(pat, lambda r: r.abort())
    await ctx.add_init_script("localStorage.setItem('hive.consentement','\"non\"');localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session()))
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

def eleve(metier="Analyste M&A · Mid Cap", annee="M1", choix=None):
    db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente", "metier_vise": metier, "motif": "les deux", "annee_actuelle": annee, "parcours_choix": choix})
    return db

async def ouvrir(page, per):
    await page.click(f'[data-periode="{per}"]'); await page.wait_for_timeout(150)
    opts = await page.eval_on_selector_all("#options-contenu .level", "e=>e.map(x=>({niv:x.querySelector('small').textContent, nom:x.querySelector('strong').textContent, choisi:x.getAttribute('aria-pressed')==='true'}))")
    note = await page.inner_text("#options-contenu .periode__note") if await page.locator("#options-contenu .periode__note").count() else ""
    return opts, note

def choisi(opts): return next((o["nom"] for o in opts if o["choisi"]), None)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])

        # 1. KEDGE (Top 10), M1, Mid Cap, rien fait : réaliste en césure P2
        db = eleve(); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        tags = await page.eval_on_selector_all("#annees .tag--realiste", "e=>e.map(x=>x.closest('[data-periode]').dataset.periode)")
        check("Mid Cap depuis KEDGE : étiquette « Objectif réaliste » sur la césure P2", tags == ["C2"], tags)
        o1, n1 = await ouvrir(page, "C1")
        check("césure P1 : Mid Cap proposé en Haut (« tente-le »)", o1[0]["nom"] == "M&A mid cap · boutique réputée" and "tenter" in n1.lower(), (o1, n1))
        check("césure P1 : l'option conseillée reste la voie d'accès", choisi(o1) == "Audit · Big Four", choisi(o1))
        o2, n2 = await ouvrir(page, "C2")
        check("césure P2 : Mid Cap conseillé et coché par défaut", choisi(o2) == "M&A mid cap · boutique réputée" and o2[1]["niv"].startswith("Cible"), o2)
        check("césure P2 : small cap en Sécurité, large cap en Haut", o2[2]["nom"] == "M&A small cap" and o2[0]["nom"].startswith("M&A large cap"), o2)
        check("césure P2 : note « ton objectif devient réaliste ici »", "devient réaliste ici" in n2 and "Top 10" in n2, n2)
        oe, _ = await ouvrir(page, "CDI")
        check("premier emploi : Analyste M&A mid cap conseillé", choisi(oe) == "Analyste M&A mid cap · boutique réputée", oe)
        acts = await page.eval_on_selector_all("#objectifs .action-carte__texte strong", "e=>e.map(x=>x.textContent)")
        check("action stage : vise la cible du plan", any("Décrocher ton stage" in a for a in acts), [a for a in acts if "Décrocher" in a])
        detail = await page.text_content("#detail")
        check("« Comprendre mon objectif » : moment d'accès affiché", "Réaliste à la césure P2" in detail, detail)
        await page.screenshot(path=_SHOTS + "/objectif-mid.png", full_page=True)
        check("aucune erreur JS (1)", not errs, errs); await ctx.close()

        # 2. Travail de l'élève → avis « Réaliste » → objectif avancé d'une période (césure P1)
        db = eleve()
        db.elements = [
            {"id": "e1", "user_id": db.profil["id"], "categorie": "stage", "periode": "L3", "titre": "Stage TS", "structure": "Big Four", "poste_id": "ts-b4", "created_at": "2026-06-01T10:00:00Z"},
            {"id": "e2", "user_id": db.profil["id"], "categorie": "networking", "periode": "M1", "titre": "Anciens M&A", "personnes": 12, "created_at": "2026-10-01T10:00:00Z"},
        ] + [{"id": "s%d" % i, "user_id": db.profil["id"], "categorie": "savoir", "periode": "M1", "titre": t, "statut": "maitrise", "created_at": "2026-10-01T10:00:00Z"}
             for i, t in enumerate(["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Analyse des états financiers"])]
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        score = int(await page.get_attribute("#jauge [role=meter]", "aria-valuenow"))
        tags = await page.eval_on_selector_all("#annees .tag--realiste", "e=>e.map(x=>x.closest('[data-periode]').dataset.periode)")
        check("avis « Réaliste » : étiquette avancée en césure P1", score >= 70 and tags == ["C1"], (score, tags))
        o1, n1 = await ouvrir(page, "C1")
        check("césure P1 : Mid Cap conseillé, note « une période plus tôt »", choisi(o1) == "M&A mid cap · boutique réputée" and "plus tôt" in n1, (o1, n1))
        await ctx.close()

        # 3. Un choix déjà fait n'est jamais modifié
        #    a) ancien format (position) : {ma: {p2: 1}} = « M&A small cap » avant la règle
        db = eleve(choix={"ma": {"p2": 1}}); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        o2, _ = await ouvrir(page, "C2")
        check("ancien choix (position) relu : small cap reste choisi en P2", choisi(o2) == "M&A small cap", o2)
        await ctx.close()
        #    b) option qui disparaît : gardée en 4e carte « Ton choix »
        db = eleve(choix={"ma-mid": {"p2": "Transaction Services · Big Four"}}); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        o2, n2 = await ouvrir(page, "C2")
        check("option disparue gardée en 4e carte et toujours choisie", len(o2) == 4 and choisi(o2) == "Transaction Services · Big Four" and o2[3]["niv"] == "Ton choix", o2)
        check("note : le choix est gardé", "gardée" in n2 or "reste ton choix" in n2, n2)
        frise = await page.inner_text('[data-periode="C2"] .frise__choix')
        check("frise : le choix gardé s'affiche", frise == "Transaction Services · Big Four", frise)
        #    c) nouveau choix enregistré par intitulé, sous le poste
        await page.click('#options-contenu [data-choix="1"]'); await page.wait_for_timeout(400)
        check("nouveau choix enregistré par intitulé", (db.profil.get("parcours_choix") or {}).get("ma-mid", {}).get("p2") == "M&A mid cap · boutique réputée", db.profil.get("parcours_choix"))
        check("aucune erreur JS (3)", not errs, errs); await ctx.close()

        # 4. Large Cap depuis KEDGE : réaliste au stage de fin d'études, tenté en P2
        db = eleve("Analyste M&A · Large Cap, bulge bracket"); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        tags = await page.eval_on_selector_all("#annees .tag--realiste", "e=>e.map(x=>x.closest('[data-periode]').dataset.periode)")
        o2, n2 = await ouvrir(page, "C2"); of, _ = await ouvrir(page, "M2"); oe, _ = await ouvrir(page, "CDI")
        check("Large Cap : réaliste en fin d'études", tags == ["M2"], tags)
        check("Large Cap : tenté en Haut en P2", o2[0]["nom"].startswith("M&A large cap") and "tenter" in n2.lower(), (o2, n2))
        check("Large Cap : conseillé en fin d'études et au premier emploi", choisi(of).startswith("M&A large cap") and choisi(oe).startswith("Analyste M&A large cap"), (choisi(of), choisi(oe)))
        await ctx.close()

        # 5. Small Cap depuis KEDGE : réaliste dès la césure P1
        db = eleve("Analyste M&A · Small Cap, boutique"); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        o1, n1 = await ouvrir(page, "C1")
        check("Small Cap : conseillé dès la césure P1", choisi(o1) == "M&A small cap" and "devient réaliste ici" in n1, (o1, n1))
        await ctx.close()

        # 6. Métier en construction (Brand Manager, L3) : étiquette et note sur la période réaliste
        db = eleve("Brand Manager", "L3"); ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        tags = await page.eval_on_selector_all("#annees .tag--realiste", "e=>e.map(x=>x.closest('[data-periode]').dataset.periode)")
        per = tags[0] if tags else None
        if per:
            o, n = await ouvrir(page, per)
            check("Brand Manager : objectif conseillé sur la période réaliste", choisi(o) == "Brand Manager" and "devient réaliste ici" in n, (per, o, n))
        else: check("Brand Manager : une période réaliste", False, tags)
        check("aucune erreur JS (6)", not errs, errs); await ctx.close()

        # 7. Téléphone : la note et l'étiquette restent lisibles
        db = eleve(); ctx, page, errs = await ctx_for(b, db, {"width": 360, "height": 780})
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        if await page.locator('[data-onglet-btn="plan"]').count(): await page.click('[data-onglet-btn="plan"]'); await page.wait_for_timeout(150)
        await page.click('[data-periode="C2"]'); await page.wait_for_timeout(200)
        large = await page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
        check("téléphone : pas de débordement horizontal", large)
        await page.locator("#options").scroll_into_view_if_needed(); await page.screenshot(path=_SHOTS + "/objectif-mobile.png")
        await ctx.close()

        # 8. Incident du 04/12 : à l'inscription, l'avis ignorait le campus choisi à l'étape d'avant (6/100 au lieu de 51/100)
        db = DB(); db.profil.update({"motif": None, "etape": "criteres", "statut_compte": "en attente", "prenom": None, "nom": None, "programme": None, "campus_id": None,
                                     "metier_vise": None, "linkedin_url": None, "annee_actuelle": None})
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1000)
        await page.click("label:has([value=parcours])")
        await page.fill("[name=prenom]", "Inès"); await page.fill("[name=nom]", "Martin"); await page.fill("[name=programme_type]", "PGE")
        await page.select_option("[name=annee_etude]", "M1"); await page.select_option("[name=majeure]", "Finance")
        luminy = [v for v, t in await page.eval_on_selector_all("[name=campus_id] option", "o=>o.map(x=>[x.value,x.textContent])") if "Luminy" in t][0]
        await page.select_option("[name=campus_id]", luminy)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        await page.select_option("[name=domaine]", "ma"); await page.wait_for_timeout(100)
        await page.select_option("[name=metier_vise]", "ma-mid"); await page.select_option("[name=annee_actuelle]", "M1"); await page.wait_for_timeout(200)
        a_inscription = (await page.inner_text("[data-jauge-form] .jauge-avis__niveau")).replace("\n", " ")
        await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/ines-martin")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(900)
        db.profil.update({"statut_compte": "validé"})
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#annees .year", timeout=15000, state="attached")
        a_parcours = (await page.inner_text(".jauge-avis__niveau")).replace("\n", " ")
        check("même avis à l'inscription et dans Mon parcours (KEDGE Luminy, Mid Cap, M1)", "51/100" in a_inscription and "51/100" in a_parcours, (a_inscription, a_parcours))
        await ctx.close()

        await b.close()
    print(f"\nBILAN objectif : {len(OK)} OK, {len(KO)} KO")

asyncio.run(main())
