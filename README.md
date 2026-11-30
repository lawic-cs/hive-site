# Hive · site de démonstration (MVP KEDGE Marseille)

Site statique tiré des maquettes Hive (version téléphone et version ordinateur).
Il ne demande ni installation ni serveur.

## Ouvrir le site

Double-clique sur `index.html`. Le site s'ouvre dans ton navigateur.

- Sur ordinateur (fenêtre de 1024 px ou plus), la navigation est dans la barre latérale.
- Sur téléphone ou fenêtre étroite, elle passe en barre du bas.
- Pour voir la version téléphone sur ordinateur : clic droit, « Inspecter », puis l'icône téléphone.

Les polices Outfit et Inter viennent de Google Fonts. Hors connexion, le site utilise les polices du système.

## Les pages

| Fichier | Partie du MVP | Ce qu'on peut faire |
|---|---|---|
| `index.html` | 1 · Logements | Aperçu de 3 annonces pour les visiteurs ; pour les comptes validés : toutes les annonces, propositions oui/non, filtres selon les critères, tri, carte OpenStreetMap |
| `logement.html?id=…` | 1 · Fiche logement | Pour les comptes validés : photos, coûts, distances, carte, Postuler, visite, réponse aux propositions |
| `compte.html` | Moi | Inscription, critères, dossier, parcours, attente, mon espace |
| `admin.html` | Équipe Hive | Validation des comptes, propositions, suivi des candidatures |
| `cgu.html` | (lien à l'inscription) | Conditions d'utilisation : service, compte, candidatures, données personnelles, cookies, mentions légales |
| `proposer.html` | Propriétaires et agences | Formulaire « Proposer un logement » (table `logements_proposes`) |
| `marche.html` | 2 · Marché entre élèves | Catégories (dont Billets), filtre par tags cumulables, mise en vente avec tags, revente de places de concert encadrée, pack logement |
| `parcours.html` | 3 · Mon parcours | Années L3, M1, césure P1 et P2, M2, jusqu'au premier emploi ; années terminées figées ; 3 options par période (haut, cible, sécurité) ; changement de métier M&A ou trading en gardant les acquis ; objectifs du semestre (les 3 prioritaires non faits, puis la liste complète avec ceux déjà faits) ; entrée en L3 ou en M1 ; échelle d'accès ; « Stage signé ? » |
| `explorer.html` | 3 · Catalogue | Filtré selon le métier visé ; filtres type, prix, format, « Fait rencontrer des pros », ajout au plan |
| `investir.html` | 4 · Découvrir l'investissement | 7 modules d'initiation ; partenaires par type (banque, Bourse, épargne, startups Y Combinator, immobilier, immobilier de luxe, CGP) avec niveau de risque et durée ; mention de risque |

Le bouton « Moi » et certaines actions affichent un message « bientôt » : ce sont les écrans pas encore maquettés.

## Modifier le contenu

- **Textes des en-têtes** : directement dans chaque fichier `.html`.
- **Logements, objets, parcours, catalogue, partenaires** : dans `assets/js/data.js`. Ajouter un logement = copier un bloc `{ id: …, … }` et changer les valeurs. L'`id` sert dans l'adresse de la fiche (`logement.html?id=paradis`).
- **Parcours** : objet `parcours` de `assets/js/data.js` : expériences figées (`experiences`), années, et pour chaque métier (`ma`, `trading`) l'échelle d'accès, les 3 options par période, les acquis utiles, les objectifs du semestre (`objectifs`, par ordre de priorité) et les dates. Les objectifs déjà faits sont dans `objectifsFaits`. Pour ajouter un métier, copier le bloc `trading` et ajouter une option dans `parcours.html`.
- **Annonces** : table `logements` dans Supabase (aujourd'hui les 4 annonces de TNL Provence Immobilier). Les photos sont chargées depuis le site de l'agence ; si une photo ne charge plus, une image provisoire la remplace.
- **Annonces du marché et leurs tags** : liste `objets` de `assets/js/data.js` (champ `tags`). Les tags proposés à la mise en vente sont dans `tagsProposes`. Un billet a en plus `date` (AAAA-MM-JJ), `prixAchat` et `places`.
- **Couleurs et polices** : variables en haut de `assets/css/hive.css` (charte V2, thème clair).
- **Photos** : dans `assets/img/`. Les deux photos actuelles sont des images provisoires en basse résolution, à remplacer par les vraies photos des logements.

## MVP logement : comment ça marche

Tout passe par la base Supabase du projet **hive** (organisation ride-safe Org, hébergée à Paris).

**Côté élève**
1. **Visiteur** : la page Logements montre 3 annonces avec seulement le type, la surface, le loyer charges comprises, la disponibilité et l'arrondissement. Ni photos, ni adresse.
2. **Créer un compte** (page Moi → `compte.html`) : email et mot de passe, puis 3 étapes :
   - critères : budget, surface, meublé, date d'entrée, durée, quartiers, et statut « je cherche / je regarde s'il y a mieux (moins cher, plus grand…) / je ne cherche pas » ;
   - dossier : garantie (Visale…), première location, lien DossierFacile, liste des pièces à préparer ;
   - parcours : métier visé, objectif, profil LinkedIn (pour construire la track sur mesure).
3. **En attente** : Hive valide le compte sous 24 h.
4. **Compte validé** : toutes les annonces, photos, carte OpenStreetMap, distances à pied (bibliothèque, salle de sport, supermarché, gare TGV), trajet vers Luminy, coûts détaillés, bouton **Postuler** et **Demander une visite**, et les **propositions de Hive** auxquelles on répond oui ou non (un oui envoie la candidature).
5. **Mon espace** : statut de recherche, candidatures et leur suivi, modification des critères.

**Côté Hive : `admin.html`** (réservé aux comptes de l'équipe)
- Valider ou refuser les comptes en attente (avec lien DossierFacile et LinkedIn).
- Proposer un logement à un élève validé, avec un mot.
- Suivre les candidatures et visites, et changer leur statut : envoyée, transmise, visite prévue, acceptée, refusée.
- Pour donner l'accès à quelqu'un de l'équipe : son compte doit exister, puis ajouter son identifiant dans la table `admins` (Supabase → Table Editor).

**Annonces** : table `logements` dans Supabase (plus dans le code du site, pour que les infos cachées le restent vraiment). Colonne `vitrine` = annonces montrées aux visiteurs (3 au maximum). Colonne `autour` = distances, calculées avec OpenStreetMap (Overpass) et le calcul d'itinéraire à pied d'OpenStreetMap.

**Sécurité** : chaque table a des règles d'accès. Un visiteur ne lit que l'aperçu ; un élève ne voit que son profil, ses candidatures et ses propositions, et ne peut pas valider son propre compte ; seule l'équipe Hive voit tout.

**Réglages Supabase faits** : confirmation d'email désactivée (Supabase n'envoie pas d'email sans service d'envoi configuré) et Site URL = adresse du site.

**Ajouts du 30/11** :
- Campus : liste déroulante (table `campus`), « Autre campus » proposé par l'étudiant puis validé dans l'Espace Hive (placé sur la carte avec OpenStreetMap). Les distances et les temps de trajet se calculent vers le campus de l'étudiant.
- Compatibilité sur chaque carte (budget, distance au campus, date) et tri « Pertinence ».
- Compte : « Je quitte mon logement » (table `logements_proposes`, source `eleve`), « Supprimer mon compte » (le compte passe en `archivé`, l'équipe efface les données dans Supabase), « Mot de passe oublié ».
- Marché et Investir : grisés pour les étudiants (les clics sont comptés dans la table `interets`), visibles pour l'équipe Hive.
- Espace Hive : compteurs, fiche complète de chaque étudiant, mail « compte validé » prêt à envoyer, logements proposés, campus à valider, demandes de suppression, clics sur les rubriques à venir.

**Ajouts du 30/11 (suite)** :
- Inscription courte : écran « Bienvenue » (identité, campus, ce qui t'amène : logement, parcours ou les deux), puis seulement les étapes utiles. Le dossier peut se faire plus tard : la carte profil passe en orange tant qu'il manque (si l'étudiant cherche). Jauge « Profil complété à X % » et invitations à compléter l'autre partie.
- Parcours : accès direct ; si le métier visé n'a pas encore de parcours, version démo avec « arrive bientôt » (l'Espace Hive affiche « Parcours à créer »).
- Itinéraires : OpenRouteService via la fonction Supabase `itineraire` (code dans `supabase/functions/itineraire`). La clé se pose dans Supabase : Edge Functions, Secrets, nom `ORS_API_KEY`. Sans clé, le site utilise le routeur OpenStreetMap.

**Alertes équipe (30/11)** : des déclencheurs de la base appellent la fonction Supabase `notifier` (code dans `supabase/functions/notifier`), qui envoie un mail via l'API Brevo à loic.mellifere@outlook.fr : nouveau compte, inscription terminée, candidature (avec un bouton « Transmettre à l'agence » qui prépare le mail pour l'agence), « non » à une proposition, logement proposé, étudiant qui part, campus à valider, dossier complété, demande de suppression. Récap chaque matin vers 8 h 30 de ce qui reste à traiter. Une seule alerte par événement (table `notifications`). Secret nécessaire dans Supabase : `BREVO_API_KEY`.

**Mesure d'audience** : Microsoft Clarity, chargé seulement si le visiteur accepte. Projet Clarity « Hive » (identifiant `zl6fhuk9cv`, dans `clarity` de `assets/js/data.js`), à côté de Ride Safe sur le même compte. Le tableau de bord : https://clarity.microsoft.com/projects/view/zl6fhuk9cv/dashboard. Vider `clarity` coupe la mesure et le bandeau.

**Données personnelles** : renseigner l'adresse de contact de Hive dans `contact` (`assets/js/data.js`).

## Ce qui est mémorisé

Les annonces que tu publies, les cases cochées, le niveau d'objectif, le stage ajouté, les modules terminés, les candidatures et le plan d'orientation sont gardés dans le navigateur (stockage local). Rien n'est envoyé nulle part. Pour tout remettre à zéro : vider les données du site dans le navigateur.

## À savoir avant de le montrer

- Le site ne porte aucune mention de démonstration : il sert de maquette à montrer aux élèves.

- **Toutes les données sont fictives** : logements, prix, avis, vendeurs, dates. Les noms entre crochets (`[Partenaire formation]`, `[Banque en ligne]`, `[Prix]`…) restent à remplacer.
- **Ce n'est pas encore une application** : pas de comptes, pas de base de données, pas d'envoi réel de dossier. Pour les premiers design partners, les vraies inscriptions passent par les formulaires Tally.
- **Avant de mettre en ligne** les parties logement et investissement, faire valider le cadre juridique (carte T / loi Hoguet pour être payé par les bailleurs, statut d'intermédiaire ORIAS pour présenter des partenaires financiers).

## Règles de la revente de billets (dans le site)

- Prix par place au plus égal au prix d'achat : le formulaire refuse un prix plus élevé.
- 2 annonces de billets au plus par élève, pour rester une revente occasionnelle.
- Billet nominatif : transfert uniquement par la billetterie officielle de l'organisateur.
- L'annonce disparaît après la date de l'événement.

Ces règles limitent le risque, mais une plateforme qui permet la revente de billets de façon habituelle sans l'autorisation des organisateurs reste exposée (article 313-6-2 du code pénal) : à faire valider avec l'avocat.

## Structure

```
Hive-site/
├── index.html          Logements
├── logement.html       Fiche d'un logement
├── marche.html         Marché entre élèves
├── parcours.html       Mon orientation
├── explorer.html       Catalogue du parcours
├── investir.html       Découvrir l'investissement
├── README.md
└── assets/
    ├── css/hive.css    Styles (téléphone d'abord, ordinateur à partir de 1024 px)
    ├── js/data.js      Données de démonstration
    ├── js/app.js       Navigation, listes, comptes, espace Hive
    ├── vendor/         Supabase (connexion à la base) et Leaflet (carte)
    └── img/            Logo et photos provisoires
```
