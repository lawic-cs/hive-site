/* Réglages et données d'exemple du site. {ecole}, {campus} et {ville} sont remplacés par l'école, le campus et la ville de l'élève. */
window.HIVE_DATA = {

  /* Base Supabase : annonces, comptes élèves, candidatures, propositions. La clé publique ne donne accès qu'à ce que les règles de la base autorisent. */
  supabase: { url: "https://yefmrfsknamcbzbxrgjg.supabase.co", cle: "sb_publishable_6pIiAQNeeuB5cej2EqjbdA_j8sBW-Y9" },

  /* Adresse de contact de Hive (CGU, mentions légales, données personnelles). */
  contact: "lalande.loic@gmail.com",

  /* Éditeur du site (mentions légales). */
  editeur: "Mellifère",

  /* Identifiant du projet Microsoft Clarity (mesure d'audience, chargée seulement après accord). Vide = pas de mesure. */
  clarity: "zl6fhuk9cv",

  pack: {
    vendeuse: "Léa", logement: "son studio près du campus", prix: 120, date: "31 janvier",
    objets: [["box", "Lit"], ["chair", "Bureau"], ["micro", "Micro-ondes"], ["spark", "Lampe"]]
  },

  /* Marché. Catégories : Billets, Meubles, Vélos, Manuels, Électroménager, Tenue d'entretien.
     Billets : date au format AAAA-MM-JJ, prix par place, prixAchat = prix payé à la billetterie. */
  objets: [
    { id: "b1", nom: "Place de concert", prix: 45, prixAchat: 45, date: "2026-12-12", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Manon, M1", note: 4.8, lieu: "Billet électronique", tags: ["Concert", "Prix coûtant", "Billet nominatif", "Transfert officiel"] },
    { id: "b2", nom: "2 places de concert", prix: 28, prixAchat: 32, date: "2026-12-04", places: 2, categorie: "Billets", icone: "ticket", vendeur: "Adam, Bachelor", note: 4.6, lieu: "Billet électronique", tags: ["Concert", "Sous le prix d'achat"] },
    { id: "b3", nom: "Place soirée de gala du BDE", prix: 55, prixAchat: 55, date: "2026-12-17", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Clara, M2", note: 4.9, lieu: "Remise sur le campus", tags: ["Soirée BDE", "Prix coûtant", "Revente autorisée par le BDE"] },
    { id: "b4", nom: "Pass festival · 2 jours", prix: 89, prixAchat: 99, date: "2027-07-10", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Lucas, M1", note: 4.7, lieu: "Billet électronique", tags: ["Festival", "Sous le prix d'achat", "Billet nominatif", "Transfert officiel"] },
    { id: "o1", nom: "Bureau et chaise", prix: 35, categorie: "Meubles", icone: "chair", vendeur: "Thomas, M1", note: 4.9, lieu: "{campus}", tags: ["Bon état", "Remise sur le campus"] },
    { id: "o2", nom: "Vélo de ville", prix: 90, categorie: "Vélos", icone: "bike", vendeur: "Inès, Bachelor", note: 4.7, lieu: "{ville}", tags: ["Révisé", "Antivol inclus", "Prix négociable"] },
    { id: "o3", nom: "Calculatrice financière", prix: 40, categorie: "Manuels", icone: "calc", vendeur: "Hugo, M2", note: 5, lieu: "{campus}", tags: ["Comme neuf", "Remise sur le campus", "M1 Finance"] },
    { id: "o4", nom: "Micro-ondes", prix: 25, categorie: "Électroménager", icone: "micro", vendeur: "Sarah, M1", note: 4.6, lieu: "{ville}", tags: ["Bon état", "Urgent"] },
    { id: "o5", nom: "Manuels de finance (lot de 3)", prix: 30, categorie: "Manuels", icone: "book", vendeur: "Yanis, M1", note: 4.8, lieu: "{campus}", tags: ["M1 Finance", "Remise sur le campus"] },
    { id: "o6", nom: "Étagère et rangements", prix: 20, categorie: "Meubles", icone: "box", vendeur: "Camille, Bachelor", note: 4.5, lieu: "{ville}", tags: ["Prix négociable"] },
    { id: "o7", nom: "Lampe de bureau", prix: 10, categorie: "Meubles", icone: "spark", vendeur: "Nina, M1", note: 4.9, lieu: "{ville}", tags: ["Comme neuf"] },
    { id: "o8", nom: "Costume pour entretiens", prix: 45, categorie: "Tenue d'entretien", icone: "users", vendeur: "Paul, M2", note: 4.7, lieu: "{campus}", tags: ["Comme neuf", "Taille M"] },
    { id: "o9", nom: "Plantes et cintres", prix: 0, categorie: "Meubles", icone: "box", vendeur: "Emma, M2", note: 4.8, lieu: "{ville}", tags: ["Don", "Urgent"] }
  ],

  /* Tags proposés quand on met une annonce en vente */
  tagsProposes: {
    Billets: ["Concert", "Festival", "Soirée BDE", "Billet nominatif", "Transfert officiel"],
    autres: ["Comme neuf", "Bon état", "Remise sur le campus", "Prix négociable", "Urgent", "M1 Finance"]
  },

  /* Parcours : niveaux des 3 options et track M&A écrite à la main (les autres postes viennent de carriere.js) */
  parcours: {
    niveaux: ["Haut", "Cible", "Sécurité"],
    metiers: {
      ma: {
        nom: "M&A", titre: "Analyste M&A · boutique small/mid cap", repli: "Transaction Services",
        salaire: "Fixe de 50 à 70 k€ en boutique small/mid cap",
        echelle: [
          ["audit", "Audit", "Cabinet tier 2 · Big Four (EY, PwC, Deloitte, KPMG)"],
          ["ts", "Transaction Services", "Cabinet tier 2 · Big Four"],
          ["small", "M&A small cap", "Boutiques small cap, souvent régionales"],
          ["mid", "M&A mid cap", "Boutiques réputées : Financière de Courcelles, Oddo BHF, Natixis Partners, Cambon Partners"],
          ["large", "M&A large cap", "Banques françaises, boutiques d'élite (Rothschild & Co, Lazard), bulge brackets (Goldman Sachs, J.P. Morgan)"]
        ],
        cibleEchelle: "mid",
        /* Savoir-faire attendus en entretien (en plus de l'anglais, de l'orthographe, du CV et du pitch) */
        savoirs: ["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Merge model", "Analyse des états financiers", "Tests en ligne : raisonnement, Excel, PowerPoint", "Questions fit : pourquoi le M&A, pourquoi cette banque"],
        options: {
          l3: [["Boutique de conseil financier", "Une première expérience proche des transactions."], ["Direction financière d'une PME ou ETI", "Recommandé : un premier élément crédible en finance."], ["Cabinet d'expertise comptable", "Pour sécuriser une première expérience financière."]],
          p1: {
            avecExp: [["M&A small/mid cap", "Ta première expérience te permet de viser l'M&A dès la P1."], ["Transaction Services · Big Four", "La voie la plus sûre vers l'M&A."], ["Audit · Big Four", "Monter en prestige dans le même métier."]],
            sansExp: [["Transaction Services · Big Four", "Possible sans expérience si tes entretiens techniques sont solides."], ["Audit · Big Four", "La porte d'entrée classique de la finance d'entreprise."], ["Audit · cabinet tier 2", "Pour sécuriser une première expérience."]]
          },
          p2: [["M&A mid cap · boutique réputée", "Le plus sélectif à ce stade."], ["M&A small cap", "Recommandé : ta première vraie expérience en M&A."], ["Transaction Services · Big Four", "Pour rester sur la voie de l'M&A."]],
          fe: [["M&A mid cap · boutique réputée", "Vise une boutique qui embauche ses stagiaires."], ["M&A small/mid cap · boutique réputée", "Recommandé : le stage qui mène au premier emploi."], ["M&A small cap", "Pour garder un stage de fin d'études en M&A."]],
          emploi: [["Analyste M&A mid cap · boutique réputée", "Fixe de 50 à 70 k€ en boutique small/mid cap"], ["Analyste M&A small/mid cap", "Souvent proposé à la fin du stage de fin d'études"], ["Consultant Transaction Services · Big Four", "Repli, avec passerelle possible vers l'M&A"]]
        },
        /* Règle du 02/12 « viser l'objectif dès qu'il est réaliste » : pour chaque poste M&A, l'objectif (stage, emploi),
           l'option plus sélective (haut) et l'option plus sûre (secu) qui remplacent les options ci-dessus
           à partir de la période où le poste devient réaliste (moments d'accès de carriere.js). */
        cibles: {
          "ma-large": { stage: "M&A large cap · banque ou boutique d'élite", emploi: "Analyste M&A large cap · banque ou boutique d'élite",
            haut: "M&A large cap · bulge bracket (Goldman Sachs, J.P. Morgan)", hautEmploi: "Analyste M&A · bulge bracket (Goldman Sachs, J.P. Morgan)",
            secu: "M&A mid cap · boutique réputée", secuEmploi: "Analyste M&A mid cap · boutique réputée" },
          "ma-mid": { stage: "M&A mid cap · boutique réputée", emploi: "Analyste M&A mid cap · boutique réputée",
            haut: "M&A large cap · banque ou boutique d'élite", hautEmploi: "Analyste M&A large cap · banque ou boutique d'élite",
            secu: "M&A small cap", secuEmploi: "Analyste M&A small cap" },
          "ma-small": { stage: "M&A small cap", emploi: "Analyste M&A small cap",
            haut: "M&A mid cap · boutique réputée", hautEmploi: "Analyste M&A mid cap · boutique réputée",
            secu: "Transaction Services · Big Four", secuEmploi: "Consultant Transaction Services · Big Four" },
          "ma-regional": { stage: "Corporate Finance · M&A régional", emploi: "Analyste Corporate Finance · M&A régional",
            haut: "M&A small cap", hautEmploi: "Analyste M&A small cap",
            secu: "Transaction Services · cabinet tier 2", secuEmploi: "Consultant Transaction Services · cabinet tier 2" },
          "ma-secteur": { stage: "M&A · boutique sectorielle (santé, tech, énergie…)", emploi: "Analyste M&A · boutique sectorielle",
            haut: "M&A large cap · équipe sectorielle d'une banque", hautEmploi: "Analyste M&A large cap · équipe sectorielle",
            secu: "M&A small cap", secuEmploi: "Analyste M&A small cap" }
        },
        utiles: { "Lecture des états financiers": "Indispensable en due diligence et en valorisation", "Rigueur et contrôle": "Très attendue par les boutiques", "Excel": "Base de la modélisation financière" },
        manque: ["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Réseau d'anciens en M&A"],
        /* Dates clés de recrutement, en mois avant le début de la césure P1 (l'année est calculée pour chaque élève) */
        dates: [[-7, "Tests en ligne des Big Four", "Transaction Services et audit"], [-6, "Offres de césure P1", "Boutiques M&A small cap et Big Four"], [-4, "Entretiens techniques", "Valorisation, LBO et questions fit"]]
      },
    }
  },

  /* Catalogue Explorer. metier : "ma", "trading" ou "tous". note et avis sont facultatifs. */
  catalogue: [
    { id: "ty-valo", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne · en anglais", titre: "Breaking into M&A – Valuation", meta: "Training You · 17 vidéos · 42 min", tags: [["Prépa entretiens", true], ["Valorisation", false]] },
    { id: "ty-fiches", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne", titre: "Réussir les entretiens en M&A – Fiches banques", meta: "Training You · process, deals récents, questions d'entretien", tags: [["Prépa entretiens", true], ["Pourquoi cette banque ?", false]] },
    { id: "lbo", exemple: true, metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "chart", genre: "Formation · en ligne", titre: "Modélisation financière et LBO sur Excel", meta: "8 h · cas pratiques corrigés", tags: [["Utile pour ton objectif", false]] },
    { id: "portes-ma", exemple: true, metier: "ma", type: "Portes ouvertes", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "target", genre: "Portes ouvertes", titre: "Journée découverte d'une boutique M&A mid cap", meta: "Paris · sur inscription", tags: [["Rencontres", true, "users"]] },
    { id: "stage-ma", exemple: true, metier: "ma", type: "Stages", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "cal", genre: "Stage · césure P1", titre: "Analyste M&A small cap", meta: "Boutique M&A · {ville} · 6 mois dès juillet", tags: [["Correspond à ta césure P1", true]] },
    { id: "ty-audit", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne", titre: "Réussir les entretiens en Audit", meta: "Training You · 29 vidéos · 1 h 45", tags: [["Prépa entretiens", true], ["Option sécurité", false]] },
    /* Livres (01/12) : liens partenaires Amazon. Thèmes : ma = M&A, pe = Private Equity, marketing, dcg = expertise comptable, audit, contrôle de gestion. Pas de prix affiché (règles du programme Partenaires). */
    { id: "livre-rosset", themes: ["ma"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "L'essentiel du M&A, du Private Equity et de la Valorisation", meta: "Stefan Rosset · 2024 · 208 pages · 100+ exercices corrigés et questions d'entretien", tags: [["Prépa entretiens", true], ["Valorisation", false]], lien: "https://link.amazon/B00vUiawT", partenaire: "Amazon" },
    { id: "livre-vernimmen", themes: ["ma", "marketing"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "Finance d'entreprise 2027 (le Vernimmen)", meta: "Pascal Quiry, Yann Le Fur, Pierre Vernimmen · Dalloz · 25e éd. · 1 200 pages", tags: [["La référence", true]], lien: "https://link.amazon/B0b3fk4Ql", partenaire: "Amazon" },
    { id: "livre-strategor", themes: ["marketing", "dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "Strategor : la référence en stratégie", meta: "Dunod · 9e éd. · 680 pages · de la start-up à la multinationale", tags: [["La référence", true]], lien: "https://link.amazon/B0hOEdLnQ", partenaire: "Amazon" },
    { id: "livre-dcg4", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 4 · Droit fiscal · Fiches", meta: "Dunod · réforme 2026-2027 · 176 pages", tags: [["DCG", false]], lien: "https://link.amazon/B02IDCrgc", partenaire: "Amazon" },
    { id: "livre-dcg7", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 7 · Management des organisations · Manuel", meta: "Dunod · réforme 2026-2027 · 592 pages", tags: [["DCG", false]], lien: "https://link.amazon/B0dqLwnie", partenaire: "Amazon" },
    { id: "livre-dcg8", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 8 · Système d'information de gestion · Corrigés", meta: "Dunod · 3e éd. · réforme 2026-2027 · 192 pages", tags: [["DCG", false]], lien: "https://link.amazon/B0ggvVE0e", partenaire: "Amazon" },
    { id: "livre-dcg9", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 9 · Comptabilité · Manuel", meta: "Dunod · réforme 2026-2027 · 616 pages", tags: [["DCG", false]], lien: "https://link.amazon/B0j2bO9e2", partenaire: "Amazon" },
    { id: "livre-dcg10", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 10 · Comptabilité approfondie · Manuel", meta: "Dunod · réforme 2026-2027 · 416 pages", tags: [["DCG", false]], lien: "https://link.amazon/B0dWDIXPX", partenaire: "Amazon" },
    { id: "livre-dcg11", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DCG 11 · Contrôle de gestion · Manuel", meta: "Dunod · réforme 2026-2027 · 392 pages", tags: [["DCG", false]], lien: "https://link.amazon/B02oUTN0x", partenaire: "Amazon" },
    { id: "livre-dscg5", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · broché", titre: "DSCG 5 · Management des systèmes d'information · Manuel", meta: "Dunod · réforme 2026-2027 · 520 pages · pour la suite, après le DCG", tags: [["DSCG", false]], lien: "https://link.amazon/B0j3gHrbz", partenaire: "Amazon" },
    /* Ajouts du 04/12 : seulement ce qui est sûr (pas d'auteur ni de nombre de pages inventés) */
    { id: "livre-mastering-pe", themes: ["pe", "ma"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre · en anglais", titre: "Mastering Private Equity", meta: "Capital-investissement et LBO", tags: [["Private Equity", false]], lien: "https://link.amazon/B0bfVUs5A", partenaire: "Amazon" },
    { id: "livre-auditeur", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre", titre: "La boîte à outils de l'auditeur financier", meta: "3e éd.", tags: [["Audit", false]], lien: "https://link.amazon/B09GxtdXx", partenaire: "Amazon" },
    { id: "livre-ifrs", themes: ["dcg"], type: "Livres", format: "", gratuit: false, max100: true, rencontres: false, icone: "book", genre: "Livre", titre: "Comptabilité financière en IFRS", meta: "5e éd.", tags: [["IFRS", false]], lien: "https://link.amazon/B04jtOnRo", partenaire: "Amazon" },
    { id: "toeic", metier: "tous", type: "Certifications", format: "Sur place", gratuit: false, max100: true, rencontres: false, icone: "check", genre: "Certification", titre: "Test d'anglais TOEIC", meta: "Sessions toute l'année", tags: [["Demandé par les recruteurs", true]] },
    { id: "amf", metier: "trading", type: "Certifications", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "check", genre: "Certification", titre: "Certification AMF", meta: "Examen en ligne · connaissances réglementaires", tags: [["Utile en salle des marchés", true]] },
    { id: "derives", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "chart", genre: "Formation · en ligne", titre: "Produits dérivés et options", meta: "10 h · exercices corrigés", tags: [["Utile pour ton objectif", false]] },
    { id: "python", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "calc", genre: "Formation · en ligne", titre: "Python pour la finance de marché", meta: "15 h · projets guidés", tags: [] },
    { id: "calcul", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: true, max100: true, rencontres: false, icone: "calc", genre: "Entraînement · en ligne", titre: "Calcul mental et tests de logique", meta: "Exercices chronométrés · gratuit", tags: [["Prépa entretiens", true]] },
    { id: "salle", exemple: true, metier: "trading", type: "Portes ouvertes", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "target", genre: "Portes ouvertes", titre: "Découverte d'une salle des marchés", meta: "Paris · sur inscription", tags: [["Rencontres", true, "users"]] },
    { id: "stage-tr", exemple: true, metier: "trading", type: "Stages", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "cal", genre: "Stage · césure P1", titre: "Assistant trader", meta: "Banque de financement et d'investissement · Paris · 6 mois", tags: [["Correspond à ta césure P1", true]] }
  ],

  /* Événements (sujet 8 du 04/12) : les fiches d'Explorer sont construites depuis piliers.js ; « pour qui » = les postes et
     familles qui citent l'événement. Les événements génériques restent des exemples (« Exemple » affiché) ;
     confirme: true = événement réel dont la date et le lieu ont été vérifiés sur le site de l'organisateur (04/12/2026).
     Pour chaque événement, la première règle dont le mot-clé est dans le titre complète les valeurs par défaut. */
  evenements: {
    defaut: { quand: "Date à confirmer", lieu: "Lieu à confirmer", prix: "Prix à confirmer", format: "Sur place" },
    regles: [
      ["afterwork", { lieu: "{ville}", prix: "Gratuit" }],
      ["forum entreprises", { lieu: "{campus}", prix: "Gratuit" }],
      ["club", { lieu: "{campus}", prix: "Gratuit" }],
      ["incubateur de ton école", { lieu: "{campus}", prix: "Gratuit" }],
      ["vivatech", { quand: "16 au 19 juin 2027", lieu: "Paris Expo Porte de Versailles", prix: "Payant (pass visiteur)", confirme: true }],
      ["sitl paris", { quand: "23 au 25 mars 2027", lieu: "Paris Expo Porte de Versailles", prix: "Badge visiteur", confirme: true }],
      ["salon solutions rh", { lieu: "Paris Expo Porte de Versailles" }],
      ["changenow", { quand: "26 au 28 avril 2027", lieu: "Grand Palais, Paris", prix: "Payant", confirme: true }],
      ["salon big data", { quand: "29 et 30 septembre 2027", lieu: "Paris Expo Porte de Versailles", prix: "Badge visiteur", confirme: true }],
      ["dogfinance connect", { quand: "Soirées toute l'année, 17 h 30 à 21 h", lieu: "Paris", prix: "Sur inscription", confirme: true }],
      ["brandstorm", { quand: "Édition 2027 : inscriptions ouvertes", lieu: "En ligne, finale à Paris", prix: "Gratuit", format: "", confirme: true }],
      ["fresque du climat", { quand: "Sessions toute l'année (3 h)", lieu: "En ligne ou près de chez toi", prix: "Selon la session", confirme: true }],
      ["journée découverte", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["insight day", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["visite", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["concours", { format: "" }],
      ["case competition", { format: "" }]
    ]
  },

  /* Identifiant Partenaire Amazon (liens de recherche vers les livres conseillés) */
  amazonTag: "hivepartnersh-21",

  /* Thèmes du catalogue → familles et postes de carriere.js qui les voient */
  themesCatalogue: {
    ma: { familles: ["ma"] },
    pe: { familles: ["pe"] },
    marketing: { familles: ["marketing"] },
    dcg: { familles: ["audit"], postes: ["fpa", "controle", "expertise", "tresorerie"] }
  },

  modules: [
    ["Budget", "Ce qui rentre, ce qui sort"],
    ["Épargne de précaution", "Combien garder de côté"],
    ["Intérêts composés", "Pourquoi commencer tôt"],
    ["Risque", "Ce qu'on peut perdre"],
    ["Frais", "Ce qui grignote le rendement"],
    ["Immobilier", "SCPI, crowdfunding ou achat"],
    ["Capital-risque", "Investir dans des startups"]
  ],

  /* Partenaires d'investissement. risque : 0 (pas de placement) à 5 (perte totale possible). */
  partenaires: [
    { famille: "Banque", icone: "lock", nom: "Néobanque", categorie: "Compte et carte pour étudiants", offre: "Tarif négocié pour les élèves Hive",
      detail: "Pour gérer son budget et recevoir sa gratification de stage.", risque: 0, risqueTxt: "Pas de placement", horizon: "Au quotidien" },
    { famille: "Bourse", icone: "chart", nom: "Courtier en ligne", categorie: "PEA et ETF", offre: "Frais de courtage réduits",
      detail: "Pour investir régulièrement de petites sommes en Bourse.", risque: 3, risqueTxt: "Moyen · capital non garanti", horizon: "5 ans et plus" },
    { famille: "Épargne", icone: "shield", nom: "Assureur", categorie: "Assurance-vie", offre: "Versement initial réduit",
      detail: "Pour une épargne de long terme, avec des supports au choix.", risque: 2, risqueTxt: "Selon les supports choisis", horizon: "8 ans et plus" },
    { famille: "Startups", icone: "rocket", nom: "Fonds de capital-risque", categorie: "Startups passées par Y Combinator", offre: "Ticket d'entrée réduit pour les élèves Hive",
      detail: "Investir aux côtés d'un fonds dans des startups sorties de Y Combinator, l'accélérateur de la Silicon Valley.", risque: 5, risqueTxt: "Très élevé · perte totale possible", horizon: "8 à 10 ans, argent bloqué" },
    { famille: "Immobilier", icone: "building", nom: "Plateforme immobilière", categorie: "SCPI et crowdfunding immobilier", offre: "Frais d'entrée réduits",
      detail: "Investir dans l'immobilier avec quelques centaines d'euros, sans acheter un logement entier.", risque: 3, risqueTxt: "Moyen · capital non garanti", horizon: "8 ans et plus" },
    { famille: "Immobilier", icone: "diamond", nom: "Club immobilier de prestige", categorie: "Immobilier de luxe", offre: "Accès aux club deals réservés",
      detail: "Investir à plusieurs dans des biens d'exception : appartements de standing, villas, hôtels particuliers.", risque: 4, risqueTxt: "Élevé · capital non garanti, peu liquide", horizon: "5 à 7 ans" },
    { famille: "Conseil", icone: "chat", nom: "Conseiller en gestion de patrimoine", categorie: "CGP · bilan et stratégie", offre: "Premier bilan patrimonial offert",
      detail: "Pour construire ta stratégie : épargne, investissements, fiscalité et premier achat immobilier.", risque: 0, risqueTxt: "Conseil, pas de placement", horizon: "Rendez-vous en visio",
      cta: "Prendre rendez-vous", toast: "Demande envoyée : le conseiller te propose un créneau pour ton bilan." }
  ]
};
