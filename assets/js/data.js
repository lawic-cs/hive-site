/* Données de démonstration : toutes fictives. À remplacer par les vraies données (Tally, tableur ou base). */
window.HIVE_DATA = {
  ecole: "KEDGE Marseille · Luminy",
  eleve: { prenom: "Léa", nom: "D.", programme: "M1 PGE Finance" },

  /* Base Supabase : annonces, comptes élèves, candidatures, propositions. La clé publique ne donne accès qu'à ce que les règles de la base autorisent. */
  supabase: { url: "https://yefmrfsknamcbzbxrgjg.supabase.co", cle: "sb_publishable_6pIiAQNeeuB5cej2EqjbdA_j8sBW-Y9" },

  /* Adresse de contact de Hive (CGU, mentions légales, données personnelles). */
  contact: "lalande.loic@gmail.com",

  /* Éditeur du site (mentions légales). */
  editeur: "Mellifère",

  /* Campus par défaut, utilisé si la base ne répond pas (même contenu que la table campus). */
  campusDefaut: {
    id: "79331571-d9d7-481e-b546-a3475c2e2bc6", nom: "KEDGE Business School · Marseille Luminy", statut: "validé",
    lieu: "Domaine de Luminy, Rue Antoine Bourdelle, 13009 Marseille", lat: 43.23123, lon: 5.44410,
    autour: [
      { icone: "bus", titre: "Bus vers le campus", texte: "Lignes B1 (Castellane), 21 Jet (Rond-point du Prado) et 24 (Sainte-Marguerite Dromel), arrêt Campus de Luminy" },
      { icone: "book", titre: "Bibliothèque", texte: "BU de Luminy à 300 m, du lundi au vendredi de 8 h à 19 h (septembre à juin)" },
      { icone: "food", titre: "Se restaurer", texte: "Coffee bar du CROUS à 350 m, du lundi au vendredi de 8 h à 18 h 30" },
      { icone: "wash", titre: "Laverie", texte: "À 500 m du campus" },
      { icone: "cart", titre: "Courses", texte: "Market du Redon à 2,4 km (tous les jours de 9 h à 2 h), Intermarché à 2,8 km" },
      { icone: "cross", titre: "Santé", texte: "Pharmacies et centre médical au Redon, à 2 ou 3 km" }
    ]
  },

  /* Identifiant du projet Microsoft Clarity (mesure d'audience, chargée seulement après accord). Vide = pas de mesure. */
  clarity: "zl6fhuk9cv",

  pack: {
    vendeuse: "Léa", logement: "son studio rue Paradis", prix: 120, date: "31 janvier",
    objets: [["box", "Lit"], ["chair", "Bureau"], ["micro", "Micro-ondes"], ["spark", "Lampe"]]
  },

  /* Marché. Catégories : Billets, Meubles, Vélos, Manuels, Électroménager, Tenue d'entretien.
     Billets : date au format AAAA-MM-JJ, prix par place, prixAchat = prix payé à la billetterie. */
  objets: [
    { id: "b1", nom: "Place concert · Le Dôme", prix: 45, prixAchat: 45, date: "2026-12-12", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Manon, M1", note: 4.8, lieu: "Billet électronique", tags: ["Concert", "Prix coûtant", "Billet nominatif", "Transfert officiel"] },
    { id: "b2", nom: "2 places · concert à l'Espace Julien", prix: 28, prixAchat: 32, date: "2026-12-04", places: 2, categorie: "Billets", icone: "ticket", vendeur: "Adam, Bachelor", note: 4.6, lieu: "Billet électronique", tags: ["Concert", "Sous le prix d'achat"] },
    { id: "b3", nom: "Place soirée de gala du BDE", prix: 55, prixAchat: 55, date: "2026-12-17", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Clara, M2", note: 4.9, lieu: "Remise sur le campus", tags: ["Soirée BDE", "Prix coûtant", "Revente autorisée par le BDE"] },
    { id: "b4", nom: "Pass festival · 2 jours", prix: 89, prixAchat: 99, date: "2027-07-10", places: 1, categorie: "Billets", icone: "ticket", vendeur: "Lucas, M1", note: 4.7, lieu: "Billet électronique", tags: ["Festival", "Sous le prix d'achat", "Billet nominatif", "Transfert officiel"] },
    { id: "o1", nom: "Bureau et chaise", prix: 35, categorie: "Meubles", icone: "chair", vendeur: "Thomas, M1", note: 4.9, lieu: "Campus de Luminy", tags: ["Bon état", "Remise sur le campus"] },
    { id: "o2", nom: "Vélo de ville", prix: 90, categorie: "Vélos", icone: "bike", vendeur: "Inès, Bachelor", note: 4.7, lieu: "Marseille 8e", tags: ["Révisé", "Antivol inclus", "Prix négociable"] },
    { id: "o3", nom: "Calculatrice financière", prix: 40, categorie: "Manuels", icone: "calc", vendeur: "Hugo, M2", note: 5, lieu: "Campus de Luminy", tags: ["Comme neuf", "Remise sur le campus", "M1 Finance"] },
    { id: "o4", nom: "Micro-ondes", prix: 25, categorie: "Électroménager", icone: "micro", vendeur: "Sarah, M1", note: 4.6, lieu: "Marseille 6e", tags: ["Bon état", "Urgent"] },
    { id: "o5", nom: "Manuels de finance (lot de 3)", prix: 30, categorie: "Manuels", icone: "book", vendeur: "Yanis, M1", note: 4.8, lieu: "Campus de Luminy", tags: ["M1 Finance", "Remise sur le campus"] },
    { id: "o6", nom: "Étagère et rangements", prix: 20, categorie: "Meubles", icone: "box", vendeur: "Camille, Bachelor", note: 4.5, lieu: "Marseille 9e", tags: ["Prix négociable"] },
    { id: "o7", nom: "Lampe de bureau", prix: 10, categorie: "Meubles", icone: "spark", vendeur: "Nina, M1", note: 4.9, lieu: "Marseille 6e", tags: ["Comme neuf"] },
    { id: "o8", nom: "Costume pour entretiens", prix: 45, categorie: "Tenue d'entretien", icone: "users", vendeur: "Paul, M2", note: 4.7, lieu: "Campus de Luminy", tags: ["Comme neuf", "Taille M"] },
    { id: "o9", nom: "Plantes et cintres", prix: 0, categorie: "Meubles", icone: "box", vendeur: "Emma, M2", note: 4.8, lieu: "Marseille 9e", tags: ["Don", "Urgent"] }
  ],

  /* Tags proposés quand on met une annonce en vente */
  tagsProposes: {
    Billets: ["Concert", "Festival", "Soirée BDE", "Billet nominatif", "Transfert officiel"],
    autres: ["Comme neuf", "Bon état", "Remise sur le campus", "Prix négociable", "Urgent", "M1 Finance"]
  },

  /* Parcours : années, métiers visés et catalogue.
     Une année terminée est figée : elle garde l'expérience faite, même si le métier visé change. */
  parcours: {
    entree: "L3",
    metier: "ma",
    experiences: [
      { annee: "l3", famille: "audit", type: "Stage · 3 mois maximum", titre: "Audit financier", structure: "Cabinet d'audit tier 2 · Marseille", dates: "juin – août 2026",
        acquis: ["Lecture des états financiers", "Rigueur et contrôle", "Excel", "Travail en équipe de mission"] }
    ],
    annees: [
      { id: "l3", label: "L3", dates: "2025 – 2026", statut: "figee" },
      { id: "m1", label: "M1", dates: "2026 – 2027", statut: "en-cours", titre: "Année de cours à Luminy", detail: "Décrocher ta césure P1" },
      { id: "cesure", label: "Année de césure", dates: "2027 – 2028", statut: "a-venir", periodes: [["p1", "Césure P1", "juil. – déc. 2027 · 6 mois"], ["p2", "Césure P2", "janv. – juin 2028 · 6 mois"]] },
      { id: "m2", label: "M2", dates: "2028 – 2029", statut: "a-venir", periodes: [["fe", "Stage de fin d'études", "janv. – juin 2029 · 6 mois"]] },
      { id: "emploi", label: "Premier emploi", dates: "Sept. 2029", statut: "objectif", periodes: [["emploi", "Premier emploi", "à partir de septembre 2029"]] }
    ],
    niveaux: ["Haut", "Cible", "Sécurité"],
    semestre: "M1 · semestre 1",
    /* Objectifs déjà faits (partagés entre métiers quand ils ont le même identifiant, comme le CV ou le TOEIC) */
    objectifsFaits: ["cv", "contact-ma"],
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
        savoirs: ["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Analyse des états financiers", "Tests en ligne : raisonnement, Excel, PowerPoint", "Questions fit : pourquoi le M&A, pourquoi cette banque"],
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
        utiles: { "Lecture des états financiers": "Indispensable en due diligence et en valorisation", "Rigueur et contrôle": "Très attendue par les boutiques", "Excel": "Base de la modélisation financière" },
        manque: ["Valorisation : DCF, comparables, transactions", "Modélisation LBO", "Réseau d'anciens en M&A"],
        /* Objectifs du semestre en cours, par ordre de priorité. Les 3 premiers non faits s'affichent en tête. */
        objectifs: [
          ["cv", "Mettre mon CV au format finance", "Une page, expériences chiffrées", "Oct. 2026"],
          ["contact-ma", "Contacter 5 anciens de KEDGE en M&A small/mid cap", "Réseau · le levier n°1 en boutique", "Nov. 2026"],
          ["valo", "Maîtriser la valorisation : DCF, comparables, transactions", "Posée à chaque entretien technique", "Déc. 2026"],
          ["tests-ma", "S'entraîner aux tests en ligne", "Raisonnement, cas Excel et PowerPoint", "Déc. 2026"],
          ["cibles-ma", "Lister 20 boutiques small/mid cap et Big Four à viser", "Pour ta césure P1", "Déc. 2026"],
          ["fit-ma", "Préparer les questions fit", "« Pourquoi le M&A ? », « Pourquoi cette banque ? »", "Janv. 2027"],
          ["lbo", "Savoir expliquer un LBO", "Question classique en boutique small/mid cap", "Janv. 2027"],
          ["toeic", "Passer le TOEIC", "Score demandé par les recruteurs", "Janv. 2027"],
          ["candid-ma", "Envoyer 15 candidatures de césure P1", "Boutiques small/mid cap et Transaction Services", "Janv. 2027"],
          ["event-ma", "Participer à un événement M&A", "Afterwork d'anciens ou journée découverte", "Janv. 2027"]
        ],
        dates: [["Déc.", "2026", "Tests en ligne des Big Four", "Transaction Services et audit"], ["Janv.", "2027", "Offres de césure P1", "Boutiques M&A small cap et Big Four"], ["Mars", "2027", "Entretiens techniques", "Valorisation, LBO et questions fit"]]
      },
      trading: {
        nom: "Trading", titre: "Trader junior · banque de financement et d'investissement", repli: "Risques de marché",
        salaire: null,
        echelle: [
          ["mo", "Middle office", "Banques et sociétés de gestion"],
          ["risques", "Risques de marché", "Banques de financement et d'investissement"],
          ["sales", "Sales et structuration", "Salles des marchés des banques"],
          ["fr", "Trading · banque française", "BNP Paribas, Société Générale, Crédit Agricole CIB"],
          ["intl", "Trading · banque internationale", "Goldman Sachs, J.P. Morgan, Morgan Stanley"]
        ],
        cibleEchelle: "fr",
        options: {
          p1: {
            avecExp: [["Assistant trader · banque française", "Ta rigueur d'auditeur est un atout, travaille les produits."], ["Risques de marché · banque", "Pour entrer en salle des marchés."], ["Middle office · banque", "Comprendre les opérations de marché."]],
            sansExp: [["Risques de marché · banque", "Accessible avec de bonnes bases en mathématiques."], ["Middle office · banque", "La porte d'entrée classique des marchés."], ["Contrôle financier · banque", "Pour sécuriser une première expérience."]]
          },
          p2: [["Trading · banque internationale", "Le plus sélectif à ce stade."], ["Assistant trader · banque française", "Recommandé : ta première expérience au desk."], ["Sales ou structuration", "Pour rester en salle des marchés."]],
          fe: [["Trading · banque internationale", "Vise un desk qui embauche ses stagiaires."], ["Trading · banque française", "Recommandé : le stage qui mène au premier emploi."], ["Risques de marché", "Pour garder un stage en marchés."]],
          emploi: [["Trader junior · banque internationale", "Les postes les plus disputés"], ["Trader junior · banque française", "Souvent proposé à la fin du stage de fin d'études"], ["Analyste risques de marché", "Repli, avec passerelle possible vers le trading"]]
        },
        utiles: { "Excel": "Utilisé chaque jour en salle des marchés", "Rigueur et contrôle": "Essentielle en risques et en middle office", "Lecture des états financiers": "Utile en vente de produits de crédit" },
        manque: ["Produits dérivés et options", "Python", "Calcul mental et probabilités"],
        objectifs: [
          ["cv", "Mettre mon CV au format finance", "Une page, expériences chiffrées", "Oct. 2026"],
          ["contact-tr", "Contacter 5 anciens de KEDGE en salle des marchés", "Réseau · comprendre les desks", "Nov. 2026"],
          ["derives", "Se former aux produits dérivés et aux options", "Le socle des entretiens techniques", "Déc. 2026"],
          ["calcul", "S'entraîner au calcul mental et aux tests de logique", "Étape classique des process trading", "Déc. 2026"],
          ["python", "Apprendre les bases de Python pour la finance", "De plus en plus demandé, même en sales", "Déc. 2026"],
          ["cibles-tr", "Lister 15 banques et desks à viser", "Pour ta césure P1", "Déc. 2026"],
          ["marches", "Suivre l'actualité des marchés chaque matin", "Taux, devises, actions : on te la demandera", "Janv. 2027"],
          ["toeic", "Passer le TOEIC", "Score demandé par les recruteurs", "Janv. 2027"],
          ["candid-tr", "Envoyer 15 candidatures de césure P1", "Banques de financement et d'investissement", "Janv. 2027"]
        ],
        dates: [["Déc.", "2026", "Candidatures off-cycle en marchés", "Banques de financement et d'investissement"], ["Janv.", "2027", "Tests de calcul et de logique", "Étape classique des process trading"], ["Mars", "2027", "Entretiens en salle des marchés", "Produits, marchés et questions fit"]]
      }
    }
  },

  /* Catalogue Explorer. metier : "ma", "trading" ou "tous". note et avis sont facultatifs. */
  catalogue: [
    { id: "ty-valo", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne · en anglais", titre: "Breaking into M&A – Valuation", meta: "Training You · 17 vidéos · 42 min", tags: [["Prépa entretiens", true], ["Valorisation", false]] },
    { id: "ty-fiches", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne", titre: "Réussir les entretiens en M&A – Fiches banques", meta: "Training You · process, deals récents, questions d'entretien", tags: [["Prépa entretiens", true], ["Pourquoi cette banque ?", false]] },
    { id: "lbo", exemple: true, metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "chart", genre: "Formation · en ligne", titre: "Modélisation financière et LBO sur Excel", meta: "8 h · cas pratiques corrigés", tags: [["Utile pour ton objectif", false]] },
    { id: "afterwork", exemple: true, metier: "ma", type: "Événements", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "users", genre: "Événement · sur place", titre: "Afterwork des anciens de KEDGE en M&A", meta: "Marseille · gratuit", tags: [["Rencontres", true, "users"]] },
    { id: "portes-ma", exemple: true, metier: "ma", type: "Portes ouvertes", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "target", genre: "Portes ouvertes", titre: "Journée découverte d'une boutique M&A mid cap", meta: "Paris · sur inscription", tags: [["Rencontres", true, "users"]] },
    { id: "stage-ma", exemple: true, metier: "ma", type: "Stages", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "cal", genre: "Stage · césure P1", titre: "Analyste M&A small cap", meta: "Boutique M&A · Marseille · 6 mois dès juillet 2027", tags: [["Correspond à ta césure P1", true]] },
    { id: "ty-audit", metier: "ma", type: "Formations", format: "En ligne", gratuit: false, max100: false, rencontres: false, icone: "book", genre: "Formation · en ligne", titre: "Réussir les entretiens en Audit", meta: "Training You · 29 vidéos · 1 h 45", tags: [["Prépa entretiens", true], ["Option sécurité", false]] },
    /* Livres (01/12) : liens partenaires Amazon. Thèmes : ma = M&A, marketing, dcg = expertise comptable, audit, contrôle de gestion. Pas de prix affiché (règles du programme Partenaires). */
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
    { id: "toeic", metier: "tous", type: "Certifications", format: "Sur place", gratuit: false, max100: true, rencontres: false, icone: "check", genre: "Certification", titre: "Test d'anglais TOEIC", meta: "Sessions toute l'année", tags: [["Demandé par les recruteurs", true]] },
    { id: "amf", metier: "trading", type: "Certifications", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "check", genre: "Certification", titre: "Certification AMF", meta: "Examen en ligne · connaissances réglementaires", tags: [["Utile en salle des marchés", true]] },
    { id: "derives", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "chart", genre: "Formation · en ligne", titre: "Produits dérivés et options", meta: "10 h · exercices corrigés", tags: [["Utile pour ton objectif", false]] },
    { id: "python", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: false, max100: true, rencontres: false, icone: "calc", genre: "Formation · en ligne", titre: "Python pour la finance de marché", meta: "15 h · projets guidés", tags: [] },
    { id: "calcul", exemple: true, metier: "trading", type: "Formations", format: "En ligne", gratuit: true, max100: true, rencontres: false, icone: "calc", genre: "Entraînement · en ligne", titre: "Calcul mental et tests de logique", meta: "Exercices chronométrés · gratuit", tags: [["Prépa entretiens", true]] },
    { id: "salle", exemple: true, metier: "trading", type: "Portes ouvertes", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "target", genre: "Portes ouvertes", titre: "Découverte d'une salle des marchés", meta: "Paris · sur inscription", tags: [["Rencontres", true, "users"]] },
    { id: "stage-tr", exemple: true, metier: "trading", type: "Stages", format: "Sur place", gratuit: true, max100: true, rencontres: true, icone: "cal", genre: "Stage · césure P1", titre: "Assistant trader", meta: "Banque de financement et d'investissement · Paris · 6 mois", tags: [["Correspond à ta césure P1", true]] }
  ],

  /* Identifiant Partenaire Amazon (liens de recherche vers les livres conseillés) */
  amazonTag: "hivepartnersh-21",

  /* Thèmes du catalogue → familles et postes de carriere.js qui les voient */
  themesCatalogue: {
    ma: { familles: ["ma"] },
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
      detail: "Pour construire ta stratégie : épargne, investissements, fiscalité et premier achat immobilier.", risque: 0, risqueTxt: "Conseil, pas de placement", horizon: "Rendez-vous en visio ou à Marseille",
      cta: "Prendre rendez-vous", toast: "Demande envoyée : le conseiller te propose un créneau pour ton bilan." }
  ]
};
