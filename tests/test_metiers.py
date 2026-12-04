import os as _os
_T = _os.path.dirname(_os.path.abspath(__file__)); _ROOT = _os.path.dirname(_T)
_SHOTS = _os.environ.get("HIVE_SHOTS", _os.path.join(_T, "shots")); _os.makedirs(_SHOTS, exist_ok=True)
_CHROME = _os.environ.get("CHROME_PATH") or ("/usr/bin/google-chrome" if _os.path.exists("/usr/bin/google-chrome") else None)
import asyncio, sys, json
sys.path.insert(0, _T)
from playwright.async_api import async_playwright
from mock_supabase import DB, UID
B = ("file://" + _ROOT + "/")

async def ctx_for(b, db, vp=None):
    ctx = await b.new_context(viewport=vp or {"width": 1440, "height": 900})
    await ctx.route("https://yefmrfsknamcbzbxrgjg.supabase.co/**", db.handle)
    await ctx.route("https://fonts.**/**", lambda r: r.abort())
    for pat in ("https://tile.openstreetmap.org/**", "https://d36vnx92dgl2c5.cloudfront.net/**", "https://www.clarity.ms/**"):
        await ctx.route(pat, lambda r: r.abort())
    await ctx.add_init_script("localStorage.setItem('hive.auth', JSON.stringify(%s)); localStorage.setItem('hive.consentement','\"non\"');" % json.dumps(db.session()))
    page = await ctx.new_page(); errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))
    return ctx, page, errs

def valide(metier, campus=None):
    db = DB(); db.profil.update({"statut_compte": "validé", "etape": "en attente", "metier_vise": metier, "motif": "les deux", "annee_actuelle": "M1"})
    if campus: db.campus[0]["nom"] = campus
    return db

async def parcours(b, metier, campus=None, label=""):
    ctx, page, errs = await ctx_for(b, valide(metier, campus))
    await page.goto(B + "parcours.html"); await page.wait_for_timeout(900)
    band = await page.locator("#bandeau-parcours").is_visible() if await page.locator("#bandeau-parcours").count() else False
    print(f"[{label or metier}] titre:", await page.inner_text("#metier"), "| bandeau:", (await page.inner_text("#bandeau-parcours strong")) if band else "aucun")
    print("   détail:", await page.inner_text("#detail"))
    return ctx, page, errs

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=_CHROME, args=["--no-sandbox"])

        # 1. Inscription : domaine puis poste
        db = DB(); db.profil.update({"statut_compte": "en attente", "etape": "parcours", "motif": "parcours", "metier_vise": None, "linkedin_url": None})
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        print("INSCRIPTION | poste caché au départ:", await page.locator("[data-poste]").is_hidden(), "| domaines:", await page.locator("[name=domaine] option").count())
        await page.select_option("[name=domaine]", "data"); await page.wait_for_timeout(100)
        print("  postes data:", await page.eval_on_selector_all("[name=metier_vise] option", "e=>e.slice(1).map(x=>x.textContent)"))
        await page.select_option("[name=domaine]", "autre"); await page.wait_for_timeout(100)
        print("  autre → champ libre:", await page.locator("[data-metier-autre]").is_visible(), "| poste caché:", await page.locator("[data-poste]").is_hidden())
        await page.select_option("[name=domaine]", "data"); await page.select_option("[name=metier_vise]", "da"); await page.select_option("[name=annee_actuelle]", "M1")
        await page.fill("[name=linkedin_url]", "https://www.linkedin.com/in/camille")
        await page.click("#form-etape [type=submit]"); await page.wait_for_timeout(800)
        print("  enregistré:", db.profil.get("metier_vise"), "| étape:", db.profil.get("etape"), "| erreurs:", errs)
        await ctx.close()

        # 1b. Édition : la valeur existante est retrouvée
        ctx, page, errs = await ctx_for(b, valide("Analyste Private Equity · Mid Cap"))
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        await page.click('[data-edit="parcours"]'); await page.wait_for_timeout(200)
        print("ÉDITION | domaine:", await page.input_value("[name=domaine]"), "| poste:", await page.input_value("[name=metier_vise]"), "| erreurs:", errs)
        await ctx.close()
        ctx, page, errs = await ctx_for(b, valide("Juriste d'affaires"))
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        await page.click('[data-edit="parcours"]'); await page.wait_for_timeout(200)
        print("ÉDITION libre | domaine:", await page.input_value("[name=domaine]"), "| texte:", await page.input_value("[name=metier_autre]"), "| erreurs:", errs)
        await ctx.close()

        # 2. Parcours théorique (KEDGE = Top 10)
        ctx, page, errs = await parcours(b, "Data Analyst")
        print("   P1:", (await page.inner_text("#options .levels")).replace("\n", " | "))
        await page.click('[data-periode="CDI"]'); await page.wait_for_timeout(100)
        print("   emploi:", (await page.inner_text("#options .levels")).replace("\n", " | "))
        print("   actions:", await page.eval_on_selector_all("#actions .action-carte__texte strong", "e=>e.map(x=>x.textContent)"))
        print("   échelle:", (await page.inner_text("#echelle")).replace("\n", " | "))
        print("   savoir-faire:", (await page.inner_text("#savoirs-contenu")).replace("\n", " | ")[:200])
        print("   dates:", await page.inner_text("#dates"))
        await page.screenshot(path=_SHOTS + "/parcours-theorique.png", full_page=True)
        # Modifier ma trajectoire → Product Manager
        await page.click("[data-traj-open]")
        print("   choix trajectoire:", await page.locator("#choix-metier option").count(), "postes,", await page.locator("#choix-metier optgroup").count(), "domaines")
        await page.select_option("#choix-metier", "pm"); await page.click("[data-recalc]"); await page.wait_for_timeout(200)
        print("   → PM:", await page.inner_text("#metier"), "|", await page.inner_text("#detail"))
        await page.goto(B + "explorer.html"); await page.wait_for_timeout(700)
        print("   Explorer:", await page.inner_text("#eyebrow-metier"), "|", await page.inner_text("#nb"), "|", await page.eval_on_selector_all(".result__title", "e=>e.slice(0,4).map(x=>x.textContent)"))
        print("   erreurs:", errs)
        await ctx.close()

        # 3. M&A : parcours complet, intitulé choisi
        ctx, page, errs = await parcours(b, "Analyste M&A · Large Cap, bulge bracket")
        print("   P1:", (await page.inner_text("#options .levels")).replace("\n", " | ")[:160], "| erreurs:", errs)
        await page.goto(B + "explorer.html"); await page.wait_for_timeout(700)
        print("   Explorer M&A:", await page.inner_text("#nb"))
        await ctx.close()
        ctx, page, errs = await parcours(b, "M&A", label="ancienne valeur M&A"); print("   erreurs:", errs); await ctx.close()
        ctx, page, errs = await parcours(b, "Trading", label="ancienne valeur Trading"); print("   erreurs:", errs); await ctx.close()
        ctx, page, errs = await parcours(b, "Juriste d'affaires"); print("   erreurs:", errs); await ctx.close()

        # 4. Groupes d'écoles
        for camp in ("ESSEC Business School · Cergy", "Grenoble Ecole de Management · Grenoble", "Toulouse School of Management · Toulouse", "IÉSEG · Lille"):
            ctx, page, errs = await parcours(b, "Consultant en stratégie · McKinsey, BCG, Bain", camp, label=camp)
            await ctx.close()

        # 5. Espace Hive : étiquettes
        db = DB(statut="en attente", etape="en attente", admin=True); db.profil["metier_vise"] = "Brand Manager"
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1000)
        print("ADMIN Brand Manager:", await page.eval_on_selector_all("#a-valider .tag", "e=>e.map(x=>x.textContent)"))
        await ctx.close()
        db = DB(statut="en attente", etape="en attente", admin=True); db.profil["metier_vise"] = "Juriste d'affaires"
        ctx, page, errs = await ctx_for(b, db)
        await page.goto(B + "admin.html"); await page.wait_for_timeout(1000)
        print("ADMIN Juriste:", await page.eval_on_selector_all("#a-valider .tag", "e=>e.map(x=>x.textContent)"), "| erreurs:", errs)
        await ctx.close()

        # 6. Mobile
        ctx, page, errs = await ctx_for(b, valide("Consultant ESG, RSE"), {"width": 360, "height": 780})
        await page.goto(B + "parcours.html"); await page.wait_for_timeout(900)
        over = await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
        print("MOBILE 360 débordement:", over, "px | erreurs:", errs)
        await page.screenshot(path=_SHOTS + "/parcours-theorique-mobile.png", full_page=True)
        await page.goto(B + "compte.html"); await page.wait_for_timeout(900)
        await page.click('[data-edit="parcours"]'); await page.wait_for_timeout(200)
        over = await page.evaluate("Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth")
        print("MOBILE 360 formulaire débordement:", over, "px")
        await page.locator("#edition").screenshot(path=_SHOTS + "/form-metier-mobile.png")
        await ctx.close()
        await b.close()

if __name__ == "__main__": asyncio.run(main())
