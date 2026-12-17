-- alquilaME v1.1 — execute once in the SQL Editor of your own Supabase project.
begin;
create table if not exists public.alquilame_state (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 1 check (revision > 0),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and payload @> '{"version":1}'::jsonb),
  updated_at timestamptz not null default now()
);
alter table public.alquilame_state enable row level security;
revoke all on public.alquilame_state from public, anon, authenticated;
grant select, insert, update on public.alquilame_state to authenticated;
drop policy if exists alquilame_select on public.alquilame_state;
drop policy if exists alquilame_insert on public.alquilame_state;
drop policy if exists alquilame_update on public.alquilame_state;
create policy alquilame_select on public.alquilame_state for select to authenticated using ((select auth.uid()) = owner_id);
create policy alquilame_insert on public.alquilame_state for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy alquilame_update on public.alquilame_state for update to authenticated using ((select auth.uid()) = owner_id) with check ((select auth.uid()) = owner_id);
commit;
notify pgrst, 'reload schema';
