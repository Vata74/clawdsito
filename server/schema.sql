-- Multijugador de Clawd. Nadie entra a estas tablas directamente: RLS sin políticas y sin permisos
-- para las claves públicas. La única puerta es la función `clawd`.
create table public.groups (
  id bigint generated always as identity primary key,
  code text not null unique,
  name text not null,
  created_at timestamptz not null default now()
);
create table public.players (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  nick text not null,
  secret_hash text not null unique,
  profile jsonb not null default '{}',
  seen_at timestamptz not null default now()
);
create unique index players_nick on public.players (group_id, lower(nick));
create table public.fights (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  attacker bigint not null references public.players on delete cascade,
  defender bigint not null references public.players on delete cascade,
  host bigint not null references public.players on delete cascade,
  status text not null default 'espera' check (status in ('espera','pelea','gana','pierde','cancelada')),
  state jsonb not null,
  version int not null default 0,
  updated_at timestamptz not null default now(),
  check (attacker <> defender)
);
create index fights_group on public.fights (group_id);
create index fights_attacker on public.fights (attacker);
create index fights_defender on public.fights (defender);
create index fights_host on public.fights (host);
alter table public.groups enable row level security;
alter table public.players enable row level security;
alter table public.fights enable row level security;
revoke all on public.groups, public.players, public.fights from anon, authenticated;
grant select, insert, update, delete on public.groups, public.players, public.fights to service_role;
