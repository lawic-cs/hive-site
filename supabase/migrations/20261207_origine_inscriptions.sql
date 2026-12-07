-- Appliquée le 07/12/2026 avec apply_migration (origine_inscriptions).
-- Origine des inscriptions : le site garde le premier contact (UTM d'une pub ou d'un lien tracké, sinon le site d'où l'on vient)
-- et l'envoie dans les métadonnées de signUp ; creer_profil() le recopie dans le profil à la création du compte.
-- L'élève ne peut pas modifier son origine (pas de GRANT UPDATE) ; il peut modifier sa réponse « Comment as-tu connu Hive ? » (connu_par).
alter table public.profils
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text,
  add column if not exists utm_content text,
  add column if not exists utm_term text,
  add column if not exists origine_referent text,
  add column if not exists origine_page text,
  add column if not exists origine_le timestamptz,
  add column if not exists connu_par text;

alter table public.profils drop constraint if exists profils_connu_par_longueur;
alter table public.profils add constraint profils_connu_par_longueur check (connu_par is null or char_length(connu_par) <= 80);

grant update (connu_par) on public.profils to authenticated;

create or replace function public.creer_profil()
 returns trigger
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  m jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  le timestamptz;
begin
  -- Date du premier contact envoyée par le navigateur : ignorée si illisible ou invraisemblable
  begin
    le := (m->>'origine_le')::timestamptz;
  exception when others then
    le := null;
  end;
  if le is null or le > now() + interval '1 day' or le < now() - interval '60 days' then
    le := now();
  end if;
  insert into public.profils (id, email, utm_source, utm_medium, utm_campaign, utm_content, utm_term, origine_referent, origine_page, origine_le)
  values (new.id, new.email,
    nullif(left(trim(m->>'utm_source'), 120), ''), nullif(left(trim(m->>'utm_medium'), 120), ''),
    nullif(left(trim(m->>'utm_campaign'), 120), ''), nullif(left(trim(m->>'utm_content'), 120), ''),
    nullif(left(trim(m->>'utm_term'), 120), ''), nullif(left(trim(m->>'origine_referent'), 120), ''),
    nullif(left(trim(m->>'origine_page'), 120), ''), le)
  on conflict (id) do nothing;
  return new;
end $function$;
