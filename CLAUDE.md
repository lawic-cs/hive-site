# Hive : guide de développement

Hive : logement étudiant + parcours carrière (MVP, propriétaire : Loïc, lalande.loic@gmail.com).
Site statique en JavaScript sans framework, hébergé sur GitHub Pages, données dans Supabase.
En ligne : https://hive-student.fr (domaine Hostinger, fichier `CNAME` du dépôt : ne pas le supprimer).
Réponds à Loïc en français, en phrases courtes. Il n'est pas développeur : explique le résultat, pas le code.

## Économiser les tokens (obligatoire)

- Lis ce fichier, puis seulement la section de `docs/TODO.md` du sujet en cours.
- `assets/js/app.js` fait environ 4 000 lignes : ne le lis jamais en entier.
  Cherche avec `grep -n "function nom" assets/js/app.js`, puis lis la plage utile (offset, limit).
- Ne relis pas un fichier que tu viens de modifier. Pas de capture d'écran sauf changement de mise en page.
- Lance les tests avec une sortie filtrée (voir Tests). Un commit par sujet. Résumé de fin de sujet : 3 lignes.

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `*.html` | Une page chacune ; `<body data-page="…">` choisit la fonction de `app.js` |
| `assets/js/app.js` | Tout le code (une seule IIFE) |
| `assets/js/data.js` | Contenus : parcours M&A écrit à la main (`parcours.metiers.ma`), catalogue Explorer, textes, `amazonTag` |
| `assets/js/carriere.js` | Base théorique : 15 familles, 105 postes, moments d'accès par groupe d'école, voies d'accès, classement des écoles |
| `assets/js/piliers.js` | Les 6 piliers par poste (maîtrises, événements, livres, formations), normes, seuils de langue. Chargé par `parcours.html` (section « Ta préparation », `renderPreparation`) |
| `assets/css/hive.css` | Tous les styles |
| `supabase/functions/*` | Fonctions Supabase (copie du code déployé) |
| `docs/TODO.md` | Les sujets à développer, dans l'ordre |
| `docs/Hive_postes_connaissances_normes.xlsx` | Classeur source de `piliers.js` (format de Loïc) |
| `tests/` | Tests Playwright avec un faux Supabase |

Pages → fonctions de `app.js` : `logements` (index.html) → `pageLogements`, `logement` → `pageLogement`, `compte` → `pageCompte`,
`admin` → `pageAdmin`, `parcours` → `pageParcours`, `explorer` → `pageExplorer`, `marche` → `pageMarche`, `investir` → `pageInvestir`,
`proposer` → `pageProposer`, `cgu` → `pageCgu`, `appartement` (mon-appartement.html) → `pageAppartement`.

Fonctions utiles : `shell` (menu), `sb` (client Supabase), `contexte` (campus de l'élève, `CTX`), `perso` (remplace {ecole}, {campus}, {ville}),
`logementsFlous` (annonces du visiteur), `autourCampus` / `autourOSM`, `champCampus`, `trackPour` / `viserObjectif` / `avisObjectif` (plan et avis),
`lienAmazon` (lien partenaire : d'abord `amazonLivres` de data.js, un lien direct par livre des piliers), `track` (événement Clarity), `lienSite` / `aSite` (site officiel d'une formation ou d'un événement, `liensSites` de data.js). Tout clic vers un autre site est compté dans `clics_liens` (sans identifiant, pas l'admin) et dans Clarity.

## Règles du produit

- Rien d'écrit en dur pour une école ou une ville : tout suit l'école et le campus choisis à l'inscription.
- Textes : tutoiement pour les étudiants, vouvoiement pour les propriétaires et agences (page Proposer).
  Jamais « pas encore disponible » ni « démo » ; un parcours hors M&A est « en cours de construction ».
  Marché, Investir et Mon appartement (fermé le 04/12) gardent « arrive bientôt » : grisés pour les élèves, clics comptés (`interets`), ouverts à l'admin.
- Comptes validés automatiquement à la fin de l'inscription depuis le 05/12 (`reglages.validation_auto`, lu par `proteger_profil`) ; mettre `false` pour revenir à la validation par l'admin.
- Adresses courtes en ligne (05/12) : écris les liens en `page.html` dans le code, `adressesCourtes` / `propre` les raccourcissent sur hive-student.fr (pas en local). Les .html restent valables ; retours Supabase en .html (`avecHtml`).
- Seul admin : lalande.loic@gmail.com. Supprimer un compte = l'archiver. Clarity ne se charge qu'après accord.
- Mon plan (règle du 02/12) : l'objectif est conseillé dès la période où il devient réaliste ; un choix de l'élève
  (gardé par intitulé dans `profils.parcours_choix`) n'est jamais modifié.
- Ne saisis jamais de mot de passe, de clé ou de jeton. Pas de nouvelle dépendance ni de framework.

## Supabase (projet `yefmrfsknamcbzbxrgjg`)

- RLS partout. Toute nouvelle colonne de `profils` modifiable par l'élève doit recevoir son `GRANT UPDATE`.
- Une nouvelle valeur envoyée par un formulaire doit être autorisée par la règle d'insertion, pas seulement par la contrainte
  (incident du 04/12 : « Proposer un logement » refusé). Vérifie en SQL dans une transaction annulée :
  `begin; set local role anon; insert …; rollback;`
  Après toute migration, lance `tests/regles_supabase.sql` avec `execute_sql` (attendu : ligne BILAN « 75 OK, 0 KO », rien n'est gardé).
- Migrations : outil Supabase `apply_migration` (nom en snake_case). Si le connecteur Supabase manque, écris le SQL dans
  `supabase/migrations/AAAAMMJJ_nom.sql` et demande à Loïc de l'appliquer.
- Mails : expéditeur `Hive <contact@hive-student.fr>` (domaine authentifié chez Brevo : DKIM brevo1/brevo2, DMARC, code Brevo dans le DNS Hostinger),
  réponses vers loic.mellifere@outlook.fr. Mails de connexion Supabase en français, via le SMTP Brevo, 100 par heure.
- Fonction `notifier` : mails Brevo, constante `SITE = "https://hive-student.fr/"`. `autour-campus` : inutilisable (Overpass refuse).

## Tests

```
pip install playwright --break-system-packages   # si besoin ; navigateur : /usr/bin/google-chrome ou CHROME_PATH
python3 tests/campagne.py tout 2>&1 | grep -E "^✘|BILAN"     # attendu : BILAN tout : 242 OK, 0 KO
python3 tests/test_objectif.py 2>&1 | grep -E "^✘|BILAN"     # attendu : 26 OK, 0 KO
python3 tests/test_origine.py 2>&1 | grep -E "^✘|BILAN"      # attendu : 9 OK, 0 KO
python3 tests/test_fiche_zone.py 2>&1 | grep -E "^✘|BILAN"   # attendu : 4 OK, 0 KO
python3 tests/test_recherche.py 2>&1 | grep -E "^✘|BILAN"    # attendu : 30 OK, 0 KO
python3 tests/test_suivi.py 2>&1 | grep -E "^✘|BILAN"        # attendu : 22 OK, 0 KO
```
Les autres `tests/test_*.py` impriment des constats ciblés (parcours, admin, mobile, zone…) : lance ceux du sujet.
Le faux Supabase (`tests/mock_supabase.py`) ne simule pas les règles RLS : vérifie-les en SQL (voir plus haut).
Si un comportement change exprès, mets le test à jour dans le même commit. Captures : `tests/shots/` (ignoré par git).

## Mettre en ligne

1. Change la version de cache dans toutes les pages : `?v=AAAAMMJJ` + une lettre (aujourd'hui `20261219b`), par exemple
   `grep -rl "v=20261204e" --include=*.html . | xargs sed -i 's/v=20261204e/v=20261204f/g'`.
2. Tests verts, puis commit sur `main` (message court en français) et `git push`. GitHub Pages publie en 1 à 2 minutes.
3. Coche le sujet dans `docs/TODO.md` (date + 1 ligne de résultat) dans le même commit.
4. À la fin d'une session : si l'outil Projects est disponible, ajoute les décisions à `claude/hive-site-mvp.md` du projet « Hive ? ».
