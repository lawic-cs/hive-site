-- Hive : test des règles d'insertion (RLS + contraintes) de chaque formulaire du site.
-- À lancer avec l'outil Supabase execute_sql (projet yefmrfsknamcbzbxrgjg) après toute migration.
-- Rien n'est gardé : tout se passe dans une transaction annulée (rollback à la fin).
-- Résultat : une ligne par cas. bilan = « OK » si le site obtient ce qui est attendu ; toute ligne « KO » est à corriger
-- (incident du 04/12 : « Proposer un logement » refusé par la règle d'insertion alors que la contrainte l'acceptait).
-- Si un formulaire du site envoie une nouvelle valeur, ajoute-la ici dans le même commit.

begin;

create temp table resultats (n serial, cas text, attendu text, obtenu text, detail text) on commit drop;
grant all on resultats to anon, authenticated;
grant usage on sequence resultats_n_seq to anon, authenticated;

-- Un élève de test créé dans la transaction (annulé à la fin), encore « en attente », et une annonce de la base
create temp table ctx on commit drop as
  select gen_random_uuid() as eleve, 'test-regles@hive-student.fr'::text as email, (select l.id from logements l limit 1) as logement;
-- Métadonnées envoyées par signUp (07/12) : origine de la pub, avec une date illisible qui ne doit pas bloquer l'inscription
insert into auth.users (id, aud, role, email, created_at, updated_at, raw_user_meta_data) select eleve, 'authenticated', 'authenticated', email, now(), now(),
  '{"utm_source": "meta", "utm_medium": "paid", "utm_campaign": "test-regles", "origine_page": "index.html", "origine_le": "pas-une-date"}'::jsonb from ctx;
-- (le profil est créé par le déclencheur de auth.users ; on le met au début de l'inscription)
update profils set prenom = 'Test', etape = 'parcours', statut_compte = 'en attente' where id = (select eleve from ctx);
insert into resultats (cas, attendu, obtenu)
  select 'inscription · origine de la pub recopiée dans le profil', 'meta · paid · test-regles · index.html · date', concat_ws(' · ', utm_source, utm_medium, utm_campaign, origine_page, case when origine_le is not null then 'date' end)
  from profils where id = (select eleve from ctx);
grant select on ctx to anon, authenticated;

-- essai(cas, attendu, requête) : lance la requête avec le rôle courant et note si elle est acceptée ou refusée
create function pg_temp.essai(p_cas text, p_attendu text, p_sql text) returns void language plpgsql as $$
begin
  begin
    execute p_sql;
    insert into pg_temp.resultats (cas, attendu, obtenu) values (p_cas, p_attendu, 'accepté');
  exception when others then
    insert into pg_temp.resultats (cas, attendu, obtenu, detail) values (p_cas, p_attendu, 'refusé', sqlstate || ' ' || sqlerrm);
  end;
end $$;

-- ============ 1. Visiteur (rôle anon) ============
select set_config('request.jwt.claims', '{"role":"anon"}', true), set_config('request.jwt.claim.sub', '', true);
set local role anon;

-- Menu : clic sur une rubrique « Bientôt » (shell)
select pg_temp.essai('visiteur · clic Marché', 'accepté', $q$ insert into interets (rubrique) values ('marche') $q$);
select pg_temp.essai('visiteur · clic Investir', 'accepté', $q$ insert into interets (rubrique) values ('investir') $q$);
select pg_temp.essai('visiteur · clic vers un livre Amazon', 'accepté', $q$ insert into clics_liens (page, type, libelle, url) values ('parcours', 'livre', 'Vernimmen', 'https://link.amazon/B0b3fk4Ql') $q$);
select pg_temp.essai('visiteur · clic de type inconnu', 'refusé', $q$ insert into clics_liens (page, type, libelle, url) values ('parcours', 'pub', 'x', 'https://exemple.fr') $q$);
select pg_temp.essai('visiteur · clic Mon appartement', 'accepté', $q$ insert into interets (rubrique) values ('appartement') $q$);
-- Quand chercher (19/12) : le site lit les 2 seuils, pas les autres réglages
insert into pg_temp.resultats (cas, attendu, obtenu) select 'visiteur · lire les seuils « quand chercher »', '2', count(*)::text from reglages where cle in ('recherche_tot_jours', 'recherche_rouge_jours') and nombre > 0;
insert into pg_temp.resultats (cas, attendu, obtenu) select 'visiteur · lire le réglage validation_auto', '0', count(*)::text from reglages where cle = 'validation_auto';
-- Page Proposer un logement (pageProposer) : source « contact », sans email
select pg_temp.essai('visiteur · Proposer un logement', 'accepté', $q$
  insert into logements_proposes (source, nom, telephone, ville, message, consentement)
  values ('contact', 'Jean Dupont', '06 00 00 00 00', 'Marseille', 'Studio meublé, libre en janvier', true) $q$);
select pg_temp.essai('visiteur · Proposer un logement sans message', 'accepté', $q$
  insert into logements_proposes (source, nom, telephone, ville, message, consentement)
  values ('contact', 'Jean Dupont', '0600000000', 'Lyon', null, true) $q$);
-- Ce que le site n'envoie pas en visiteur : doit être refusé
select pg_temp.essai('visiteur · départ d''élève sans compte', 'refusé', $q$
  insert into logements_proposes (source, nom, ville, consentement) values ('eleve', 'Jean Dupont', 'Lyon', true) $q$);
select pg_temp.essai('visiteur · proposition déjà « traitée »', 'refusé', $q$
  insert into logements_proposes (source, nom, telephone, statut, consentement) values ('contact', 'Jean Dupont', '0600000000', 'traité', true) $q$);
select pg_temp.essai('visiteur · candidature', 'refusé', $q$
  insert into candidatures (logement_id, type) select logement, 'candidature' from pg_temp.ctx $q$);
select pg_temp.essai('visiteur · signalement', 'refusé', $q$
  insert into signalements (type, page, element, message) values ('erreur', 'parcours', 'M1', 'Test') $q$);
select pg_temp.essai('visiteur · campus proposé', 'refusé', $q$
  insert into campus (nom, lieu, statut) values ('Campus test', 'Paris', 'proposé') $q$);

-- ============ 2. Élève connecté et validé (rôle authenticated) ============
reset role;
select set_config('request.jwt.claims', json_build_object('sub', eleve, 'role', 'authenticated', 'email', email)::text, true),
       set_config('request.jwt.claim.sub', eleve::text, true) from pg_temp.ctx;
set local role authenticated;

-- Inscription terminée (dernière étape) : le compte est validé tout seul tant que reglages.validation_auto = true (décision du 05/12)
select pg_temp.essai('élève · fin d''inscription', 'accepté', $q$ update profils set etape = 'en attente' where id = (select eleve from pg_temp.ctx) $q$);
insert into pg_temp.resultats (cas, attendu, obtenu)
  select 'élève · compte validé dès la fin de l''inscription', 'validé', statut_compte from profils where id = (select eleve from pg_temp.ctx);
select pg_temp.essai('élève · changer lui-même le statut de son compte', 'refusé', $q$ update profils set statut_compte = 'en attente' where id = (select eleve from pg_temp.ctx) $q$);

-- Origine de l'inscription (07/12) : réponse déclarée modifiable, origine mesurée non
select pg_temp.essai('élève · réponse « Comment as-tu connu Hive ? »', 'accepté', $q$ update profils set connu_par = 'Instagram' where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · modifier l''origine mesurée de son inscription', 'refusé', $q$ update profils set utm_source = 'autre' where id = (select eleve from pg_temp.ctx) $q$);

-- Parrainage, mails, suivi (19/12) : l'élève déclare son parrain et refuse les mails ; le suivi et le parrain retrouvé sont réservés à l'équipe et à la base
select pg_temp.essai('élève · email de son parrain', 'accepté', $q$ update profils set parrain_email = 'ami@exemple.fr' where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · refuser les mails de conseils', 'accepté', $q$ update profils set mails_ok = false where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · se déclarer logé (suivi de l''équipe)', 'refusé', $q$ update profils set suivi_statut = 'logé' where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · se marquer compte de test', 'refusé', $q$ update profils set est_test = true where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · poser lui-même son parrain', 'refusé', $q$ update profils set parrain_id = gen_random_uuid() where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · compter ses filleuls', 'accepté', $q$ select * from mes_filleuls() $q$);
select pg_temp.essai('élève · clic Marché', 'accepté', $q$ insert into interets (rubrique) values ('marche') $q$);
select pg_temp.essai('élève · clic vers le site d''une formation', 'accepté', $q$ insert into clics_liens (page, type, libelle, url) values ('parcours', 'formation', 'Trainy', 'https://trainy.co/') $q$);
select pg_temp.essai('élève · clic Mon appartement', 'accepté', $q$ insert into interets (rubrique) values ('appartement') $q$);
select pg_temp.essai('élève · Proposer un logement (connecté)', 'accepté', $q$
  insert into logements_proposes (source, nom, telephone, ville, message, consentement)
  values ('contact', 'Camille Test', '0600000000', 'Marseille', null, true) $q$);

-- Mon appartement · « Je quitte mon logement » (brancherDepart) : chaque type et chaque valeur de « Meublé »
select pg_temp.essai('élève · Je quitte mon logement · type ' || coalesce(t.type, 'vide') || ' · meublé ' || coalesce(t.meuble, 'vide'), 'accepté', format($q$
  insert into logements_proposes (source, user_id, nom, email, telephone, dispo_le, ville, adresse, type, surface, loyer_cc, meuble,
    contact_proprio, proprio_ok, message, consentement)
  select 'eleve', eleve, 'Camille Test', email, null, current_date + 45, 'Marseille', 'Rue de Rome, 6e', %L, 18.5, 650, %L,
    'Agence du Port, 04 91 00 00 00', true, 'Lumineux, proche du métro', true from pg_temp.ctx $q$, t.type, t.meuble))
from (values ('Studio', 'oui'), ('T1', 'non'), ('T1 bis', null), ('T2', 'oui'), ('T3', 'non'),
             ('Chambre en colocation', 'oui'), ('Résidence étudiante', 'non'), (null, null)) as t(type, meuble);
select pg_temp.essai('élève · Je quitte mon logement · champs facultatifs vides', 'accepté', $q$
  insert into logements_proposes (source, user_id, nom, email, telephone, dispo_le, ville, adresse, type, surface, loyer_cc, meuble,
    contact_proprio, proprio_ok, message, consentement)
  select 'eleve', eleve, 'Camille Test', email, null, current_date + 45, 'Lyon', 'Croix-Rousse', null, null, null, null, null, false, null, true from pg_temp.ctx $q$);
-- Dates passées refusées (15/12) : date d'entrée, début de stage, date de départ ; une date à venir passe
select pg_temp.essai('élève · date d''entrée à venir', 'accepté', $q$ update profils set date_entree = current_date + 60 where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · date d''entrée passée', 'refusé', $q$ update profils set date_entree = current_date - 2 where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · début de stage à venir', 'accepté', $q$ update profils set stage_debut = current_date + 30, stage_lieu = 'Lyon', stage_lat = 45.76, stage_lon = 4.84 where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · début de stage passé', 'refusé', $q$ update profils set stage_debut = current_date - 2 where id = (select eleve from pg_temp.ctx) $q$);
select pg_temp.essai('élève · départ à une date passée', 'refusé', $q$
  insert into logements_proposes (source, user_id, nom, dispo_le, ville, consentement) select 'eleve', eleve, 'Camille Test', current_date - 2, 'Lyon', true from pg_temp.ctx $q$);
select pg_temp.essai('élève · départ au nom d''un autre compte', 'refusé', $q$
  insert into logements_proposes (source, user_id, nom, dispo_le, ville, adresse, consentement)
  values ('eleve', gen_random_uuid(), 'Autre', current_date + 45, 'Lyon', 'Rue', true) $q$);

-- Fiche logement : candidature et demande de visite (pageLogement)
select pg_temp.essai('élève · candidature', 'accepté', $q$
  insert into candidatures (logement_id, type, message) select logement, 'candidature', 'Stage à Marseille dès janvier' from pg_temp.ctx $q$);
select pg_temp.essai('élève · demande de visite', 'accepté', $q$
  insert into candidatures (logement_id, type, message, disponibilites) select logement, 'visite', null, 'Mardi après 18 h' from pg_temp.ctx $q$);

-- Inscription : « Mon campus n'est pas dans la liste » (avec ou sans coordonnées), le site relit l'id (returning)
select pg_temp.essai('élève · campus proposé avec coordonnées', 'accepté', $q$
  insert into campus (nom, lieu, lat, lon, statut, propose_par)
  select 'Campus test Hive', '3 avenue Bernard Hirsch, 95000 Cergy', 49.0336, 2.0753, 'proposé', eleve from pg_temp.ctx returning id $q$);
select pg_temp.essai('élève · campus proposé sans coordonnées', 'accepté', $q$
  insert into campus (nom, lieu, lat, lon, statut, propose_par)
  select 'Campus test Hive 2', 'Paris', null, null, 'proposé', eleve from pg_temp.ctx returning id $q$);
select pg_temp.essai('élève · campus déjà « validé »', 'refusé', $q$
  insert into campus (nom, lieu, statut, propose_par) select 'Campus test', 'Paris', 'validé', eleve from pg_temp.ctx $q$);

-- Mon parcours : éléments de l'historique (formElement, « C'est fait », stage signé, savoir-faire)
select pg_temp.essai('élève · parcours ' || c.categorie || ' · ' || c.sous_type || ' · ' || c.periode, 'accepté', format($q$
  insert into parcours_elements (categorie, periode, sous_type, titre, structure, detail, personnes)
  values (%L, %L, %L, 'Test Hive', 'Structure', 'Détail', %s) $q$, c.categorie, c.periode, c.sous_type, case when c.categorie = 'networking' then '3' else 'null' end))
from (values
  ('stage', 'L3', 'Stage'), ('stage', 'C1', 'Alternance'), ('stage', 'C2', 'CDD'), ('stage', 'M2', 'Job étudiant'), ('stage', 'M1', 'Autre contrat'),
  ('formation', 'M1', 'Formation payante'), ('formation', 'M1', 'Formation gratuite ou MOOC'), ('formation', 'M1', 'Livre'), ('formation', 'L3', 'Cours à l''école'),
  ('networking', 'M1', 'Événement'), ('networking', 'C1', 'Échange avec un professionnel'), ('networking', 'C2', 'Échange avec un recruteur (RH)'),
  ('networking', 'M2', 'Rendez-vous ou appel'), ('networking', 'M1', 'Message à un ancien'),
  ('certificat', 'M1', 'Anglais (TOEIC, TOEFL, IELTS…)'), ('certificat', 'M1', 'Français (Voltaire…)'), ('certificat', 'M1', 'Finance (AMF, CFA…)'), ('certificat', 'M1', 'Autre')
) as c(categorie, periode, sous_type);
select pg_temp.essai('élève · parcours formation après le diplôme (LinkedIn, période CDI)', 'accepté', $q$
  insert into parcours_elements (categorie, periode, sous_type, titre, structure, detail) values ('formation', 'CDI', 'Diplôme ou programme', 'Master 2', 'ESSEC', 'Depuis LinkedIn') $q$);
select pg_temp.essai('élève · parcours stage signé avec poste', 'accepté', $q$
  insert into parcours_elements (categorie, periode, sous_type, titre, structure, poste_id, detail)
  values ('stage', 'C1', 'Stage', 'Analyste M&A', 'Boutique', 'ma-mid', 'Signé · début le 01/07/2027 · Paris') $q$);
select pg_temp.essai('élève · savoir-faire ' || s, 'accepté', format($q$
  insert into parcours_elements (categorie, titre, statut, periode) values ('savoir', 'Modélisation LBO', %L, null) $q$, s))
from unnest(array['a_travailler', 'en_cours', 'maitrise']) as s;

-- Mon parcours : signaler une erreur, ou « ta période ne se passe pas comme prévu »
select pg_temp.essai('élève · signalement erreur', 'accepté', $q$
  insert into signalements (type, page, element, message) values ('erreur', 'parcours', 'Césure P1', 'Le stage proposé n''existe plus') $q$);
select pg_temp.essai('élève · retour sur une période', 'accepté', $q$
  insert into signalements (type, page, element, message) values ('retour', 'parcours', 'Année de M1', 'Je n''ai pas trouvé de stage') $q$);

-- Réservé à l'équipe Hive : refusé pour un élève
select pg_temp.essai('élève · proposition de logement (équipe Hive)', 'refusé', $q$
  insert into propositions (user_id, logement_id, note) select eleve, logement, 'test' from pg_temp.ctx $q$);

-- ============ Bilan ============
reset role;
select n, case when attendu = obtenu then 'OK' else 'KO' end as bilan, cas, attendu, obtenu, detail
from pg_temp.resultats
union all
select null, 'BILAN', count(*) filter (where attendu = obtenu) || ' OK, ' || count(*) filter (where attendu <> obtenu) || ' KO'
  || case when (select count(*) from pg_temp.ctx where logement is not null) = 0 then ' (aucune annonce : cas candidature incomplets)' else '' end,
  null, null, null
from pg_temp.resultats
order by n nulls last;

rollback;
