/* Base théorique des parcours carrière, version du 30/11/2026, à ajuster.
   Source : document « Hive · Parcours : la théorie, de l'école au premier emploi ».

   Seule la track M&A est fonctionnelle (écrite à la main dans data.js, parcours.metiers.ma).
   Tous les autres postes ont un parcours généré à partir de cette base et affiché « Parcours théorique ».

   Pour chaque poste : [identifiant, intitulé affiché, moments d'accès, voies d'accès propres (facultatif)].
   Moments d'accès = à quelle étape le poste devient réaliste, pour une école du Top 3, Top 5, Top 10, Top 15, Top 20.
   Codes : L3, C1 (césure P1), C2 (césure P2), M2 (fin d'études), 1-3 (après 1 à 3 ans d'expérience), — (parcours très atypique).
   Voies d'accès = postes plus accessibles qui mènent au poste visé, du plus proche au plus sûr (4 au maximum). */
window.HIVE_DATA.carriere = {
  groupes: [["top3", "Top 3"], ["top5", "Top 5"], ["top10", "Top 10"], ["top15", "Top 15"], ["top20", "Top 20"]],

  /* Règle du 30/11 : une école susceptible d'appartenir à un groupe y est classée.
     Mots cherchés dans le nom du campus (mot entier, sans accents ni majuscules). */
  ecoles: {
    top3: ["HEC", "ESSEC", "ESCP"],
    top5: ["EDHEC", "emlyon", "EM Lyon", "Dauphine"],
    top10: ["SKEMA", "NEOMA", "Audencia", "Grenoble EM", "GEM", "Grenoble Ecole de Management", "TBS", "Toulouse Business School", "KEDGE"],
    top15: ["IESEG", "Rennes School of Business", "Rennes SB", "Montpellier Business School", "MBS", "ICN"],
    top20: ["EM Strasbourg", "IMT-BS", "IMT Business School", "ESSCA", "BSB", "Burgundy School of Business", "Excelia", "Clermont School of Business", "Clermont SB", "INSEEC", "Université", "IAE"]
  },
  /* École absente de la liste : calcul prudent */
  groupeDefaut: "top20",

  /* Écoles proposées dans l'aperçu (visiteur), rangées par groupe ; le groupe se déduit de la liste ci-dessus.
     Universités (règle du 01/12) : Paris Dauphine compte dans le Top 5, les autres universités et les IAE dans le Top 20. */
  universites: ["Université Paris Dauphine-PSL", "Autre université ou IAE"],
  ecolesListe: ["Audencia", "Burgundy School of Business", "EDHEC", "emlyon", "EM Strasbourg", "ESCP", "ESSCA", "ESSEC", "Excelia", "Grenoble EM", "HEC", "ICN", "IESEG", "IMT Business School", "KEDGE", "Montpellier Business School", "NEOMA", "Rennes School of Business", "SKEMA", "TBS", "Clermont School of Business", "INSEEC"],

  /* Classement des 20 écoles (SIGEM 2026, 01/12) : ordre des écoles dans la liste des campus.
     Le nom de chaque campus commence par l'un de ces noms, suivi de « · » et du campus. */
  classement: ["HEC Paris", "ESSEC Business School", "ESCP Business School", "EDHEC Business School", "emlyon business school", "SKEMA Business School",
    "NEOMA Business School", "Audencia", "Grenoble École de Management (GEM)", "KEDGE Business School", "TBS Education", "Institut Mines-Télécom Business School (IMT-BS)",
    "Rennes School of Business (Rennes SB)", "Montpellier Business School (MBS)", "Burgundy School of Business (BSB)", "Excelia Business School",
    "EM Strasbourg Business School", "ICN Business School", "Clermont School of Business (Clermont SB)", "INSEEC Grande École"],

  /* Statut de chaque parcours, affiché à l'élève et dans l'Espace Hive.
     Par défaut : « complet » pour la famille fonctionnelle (M&A), « theorique » pour les autres.
     Passer un poste à « relu » quand 2 ou 3 professionnels ont validé ses moments et voies d'accès, par exemple : "audit-b4": "relu". */
  statuts: {},

  /* Anciennes valeurs du formulaire d'inscription → poste correspondant */
  alias: { "M&A": "ma-mid", "Trading": "trading", "Audit": "audit-b4", "Transaction Services": "ts-b4", "Conseil": "management", "Marketing": "brand" },

  familles: [
    { id: "ma", nom: "Finance d'entreprise : M&A", fonctionnel: true,
      voies: ["Analyste Corporate Finance", "Consultant Transaction Services", "Auditeur financier · Big Four", "Valuation"],
      competences: ["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Analyse des états financiers", "Réseau d'anciens en M&A"],
      ressources: { livre: "Investment Banking: Valuation, LBOs, M&A (Rosenbaum et Pearl)", fr: "ICCF@HEC puis ICCF2@HEC (First Finance)", intl: "Wall Street Prep, Premium Financial & Valuation Modeling" },
      postes: [
        ["ma-large", "Analyste M&A · Large Cap, bulge bracket", "C1,C2,M2,1-3,1-3"],
        ["ma-mid", "Analyste M&A · Mid Cap", "C1,C1,C2,M2,1-3"],
        ["ma-small", "Analyste M&A · Small Cap, boutique", "L3,C1,C1,C2,M2"],
        ["ma-regional", "Analyste Corporate Finance · M&A régional", "L3,L3,C1,C1,C2"],
        ["ma-secteur", "Analyste M&A · secteur spécialisé", "C1,C1,C2,M2,M2"]
      ] },

    { id: "pe", nom: "Private Equity et Venture Capital",
      voies: ["Analyste M&A · Small ou Mid Cap", "Consultant Transaction Services", "Auditeur financier · Big Four", "Analyste en boutique PE"],
      competences: ["Modélisation LBO", "Valorisation", "Analyse d'investissement", "Fonctionnement des fonds"],
      ressources: { livre: "Investment Banking: Valuation, LBOs, M&A (Rosenbaum et Pearl) ; Venture Deals (Feld et Mendelson) pour le VC", fr: "ICCF2@HEC (First Finance)", intl: "Wall Street Prep ; Venture Capital Masterclass pour le VC" },
      postes: [
        ["pe-large", "Analyste Private Equity · Large Cap", "C1,C2,1-3,1-3,—"],
        ["pe-mid", "Analyste Private Equity · Mid Cap", "C1,C2,M2,1-3,1-3"],
        ["pe-small", "Analyste Private Equity · Small Cap", "C1,C1,C2,M2,1-3"],
        ["pe-search", "Analyste Search Fund, Lower Mid Market", "L3,C1,C1,C2,M2"],
        ["vc", "Analyste Venture Capital", "C1,C1,C2,M2,1-3", ["Analyste M&A · Small Cap", "Business Developer en startup", "Analyste en studio de startups", "Consultant Transaction Services"]]
      ] },

    { id: "finance", nom: "Banque, marchés et finance d'entreprise",
      voies: ["Analyste crédit", "Contrôleur de gestion, FP&A", "Auditeur financier · Big Four", "Contrôleur financier"],
      competences: ["Analyse financière", "Excel avancé", "Comptabilité", "Culture économique et des marchés"],
      ressources: { livre: "Investment Banking: Valuation, LBOs, M&A (Rosenbaum et Pearl)", fr: "ICCF@HEC (First Finance)", intl: "CFA Level I ; certification AMF pour les métiers de marché" },
      postes: [
        ["er", "Analyste Equity Research", "C1,C1,C2,M2,1-3", ["Analyste Asset Management", "Analyste crédit", "Auditeur financier · Big Four", "Contrôleur financier"]],
        ["asset", "Analyste Asset Management", "C1,C1,C2,M2,M2", ["Analyste Equity Research", "Analyste crédit", "Middle office", "Contrôleur financier"]],
        ["trading", "Trader, Sales", "C1,C2,M2,1-3,1-3", ["Analyste risques de marché", "Middle office", "Analyste crédit", "Contrôleur financier"]],
        ["structuration", "Structureur", "C1,C2,M2,1-3,—", ["Analyste risques de marché", "Middle office", "Trader, Sales", "Analyste crédit"]],
        ["levfin", "Analyste Leveraged Finance", "C1,C1,C2,M2,1-3", ["Analyste Corporate Banking", "Analyste crédit", "Consultant Transaction Services", "Auditeur financier · Big Four"]],
        ["corpbank", "Analyste Corporate Banking", "L3,C1,C1,C2,M2"],
        ["projfin", "Analyste Project Finance", "C1,C1,C2,M2,M2", ["Analyste Corporate Banking", "Analyste crédit", "Contrôleur de gestion, FP&A", "Auditeur financier · Big Four"]],
        ["credit", "Analyste crédit", "L3,C1,C1,C2,M2"],
        ["fpa", "Contrôleur de gestion, FP&A", "L3,L3,C1,C1,C2", ["Contrôleur financier", "Auditeur financier · Tier 2", "Comptable", "Assistant contrôle de gestion"]],
        ["tresorerie", "Trésorier, Cash Manager", "L3,L3,C1,C1,C2", ["Contrôleur de gestion, FP&A", "Contrôleur financier", "Analyste crédit", "Comptable"]],
        ["risk", "Analyste Risk Management", "L3,C1,C1,C2,M2", ["Analyste crédit", "Middle office", "Contrôleur financier", "Auditeur interne"]]
      ] },

    { id: "conseil", nom: "Conseil en stratégie et en management",
      voies: ["Consultant en management", "Consultant en boutique de stratégie", "Chargé de mission stratégie en entreprise", "Auditeur financier · Big Four"],
      competences: ["Études de cas", "Tests de raisonnement", "Structurer une recommandation", "Anglais"],
      ressources: { livre: "The Pyramid Principle (Barbara Minto)", fr: "Stratégie @HEC Paris", intl: "Case in Point (Cosentino), Case Interview Secrets (Cheng) et cas officiels McKinsey, BCG, Bain" },
      postes: [
        ["mbb", "Consultant en stratégie · McKinsey, BCG, Bain", "C1,C2,M2,1-3,—", ["Consultant en stratégie · cabinet Tier 2", "Consultant en boutique de stratégie", "Chargé de mission stratégie en entreprise", "Consultant en management"]],
        ["strat-tier2", "Consultant en stratégie · cabinet Tier 2", "C1,C1,C2,M2,1-3"],
        ["strat-boutique", "Consultant en stratégie · boutique", "L3,C1,C1,C2,M2", ["Consultant en management", "Chargé de mission stratégie en entreprise", "Consultant en organisation", "Auditeur financier · Big Four"]],
        ["management", "Consultant en management", "L3,L3,C1,C1,C2", ["Consultant en organisation", "Chargé de mission en entreprise", "Auditeur financier · Big Four", "Business Analyst"]],
        ["transformation", "Consultant en transformation", "L3,L3,C1,C1,C2", ["Consultant en management", "Chargé de mission en entreprise", "Business Analyst", "Auditeur financier · Big Four"]],
        ["organisation", "Consultant en organisation", "L3,L3,C1,C1,C2", ["Consultant en management", "Chargé de mission en entreprise", "Business Analyst", "Auditeur interne"]],
        ["strat-ops", "Consultant en stratégie opérationnelle", "C1,C1,C2,M2,M2", ["Consultant en opérations", "Consultant en management", "Supply Chain Analyst", "Business Analyst"]],
        ["transfo-fin", "Consultant en transformation financière", "L3,C1,C1,C2,M2", ["Auditeur financier · Big Four", "Contrôleur de gestion, FP&A", "Consultant en management", "Contrôleur financier"]],
        ["operations", "Consultant en opérations", "L3,C1,C1,C2,M2", ["Supply Chain Analyst", "Consultant en management", "Operations Manager junior", "Business Analyst"]],
        ["digital", "Consultant en transformation digitale", "L3,L3,C1,C1,C2", ["Business Analyst", "Consultant SI, AMOA", "Consultant en management", "Chef de projet digital junior"]]
      ] },

    { id: "audit", nom: "Audit, Transaction Services et conseil financier",
      voies: ["Auditeur financier · Big Four", "Auditeur financier · Tier 2", "Contrôleur financier", "Comptable en cabinet"],
      competences: ["Comptabilité approfondie", "Analyse des états financiers", "Excel", "Retraitements et due diligence"],
      ressources: { livre: "Financial Shenanigans (Howard Schilit)", fr: "DSCG, Master CCA ou certificats du CNAM", intl: "CFA Level I" },
      postes: [
        ["audit-b4", "Auditeur financier · Big Four", "L3,L3,C1,C1,C2", ["Auditeur financier · Tier 2", "Auditeur interne", "Contrôleur financier", "Comptable en cabinet"]],
        ["audit-t2", "Auditeur financier · Tier 2", "L3,L3,C1,C1,C2", ["Comptable en cabinet", "Contrôleur financier", "Auditeur interne", "Assistant comptable"]],
        ["ts-b4", "Consultant Transaction Services · Big Four", "C1,C1,C2,M2,1-3"],
        ["ts-t2", "Consultant Transaction Services · Tier 2", "C1,C1,C2,M2,1-3"],
        ["valuation", "Consultant Valuation, Financial Advisory", "C1,C1,C2,M2,1-3"],
        ["restructuring", "Consultant Restructuring", "C1,C1,C2,M2,1-3"],
        ["audit-interne", "Auditeur interne", "L3,L3,C1,C1,C2"],
        ["controle", "Contrôleur financier", "L3,L3,C1,C1,C2", ["Auditeur financier · Tier 2", "Comptable", "Contrôleur de gestion, FP&A", "Assistant comptable"]],
        ["expertise", "Collaborateur en expertise comptable", "L3,L3,C1,C1,C1", ["Comptable en cabinet", "Auditeur financier · Tier 2", "Assistant comptable", "Contrôleur financier"]]
      ] },

    { id: "entrepreneuriat", nom: "Entrepreneuriat et innovation",
      voies: ["Business Developer en startup", "Startup Operations Manager", "Business Manager", "Chargé de mission en incubateur"],
      competences: ["Trouver un problème et un marché", "Construire un MVP", "Acquérir les premiers clients", "Financement de startup"],
      ressources: { livre: "The Lean Startup (Eric Ries), puis Venture Deals (Feld et Mendelson)", fr: "Bpifrance Université (gratuit en ligne)", intl: "Y Combinator Startup School (gratuit)" },
      postes: [
        ["fondateur", "Fondateur, cofondateur", "L3,L3,L3,L3,L3"],
        ["cos", "Chief of Staff", "C1,C1,C2,M2,M2"],
        ["venture-builder", "Venture Builder", "C1,C1,C1,C2,M2"],
        ["eir", "Entrepreneur in Residence", "C1,C1,C2,M2,1-3"],
        ["startup-ops", "Startup Operations Manager", "L3,L3,C1,C1,C2", ["Business Developer en startup", "Business Manager", "Chargé de mission en incubateur", "Assistant chef de projet"]],
        ["innovation", "Innovation Manager", "C1,C1,C2,M2,M2"],
        ["business-manager", "Business Manager", "L3,L3,L3,C1,C1", ["Business Developer en startup", "Startup Operations Manager", "Chargé de mission en incubateur", "Assistant chef de projet"]]
      ] },

    { id: "marketing", nom: "Marketing",
      voies: ["Assistant chef de produit", "Assistant marketing, CRM", "Chargé de marketing digital", "Chargé d'études marketing"],
      competences: ["Brand management", "Connaissance des marques et du secteur", "Analyse du marché et du consommateur", "Outils d'acquisition"],
      ressources: { livre: "Marketing Management (Kotler et Keller)", fr: "ESSEC, Les Clés du Marketing Stratégique", intl: "Google Skillshop et Meta Blueprint" },
      postes: [
        ["cdp-gc", "Chef de produit · grande consommation", "C1,C1,C2,M2,M2"],
        ["brand", "Brand Manager", "C1,C1,C2,M2,M2"],
        ["pmm", "Product Marketing Manager", "C1,C1,C2,M2,M2"],
        ["category", "Category Manager", "L3,L3,C1,C1,C2"],
        ["mkt-digital", "Responsable marketing digital", "L3,L3,C1,C1,C2", ["Chargé de marketing digital", "Assistant marketing, CRM", "Chargé d'études marketing", "Assistant chef de produit"]],
        ["growth", "Growth Marketing Manager", "L3,L3,C1,C1,C2", ["Chargé de marketing digital", "Assistant marketing, CRM", "Chargé d'études marketing", "Business Developer"]],
        ["crm", "CRM Manager", "L3,L3,C1,C1,C2"],
        ["social", "Social Media Manager", "L3,L3,L3,C1,C1", ["Chargé de marketing digital", "Chargé de communication", "Assistant marketing, CRM", "Chargé d'études marketing"]],
        ["etudes", "Chargé d'études marketing", "L3,L3,C1,C1,C2", ["Assistant marketing, CRM", "Assistant chef de produit", "Chargé de marketing digital", "Business Analyst"]],
        ["media", "Media Planner", "L3,L3,L3,C1,C1", ["Chargé de marketing digital", "Assistant en agence média", "Chargé d'études marketing", "Assistant marketing, CRM"]]
      ] },

    { id: "commerce", nom: "Commerce et business development",
      voies: ["SDR, BDR", "Business Developer", "Commercial B2B", "Account Manager"],
      competences: ["Prospection", "Vente complexe B2B", "CRM et gestion du pipeline", "Négociation"],
      ressources: { livre: "The Challenger Sale (Dixon et Adamson)", fr: "Cegos : Business Developer, Key Account Manager, négociation", intl: "HubSpot Academy (gratuit)" },
      postes: [
        ["bizdev", "Business Developer", "L3,L3,L3,L3,L3", ["SDR, BDR", "Commercial B2B", "Account Manager", "Assistant commercial"]],
        ["sdr", "Sales Development Representative (SDR, BDR)", "L3,L3,L3,L3,L3", ["Business Developer", "Commercial B2B", "Assistant commercial", "Account Manager"]],
        ["ae", "Account Executive · SaaS", "C1,C1,C1,C1,C2"],
        ["account-manager", "Account Manager", "L3,L3,L3,C1,C1", ["Business Developer", "SDR, BDR", "Commercial B2B", "Assistant commercial"]],
        ["kam", "Key Account Manager", "C1,C1,C1,C2,M2"],
        ["ida", "Ingénieur d'affaires", "L3,L3,L3,C1,C1"],
        ["resp-commercial", "Responsable commercial", "C1,C1,C1,C2,M2"],
        ["grands-comptes", "Responsable grands comptes", "C1,C1,C1,C2,M2", ["Key Account Manager", "Account Manager", "Business Developer", "SDR, BDR"]],
        ["partenariats", "Responsable partenariats", "C1,C1,C1,C2,M2"]
      ] },

    { id: "data", nom: "Data, digital et produit",
      voies: ["Business Analyst", "Data Analyst junior", "Consultant SI, AMOA", "Chef de projet digital junior"],
      competences: ["SQL", "Python", "Power BI", "Gestion de produit"],
      ressources: { livre: "Storytelling with Data (Cole Nussbaumer Knaflic) ; Inspired (Marty Cagan) pour le produit", fr: "Microsoft Power BI, préparation à la PL-300", intl: "Scrum.org PSPO I ; Google Data Analytics Professional Certificate" },
      postes: [
        ["ba", "Business Analyst", "L3,L3,C1,C1,C2", ["Data Analyst junior", "Consultant SI, AMOA", "Chef de projet digital junior", "Chargé d'études"]],
        ["da", "Data Analyst", "L3,L3,C1,C1,C2", ["Business Analyst", "Chargé d'études", "Consultant SI, AMOA", "Chef de projet digital junior"]],
        ["pm", "Product Manager", "C1,C1,C2,M2,M2", ["Product Owner", "Business Analyst", "Chef de projet digital junior", "Data Analyst junior"]],
        ["po", "Product Owner", "L3,L3,C1,C1,C2", ["Business Analyst", "Chef de projet digital junior", "Consultant SI, AMOA", "Data Analyst junior"]],
        ["amoa", "Consultant SI, AMOA", "L3,L3,C1,C1,C2", ["Business Analyst", "Consultant ERP, SAP", "Chef de projet digital junior", "Data Analyst junior"]],
        ["erp", "Consultant ERP, SAP", "L3,L3,C1,C1,C2", ["Consultant SI, AMOA", "Business Analyst", "Contrôleur de gestion, FP&A", "Supply Chain Analyst"]],
        ["dpm", "Data Project Manager", "C1,C1,C2,M2,M2"]
      ] },

    { id: "supply", nom: "Supply chain, achats et opérations",
      voies: ["Supply Chain Analyst", "Acheteur junior", "Approvisionneur", "Assistant logistique"],
      competences: ["Pilotage des flux", "Excel et ERP", "Négociation fournisseurs", "Planification"],
      ressources: { livre: "The Goal (Eliyahu Goldratt)", fr: "ESSEC, Supply Chain : optimisez vos opérations", intl: "ASCM CSCP ; CIPS pour les achats" },
      postes: [
        ["acheteur", "Acheteur, Procurement Analyst", "L3,L3,C1,C1,C2", ["Acheteur junior", "Approvisionneur", "Supply Chain Analyst", "Assistant achats"]],
        ["sca", "Supply Chain Analyst", "L3,L3,C1,C1,C2", ["Approvisionneur", "Assistant logistique", "Demand Planner junior", "Acheteur junior"]],
        ["demand", "Demand Planner", "L3,L3,C1,C1,C2"],
        ["logistique", "Responsable logistique", "L3,L3,C1,C1,C2"],
        ["ops", "Operations Manager", "C1,C1,C2,M2,M2"],
        ["appro", "Responsable approvisionnement", "L3,L3,L3,C1,C1"],
        ["consult-sc", "Consultant supply chain", "C1,C1,C2,M2,M2"],
        ["sop", "S&OP Analyst", "L3,L3,C1,C1,C2"],
        ["production", "Responsable production", "—,—,C1,C2,M2"]
      ] },

    { id: "international", nom: "International business",
      voies: ["Assistant export", "Business Developer international", "Chargé de développement international", "Commercial B2B"],
      competences: ["Prospection internationale", "Incoterms et réglementation douanière", "Langues étrangères", "Diagnostic export"],
      ressources: { livre: "International Business (Charles W. L. Hill)", fr: "CCI International, Académie de l'export", intl: "ICC Academy : certificat Incoterms 2020" },
      postes: [
        ["export", "Export Manager", "L3,L3,C1,C1,C2"],
        ["ibd", "International Business Developer", "L3,L3,L3,C1,C1", ["Assistant export", "Business Developer", "Chargé de développement international", "Commercial B2B"]],
        ["area", "Area Sales Manager", "C1,C1,C1,C2,M2"],
        ["ipm", "International Project Manager", "C1,C1,C1,C2,M2"]
      ] },

    { id: "rh", nom: "Ressources humaines",
      voies: ["Chargé de recrutement", "Assistant RH", "Consultant RH junior", "Chargé de formation"],
      competences: ["Recrutement", "Droit social", "Gestion des compétences", "Rémunération"],
      ressources: { livre: "Work Rules! (Laszlo Bock)", fr: "Cegos, formations RH", intl: "SHRM-CP ; CIPD pour les carrières européennes" },
      postes: [
        ["ta", "Talent Acquisition, recruteur", "L3,L3,L3,C1,C1", ["Assistant RH", "Chargé de recrutement en cabinet", "Consultant RH junior", "Chargé de formation"]],
        ["consult-rh", "Consultant RH", "L3,L3,C1,C1,C2"],
        ["hrbp", "HR Business Partner", "C1,C1,C2,M2,M2"],
        ["cb", "Compensation & Benefits Analyst", "C1,C1,C2,M2,1-3", ["Assistant RH", "Contrôleur de gestion, FP&A", "Consultant RH junior", "Chargé de recrutement"]],
        ["ld", "Responsable formation, Learning & Development", "L3,L3,C1,C1,C2"],
        ["dev-rh", "Responsable développement RH", "L3,L3,C1,C1,C2"],
        ["relations-sociales", "Responsable relations sociales", "C1,C1,C2,M2,M2"]
      ] },

    { id: "luxe", nom: "Luxe et retail",
      voies: ["Assistant chef de produit", "Assistant marketing, CRM", "Stage retail en maison de luxe", "Chargé de communication"],
      competences: ["Codes du luxe", "Brand management", "Retail et expérience client", "Anglais"],
      ressources: { livre: "The Luxury Strategy (Kapferer et Bastien)", fr: "ESSEC, Marketing Management & Design du Luxe", intl: "Fashion Institute of Technology (FIT)" },
      postes: [
        ["cdp-luxe", "Chef de produit · luxe", "C1,C1,C2,M2,1-3"],
        ["retail-luxe", "Retail Manager · luxe", "C1,C1,C1,C2,M2"],
        ["merch", "Responsable merchandising", "L3,L3,C1,C1,C2"]
      ] },

    { id: "communication", nom: "Communication, événementiel et sponsoring",
      voies: ["Chargé de communication", "Assistant en agence RP", "Assistant événementiel", "Chargé de marketing digital"],
      competences: ["Écriture et storytelling", "Relations presse", "Gestion de projet événementiel", "Réseaux sociaux"],
      ressources: { livre: "Marketing Management (Kotler et Keller)", fr: "ESSEC, Les Clés du Marketing Stratégique", intl: "Google Skillshop et Meta Blueprint" },
      postes: [
        ["comm", "Responsable communication", "L3,L3,C1,C1,C2"],
        ["event", "Responsable événementiel", "L3,L3,L3,C1,C1"],
        ["rp", "Consultant en relations publiques", "L3,L3,L3,C1,C1"],
        ["sponsoring", "Responsable sponsoring, partenariats", "L3,L3,C1,C1,C2"]
      ] },

    { id: "rse", nom: "RSE, ESG et finance durable",
      voies: ["Chargé de reporting extra-financier", "Chargé de mission RSE", "Analyste en conseil RSE", "Auditeur financier · Big Four"],
      competences: ["Reporting extra-financier (normes GRI)", "Analyse ESG", "Décarbonation", "Investissement responsable"],
      ressources: { livre: "Net Positive (Paul Polman et Andrew Winston)", fr: "ESSEC, certificat Sustainability et RSE", intl: "CFA Institute Sustainable Investing Certificate ; GRI Academy pour le reporting" },
      postes: [
        ["consult-esg", "Consultant ESG, RSE", "C1,C1,C2,M2,M2"],
        ["analyste-esg", "Analyste ESG", "C1,C1,C2,M2,1-3", ["Chargé de reporting extra-financier", "Analyste crédit", "Analyste en conseil RSE", "Auditeur financier · Big Four"]],
        ["resp-rse", "Responsable RSE", "C1,C1,C2,M2,M2"],
        ["decarbo", "Consultant décarbonation", "C1,C1,C2,M2,M2"],
        ["reporting", "Chargé de reporting extra-financier", "L3,L3,C1,C1,C2", ["Auditeur financier · Big Four", "Chargé de mission RSE", "Contrôleur financier", "Analyste en conseil RSE"]]
      ] }
  ]
};
