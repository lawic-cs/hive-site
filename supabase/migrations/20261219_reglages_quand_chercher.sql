-- 19/12 (appliquée avec apply_migration) : seuils « quand chercher » réglables, en jours avant la date d'entrée
alter table public.reglages add column if not exists nombre integer;
alter table public.reglages alter column valeur drop not null;
insert into public.reglages (cle, valeur, nombre) values
  ('recherche_tot_jours', null, 90),
  ('recherche_rouge_jours', null, 45)
on conflict (cle) do nothing;
drop policy if exists "Lire les seuils de recherche" on public.reglages;
create policy "Lire les seuils de recherche" on public.reglages for select to anon, authenticated using (cle like 'recherche\_%');
