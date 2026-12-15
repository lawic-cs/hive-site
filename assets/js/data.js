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
      ["training you", { quand: "Selon leur agenda", lieu: "Paris, en ligne ou dans les écoles partenaires" }],
      ["reyzo", { quand: "Selon leur agenda" }],
      ["fresque du climat",{ quand: "Sessions toute l'année (3 h)", lieu: "En ligne ou près de chez toi", prix: "Selon la session", confirme: true }],
      ["journée découverte", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["insight day", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["visite", { lieu: "Sur inscription", prix: "Gratuit" }],
      ["concours", { format: "" }],
      ["case competition", { format: "" }]
    ]
  },

  /* Identifiant Partenaire Amazon (liens de recherche vers les livres conseillés) */
  /* Annonces vitrine des visiteurs (15/12) : pour chaque campus (8 premiers caractères de son id), une adresse réelle
     à 5 min à pied, 15 min et 30 min en transports, trouvée avec la Géoplateforme IGN. Les annonces elles-mêmes sont factices (décision de Loïc). */
  vitrine: {
    "162248f8": [[5, "à pied", "Rue Thomas Becket", "Mont-Saint-Aignan"], [15, "à pied", "Allée du Fond du Val", "Mont-Saint-Aignan"], [30, "en transports", "Route de Paris", "Amfreville-la-Mi-Voie"]],
    "275590c3": [[5, "à pied", "Avenue du Parc", "Cergy"], [15, "à pied", "Rue Nationale", "Cergy"], [30, "en transports", "Rue des Poiriers Gris", "Menucourt"]],
    "33c099b8": [[5, "à pied", "Boulevard Victor Hugo", "Saint-Ouen-sur-Seine"], [15, "à pied", "Boulevard Jean Jaurès", "Saint-Ouen-sur-Seine"], [30, "en transports", "Rue de la Molette", "Stains"]],
    "34bdea3b": [[5, "à pied", "Rue Bellecroix", "Beaune"], [15, "à pied", "Rue de la Chartreuse", "Beaune"], [30, "en transports", "Rue de la Combotte", "Sainte-Marie-la-Blanche"]],
    "3fda09ac": [[5, "à pied", "Rue des Frères Voirin", "Nancy"], [15, "à pied", "Rue Erckmann Chatrian", "Nancy"], [30, "en transports", "Avenue du 69e Régiment d'Infanterie", "Essey-lès-Nancy"]],
    "48f5bb3b": [[5, "à pied", "Avenue Joseph-François Ramel", "Toulon"], [15, "à pied", "Boulevard Amiral Jean Vence", "Toulon"], [30, "en transports", "Avenue de l'Université", "La Valette-du-Var"]],
    "49f790d5": [[5, "à pied", "Rue de l'Ambroisie", "Paris 12e"], [15, "à pied", "Boulevard de Bercy", "Paris 12e"], [30, "en transports", "Place Henri Bergson", "Paris 8e"]],
    "4b2245f6": [[5, "à pied", "Cours de la Libération", "Talence"], [15, "à pied", "Avenue Georges Clémenceau", "Talence"], [30, "en transports", "Rue Édouard Mayaudon", "Bordeaux"]],
    "4ea4c6c9": [[5, "à pied", "Rue Georges Appay", "Suresnes"], [15, "à pied", "Boulevard Washington", "Suresnes"], [30, "en transports", "Avenue Jean Jacques Rousseau", "Houilles"]],
    "500b7fc0": [[5, "à pied", "Rue Surson", "Bordeaux"], [15, "à pied", "Cours Balguerie Stuttenberg", "Bordeaux"], [30, "en transports", "Avenue de Verdun", "Mérignac"]],
    "551870d5": [[5, "à pied", "Rue Victor Lagrange", "Lyon 7e"], [15, "à pied", "Rue Sébastien Gryphe", "Lyon 7e"], [30, "en transports", "Rue des Docteurs Cordier", "Saint-Cyr-au-Mont-d'Or"]],
    "57238f53": [[5, "à pied", "Boulevard de la Bastille", "Paris 12e"], [15, "à pied", "Quai des Célestins", "Paris 4e"], [30, "en transports", "Avenue Gourgaud", "Paris 17e"]],
    "673f8ca6": [[5, "à pied", "Boulevard Lacordaire", "Roubaix"], [15, "à pied", "Rue Ma Campagne", "Roubaix"], [30, "en transports", "Rue Eugène Delacroix", "Tourcoing"]],
    "682704f8": [[5, "à pied", "Rue de la Cité", "Paris 4e"], [15, "à pied", "Rue Berger", "Paris 1er"], [30, "en transports", "Rue des Poissonniers", "Saint-Ouen-sur-Seine"]],
    "6b3547cf": [[5, "à pied", "Avenue du Général Eisenhower", "Reims"], [15, "à pied", "Boulevard du Président Wilson", "Reims"], [30, "en transports", "Rue Charles de Gaulle", "Cernay-lès-Reims"]],
    "754838e2": [[5, "à pied", "Rue Émile Biscara", "Orléans"], [15, "à pied", "Quai Barentin", "Orléans"], [30, "en transports", "Rue Simon Vouet", "Olivet"]],
    "7767a069": [[5, "à pied", "Avenue Charras", "Clermont-Ferrand"], [15, "à pied", "Rue Pelissier", "Clermont-Ferrand"], [30, "en transports", "Avenue du Sancy", "Gerzat"]],
    "79331571": [[5, "à pied", "Rue Mohammed Mebkhout", "Marseille 9e"], [15, "en bus", "Impasse de l'Ermitage", "Marseille 9e"], [30, "en transports", "Rue du Canada", "Marseille 10e"]],
    "7a420a0c": [[5, "à pied", "Rue Laugier", "Paris 17e"], [15, "à pied", "Rue Margueritte", "Paris 17e"], [30, "en transports", "Rue de l'Arsenal", "Paris 4e"]],
    "7c33ac7f": [[5, "à pied", "Chemin de la Censive du Tertre", "Nantes"], [15, "à pied", "Boulevard Michelet", "Nantes"], [30, "en transports", "Rue de l'Olivraie", "Nantes"]],
    "7c952739": [[5, "à pied", "Jardins Boieldieu", "Puteaux"], [15, "à pied", "Boulevard Richard Wallace", "Puteaux"], [30, "en transports", "Allée de Saint-Cucufa", "Vaucresson"]],
    "7cb0e4ac": [[5, "à pied", "Rue Montebello", "Lyon 3e"], [15, "à pied", "Place Bellecour", "Lyon 2e"], [30, "en transports", "Chemin des Hautes Bruyères", "Écully"]],
    "802ca3ae": [[5, "à pied", "Rue Delizy", "Pantin"], [15, "à pied", "Rue Diderot", "Pantin"], [30, "en transports", "Rue Gabriel Péri", "Saint-Denis"]],
    "815f9c19": [[5, "à pied", "Rue du Havre", "Dijon"], [15, "à pied", "Rue Georges Bizet", "Dijon"], [30, "en transports", "Rue de l'Orme", "Varois-et-Chaignot"]],
    "81b04264": [[5, "à pied", "Quai François Mitterrand", "Nantes"], [15, "à pied", "Rue Contrescarpe", "Nantes"], [30, "en transports", "Boulevard du Gesvres", "La Chapelle-sur-Erdre"]],
    "8b3f9034": [[5, "à pied", "Rue Dostoïevski", "Valbonne"], [15, "à pied", "Route du Parc", "Valbonne"], [30, "en transports", "Avenue des Chênes", "Antibes"]],
    "8b6710e2": [[5, "à pied", "Rue Vivienne", "Paris 2e"], [15, "à pied", "Rue Saint-Honoré", "Paris 1er"], [30, "en transports", "Rue Marcel Cachin", "Ivry-sur-Seine"]],
    "96096c98": [[5, "à pied", "Rue de la Libération", "Jouy-en-Josas"], [15, "à pied", "Rue du Docteur Kurzenne", "Jouy-en-Josas"], [30, "en transports", "Route des Capucins", "Sèvres"]],
    "99215714": [[5, "à pied", "Place d'Italie", "Paris 13e"], [15, "à pied", "Rue du Fer à Moulin", "Paris 5e"], [30, "en transports", "Rue Lamarck", "Paris 18e"]],
    "a4c76c90": [[5, "à pied", "Avenue Charles Saint-Venant", "Lille"], [15, "à pied", "Boulevard de la Liberté", "Lille"], [30, "en transports", "Rue Edgar Degas", "Lille"]],
    "af9dfcb0": [[5, "à pied", "Boulevard de la Victoire", "Strasbourg"], [15, "à pied", "Rue du Renard-Prêchant", "Strasbourg"], [30, "en transports", "Rue du Maréchal Foch", "Lingolsheim"]],
    "b053d114": [[5, "à pied", "Square Rodin", "Tours"], [15, "à pied", "Rue du Général Renault", "Tours"], [30, "en transports", "Rue de l'Aéroport", "Tours"]],
    "b3c7f658": [[5, "à pied", "Rue Serge Lifar", "Montpellier"], [15, "à pied", "Rue de la Croix de Las Cazes", "Montpellier"], [30, "en transports", "Rue du Mas Rouge", "Montpellier"]],
    "b407570f": [[5, "à pied", "Rue Professeur Jean Pecker", "Rennes"], [15, "à pied", "Rue Auguste Blanqui", "Rennes"], [30, "en transports", "Rue de Nantes", "Rennes"]],
    "b4788920": [[5, "à pied", "Rue Francisque Sarcey", "Toulouse"], [15, "à pied", "Rue Viguerie", "Toulouse"], [30, "en transports", "Chemin de la Bourdette", "Toulouse"]],
    "b90d75c3": [[5, "à pied", "Boulevard Mer Caspienne", "Le Bourget-du-Lac"], [15, "à pied", "Route de l'Aéroport", "La Motte-Servolex"], [30, "en transports", "Avenue des Landiers", "Chambéry"]],
    "bbb36ae3": [[5, "à pied", "Rue des Arts", "Grenoble"], [15, "à pied", "Boulevard Maréchal Foch", "Grenoble"], [30, "en transports", "Chemin de Romage", "Herbeys"]],
    "bf19352d": [[5, "à pied", "Rue de Saussure", "Paris 17e"], [15, "à pied", "Rue de Lévis", "Paris 17e"], [30, "en transports", "Rue d'Alésia", "Paris 14e"]],
    "c1738a86": [[5, "à pied", "Rue Jean Sarrazin", "Lyon 8e"], [15, "à pied", "Avenue Berthelot", "Lyon 8e"], [30, "en transports", "Quai Joseph Gillet", "Lyon 4e"]],
    "c1b61688": [[5, "à pied", "Boulevard René Cassin", "Nice"], [15, "à pied", "Avenue Frémont", "Nice"], [30, "en transports", "Avenue Alfred de Vigny", "Nice"]],
    "ccc0e3f7": [[5, "à pied", "Le Parvis", "Puteaux"], [15, "à pied", "Rue Lucien Voilin", "Puteaux"], [30, "en transports", "Avenue du Général Leclerc", "Boulogne-Billancourt"]],
    "e78747d6": [[5, "à pied", "Rue Camille Desmoulins", "Cachan"], [15, "à pied", "Rue Cousté", "Cachan"], [30, "en transports", "Rue Coriolis", "Paris 12e"]],
    "ed517c4a": [[5, "à pied", "Boulevard de France", "Évry-Courcouronnes"], [15, "à pied", "Place des Terrasses de l'Agora", "Évry-Courcouronnes"], [30, "en transports", "Avenue des Bruyères", "Morsang-sur-Orge"]],
    "edd2e327": [[5, "à pied", "Boulevard du Montparnasse", "Paris 6e"], [15, "à pied", "Rue de Rennes", "Paris 6e"], [30, "en transports", "Rue de la Solidarité", "Paris 19e"]],
    "f07419dd": [[5, "à pied", "Avenue Jean Monnet", "La Rochelle"], [15, "à pied", "Rue de la Trinquette", "La Rochelle"], [30, "en transports", "Rue des Coteaux", "Nieul-sur-Mer"]],
    "f8b4832e": [[5, "à pied", "Rue Cavenne", "Lyon 7e"], [15, "à pied", "Rue Antoine de Saint-Exupéry", "Lyon 2e"], [30, "en transports", "Chemin du Tronchon", "Écully"]],
    "fdabc47f": [[5, "à pied", "Rue de l'Abbé Groult", "Paris 15e"], [15, "à pied", "Rue Lecourbe", "Paris 15e"], [30, "en transports", "Rue Saint-Maur", "Paris 11e"]],
    "ff674bb5": [[5, "à pied", "Rue de la Victoire", "Paris 9e"], [15, "à pied", "Rue Saint-Augustin", "Paris 2e"], [30, "en transports", "Boulevard du Général Jean Simon", "Paris 13e"]]
  },
  amazonTag: "hivepartnersh-21",
  /* Lien Amazon de chaque livre des piliers (piliers.js), vérifié sur amazon.fr le 04/12/2026.
     Un code de 10 caractères = la fiche amazon.fr/dp/<code> avec le tag partenaire ; une adresse = lien partenaire créé par Loïc.
     Un titre plus long qui commence par l'un de ces titres (base théorique : « … ; X pour le VC ») prend le même lien. */
  /* Site officiel des formations et des événements nommés (piliers.js), ouvert sur le site le 04/12/2026.
     Le premier mot-clé (minuscules, sans accent) trouvé dans le titre donne le lien. Chaque clic est compté (clics_liens). */
  liensSites: [
    ["iccf2@hec", "https://www.first-finance.fr/"], ["iccf@hec", "https://www.first-finance.fr/"], ["strategie @hec", "https://www.first-finance.fr/"],
    ["training you", "https://training-you.fr/"], ["trainy", "https://trainy.co/"], ["reyzo", "https://reyzo.fr/"],
    ["google skillshop", "https://skillshop.withgoogle.com/"], ["cfa level i", "https://www.cfainstitute.org/programs/cfa-program"],
    ["cas officiels en ligne de mckinsey", "https://www.bain.com/careers/hiring-process/"],
    ["cegos", "https://www.cegos.fr/"], ["hubspot academy", "https://academy.hubspot.com/"],
    ["ascm cscp", "https://www.ascm.org/learning-development/certifications-credentials/cscp/"],
    ["bpifrance universite", "https://www.bpifrance-universite.fr/"], ["startup school", "https://www.startupschool.org/"],
    ["pl-300", "https://learn.microsoft.com/fr-fr/credentials/certifications/data-analyst-associate/"],
    ["shrm-cp", "https://www.shrm.org/credentials/certification"],
    ["sustainable investing certificate", "https://www.cfainstitute.org/programs/sustainable-investing-certificate"],
    ["acca certifr", "https://www.accaglobal.com/gb/en/qualifications/glance/certifr/overview.html"],
    ["academie de l'export", "https://www.teamfrance-export.fr/"], ["certificat incoterms", "https://academy.iccwbo.org/"],
    ["fashion institute of technology", "https://www.fitnyc.edu/"], ["wall street prep", "https://www.wallstreetprep.com/"],
    ["vivatech", "https://vivatech.com/"], ["sitl paris", "https://www.sitl.eu/"], ["changenow", "https://www.changenow.world/"],
    ["big data & ai paris", "https://www.bigdataparis.com/"], ["dogfinance", "https://dogfinance.com/events"],
    ["brandstorm", "https://brandstorm.loreal.com/fr"], ["fresque du climat", "https://fresqueduclimat.org/"],
    ["young lions", "https://www.canneslions.com/"], ["andrh", "https://www.andrh.fr/"],
    ["team france export", "https://www.teamfrance-export.fr/"], ["startup weekend", "https://www.techstars.com/communities/startup-weekend"]
  ],
  amazonLivres: {
    "Investment Banking (Rosenbaum et Pearl)": "1119867878",
    "Venture Deals (Feld et Mendelson)": "1119594820",
    "Secrets of Sand Hill Road (Scott Kupor)": "0753553961",
    "Zero to One (Peter Thiel)": "2290412082",
    "Financial Modeling (Simon Benninga)": "0262046423",
    "The Intelligent Investor (Benjamin Graham)": "0063423529",
    "A Random Walk Down Wall Street (Burton Malkiel)": "1324035439",
    "Options, Futures and Other Derivatives (John Hull)": "2326002512",
    "Trading and Exchanges (Larry Harris)": "0195685814",
    "Paul Wilmott Introduces Quantitative Finance": "0470319585",
    "Project Finance in Theory and Practice (Stefano Gatti)": "032398360X",
    "Risk Management and Financial Institutions (John Hull)": "1119932483",
    "Case in Point (Marc Cosentino)": "B0CY29S7SP",
    "The McKinsey Way (Ethan Rasiel)": "0070534489",
    "The Pyramid Principle (Barbara Minto)": "2416024809",
    "DSCG 4 – Comptabilité et audit": "2100892193",
    "Financial Shenanigans (Howard Schilit)": "126011726X",
    "Valuation (McKinsey : Koller, Goedhart et Wessels)": "1394279418",
    "Distressed Debt Analysis (Stephen Moyer)": "1932159185",
    "The Mom Test (Rob Fitzpatrick)": "1724903861",
    "The Lean Startup (Eric Ries)": "2744066400",
    "Marketing Management (Kotler et Keller)": "2326003284",
    "How Brands Grow (Byron Sharp)": "0195573560",
    "Hacking Growth (Sean Ellis et Morgan Brown)": "0753545373",
    "Predictable Revenue (Aaron Ross et Marylou Tyler)": "0984380213",
    "SPIN Selling (Neil Rackham)": "0566076896",
    "The Challenger Sale (Dixon et Adamson)": "0670922854",
    "Python for Data Analysis (Wes McKinney)": "109810403X",
    "Storytelling with Data (Cole Nussbaumer Knaflic)": "1119002257",
    "Inspired (Marty Cagan)": "1119387507",
    "The Goal (Eliyahu Goldratt)": "2124658492",
    "Supply Chain Management (Chopra et Meindl)": "1292496258",
    "The Toyota Way (Jeffrey Liker)": "2744067814",
    "International Business (Charles W. L. Hill)": "0077163583",
    "Incoterms 2020 (guide officiel de l'ICC)": "9284205107",
    "The Culture Map (Erin Meyer)": "1610392760",
    "Who: The A Method for Hiring (Geoff Smart et Randy Street)": "0345504194",
    "Gestion des ressources humaines (Jean-Marie Peretti)": "2311412183",
    "Work Rules! (Laszlo Bock)": "1444792350",
    "The Luxury Strategy (Kapferer et Bastien)": "1398624268",
    "Why We Buy (Paco Underhill)": "1416595244",
    "Kapferer on Luxury (Jean-Noël Kapferer)": "074947436X",
    "Made to Stick (Chip Heath et Dan Heath)": "0812982002",
    "Contagious (Jonah Berger)": "1451686587",
    "Ogilvy on Advertising (David Ogilvy)": "1853756156",
    "Net Positive (Paul Polman et Andrew Winston)": "1647824737",
    "Grow the Pie (Alex Edmans)": "1009054678",
    "Doughnut Economics (Kate Raworth)": "1847941397",
    "L'essentiel du M&A, du Private Equity et de la Valorisation (Stefan Rosset)": "https://link.amazon/B00vUiawT",
    "Finance d'entreprise, le Vernimmen (Quiry, Le Fur)": "https://link.amazon/B0b3fk4Ql",
    "Mastering Private Equity": "https://link.amazon/B0bfVUs5A",
    "La boîte à outils de l'auditeur financier": "https://link.amazon/B09GxtdXx",
    "Comptabilité financière en IFRS": "https://link.amazon/B04jtOnRo",
    "DCG 9 – Comptabilité": "https://link.amazon/B0j2bO9e2",
    "DCG 10 – Comptabilité approfondie": "https://link.amazon/B0dWDIXPX",
    "DCG 11 – Contrôle de gestion": "https://link.amazon/B02oUTN0x",
    "DCG 4 – Droit fiscal": "https://link.amazon/B02IDCrgc"
  },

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
