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

-- duelos y regalos
create table public.duels (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  host bigint not null references public.players on delete cascade,
  guest bigint not null references public.players on delete cascade,
  status text not null default 'espera' check (status in ('espera','pelea','fin','cancelada')),
  state jsonb not null,
  version int not null default 0,
  updated_at timestamptz not null default now(),
  check (host <> guest)
);
create index duels_group on public.duels (group_id);
create index duels_host on public.duels (host);
create index duels_guest on public.duels (guest);
create table public.gifts (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  giver bigint references public.players on delete set null,
  taker bigint not null references public.players on delete cascade,
  nonce text not null unique, -- lo pone el mod: reintentar un envío no lo duplica
  what text not null,         -- 'monedas' o el id del objeto
  n bigint not null check (n > 0),
  value bigint not null check (value > 0),
  created_at timestamptz not null default now()
);
create index gifts_group on public.gifts (group_id);
create index gifts_giver on public.gifts (giver);
create index gifts_taker on public.gifts (taker, id);
alter table public.duels enable row level security;
alter table public.gifts enable row level security;
revoke all on public.duels, public.gifts from anon, authenticated;
grant select, insert, update, delete on public.duels, public.gifts to service_role;
