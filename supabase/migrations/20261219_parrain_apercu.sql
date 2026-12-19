-- 19/12 (appliquée avec apply_migration) : parrain_apercu(code) → prénom et email masqué du parrain (comptes connectés seulement)
create or replace function public.parrain_apercu(p_code text)
returns table (prenom text, email_masque text) language sql stable security definer set search_path to '' as $$
  select coalesce(nullif(trim(p.prenom), ''), 'Un ami'),
         left(split_part(p.email, '@', 1), 1) || '•••@' || split_part(p.email, '@', 2)
  from public.profils p
  where p.parrain_code = lower(trim(p_code)) and p.statut_compte <> 'archivé' and p.id <> (select auth.uid())
  limit 1
$$;
revoke all on function public.parrain_apercu(text) from public, anon;
grant execute on function public.parrain_apercu(text) to authenticated;
