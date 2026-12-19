-- 19/12 (appliquée avec apply_migration) : relance des inscriptions non terminées, 48 h après la création du compte (une fois, dans les 30 jours)
create or replace function public.relances_inscription()
returns void language plpgsql security definer set search_path to '' as $$
declare r record;
begin
  for r in
    select p.id from public.profils p
    where p.statut_compte = 'en attente' and coalesce(p.etape, '') <> 'en attente' and p.mails_ok and not p.est_test and p.email is not null
      and p.created_at < now() - interval '48 hours' and p.created_at > now() - interval '30 days'
  loop
    perform public.alerter('relance_inscription', r.id::text);
  end loop;
end $$;
revoke all on function public.relances_inscription() from public, anon, authenticated;
select cron.schedule('hive-relance-inscription', '40 8 * * *', 'select public.relances_inscription()');
