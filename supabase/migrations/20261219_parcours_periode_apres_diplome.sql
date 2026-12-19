-- 19/12 (appliquée avec apply_migration) : la case « Premier emploi » (période CDI) reçoit des éléments (emploi, création, 2e master)
alter table public.parcours_elements drop constraint if exists parcours_elements_periode_check;
alter table public.parcours_elements add constraint parcours_elements_periode_check check (periode = any (array['avant', 'L3', 'M1', 'C1', 'C2', 'M2', 'CDI']));
