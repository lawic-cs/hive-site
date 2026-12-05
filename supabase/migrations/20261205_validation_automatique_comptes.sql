-- Appliquée le 05/12/2026 avec apply_migration (validation_automatique_comptes).
-- Comptes validés dès la fin de l'inscription tant que reglages.validation_auto = true.
-- Revenir à la validation manuelle : update public.reglages set valeur = false, maj_le = now() where cle = 'validation_auto';
create table if not exists public.reglages (cle text primary key, valeur boolean not null, maj_le timestamptz not null default now());
alter table public.reglages enable row level security;
insert into public.reglages (cle, valeur) values ('validation_auto', true) on conflict (cle) do update set valeur = excluded.valeur, maj_le = now();
-- proteger_profil() : après le contrôle de protection, ajout de :
--   if new.etape = 'en attente' and old.etape is distinct from 'en attente' and new.statut_compte = 'en attente'
--      and coalesce((select r.valeur from public.reglages r where r.cle = 'validation_auto'), false) then
--     new.statut_compte := 'validé';
--   end if;
update public.profils set statut_compte = 'validé' where statut_compte = 'en attente' and etape = 'en attente';
