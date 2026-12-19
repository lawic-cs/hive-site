# Hive : sujets à développer

Source : retours de Loïc du 04/12/2026 (suivi aussi dans la Sheet « Hive · To-do retours du 4 décembre »).
Fais-les dans l'ordre, un commit par sujet, et coche-les ici (date + 1 ligne).
Méthode et règles : `CLAUDE.md`. Un sujet marqué « Attendre Loïc » ne se fait pas.

## 1. Logements en visiteur : 3 annonces lisibles (priorité haute)
Où : `pageLogements`, `logementsFlous`, `messageConnexionLogements` dans `app.js`.
Aujourd'hui (décision du 01/12) : un visiteur voit 7 annonces entièrement floutées.
À faire : les 3 premières annonces lisibles (photo, prix, type, surface, meublé, date de disponibilité) mais sans adresse,
arrondissement ou quartier, carte, distance ni trajet ; un clic sur l'une d'elles ouvre le message « Créer mon compte / Me connecter ».
Les autres restent floutées avec le message actuel. Les données sensibles ne doivent pas être dans le HTML du visiteur.
Tests : mettre à jour les vérifications « visiteur » de `tests/campagne.py`.
- [x] Fait le 04/12/2026 : 3 annonces lisibles (nouvelle fonction Supabase `logements_visiteur`, sans aucune localisation), 4 floutées ; un clic ouvre la fenêtre « Créer mon compte / Me connecter ».

## 2. Logements en visiteur : images floutées toutes différentes (moyenne)
Aujourd'hui les cartes floutées montrent toutes la même image. Chaque carte floutée prend une photo différente
(photos des vraies annonces, floutées ; à défaut, alterner les photos disponibles).
- [x] Fait le 04/12/2026 : chaque carte floutée prend une photo différente des vraies annonces (jamais celle d'une annonce lisible), puis alterne si besoin.

## 3. Mon parcours : « Modifier » dans le bandeau Objectif (haute)
Où : `pageParcours`, `parcours.html` (`#objectif`), panneau « Modifier ma trajectoire ».
Le panneau (poste visé, « Où en es-tu ? », avis Hive, « Recalculer mon parcours », « Annuler ») est caché par défaut
et s'ouvre juste sous le bandeau « Objectif · premier emploi » quand on clique sur « Modifier » ; il se referme après
Recalculer ou Annuler. L'avis Hive n'apparaît plus qu'une fois (dans le bandeau ; le panneau montre l'avis recalculé en direct
seulement quand on change le poste ou l'année). Vérifier téléphone 360 px.
- [x] Fait le 04/12/2026 : panneau déplacé sous le bandeau, caché par défaut, refermé après Recalculer ou Annuler ; avis en direct seulement si le poste ou l'année change ; 360 px vérifié.

## 4. Mon parcours : les 6 piliers de préparation (haute)
Données : `assets/js/piliers.js` (à charger dans `parcours.html`, et `admin.html` si utile). Normes : 3 maîtrises clés à 100 %,
5 opérationnels, 3 recruteurs, 3 livres, 1 à 2 formations, 3 à 5 événements (2 proposés par semestre).
À faire : une section « Ta préparation » avec les 6 piliers, la cible et la progression de l'élève, tirée de `parcours_elements`
sans migration :
- Maîtrise technique : les 3 maîtrises du poste (`piliers.postes[id].maitrises`), statut via les savoir-faire (`categorie = savoir`).
  Conseil affiché : « Le plus simple : une formation reconnue, puis un livre qui creuse le fond », avec la formation et le livre du poste.
- Networking opérationnel et RH : `categorie = networking`, `personnes`. Ajouter deux sous-types au formulaire networking
  (« Échange avec un professionnel », « Échange avec un recruteur (RH) ») ; les anciens sous-types comptent comme opérationnels.
  Conseil : commencer par les événements networking.
- Livres : `categorie = formation`, `sous_type = "Livre"` ; proposer les 3 livres du poste (liens via `lienAmazon`).
- Formations : `categorie = formation`, autres sous-types ; proposer les 2 formations du poste.
- Événements : `networking` + `sous_type = "Événement"` ; proposer 2 événements par semestre (ceux du poste,
  « exemple, dépend du lieu »).
- Langues : afficher les seuils (TOEIC 785 minimum, 945 bon ; TOEFL 72 / 95 ; Voltaire 500 / 700) près des savoir-faire anglais et orthographe.
Les postes `source: "hive"` sont des propositions : même affichage (le parcours est déjà « en cours de construction »).
Avant validation du compte (mode limité), garder le socle commun actuel. Mettre à jour les tests parcours.
- [x] Fait le 04/12/2026 : section « Ta préparation » (onglet Mon plan) avec les 6 piliers, cible, progression et boutons « C'est fait » ; 2 sous-types networking ajoutés ; seuils de langue dans Entretiens ; masquée avant validation.

## 5. Choix de l'école : liste simple, dans l'ordre du classement (moyenne)
Où : aperçu visiteur de `pageParcours` (sélecteur construit avec `CARR.ecolesListe` en groupes Top 3, Top 5…).
À faire : plus aucun libellé Top 3, Top 5… ; les 20 écoles dans l'ordre de `CARR.classement`, puis les universités, puis « Autre école ».
Le groupe reste calculé en coulisse pour l'avis Hive.
- [x] Fait le 04/12/2026 : liste simple (20 écoles dans l'ordre du classement, 2 universités, « Autre école »), sans aucun libellé Top.
- Question pour Loïc : ESSCA et IESEG étaient dans l'ancienne liste mais ne font pas partie des 20 du classement ; elles ne sont plus proposées
  (un élève de l'IESEG passe par « Autre école », donc un calcul prudent Top 20 au lieu de Top 15). Faut-il les remettre après les 20 ?

## 6. Page « Mon appartement » (moyenne)
Nouvelle page `mon-appartement.html` (`data-page="appartement"`), dans le menu pour un compte connecté.
Y déplacer « Autour du campus » (aujourd'hui sur la page Logements) et le lien « Je quitte mon logement » (aujourd'hui dans le compte).
Rester minimal : demander à Loïc avant d'ajouter d'autres blocs.
- [x] Fait le 04/12/2026 : page `mon-appartement.html` (menu de côté et icône en haut sur mobile, seulement connecté) avec « Autour du campus » et « Je quitte mon logement », retirés de Logements et du compte.
- Question pour Loïc : quels autres blocs veux-tu dans « Mon appartement » (bail, quittances, colocataires, état des lieux…) ?

## 7. Shop : 3 livres à ajouter (moyenne)
Dans le catalogue Explorer de `data.js` (même forme que les livres existants, `lien` partenaire) :
- Mastering Private Equity : https://link.amazon/B0bfVUs5A (thème Private Equity, ou « ma » si pas de thème PE)
- La boîte à outils de l'auditeur financier, 3e éd. : https://link.amazon/B09GxtdXx (thème « dcg »)
- Comptabilité financière en IFRS, 5e éd. : https://link.amazon/B04jtOnRo (thème « dcg »)
Ne pas inventer d'auteur ni de nombre de pages : mettre seulement ce qui est sûr.
- [x] Fait le 04/12/2026 : 3 livres ajoutés (titre, édition, lien partenaire) ; nouveau thème « pe » (famille Private Equity) : Mastering PE visible en PE et en M&A, les 2 autres pour les postes audit, contrôle et expertise.

## 8. Événements : 2 par semestre et un catalogue (moyenne)
Dans Mon parcours, 2 événements proposés par semestre (voir sujet 4). Dans Explorer, un vrai filtre « Événements » :
fiches avec date, lieu, prix, et « pour qui » (familles ou postes de `piliers.js`), proposées à l'élève selon son poste.
Commencer avec les événements de `piliers.js` marqués « exemple » ; dates à confirmer par Loïc avant publication.
- [x] Fait le 04/12/2026 : Mon parcours propose 2 événements qui changent à chaque semestre (poste puis famille) avec un lien vers Explorer ; Explorer a des fiches Événements construites depuis `piliers.js` (date, lieu, prix, « Pour : »), filtrées selon le poste, toutes marquées « Exemple » avec « Date à confirmer ».
- Questions pour Loïc : les dates, lieux et prix réels de chaque événement (règles dans `data.js`, `evenements`) ; « Reyzo » et « Training you » sont-ils bien des événements ?
- [x] 04/12/2026 : 7 événements réels vérifiés sur le site de l'organisateur (VivaTech 16-19 juin 2027, SITL 23-25 mars 2027, ChangeNOW 26-28 avril 2027, Big Data & AI Paris 29-30 sept. 2027, Dogfinance Connect, L'Oréal Brandstorm 2027, Fresque du Climat) : `confirme: true` dans `data.js`, plus de « Exemple » sur leurs fiches. Les événements génériques (afterworks, forums de l'école…) restent « Exemple ».
- Constat : Reyzo est une plateforme carrière (profils visibles des recruteurs finance), Training You une plateforme de préparation : pas des événements. À déplacer si Loïc valide.
- [x] 04/12/2026 (fin d'après-midi) : décisions de Loïc appliquées dans `piliers.js` et le classeur : lien Amazon direct (fiche du livre, tag partenaire) pour les 57 livres (`amazonLivres` dans data.js) ; « L'essentiel du M&A » au titre complet (Stefan Rosset) ; un seul Vernimmen ; livres DCG et DSCG chez Dunod (liens déjà créés par Loïc) ; « Formation IFRS » remplacée par ACCA CertIFR ; « Training You » écrit pareil partout ; formations ESSEC (pour cadres) retirées ; Reyzo et Training You gardés comme organisateurs d'événements.

## 9. Test des règles d'insertion (moyenne)
Ajouter `tests/regles_supabase.sql` : pour chaque formulaire public (logements_proposes, candidatures, signalements…),
un `insert` en rôle `anon` ou `authenticated` dans une transaction annulée, avec chaque valeur envoyée par le site.
À lancer avec l'outil Supabase `execute_sql` après toute migration.
- [x] Fait le 04/12/2026 : `tests/regles_supabase.sql` (51 cas : visiteur et élève validé, chaque valeur des formulaires, plus les refus attendus) ; lancé sur la base : 51 OK, 0 KO, rien de gardé.

## 10. Savoir-faire M&A alignés sur le classeur (basse)
Les maîtrises clés M&A de Loïc sont Modélisation LBO, Valorisation, Merge model. Ajouter « Merge model » aux savoir-faire
de `data.js` (`parcours.metiers.ma.savoirs`) sans retirer les autres (ils servent à l'avis Hive).
- [x] Fait le 04/12/2026 : « Merge model » ajouté après « Modélisation LBO » ; 6 savoir-faire M&A (9 avec les communs), aucun retiré.

- [x] 04/12/2026 : incident corrigé : à l'inscription, l'avis Hive ignorait le campus choisi à l'étape d'avant (KEDGE, Mid Cap, M1 : 6/100 au lieu de 51/100). Le contexte est relu dès que le campus est enregistré ; test ajouté (test_objectif, 26 OK).

- [x] 04/12/2026 : Mon appartement fermé aux élèves comme Marché et Investir (menu et icône du téléphone grisés « Bientôt », page « Mon appartement arrive bientôt », clics comptés dans `interets` avec la rubrique « appartement », visibles dans l'Espace Hive) ; l'admin garde l'accès. Migration `interets_rubrique_appartement` ; règles Supabase : 53 OK.

- [x] 04/12/2026 : liens suivis : livres de Mon parcours, formations et événements nommés ont un lien vers leur site (33 sites ouverts le 04/12, dont training-you.fr, trainy.co, reyzo.fr) ; tout clic vers un autre site est compté (table `clics_liens`, sans identifiant) et visible dans l'Espace Hive, « Liens les plus cliqués » ; phrase ajoutée aux CGU.

- [x] 05/12/2026 : comptes acceptés tout de suite (lancement du MVP) : table `reglages`, ligne `validation_auto` = vrai ; un compte est validé dès la fin de l'inscription et reçoit le mail de bienvenue. La validation manuelle reste en place : mettre `validation_auto` à faux pour la retrouver. CGU mises à jour ; règles Supabase : 59 OK (le test crée son propre élève, annulé à la fin).

- [x] 05/12/2026 : 25 annonces d'agences ajoutées (Marseille : 1894 L'immobilier 3, Llinares 7 ; Paris : Nous Gérons 5, XV Immobilier 1 ; Cergy-Pontoise : Gestil 8, Feralissimmo 1), loyers de 560 à 1 073 €, photos vérifiées. Accords des agences à obtenir par Loïc ; retirer une annonce : `update logements set publie = false where id = '…'`. Copie : `supabase/donnees/20261205_annonces_agences.sql`.

- [x] 05/12/2026 : carte des logements lisible : les prix trop proches se regroupent en une pastille « 5 logements · dès 560 € » ; un clic zoome sur le quartier et détaille les prix.

- [x] 05/12/2026 : adresses courtes sur hive-student.fr (/, /compte, /parcours, /logement?id=…) : liens réécrits par `adressesCourtes`, barre d'adresse nettoyée ; les adresses en .html restent valables (mails, liens déjà envoyés, retours Supabase gardés en .html).

- [x] 06/12/2026 : vitesse (PageSpeed mobile 54, CLS 0,486) : place du menu réservée avant le JS (`shell-ok`), barre de filtres et carte masquées d'emblée pour les visiteurs (index.html), polices Google chargées sans bloquer l'affichage. Décalage simulé en 4G lente : 0,556 → 0,097 sur l'accueil.

- [x] 06/12/2026 : référencement ouvert (décision de Loïc) : accueil, parcours, explorer, compte, proposer et CGU indexables, avec titre, description, adresse canonique et aperçu de partage (LinkedIn, WhatsApp) ; `robots.txt` et `sitemap.xml`. Restent hors Google : admin, Mon appartement, Marché, Investir, fiches logement. Reste à faire par Loïc : déclarer le site dans Google Search Console.

- [x] 07/12/2026 : origine des inscriptions : le site garde le premier contact 30 jours (UTM d'une pub ou d'un lien tracké, sinon le site d'où l'on vient) et l'envoie avec la création du compte ; le déclencheur `creer_profil` le recopie dans `profils` (utm_source, utm_medium, utm_campaign, utm_content, utm_term, origine_referent, origine_page, origine_le), non modifiable par l'élève. Question facultative « Comment as-tu connu Hive ? » à l'étape Bienvenue (`connu_par`). Espace Hive : origine dans la fiche élève et section « Sources des inscriptions ». Phrase ajoutée aux CGU. Migration `origine_inscriptions` ; règles Supabase : 62 OK ; test_origine : 9 OK. Reste : ajouter l'origine aux alertes mail (fonction `notifier`).

- [x] 15/12/2026 : fiche logement : distance, temps à vélo et en voiture et lien transports calculés vers la zone de recherche choisie (campus, lieu de stage ou autre endroit), plus seulement vers le campus ; la zone est aussi proposée dans « Tester un trajet ». Test : `tests/test_fiche_zone.py`.

- [x] 15/12/2026 : revue de la partie logement : plus d'exemple marseillais en dur (« rue de Rome » dans Je quitte mon logement et Tester un trajet), une date de disponibilité passée s'affiche « Disponible maintenant », la zone de recherche apparaît sur la mini-carte de la fiche (si à moins de 25 km), anciens temps de trajet vers Luminy effacés des annonces TNL, dates de disponibilité réelles pour 2 annonces. Note : `tests/test_origine.py` est instable en local (localStorage entre deux pages file://), 1 échec sur 3 environ, sans lien avec ces changements.
- [x] 15/12/2026 : vitrine visiteurs : les 3 annonces lisibles (photos actuelles, sans mention « exemple ») sont placées à 5, 15 et 30 min du campus que le visiteur choisit (liste des 48 campus, adresses réelles de rues voisines dans `data.js` `vitrine`) ; le choix est gardé et pré-remplit l'inscription. Mail de candidature : ligne « Zone de recherche » (stage, autre endroit ou campus, rayon, distance au logement) et phrase sur la zone dans le mail à transmettre à l'agence ; mail « Inscription terminée » adapté à la validation automatique (notifier v11).

## 11. Recherche de logement et suivi des élèves (liste de Loïc du 15/12)
Contexte : les élèves s'inscrivent des mois avant leur entrée ; les logements sont annoncés environ 1 mois avant de se libérer.
- [x] 15/12/2026 : 11.1 dates passées refusées (date d'entrée, début de stage, date de départ) dans les formulaires (message clair, `min` = aujourd'hui) et dans la base (déclencheurs `refuser_dates_passees`, `refuser_depart_passe`) ; dates de test du compte admin effacées. Tests : `tests/test_recherche.py`, cas ajoutés à `regles_supabase.sql`.
- [x] 15/12/2026 : 11.2 zone de recherche : un stage signé (élève qui cherche un logement) lance aussitôt la recherche autour du stage, entrée = début du stage ; une zone « stage » dont le début est passé revient au campus ; « Modifier la zone » reste libre. Test : `tests/test_recherche.py`.
- [x] 19/12/2026 : 11.3 bandeau « quand chercher » sur Logements et Compte (encore tôt / ça commence / c'est le moment / pas de date / date passée), seuils 90 et 45 jours dans `reglages` (`recherche_tot_jours`, `recherche_rouge_jours`, lisibles par le site seulement pour ces clés). En plus (retour Clarity du 18/12) : champ LinkedIn qui accepte le lien collé sans https:// (www, appli, lnkd.in), message sous le champ ; flèche ↗ sur les liens qui ouvrent un autre site.
- [x] 19/12/2026 : 11.4 statut de recherche dans l'Espace Hive : En attente, Reprise de contact, Période rouge, Date dépassée, Sans date (calculés), Logé / Perdu avec raison et « logé grâce à Hive » (posés par l'équipe), prochaine relance ; filtres avec compteurs, tri par inscription, date d'entrée ou relance. Récap du matin : élèves qui entrent en reprise ou en période rouge (5 jours avant l'élève, `recherche_avance_equipe_jours`) avec les choses à faire, dates passées, relances du jour (une fois par élève et par étape, clés `equipe_…` dans `notifications`).
- [x] 19/12/2026 : 11.7 parrainage (demande de Loïc) : lien personnel `?parrain=CODE` dans le compte (copier, partager, nombre de filleuls via `mes_filleuls()`), email du parrain à l'inscription, parrain retrouvé par la base (`lier_parrain`), section Parrainage de l'Espace Hive (50 € par filleul logé grâce à Hive ; 10 % des autres revenus à calculer à la main), CGU section 6.
- [x] 19/12/2026 : 11.8 mails à l'élève : entrée en reprise de contact (90 j), en période rouge (45 j), date passée sans logement (« Où en es-tu ? »), chaque matin à 8 h 20 UTC (`etapes_recherche`, tâche `hive-etapes-recherche`), fonction `notifier` v12. Case « Recevoir les conseils de Hive par mail » dans le compte (`mails_ok`). Comptes de test (`est_test`, le compte admin en est un) exclus des compteurs, des sources, du récap et de ces mails.
- [ ] 11.5 statistiques sans le compte admin ni les comptes de test (`est_test`) ; nettoyage après accord sur la liste.
- [x] 19/12/2026 : 11.9 lecture du profil LinkedIn : fonction `lire-linkedin` (Apify harvestapi/linkedin-profile-scraper, environ 0,004 $ par profil, secret `APIFY_TOKEN` ajouté par Loïc), lancée par la base quand le lien change ; Mon parcours propose « Trouvé sur ton LinkedIn » (stages et certifications cochés, rangés à la bonne période) ; profil lu dans la fiche de l'Espace Hive ; CGU section 4 (donner son lien vaut accord, décision de Loïc). Testé en vrai sur le profil de Loïc.
- [x] 19/12/2026 : 11.10 LinkedIn, placement revu (retour de Loïc : tout tombait en L3) : périodes calculées depuis la fin du programme de l'élève (formation de son école sur LinkedIn, sinon son année) ; fin d'études jusqu'à 8 mois après le M2 ; au-delà, case « Premier emploi » (période CDI, désormais acceptée par la base) pour emploi, création, 2e master ; formations (diplômes) proposées aussi ; période modifiable avant l'ajout ; doublons écartés (sigle compris : Crédit Agricole CIB = CACIB). Les 4 expériences de Loïc déplacées.
- [x] 19/12/2026 : 11.11 parcours atypiques et avis Hive (plan validé par Loïc) : frise avec « Avant la L3 » et « Après le M2 » (période APRES, acceptée par la base) ; « Premier emploi » réservé au poste visé décroché (« J'ai décroché ce poste ») ; import LinkedIn : après le M2 → APRES, avant la L3 → avant ; métier deviné pour chaque expérience (`devinerPoste`, intitulé puis entreprise). Nouvel avis : point de départ depuis le meilleur diplôme (`meilleurDiplome` : un 2e programme dans une école mieux classée), puis que des plus (métier visé +15, voie d'accès +10, même famille +8, famille proche +5 (`FAMILLES_PROCHES`), autre +3 ; moitié si moins de 3 mois ; +2 après le M2 ; création d'entreprise +5 ; formation diplômante +3 (6 max), autre formation +3 (6 max), livre +1 (3 max), certification utile +3 / autre +1,5 (8 max) ; réseau et savoir-faire inchangés ; commencer tôt +4 au lieu d'un malus). Détail par élément dans « Pourquoi cet avis ? ».
- [x] 19/12/2026 : 11.12 bug admin : Mon parcours, la page Logements, la fiche logement et le compte lisaient les lignes de tous les élèves quand on est admin (la règle RLS donne la lecture de tout à l'admin) ; filtre sur son propre compte ajouté (parcours_elements, signalements, candidatures, propositions). Pastilles de savoir-faire instantanées : l'écran change au clic, l'enregistrement suit 500 ms après le dernier clic, sans recharger tout l'historique.
- [x] 19/12/2026 : 11.13 retours de Loïc sur l'inscription : parrain rempli tout seul quand on vient d'un lien (prénom et email masqué, `parrain_apercu`) ; « Je suis logé·e, je ne cherche pas » : budget, date et zone masqués et facultatifs ; fin d'inscription → page des logements (parcours pour qui ne vient que pour lui).
- [x] 19/12/2026 : 11.6 inscriptions non terminées : étiquette « Inscription non terminée (étape X) » et compteur dans l'Espace Hive ; mail de relance à l'élève 48 h après la création du compte, une fois, dans les 30 jours (`relances_inscription`, tâche `hive-relance-inscription` 8 h 40 UTC, `notifier` v13). Aperçus des mails pour l'admin : id terminé par `:apercu` (seulement pour le profil de l'admin).

## Attendre Loïc
- « Ta première étape » (aperçu visiteur) : Loïc dit « c'est la base » ; garder l'étape ou montrer le chemin (formation puis livre) ?
- LinkedIn : déduire écoles et expériences. Piste : import du PDF du profil LinkedIn, validé par l'élève. Étude seulement.
- « Trainy » et « Reyzo » (classeur, M&A et PE) : noms à confirmer.
