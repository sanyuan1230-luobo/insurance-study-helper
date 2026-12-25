-- Run this once in Supabase Dashboard > SQL Editor for the project.
create table if not exists public.study_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_state enable row level security;

drop policy if exists "Users can access their own study state" on public.study_state;
create policy "Users can access their own study state"
  on public.study_state
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.study_state to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.study_state;
exception
  when duplicate_object then null;
end $$;

