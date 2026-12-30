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

-- dragones 1 a 9 en grupo; `players` lleva los ids de los que están adentro
create table public.parties (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  host bigint references public.players on delete set null,
  dungeon int not null check (dungeon between 0 and 8),
  players bigint[] not null,
  status text not null default 'espera' check (status in ('espera','pelea','gana','pierde','cancelada')),
  state jsonb,
  version int not null default 0,
  updated_at timestamptz not null default now(),
  check (cardinality(players) between 1 and 4)
);
create index parties_group on public.parties (group_id, status);
create index parties_host on public.parties (host);
create index parties_players on public.parties using gin (players);
alter table public.parties enable row level security;
revoke all on public.parties from anon, authenticated;
grant select, insert, update, delete on public.parties to service_role;

-- cuentas: la partida vive acá. Cada computadora vinculada tiene su clave; de Google se guarda solo una huella
drop index public.players_nick;
alter table public.players drop column secret_hash, drop column profile;
create table public.accounts (
  id bigint generated always as identity primary key,
  google_hash text not null unique,
  game jsonb not null,
  version int not null default 0,
  created_at timestamptz not null default now()
);
create table public.devices (
  id bigint generated always as identity primary key,
  account_id bigint not null references public.accounts on delete cascade,
  secret_hash text not null unique,
  seen_at timestamptz not null default now()
);
create index devices_account on public.devices (account_id);
-- pases de un solo uso, para quien empieza sin el código de un amigo
create table public.passes (code_hash text primary key, used_at timestamptz);
alter table public.players add column account_id bigint not null unique references public.accounts on delete cascade, add column doing text not null default '';
create unique index players_nick on public.players (group_id, lower(nick));
alter table public.parties add column invited bigint[] not null default '{}';
create index parties_invited on public.parties using gin (invited);
alter table public.accounts enable row level security;
alter table public.devices enable row level security;
alter table public.passes enable row level security;
revoke all on public.accounts, public.devices, public.passes from anon, authenticated;
grant select, insert, update, delete on public.accounts, public.devices, public.passes to service_role;

-- guarda la partida si nadie la cambió en el medio; un regalo sale en la misma operación, o no sale nada
create function public.clawd_save(who bigint, seen int, play jsonb, gift jsonb default null) returns boolean
language plpgsql set search_path = '' as $$
begin
  update public.accounts set game = play, version = version + 1 where id = who and version = seen;
  if not found then return false; end if;
  if gift is not null then
    insert into public.gifts (group_id, giver, taker, nonce, what, n, value)
    values ((gift->>'group_id')::bigint, (gift->>'giver')::bigint, (gift->>'taker')::bigint, gift->>'nonce', gift->>'what', (gift->>'n')::bigint, (gift->>'value')::bigint);
  end if;
  return true;
end $$;
revoke execute on function public.clawd_save from public, anon, authenticated;
grant execute on function public.clawd_save to service_role;

-- amistades: una fila por par de personas; nadie ve a quien no aceptó
create table public.friends (
  low bigint not null references public.players on delete cascade,
  high bigint not null references public.players on delete cascade,
  asked_by bigint not null,
  accepted boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (low, high),
  check (low < high),
  check (asked_by in (low, high))
);
create index friends_high on public.friends (high);
alter table public.friends enable row level security;
revoke all on public.friends from anon, authenticated;
grant select, insert, update, delete on public.friends to service_role;

-- eventos al azar: terminan solos por hora, y cada uno cobra lo suyo la próxima vez que se mira su partida
create table public.events (
  id bigint generated always as identity primary key,
  group_id bigint not null references public.groups on delete cascade,
  host bigint not null references public.players on delete cascade,
  kind text not null,
  players bigint[] not null,
  version int not null default 0,
  created_at timestamptz not null default now(),
  ends_at timestamptz not null
);
create index events_group on public.events (group_id);
create index events_host on public.events (host, ends_at);
create index events_players on public.events using gin (players);
alter table public.events enable row level security;
revoke all on public.events from anon, authenticated;
grant select, insert, update, delete on public.events to service_role;

-- el dragón de Navidad es el 20
alter table public.parties drop constraint parties_dungeon_check, add constraint parties_dungeon_check check (dungeon between 0 and 8 or dungeon = 20);

-- gremios: hasta diez; `points` lleva lo que sumó cada uno en la semana `week`
create table public.guilds (
  id bigint generated always as identity primary key,
  name text not null,
  owner bigint not null,
  members bigint[] not null,
  invited bigint[] not null default '{}',
  week int not null,
  points jsonb not null default '{}',
  total bigint not null default 0,
  version int not null default 0,
  created_at timestamptz not null default now(),
  check (cardinality(members) between 1 and 10)
);
create unique index guilds_name on public.guilds (lower(name));
create index guilds_members on public.guilds using gin (members);
create index guilds_invited on public.guilds using gin (invited);
alter table public.guilds enable row level security;
revoke all on public.guilds from anon, authenticated;
grant select, insert, update, delete on public.guilds to service_role;

-- los dragones de las áreas 11 a 15 (el del área 10 es de a dos)
alter table public.parties drop constraint parties_dungeon_check, add constraint parties_dungeon_check check (dungeon between 0 and 8 or dungeon between 10 and 14 or dungeon = 20);

-- el sigilo de los gremios, los sorteos de la lotería ya hechos y Santevil, el jefe de todos en Navidad
alter table public.guilds add column sigil int not null default 0 check (sigil between 0 and 95);
create table public.draws (
  round int primary key,
  winner bigint not null,
  pot bigint not null,
  people int not null,
  created_at timestamptz not null default now()
);
create table public.bosses (
  id bigint generated always as identity primary key,
  season int not null,
  n int not null,
  hp int not null,
  max int not null,
  players bigint[] not null default '{}',
  hits jsonb not null default '{}',
  version int not null default 0,
  beaten_at timestamptz,
  unique (season, n)
);
create index bosses_players on public.bosses using gin (players);
alter table public.draws enable row level security;
alter table public.bosses enable row level security;
revoke all on public.draws, public.bosses from anon, authenticated;
grant select, insert, update, delete on public.draws, public.bosses to service_role;

-- los encuentros con horario son eventos sin dueño, uno por hora; y los amigos se pueden casar
alter table public.events alter column host drop not null;
create unique index events_meet on public.events (ends_at) where host is null;
alter table public.friends add column ring bigint, add column wed boolean not null default false;
create unique index friends_wed_low on public.friends (low) where wed;
create unique index friends_wed_high on public.friends (high) where wed;

-- los dados contra un amigo, los códigos de regalo y las mejoras que uno paga para todos
create table public.dice (
  id bigint generated always as identity primary key,
  host bigint not null references public.players(id) on delete cascade,
  guest bigint not null references public.players(id) on delete cascade,
  bet bigint not null check (bet > 0),
  status text not null default 'espera' check (status in ('espera', 'fin', 'cancelada')),
  rolls jsonb,
  created_at timestamptz not null default now()
);
create index dice_host on public.dice (host, status);
create index dice_guest on public.dice (guest, status);
create table public.codes (
  id bigint generated always as identity primary key,
  code text not null unique check (code = upper(code)),
  prize jsonb not null,
  until timestamptz not null
);
create table public.boons (kind text primary key, until timestamptz not null);
create function public.clawd_boon(what text, plus bigint) returns void language sql set search_path = '' as $$
  insert into public.boons (kind, until) values (what, now() + plus * interval '1 millisecond')
  on conflict (kind) do update set until = greatest(public.boons.until, now()) + plus * interval '1 millisecond';
$$;
alter table public.dice enable row level security;
alter table public.codes enable row level security;
alter table public.boons enable row level security;
revoke all on public.dice, public.codes, public.boons from anon, authenticated;
revoke all on function public.clawd_boon(text, bigint) from public, anon, authenticated;
grant select, insert, update, delete on public.dice, public.codes, public.boons to service_role;
grant execute on function public.clawd_boon(text, bigint) to service_role;

-- El pozo del Dado gigante, uno solo para todos los que juegan. `clawd_pot` suma, o con `plus` nulo se lo lleva
-- quien ganó: devuelve lo que había y lo deja en `base`.
create table public.pot (id int primary key default 1 check (id = 1), coins bigint not null);
create function public.clawd_pot(plus bigint, base bigint) returns bigint language plpgsql set search_path = '' as $$
declare had bigint;
begin
  insert into public.pot (coins) values (base) on conflict (id) do nothing;
  select coins into had from public.pot where id = 1 for update;
  if plus is null then
    update public.pot set coins = base where id = 1;
    return had;
  end if;
  if plus > 0 then update public.pot set coins = had + plus where id = 1; end if;
  return had + plus;
end
$$;
alter table public.pot enable row level security;
revoke all on public.pot from anon, authenticated;
revoke all on function public.clawd_pot(bigint, bigint) from public, anon, authenticated;
grant select, insert, update, delete on public.pot to service_role;
grant execute on function public.clawd_pot(bigint, bigint) to service_role;

-- Lo que se junta entre todos para abrir cada vacío (`veces`: cuántas veces se abrió). Abierto, dura lo que diga
-- `boons`. `clawd_unseal` abre una sola vez aunque dos completen a la vez: `seen` son las veces que vio quien pide.
create table public.void_pool (area int not null, what text not null, n bigint not null default 0, primary key (area, what));
create function public.clawd_give(k int, thing text, plus bigint) returns void language sql set search_path = '' as $$
  insert into public.void_pool (area, what, n) values (k, thing, plus)
  on conflict (area, what) do update set n = public.void_pool.n + plus;
$$;
create function public.clawd_unseal(k int, seen bigint, boon text, plus bigint) returns boolean language plpgsql set search_path = '' as $$
declare had bigint;
begin
  insert into public.void_pool (area, what, n) values (k, 'veces', 0) on conflict (area, what) do nothing;
  select n into had from public.void_pool where area = k and what = 'veces' for update;
  if had <> seen then return false; end if;
  update public.void_pool set n = 0 where area = k and what <> 'veces';
  update public.void_pool set n = had + 1 where area = k and what = 'veces';
  insert into public.boons (kind, until) values (boon, now() + plus * interval '1 millisecond')
  on conflict (kind) do update set until = excluded.until;
  return true;
end
$$;
alter table public.void_pool enable row level security;
revoke all on public.void_pool from anon, authenticated;
revoke all on function public.clawd_give(int, text, bigint), public.clawd_unseal(int, bigint, text, bigint) from public, anon, authenticated;
grant select, insert, update, delete on public.void_pool to service_role;
grant execute on function public.clawd_give(int, text, bigint), public.clawd_unseal(int, bigint, text, bigint) to service_role;

-- cuántas parejas puede tener cada persona: una, salvo que se le suba a mano. Lo cuida la base, aunque dos digan que sí a la vez
alter table public.players add column mates int not null default 1 check (mates between 1 and 5);
drop index public.friends_wed_low;
drop index public.friends_wed_high;
create function public.clawd_wed() returns trigger
language plpgsql set search_path = '' as $$
declare p record;
begin
  for p in select id, mates from public.players where id in (new.low, new.high) order by id for update loop
    if (select count(*) from public.friends f where f.wed and p.id in (f.low, f.high) and (f.low, f.high) <> (new.low, new.high)) >= p.mates then
      raise exception 'ya tiene pareja' using errcode = '23505';
    end if;
  end loop;
  return new;
end $$;
create trigger friends_wed before insert or update of wed on public.friends for each row when (new.wed) execute function public.clawd_wed();
revoke all on function public.clawd_wed() from public, anon, authenticated;
