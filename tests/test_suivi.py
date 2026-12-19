"""Suivi de recherche (Espace Hive), parrainage, mails de conseils (19/12)."""
import asyncio, sys, os, datetime, json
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

async def admin(b):
    for d, attendu in [(jour(120), "En attente"), (jour(60), "Reprise de contact"), (jour(20), "Période rouge"), (None, "Sans date")]:
        db = DB(admin=True); db.profil.update({"motif": "logement", "date_entree": d, "stage_debut": None})
        ctx, page, errs = await TZ.ctx_for(b, db)
        await page.goto(TZ.B + "admin.html"); await page.wait_for_selector("#eleves", timeout=15000)
        t = await page.inner_text("#eleves")
        verif("Espace Hive : statut « " + attendu + " »", attendu in t, t[:300])
        if attendu == "Reprise de contact":
            verif("Espace Hive : compteur du filtre", "Reprise de contact · 1" in t, t[:300])
            await page.click('[data-filtre-suivi="rouge"]'); await page.wait_for_timeout(400)
            verif("Espace Hive : filtre Période rouge vide", "Aucun élève avec ce statut" in await page.inner_text("#eleves"))
            await page.click('[data-filtre-suivi=""]'); await page.wait_for_timeout(400)
            await page.evaluate("document.querySelector('#eleves details.eleve').open = true")
            await page.select_option('[data-suivi] [name="suivi_statut"]', "logé")
            await page.fill('[data-suivi] [name="suivi_raison"]', "Studio via Hive")
            await page.check('[data-suivi] [name="suivi_par_hive"]')
            await page.fill('[data-suivi] [name="relance_le"]', jour(3))
            await page.click('[data-suivi] [type="submit"]'); await page.wait_for_timeout(600)
            verif("Espace Hive : suivi enregistré (Logé grâce à Hive, relance)", db.profil.get("suivi_statut") == "logé" and db.profil.get("suivi_par_hive") is True and db.profil.get("relance_le") == jour(3), {k: db.profil.get(k) for k in ("suivi_statut", "suivi_par_hive", "relance_le")})
            verif("Espace Hive : section Parrainage", await page.locator("#parrainage").count() == 1)
        verif("Espace Hive (" + attendu + ") : aucune erreur", not errs, errs); await ctx.close()

async def non_termine(b):
    db = DB(admin=True, statut="en attente", etape="parcours"); db.profil.update({"motif": "parcours", "est_test": False})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "admin.html"); await page.wait_for_selector("#eleves", timeout=15000)
    verif("Espace Hive : « Inscription non terminée (étape parcours) »", "Inscription non terminée (étape parcours)" in await page.inner_text("#eleves"))
    verif("Espace Hive : compteur des inscriptions non terminées", "1 inscription(s) non terminée(s)" in (await page.inner_text(".stat-chips")).replace("\n", " "))
    verif("Espace Hive (non terminée) : aucune erreur", not errs, errs); await ctx.close()

async def compte(b):
    db = DB(); db.profil.update({"motif": "logement"})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await ctx.grant_permissions(["clipboard-read", "clipboard-write"])
    await page.goto(TZ.B + "compte.html"); await page.wait_for_selector("[data-lien-parrain]", timeout=15000)
    v = await page.input_value("[data-lien-parrain]")
    verif("Compte : lien de parrainage personnel", v == "https://hive-student.fr/?parrain=abc12345", v)
    await page.wait_for_timeout(300)
    verif("Compte : nombre de filleuls", "2 inscrit(s) · 1 logé(s)" in await page.inner_text(".parrainage"))
    t = (await page.inner_text(".parrainage")).replace("\xa0", " ")
    verif("Compte : 50 € et 10 % annoncés", "50 €" in t and "10 %" in t, t[:200])
    await page.click("[data-copier-lien]"); await page.wait_for_timeout(200)
    verif("Compte : lien copié", await page.evaluate("navigator.clipboard.readText()") == v)
    await page.uncheck("[data-mails-ok]"); await page.wait_for_timeout(400)
    verif("Compte : refuser les mails de conseils", db.profil.get("mails_ok") is False, db.profil.get("mails_ok"))
    verif("Compte : aucune erreur", not errs, errs); await ctx.close()

async def inscription(b):
    db = DB(statut="en attente", etape="bienvenue"); db.profil.update({"motif": None, "prenom": None, "campus_id": None})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "index.html?parrain=abc12345"); await page.wait_for_timeout(1500)
    verif("Lien de parrainage gardé 30 jours", '"abc12345"' in (await page.evaluate("localStorage.getItem('hive.parrain')") or ""))
    # (en local, file:// peut perdre l'écriture au changement de page : on la garde pour ce contrôle d'affichage)
    await ctx.add_init_script("if (!localStorage.getItem('hive.parrain')) localStorage.setItem('hive.parrain', JSON.stringify({code: 'abc12345', le: new Date().toISOString()}));")
    await page.goto(TZ.B + "compte.html")
    try:
        await page.wait_for_selector('input[name="parrain_email"]', timeout=15000)
        verif("Inscription : champ « Qui t'a recommandé Hive ? »", True)
        try: await page.wait_for_function("document.getElementById('compte').innerText.includes(\"lien d'un ami\")", timeout=5000); ok = True
        except Exception: ok = False
        await page.wait_for_timeout(500)
        pv = await page.input_value('input[name="parrain_email"]')
        verif("Inscription : parrain rempli tout seul (prénom, email masqué)", pv == "Loïc · l•••@gmail.com", pv)
        verif("Inscription : lien d'un ami reconnu", ok, "" if ok else (await page.evaluate("localStorage.getItem('hive.parrain')"), (await page.inner_text("#compte"))[-300:]))
    except Exception as e:
        verif("Inscription : champ « Qui t'a recommandé Hive ? »", False, str(e)[:100])
    verif("Inscription : aucune erreur", not errs, errs); await ctx.close()

async def linkedin(b):
    db = DB(); db.profil.update({"motif": "les deux", "annee_actuelle": "M1", "linkedin_etat": "lu", "linkedin_lu_le": "2026-12-19T12:30:00Z", "linkedin_vu_le": None, "linkedin_data": {
        "titre": "Étudiant KEDGE", "experiences": [{"poste": "Private Equity Intern", "entreprise": "Renovio", "debut": "2024-09", "fin": "2025-02", "duree": "6 mos", "type": "Internship"},
                                                   {"poste": "Analyste", "entreprise": "CACEIS", "debut": "2022-09", "fin": "2023-02", "type": None}],
        "certifications": [{"nom": "TOEIC 950", "emetteur": "ETS", "date": "2023-05"}], "competences": ["Finance"],
        "formations": [{"ecole": "KEDGE Business School", "diplome": "Master", "domaine": "Finance", "debut": "2021-09", "fin": "2024-06"},
                       {"ecole": "ESSEC Business School", "diplome": "Master 2 (M2)", "debut": "2025-08", "fin": "2026-12"}]}})
    db.elements.append({"id": "e-manuel", "categorie": "stage", "periode": "C1", "sous_type": "Stage", "titre": "Analyste Risk", "structure": "CACIB", "created_at": "2026-12-02T10:00:00Z"})
    db.profil["linkedin_data"]["experiences"].append({"poste": "Analyst risk", "entreprise": "Crédit Agricole CIB", "debut": "2022-02", "type": "Internship"})
    db.profil["linkedin_data"]["experiences"].append({"poste": "Co-Founder", "entreprise": "Ceepia", "debut": "2025-10", "type": "Permanent"})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "parcours.html")
    try:
        await page.wait_for_selector("#linkedin-import:not([hidden])", timeout=15000, state="attached")
        t = await page.inner_text("#linkedin-import")
        verif("Parcours : proposition « Trouvé sur ton LinkedIn » (5 éléments, doublon CACIB écarté)", "5 élément(s)" in t and "Private Equity Intern" in t and "TOEIC" in t and "Crédit Agricole" not in t, t[:400])
        n0 = len(db.elements)
        await page.evaluate("document.querySelector('[data-li-ajouter]').click()"); await page.wait_for_timeout(1500)
        per = {(e.get("structure") or e.get("titre")): e.get("periode") for e in db.elements[n0:]}
        attendu = {"Renovio": "M2", "CACEIS": "C2", "Ceepia": "APRES", "ESSEC Business School": "APRES", "ETS": "C2"}
        verif("Parcours : périodes d'après la fin du programme (KEDGE 2024)", per == attendu, per)
        verif("Parcours : proposition marquée vue", bool(db.profil.get("linkedin_vu_le")))
        pe = [e for e in db.elements[n0:] if e.get("structure") == "Renovio"]
        verif("Parcours : stage Private Equity relié au métier (pe-mid)", pe and pe[0].get("poste_id") == "pe-mid", pe and pe[0].get("poste_id"))
        frise = await page.inner_text("#annees")
        verif("Parcours : frise avec « Avant la L3 » et « Après le M2 »", "Avant la L3" in frise and "Après le M2" in frise, frise[:200])
        det = await page.evaluate("(() => { const d = document.querySelector('#pourquoi'); return d ? d.textContent : ''; })()")
        verif("Avis : détail par élément et meilleur diplôme (ESSEC)", "Ce que chaque élément" in det and "Renovio" in det and "ESSEC" in det and "famille proche" in det, (await page.evaluate("(() => { const d = document.querySelector('#pourquoi'); return d ? d.textContent : 'ABSENT'; })()"))[:700])
    except Exception as e:
        verif("Parcours : proposition LinkedIn", False, str(e)[:150])
    verif("Parcours LinkedIn : aucune erreur", not errs, errs); await ctx.close()

async def savoirs_rapides(b):
    db = DB(admin=True); db.profil.update({"motif": "les deux", "annee_actuelle": "M1", "metier_vise": "Analyste M&A · Mid Cap"})
    db.elements.append({"id": "autre-eleve", "user_id": "un-autre-eleve", "categorie": "savoir", "titre": "Merge model", "statut": "maitrise", "created_at": "2026-12-18T10:00:00Z"})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "parcours.html")
    try:
        await page.wait_for_selector("[data-pil-savoir]", timeout=15000, state="attached")
        avant = await page.evaluate("[...document.querySelectorAll('[data-pil-savoir]')].map(b => b.className + '|' + b.textContent)")
        verif("Admin : ses pastilles ne montrent pas celles d'un autre élève", not any("Merge model" in x and "maitrise" in x for x in avant), avant)
        await page.evaluate("document.querySelector('[data-pil-savoir=\"0\"]').click()")
        cls = await page.evaluate("document.querySelector('[data-pil-savoir=\"0\"]').className")
        verif("Pastille : change tout de suite (avant l'enregistrement)", "en_cours" in cls, cls)
        await page.evaluate("document.querySelector('[data-pil-savoir=\"0\"]').click()")
        await page.evaluate("document.querySelector('[data-pil-savoir=\"1\"]').click()")
        await page.wait_for_timeout(1500)
        mine = sorted((e["titre"], e["statut"]) for e in db.elements if e.get("categorie") == "savoir" and e.get("user_id", "") != "un-autre-eleve")
        verif("Pastilles : une ligne par savoir-faire, au dernier état", len(mine) == 2 and mine[0][1] in ("maitrise", "en_cours") and {s for _, s in mine} == {"maitrise", "en_cours"}, mine)
        await page.evaluate("document.querySelector('[data-pil-savoir=\"1\"]').click()"); await page.wait_for_timeout(1200)
        mine2 = sorted((e["titre"], e["statut"]) for e in db.elements if e.get("categorie") == "savoir" and e.get("user_id", "") != "un-autre-eleve")
        verif("Pastilles : nouveau clic après enregistrement pris en compte", len(mine2) == 2 and ("maitrise" in [s for _, s in mine2]) and mine2 != mine, mine2)
    except Exception as e:
        verif("Pastilles savoir-faire", False, str(e)[:150])
    verif("Pastilles : aucune erreur", not errs, errs); await ctx.close()

async def loge(b):
    db = DB(statut="en attente", etape="criteres"); db.profil.update({"motif": "logement", "budget_max": None, "date_entree": None})
    ctx, page, errs = await TZ.ctx_for(b, db)
    await page.goto(TZ.B + "compte.html")
    try:
        await page.wait_for_selector('#form-etape [name="statut_recherche"]', timeout=15000)
        await page.check('#form-etape [name="statut_recherche"][value="logé"]')
        cache = await page.evaluate("document.querySelector('[data-criteres-recherche]').hidden")
        verif("Logé : budget, date et zone masqués", cache is True)
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(900)
        verif("Logé : étape enregistrée sans budget ni date", db.profil.get("statut_recherche") == "logé" and db.profil.get("budget_max") is None and db.profil.get("etape") != "criteres", (db.profil.get("statut_recherche"), db.profil.get("etape")))
    except Exception as e:
        verif("Logé : étape critères", False, str(e)[:150])
    verif("Logé : aucune erreur", not errs, errs); await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=TZ._CHROME, args=["--no-sandbox"])
        await admin(b); await non_termine(b); await compte(b); await inscription(b); await linkedin(b); await savoirs_rapides(b); await loge(b)
        print("BILAN suivi : %d OK, %d KO" % (OK, KO))
asyncio.run(main())
