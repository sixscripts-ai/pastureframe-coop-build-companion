create extension if not exists pgcrypto;

create table if not exists project_state (
  id uuid primary key default gen_random_uuid(),
  project_slug text unique not null,
  state jsonb not null,
  version text not null default '1',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function set_project_state_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_project_state_updated_at on project_state;

create trigger trg_project_state_updated_at
before update on project_state
for each row
execute function set_project_state_updated_at();

insert into project_state (project_slug, state, version)
values (
  'mobile-chicken-coop-10x10',
  '{}'::jsonb,
  '1'
)
on conflict (project_slug) do nothing;
