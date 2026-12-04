import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp=None, logged=True):
    ctx = await b.new_context(viewport=vp or {"width": 1440, "height": 900})
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    for pat in ("https://fonts.**/**", "https://tile.openstreetmap.org/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://www.clarity.ms/**"):
        await ctx.route(pat, lambda r: r.abort())
    init = "localStorage.setItem('hive.consentement','\"non\"');"
    if logged: init += "localStorage.setItem('hive.auth', JSON.stringify(%s));" % json.dumps(db.session())
    await ctx.add_init_script(init)
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

def eleve(metier="Analyste M&A · Mid Cap", annee="M1"):
    db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente", "metier_vise": metier, "motif": "les deux", "annee_actuelle": annee})
    return db

async def txt(page, sel): return (await page.inner_text(sel)).replace("\n", " | ")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])

        # 1. Élève en M1, objectif M&A Mid Cap
        db = eleve()
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000)
        ordre = await page.evaluate("[...document.querySelectorAll('.page > section, .page > div')].map(x => x.id || x.className.split(' ')[0]).join(' > ')")
        print("ORDRE:", ordre)
        print("3 actions:", await page.eval_on_selector_all("#actions .action-carte__texte strong", "e=>e.map(x=>x.textContent)"))
        print("charge:", await page.inner_text("#charge"))
        print("jauge:", await txt(page, "#jauge .jauge-avis__haut"), "|", await page.inner_text("#jauge .jauge-avis__texte"))
        print("années:", await page.eval_on_selector_all("#annees .year", "e=>e.map(x=>x.querySelector('.year__label').textContent+' '+x.querySelector('.year__status').textContent+' '+(x.querySelector('.frise__choix')||{}).textContent+(x.dataset.annee?' [ouvrable]':''))"))
        print("détail:", await page.inner_text("#detail"))
        await page.screenshot(path=_SHOTS + "/p3-desktop.png", full_page=True)
        score0 = int(await page.get_attribute("#jauge [role=meter]", "aria-valuenow"))
        # Résumé L3 → ajout d'un stage
        await page.click('[data-annee="L3"]'); await page.wait_for_timeout(200)
        print("DIALOGUE L3:", await page.inner_text("dialog[open] h2"), "| catégories:", await page.eval_on_selector_all("dialog[open] .histo h3", "e=>e.map(x=>x.textContent)"))
        await page.click('dialog[open] [data-ajout="stage"]'); await page.wait_for_timeout(100)
        await page.fill("dialog[open] [name=titre]", "Assistant analyste financier"); await page.fill("dialog[open] [name=structure]", "Cabinet Exco · Marseille")
        await page.select_option("dialog[open] [name=poste_id]", "audit-t2"); await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        print("  après ajout:", await page.inner_text("dialog[open] .histo__liste"), "| base:", [(e["categorie"], e["periode"], e["titre"], e.get("poste_id")) for e in db.elements])
        await page.screenshot(path=_SHOTS + "/p3-dialog.png")
        await page.click("dialog[open] [data-fermer]"); await page.wait_for_timeout(150)
        print("  brique L3:", await txt(page, '[data-annee="L3"] .brick'))
        # Savoir-faire maîtrisé
        for _ in range(2): await page.click('#savoirs [data-savoir="0"]'); await page.wait_for_timeout(300)
        print("SAVOIRS:", await page.inner_text("#savoirs-contenu .sub"), "| base:", [(e["titre"], e.get("statut")) for e in db.elements if e["categorie"] == "savoir"])
        # Action networking → C'est fait
        idx = await page.evaluate("[...document.querySelectorAll('#actions .action-carte__texte strong')].findIndex(x => /Contacter/.test(x.textContent))")
        if idx < 0:
            await page.click("#voir-objectifs"); await page.wait_for_timeout(100)
            await page.click("#objectifs .action-carte:has-text('Contacter') [data-action-faite]")
        else:
            await page.click(f"#actions .action-carte >> nth={idx} >> [data-action-faite]")
        await page.wait_for_timeout(150)
        print("NETWORKING form:", await page.inner_text("dialog[open] h2"), "| personnes:", await page.input_value("dialog[open] [name=personnes]"))
        await page.fill("dialog[open] [name=titre]", "Afterwork anciens KEDGE en M&A"); await page.fill("dialog[open] [name=personnes]", "6")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(400)
        score1 = int(await page.get_attribute("#jauge [role=meter]", "aria-valuenow"))
        print("  jauge avant/après (stage + savoir + réseau):", score0, "→", score1, "|", await page.inner_text("#jauge .jauge-avis__niveau strong"))
        await page.click("#comprendre details:nth-of-type(2) summary"); print("  pourquoi:", await txt(page, "#pourquoi ul"))
        # Signaler une erreur
        await page.click('[data-signaler="Cette semaine"]'); await page.wait_for_timeout(100)
        await page.fill("dialog[open] [name=message]", "Le TOEIC devrait passer avant"); await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(300)
        print("SIGNAL:", [(x["type"], x["element"], x["message"]) for x in db.signaux], "| boutons signaler:", await page.locator(".signaler").count())
        # Retour sur une période
        await page.click('[data-periode="C1"]'); await page.wait_for_timeout(100)
        await page.click("[data-retour-periode]"); await page.wait_for_timeout(100)
        print("  dialogue retour:", await page.inner_text("dialog[open] .sub")); await page.fill("dialog[open] [name=message]", "Alternance chez EY à partir de septembre")
        await page.click("dialog[open] [type=submit]"); await page.wait_for_timeout(300)
        print("RETOUR:", db.signaux[-1]["type"], db.signaux[-1]["element"], "|", db.signaux[-1]["message"], "| tag:", await page.locator('[data-periode="C1"] .tag--retour').count())
        # Modifier la trajectoire : M2 et M&A Large Cap
        await page.click("[data-traj-open]"); await page.select_option("#choix-metier", "ma-large"); await page.select_option("#choix-annee", "M2"); await page.wait_for_timeout(100)
        print("TRAJECTOIRE jauge en direct:", await txt(page, "#jauge-choix .jauge-avis__haut"))
        await page.click("[data-recalc]"); await page.wait_for_timeout(500)
        print("  profil:", db.profil.get("annee_actuelle"), "/", db.profil.get("metier_vise"))
        print("  années:", await page.eval_on_selector_all("#annees .year", "e=>e.map(x=>x.querySelector('.year__label').textContent+' '+x.querySelector('.year__status').textContent+' '+(x.querySelector('.frise__choix')||{}).textContent)"))
        print("  3 actions:", await page.eval_on_selector_all("#actions .action-carte__texte strong", "e=>e.map(x=>x.textContent)"))
        print("  jauge:", await txt(page, "#jauge .jauge-avis__haut"), "|", await page.inner_text("#jauge .jauge-avis__texte"))
        print("  réseau:", await page.locator("#pourquoi .jauge-avis__reseau").count(), "| erreurs:", errs)
        await page.screenshot(path=_SHOTS + "/p3-m2.png", full_page=True)
        await ctx.close()

        # 2. Profil sans année : le panneau s'ouvre
        db = eleve("Data Analyst", None)
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000)
        print("SANS ANNÉE: panneau ouvert:", await page.locator("#trajectoire").is_visible(), "|", await page.inner_text("#traj-aide"), "| erreurs:", errs)
        await ctx.close()

        # 3. Exemples de l'avis (formulaire d'inscription, KEDGE)
        db = DB(); db.profil.update({"statut_compte": "en attente", "etape": "parcours", "motif": "parcours", "metier_vise": None, "linkedin_url": None})
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(1200)
        for poste, annee in (("ma-mid", "L3"), ("ma-large", "L3"), ("ma-large", "M2"), ("audit-b4", "M2")):
            fam = "ma" if poste.startswith("ma") else "audit"
            await page.select_option("[name=domaine]", fam); await page.select_option("[name=metier_vise]", poste); await page.select_option("[name=annee_actuelle]", annee); await page.wait_for_timeout(100)
            print(f"AVIS {poste} depuis {annee}:", await txt(page, "[data-jauge-form] .jauge-avis__haut"))
        await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/x"); await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(600)
        print("  enregistré:", db.profil.get("metier_vise"), db.profil.get("annee_actuelle"), "| erreurs:", errs)
        await ctx.close()

        # 4. Visiteur : aperçu, le reste flouté et inactif
        db = DB()
        ctx, page, errs = await ctx_for(b, db, logged=False)
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#apercu-jauge .apercu__invite", timeout=20000); await page.select_option("#apercu-ecole", "KEDGE"); await page.wait_for_selector("#apercu-jauge .jauge-avis", timeout=5000)
        print("VISITEUR aperçu:", await txt(page, "#apercu-etape strong"), "| flou inactif:", await page.eval_on_selector("#parcours-complet", "e=>e.inert"), "| erreurs:", errs)
        await ctx.close()

        # 5. Espace Hive
        db = DB(statut="en attente", etape="en attente", admin=True)
        db.signaux.append({"id": "s1", "user_id": db.profil["id"], "type": "erreur", "page": "parcours", "element": "Échelle d'accès", "message": "Une marche manque", "statut": "nouveau", "created_at": "2026-11-30T15:00:00Z"})
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1200)
        print("ADMIN chips:", await page.eval_on_selector_all(".stat-chip", "e=>e.map(x=>x.innerText.replace(/\\n/g,''))")[-1:] if False else (await page.eval_on_selector_all(".stat-chip", "e=>e.map(x=>x.innerText.replace(/\\n/g,''))"))[-1])
        print("  signalements:", await txt(page, "#signalements .admin-row"))
        await page.select_option("[data-statut-signal]", "traité"); await page.wait_for_timeout(300)
        print("  statut:", db.signaux[0]["statut"], "| erreurs:", errs)
        await ctx.close()

        # 6. Téléphone
        db = eleve("Consultant ESG, RSE", "C1")
        ctx, page, errs = await ctx_for(b, db, {"width": 360, "height": 780})
        await page.goto(B + "parcours.html"); await page.wait_for_selector("#actions .action-carte", timeout=15000)
        over = await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
        print("MOBILE 360 débordement:", over, "| erreurs:", errs)
        await page.screenshot(path=_SHOTS + "/p3-mobile.png", full_page=True)
        await page.click("[data-onglet-btn=plan]"); await page.wait_for_timeout(200)
        await page.screenshot(path=_SHOTS + "/p3-mobile-plan.png", full_page=True)
        await page.click('#options [data-annee="CES"]'); await page.wait_for_timeout(200)
        print("  césure en cours : ajouter ce que j'ai fait →", (await page.inner_text("dialog[open] h2")).replace("\n", " "))
        await page.screenshot(path=_SHOTS + "/p3-mobile-dialog.png")
        await ctx.close()
        await b.close()

if __name__ == "__main__": asyncio.run(main())
