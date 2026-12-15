-- 15/12 : date d'entrée, début de stage et date de départ ne peuvent pas être dans le passé (appliquée avec apply_migration).
-- Déclencheurs (pas de CHECK avec now()) : seule une date nouvelle ou modifiée est contrôlée.
create or replace function public.refuser_dates_passees_profil()
returns trigger language plpgsql set search_path to '' as $$
declare j date := (now() at time zone 'Europe/Paris')::date;
begin
  if new.date_entree is not null and new.date_entree < j
     and (tg_op = 'INSERT' or new.date_entree is distinct from old.date_entree) then
    raise exception 'Date d''entrée déjà passée : choisis une date à partir d''aujourd''hui.' using errcode = 'check_violation';
  end if;
  if new.stage_debut is not null and new.stage_debut < j
     and (tg_op = 'INSERT' or new.stage_debut is distinct from old.stage_debut) then
    raise exception 'Date de début de stage déjà passée : choisis une date à partir d''aujourd''hui.' using errcode = 'check_violation';
  end if;
  return new;
end $$;
drop trigger if exists refuser_dates_passees on public.profils;
create trigger refuser_dates_passees before insert or update of date_entree, stage_debut on public.profils
  for each row execute function public.refuser_dates_passees_profil();

create or replace function public.refuser_depart_passe()
returns trigger language plpgsql set search_path to '' as $$
begin
  if new.source = 'eleve' and new.dispo_le is not null and new.dispo_le < (now() at time zone 'Europe/Paris')::date then
    raise exception 'Date de départ déjà passée : choisis une date à partir d''aujourd''hui.' using errcode = 'check_violation';
  end if;
  return new;
end $$;
drop trigger if exists refuser_depart_passe on public.logements_proposes;
create trigger refuser_depart_passe before insert on public.logements_proposes
  for each row execute function public.refuser_depart_passe();

update public.profils set date_entree = null, stage_debut = null
where email = 'lalande.loic@gmail.com' and (date_entree = '2026-01-01' or stage_debut = '2026-01-01');
