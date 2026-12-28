-- Run this once in Supabase → SQL Editor (after making the "tournaments" Edge Function: see
-- supabase/functions/tournaments/index.ts). It keeps the Israel Chess Federation's tournament calendar for the next
-- 3 months in public.icf_calendar, read once a day at 04:20 Israel time, for the app's Tournaments page and "Find
-- tournaments". It uses the Lichess job's secret (supabase/lichess-sync.sql, run before). Running it again is safe.
create table if not exists public.icf_calendar (
  one boolean primary key default true check (one),
  list jsonb not null default '[]'::jsonb,
  updated_at timestamptz
);
alter table public.icf_calendar enable row level security;
drop policy if exists "anyone signed in reads the tournament calendar" on public.icf_calendar;
create policy "anyone signed in reads the tournament calendar" on public.icf_calendar for select to authenticated using (true);
revoke insert, update, delete on public.icf_calendar from anon, authenticated; -- only the function writes it
insert into public.icf_calendar (one) values (true) on conflict do nothing;

create or replace function public.tournaments_sync() returns void
  language plpgsql security definer set search_path = public
  as $$
declare k text;
begin
  select secret into k from public.lichess_job limit 1;
  if k is null then return; end if;
  perform net.http_post(
    url := 'https://gzcwvnynkcepvqkzwvkb.supabase.co/functions/v1/tournaments',
    headers := jsonb_build_object('Content-Type', 'application/json'),
    body := jsonb_build_object('action', 'sync', 'secret', encode(extensions.digest(k, 'sha256'), 'hex')),
    timeout_milliseconds := 300000);
end $$;
revoke execute on function public.tournaments_sync() from public, anon, authenticated;

select cron.schedule('rank-up-tournaments', '20 1 * * *', 'select public.tournaments_sync()'); -- 01:20 UTC = 03:20/04:20 Israel time (running it again keeps one job)
notify pgrst, 'reload schema'; -- so the function finds the new table right away
select pg_sleep(3);
select public.tournaments_sync(); -- and once now, so the list is there today
