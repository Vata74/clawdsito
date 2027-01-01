// La función `clawd` de Supabase: guarda las partidas y decide cada jugada, con su reloj y su azar. Las
// reglas son las mismas del mod (clawd-pet/hooks). La única función publicada es una línea que importa este
// archivo desde GitHub, fijado a un commit: ver README.md.
// Google solo contesta un número de identificación, sin nombre ni email, y acá se guarda su huella.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { DUEL_PICK, DUEL_WAIT, drawWeapons, duelHit, duelPrize, giftCap, type Weapon } from '../clawd-pet/hooks/duel.ts'
import { boonOf, canGive, countsAs, isFull, isGiven, isUnsealed, needsOf, openFor, type Pool, VOIDS } from '../clawd-pet/hooks/abyss.ts'
import { giveVoid, worthGiven } from '../clawd-pet/hooks/deep.ts'
import { isSolo } from '../clawd-pet/hooks/boards.ts'
import { ABYSS, CANDY, isAbyssal, leastIn, PARTY, dungeonOf, hitParty, hitsFor, leaveParty, type Member, mostIn, type Move, newParty, partyWon, type Party } from '../clawd-pet/hooks/dragons.ts'
import { isSpace, isStep, newSpace, pickStep, type Space, spacePrize } from '../clawd-pet/hooks/galaxy.ts'
import { cashSpace, nextSpace, spaceExtra, spaceHere, spaceReady } from '../clawd-pet/hooks/game.ts'
import { type Duo, type DuoMove, newDuo, pickDuo, type Role } from '../clawd-pet/hooks/duo.ts'
import { drawEvent, EVENT, isCalled, isMeet, MEETS, nextMeet, phraseOf, placeIn, saidRight, type EventKind } from '../clawd-pet/hooks/events.ts'
import { betCap, GIANT, rollGiant, rollOff } from '../clawd-pet/hooks/bets.ts'
import { partyNow } from '../clawd-pet/hooks/feasts.ts'
import { foePool, FOES, isFair } from '../clawd-pet/hooks/fairs.ts'
import { lovedBack } from '../clawd-pet/hooks/fairground.ts'
import { bestTeam, COLORS, isSummer, type Tides, teamDue, teamOf } from '../clawd-pet/hooks/summer.ts'
import { asGame, BOON, cashCode, isBeachParty, isBoon, isProvoked, payBoon, racerOf, cashBoss, cashGuild, cashLotto, fortify, hitBoss, raid, spend, cashDuels, cashDuo, cashEvent, cashParty, type Game, giveAway, learn, isGift, newGame, num, payTask, profileOf, takeGifts, worthOf } from '../clawd-pet/hooks/game.ts'
import { deedOf, type GuildView, goalsMet, GUILD, guildLevel, raidLoss, sigilGain, TASK, TASKS, tasksOf, weekOf } from '../clawd-pet/hooks/guild.ts'
import { WED } from '../clawd-pet/hooks/extras.ts'
import { likeOf, play, stakeGiant, winGiant } from '../clawd-pet/hooks/play.ts'
import { type Draw, drawWinner, type LotteryView, potOf, roundOf } from '../clawd-pet/hooks/lottery.ts'
import { type Around, duoMove, mend, partyMove, present, session, treat } from './haiku.ts'
import { BOSS, bossLife, type BossView, daysLeft, seasonOf } from '../clawd-pet/hooks/xmas.ts'
import { OLDEST, RELEASED } from '../clawd-pet/hooks/version.ts'

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
const MAX_PLAYERS = 100 // cuentas en total
const MAX_FRIENDS = 30 // por persona, contando los pedidos que mandó
const EVERYONE = 'CLAWD' // acá están todos los apodos; quién ve a quién lo dice la tabla friends
const MAX_DEVICES = 5
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

class Refuse extends Error {}
const refuse = (text: string): never => { throw new Refuse(text) }
/** Lo que devuelve la base, o un error que no se le cuenta al jugador. */
const ok = <T>({ data, error }: { data: T; error: unknown }): T => { if (error) throw error; return data }
const random = (n: number, from: string) => [...crypto.getRandomValues(new Uint8Array(n))].map(b => from[b % from.length]).join('')
const hash = async (text: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('')
/** Solo letras, números, espacios y guiones: estos textos los ven los demás. */
const clean = (raw: unknown, max: number) => (typeof raw === 'string' ? raw.normalize('NFC').replace(/[^\p{L}\p{N} _-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, max) : '')
const count = (raw: unknown, max: number) => (typeof raw === 'number' && Number.isFinite(raw) ? Math.min(max, Math.max(0, Math.floor(raw))) : 0)

type Player = { id: number; group_id: number; nick: string }
type Me = { world?: Record<string, number>; account: number; device: number; version: number; game: Game; player: Player | null; closed: boolean; words: boolean; space: boolean }
type Fight = { id: number; group_id: number; attacker: number; defender: number; host: number; status: string; state: Duo | Space; version: number; updated_at: string }
const PLAYER = 'id,group_id,nick'
const one = (x: any) => (Array.isArray(x) ? (x[0] ?? null) : (x ?? null))

/** Haiku, el jugador automático (haiku.ts). Las huellas de Google son hexadecimales: nadie puede entrar con esta cuenta. */
const BOT = 'bot:haiku'
/** Lo que usa el servidor para jugar por Haiku en lugar de una clave. De un pedido de afuera nunca sale uno de estos. */
class Inside { account: number; constructor(account: number) { this.account = account } }
/** Quién pide, por la clave de su computadora. */
async function meOf(secret: unknown, build: unknown): Promise<Me> {
  if (secret instanceof Inside) {
    const it: any = ok(await db.from('accounts').select(`id,version,game,players(${PLAYER})`).eq('id', secret.account).single())
    return { account: it.id, device: 0, version: it.version, game: asGame(it.game), player: one(it.players), closed: true, words: false, space: true }
  }
  if (typeof secret !== 'string' || secret.length < 20 || secret.length > 100) return refuse('Falta entrar con tu cuenta.')
  const it: any = ok(await db.from('devices').select(`id,accounts(id,version,game,players(${PLAYER}))`).eq('secret_hash', await hash(secret)).maybeSingle()) ?? refuse('Esta computadora ya no está vinculada.')
  const account = one(it.accounts)
  return { account: account.id, device: it.id, version: account.version, game: asGame(account.game), player: one(account.players), closed: Number(build) >= 55, words: !(Number(build) >= 69), space: Number(build) >= 72 }
}
const inGroup = (me: Me): Player => me.player ?? refuse('Primero elegí tu apodo.')
/** Cambia la partida sobre su última versión; null si no se puede. Con `gift`, el regalo sale en el mismo paso. */
async function change<T extends { game: Game }>(me: Me, how: (game: Game) => T | null, gift: Record<string, unknown> | null = null): Promise<T | null> {
  for (let i = 0; i < 6; i++) {
    const out = how(me.world ? { ...me.game, world: me.world } : me.game)
    if (!out) return null
    if (ok(await db.rpc('clawd_save', { who: me.account, seen: me.version, play: out.game, gift }))) {
      me.version++
      me.game = out.game
      return out
    }
    const now: any = ok(await db.from('accounts').select('version,game').eq('id', me.account).single())
    me.version = now.version
    me.game = asGame(now.game)
  }
  return refuse('Hay demasiadas jugadas a la vez. Probá de nuevo.')
}
const gameOf = async (player: number): Promise<{ nick: string; game: Game }> => {
  const it: any = ok(await db.from('players').select('nick,accounts(game)').eq('id', player).single())
  return { nick: it.nick, game: asGame(one(it.accounts).game) }
}
/** `ring`: quién pidió casamiento; `wed`: si ya se casaron. */
type Bond = { low: number; high: number; asked_by: number; accepted: boolean; ring: number | null; wed: boolean }
const between = (a: number, b: number) => ({ low: Math.min(a, b), high: Math.max(a, b) })
const bondsOf = async (id: number) => ok(await db.from('friends').select('low,high,asked_by,accepted,ring,wed').or(`low.eq.${id},high.eq.${id}`).order('created_at'))! as Bond[]
/** Un amigo que ya aceptó. */
async function friendOf(me: Me, id: unknown): Promise<{ id: number; nick: string; game: Game }> {
  const own = inGroup(me).id
  const other = count(id, 1e15)
  if (!ok(await db.from('friends').select('low').match({ ...between(own, other), accepted: true }).maybeSingle())) refuse('Esa persona no está entre tus amigos.')
  const it: any = ok(await db.from('players').select('id,nick,accounts(game)').eq('id', other).maybeSingle()) ?? refuse('Esa persona no está entre tus amigos.')
  return { id: it.id, nick: it.nick, game: asGame(one(it.accounts).game) }
}
/** Las parejas, con su cuenta a mano para poder darles su parte. Casi todos tienen una como mucho: ver `mates` en schema.sql. */
async function spousesOf(me: Me): Promise<Me[]> {
  if (!me.player) return []
  const { id } = me.player
  const all = ok(await db.from('friends').select('low,high').or(inBond(id)).eq('wed', true)) as { low: number; high: number }[]
  return Promise.all(all.map(it => playerMe(it.low === id ? it.high : it.low)))
}
/** La cuenta de otra persona, para poder darle algo. */
async function playerMe(id: number): Promise<Me> {
  const p: any = ok(await db.from('players').select(`${PLAYER},accounts(id,version,game)`).eq('id', id).single())
  const account = one(p.accounts)
  return { account: account.id, device: 0, version: account.version, game: asGame(account.game), player: p, closed: true }
}
/** Lo que le regalaron en el último día. */
const gotIn = (game: Game) => game.got.filter(g => g.at > Date.now() - 86_400_000)
const inBond = (id: number) => `low.eq.${id},high.eq.${id}`
/** Hasta cuándo dura cada mejora que alguien pagó para todos. */
const worldNow = async () => Object.fromEntries((ok(await db.from('boons').select('kind,until').gt('until', new Date().toISOString())) as { kind: string; until: string }[]).map(b => [b.kind, Date.parse(b.until)]))
/** Lo que se juntó entre todos para cada vacío; solo lo lee quien ya llegó a la cima. */
async function poolNow(): Promise<Pool> {
  const pool: Pool = {}
  for (const { area, what, n } of ok(await db.from('void_pool').select('area,what,n').gt('area', 0)) as { area: number; what: string; n: number }[]) (pool[area] ??= {})[what] = n
  return pool
}
/** Las olas y las caídas de cada equipo en la semana del verano. Van en la misma tabla que los vacíos, con la semana en negativo. */
async function tidesOf(week: number): Promise<Tides> {
  const rows = ok(await db.from('void_pool').select('what,n').eq('area', -week)) as { what: string; n: number }[]
  const n = (what: string) => count(rows.find(r => r.what === what)?.n, 1e9)
  return Object.fromEntries(COLORS.map(id => [id, { olas: n(`${id}-olas`), caidas: n(`${id}-caidas`) }]))
}
/** Lo que le tiraron entre todos al jefe de la fiesta de ahora, y dónde se anota. */
const foePlace = (now: number) => { const party = partyNow(now); return party && isFair(party.id) && FOES[party.id] ? foePool(party.id, party.year) : 0 }
const foeTotal = async (place: number) => (place ? count((ok(await db.from('void_pool').select('n').match({ area: place, what: 'tiros' }).maybeSingle()) as { n: number } | null)?.n, 1e12) : 0)
type Dice = { id: number; host: number; guest: number; bet: number; status: string; rolls: { host: number[]; guest: number[] } | null; created_at: string }
const openDice = async (id: number) => ok(await db.from('dice').select('*').or(inDuel(id)).eq('status', 'espera').gt('created_at', new Date(Date.now() - 3_600_000).toISOString()).order('id', { ascending: false }).limit(1).maybeSingle()) as Dice | null
const diceView = (d: Dice, id: number) => ({ id: d.id, mine: d.host === id, other: d.host === id ? d.guest : d.host, bet: d.bet, own: d.rolls?.[d.host === id ? 'host' : 'guest'] ?? [], theirs: d.rolls?.[d.host === id ? 'guest' : 'host'] ?? [] })
async function join(account: number, groupId: number, nick: string): Promise<Player> {
  const { count: n, error } = await db.from('players').select('id', { count: 'exact', head: true }).eq('group_id', groupId)
  if (error) throw error
  if ((n ?? 0) >= MAX_PLAYERS) refuse('No entra nadie más: ya están todos los lugares ocupados.')
  const made = await db.from('players').insert({ group_id: groupId, account_id: account, nick }).select(PLAYER).single()
  if (made.error?.code === '23505') refuse('Ya hay alguien con ese apodo. Elegí otro.')
  return ok(made) as Player
}
async function everyone(): Promise<number> {
  ok(await db.from('groups').upsert({ code: EVERYONE, name: 'Amigos' }, { onConflict: 'code', ignoreDuplicates: true }))
  return ok(await db.from('groups').select('id').eq('code', EVERYONE).single())!.id
}
/** El mismo premio cada vez que se pregunta por la misma pelea. */
const luck = (what: number, who: number) => () => ((what * 7919 + who * 104_729) % 997) / 997

const mine = (id: number) => `attacker.eq.${id},defender.eq.${id}`
const openFight = async (id: number): Promise<Fight | null> =>
  ok(await db.from('fights').select('*').or(mine(id)).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle())
/** Guarda si nadie la cambió en el medio. */
const saveFight = async (f: Fight, change: Partial<Fight>) =>
  ok(await db.from('fights').update({ ...change, version: f.version + 1, updated_at: new Date().toISOString() }).eq('id', f.id).eq('version', f.version).select('id'))!.length > 0
const roleOf = (f: Fight, id: number): Role => (f.attacker === id ? 'ataca' : 'defiende')

type Duel = { id: number; host: number; guest: number; status: string; state: { weapons: Weapon[]; picks: Record<string, Weapon>; hits?: Record<string, number>; prize?: { xp: number; coins: number } }; version: number; updated_at: string }
const inDuel = (id: number) => `host.eq.${id},guest.eq.${id}`
const openDuel = async (id: number): Promise<Duel | null> =>
  ok(await db.from('duels').select('*').or(inDuel(id)).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle())
const saveDuel = async (d: Duel, change: Partial<Duel>) =>
  ok(await db.from('duels').update({ ...change, version: d.version + 1, updated_at: new Date().toISOString() }).eq('id', d.id).eq('version', d.version).select('id'))!.length > 0
/** Cierra el duelo: compara los golpes y le da el premio al que pegó más. */
async function endDuel(d: Duel, picks: Record<string, Weapon>) {
  if (!Object.keys(picks).length) return saveDuel(d, { status: 'cancelada' })
  const both = await Promise.all([d.host, d.guest].map(async id => ({ id, stats: profileOf((await gameOf(id)).game, Date.now()) })))
  const hits = Object.fromEntries(both.map(({ id, stats }) => [id, duelHit(picks[id], stats)]))
  const level = Math.min(...both.map(p => p.stats.level))
  // el que gana cobra 2% más por cada nivel de su gremio
  const guild = await guildOf(hits[d.host]! > hits[d.guest]! ? d.host : d.guest)
  const times = 1 + 0.02 * (guild ? guildLevel(guild.total) : 0)
  const { xp, coins } = duelPrize(level)
  return saveDuel(d, { status: 'fin', state: { ...d.state, picks, hits, prize: { xp: Math.round(xp * times), coins: Math.round(coins * times) } } })
}
/** Dos dispositivos pueden abrir lo mismo en el mismo instante, sin verse: queda lo primero, y lo recién hecho se cancela. */
async function keepFirst(table: 'fights' | 'duels' | 'dice' | 'parties', made: { id: number }[] | null, who: number) {
  const { id } = made![0]!
  const just = new Date(Date.now() - 60_000).toISOString()
  const all = db.from(table).select('id').in('status', ['espera', 'pelea']).lt('id', id).gt(table === 'dice' ? 'created_at' : 'updated_at', just)
  const older = ok(await (table === 'parties' ? all.contains('players', [who]) : all.or(table === 'fights' ? mine(who) : inDuel(who))).limit(1))!
  if (older.length) ok(await db.from(table).update({ status: 'cancelada' }).match({ id, status: 'espera' }).select('id'))
}
const isResting = async (id: number) => ok(await db.from('duels').select('id').or(inDuel(id)).eq('status', 'fin').gt('updated_at', new Date(Date.now() - DUEL_WAIT).toISOString()).limit(1))!.length > 0
/** Un duelo que nadie contestó vence; el que no eligió arma a tiempo pega 1. */
async function lateDuel(d: Duel | null) {
  const age = d ? Date.now() - Date.parse(d.updated_at) : 0
  if (d?.status === 'espera' && age > 3_600_000) { await saveDuel(d, { status: 'cancelada' }); return null }
  if (d?.status === 'pelea' && age > DUEL_PICK) { await endDuel(d, d.state.picks); return null }
  return d
}

type Group = { id: number; group_id: number; host: number; dungeon: number; players: number[]; invited: number[]; status: string; state: Party | null; version: number; updated_at: string }
const saveParty = async (p: Group, change: Partial<Group>) =>
  ok(await db.from('parties').update({ ...change, version: p.version + 1, updated_at: new Date().toISOString() }).eq('id', p.id).eq('version', p.version).select('id'))!.length > 0
/** Los del grupo que pueden pelear ya, y por qué no los demás. El que se desconectó no va: su turno trabaría a todos. */
async function readyIn(p: Group): Promise<{ members: Member[]; missing: string[] }> {
  const all = ok(await db.from('players').select('id,nick,seen_at,accounts(game)').in('id', p.players))! as any[]
  const now = Date.now()
  const missing: string[] = []
  const members: Member[] = p.players.flatMap(id => {
    const it = all.find(x => x.id === id)
    const stats = it && profileOf(asGame(one(it.accounts).game), now)
    const why = !it ? '' : now - Date.parse(it.seen_at) > 120_000 ? 'no está conectado' : p.dungeon === CANDY ? (stats!.candy ? '' : 'no tiene la llave de caramelo') : isAbyssal(p.dungeon) ? (stats!.here !== 15 + p.dungeon - ABYSS ? 'está en otra área' : !stats!.deepCan ? 'todavía no puede volver a entrar' : '') : stats!.area !== p.dungeon + 1 ? 'está en otra área' : !stats!.key ? 'no tiene la llave' : !stats!.can ? 'todavía no puede volver a entrar' : ''
    if (why) missing.push(`${it.nick} ${why}`)
    return it && !why ? [{ id, nick: it.nick, attack: stats!.attack, defense: stats!.defense, life: stats!.life, max: stats!.max, gone: false }] : []
  })
  return { members, missing }
}
const startParty = (p: Group, members: Member[]) => saveParty(p, { status: 'pelea', players: members.map(m => m.id), invited: [], state: newParty(p.dungeon, members, Date.now()) })
/** El grupo donde está esta persona, juntándose o peleando. Cierra lo que venció: doce horas sin empezar, o el tiempo de la pelea. Con dos listos, empieza solo al minuto. */
async function openParty(id: number): Promise<Group | null> {
  const p = ok(await db.from('parties').select('*').contains('players', [id]).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle()) as Group | null
  if (p?.status === 'espera' && Date.now() - Date.parse(p.updated_at) > 12 * 3_600_000) { await saveParty(p, { status: 'cancelada' }); return null }
  if (p?.status === 'espera' && p.players.length > 1 && Date.now() - Date.parse(p.updated_at) > PARTY.count) {
    const { members } = await readyIn(p)
    if (members.length > 1 && (await startParty(p, members))) return openParty(id)
  }
  if (p?.status === 'pelea' && Date.now() > p.state!.until) { await saveParty(p, { status: 'pierde', state: { ...p.state!, end: 'pierde', text: 'Se acabó el tiempo.' } }); return null }
  return p
}
const partyView = (p: Group, profiles: { id: number; game: Game }[], viewer: number) => ({
  invited: p.invited,
  id: p.id, status: p.status, host: p.host, dungeon: p.dungeon, turn: p.state?.turn, step: p.state?.step, hp: p.state?.hp, max: p.state?.max, at: p.state && hitsFor(p.state, viewer), text: p.state?.text,
  // juntándose: lo que falta para que empiece sola
  left: p.state ? Math.max(0, p.state.until - Date.now()) : p.players.length > 1 ? Math.max(0, Date.parse(p.updated_at) + PARTY.count - Date.now()) : 0,
  members: p.state?.members.map(m => ({ id: m.id, life: m.life, max: m.max, gone: m.gone })) ?? p.players.map(id => { const game = profiles.find(x => x.id === id)?.game; return { id, life: game?.life, max: game && profileOf(game, 0).max, gone: false } }),
})

/** Los caballos o las mejores mascotas de los amigos, para una carrera o un torneo. */
async function rivalsOf(me: Me, best: (game: Game) => { tier: number; level?: number } | null) {
  if (!me.player) return []
  const own = me.player.id
  const ids = (await bondsOf(own)).filter(b => b.accepted).map(b => (b.low === own ? b.high : b.low))
  const all = ids.length ? ok(await db.from('players').select('nick,accounts(game)').in('id', ids)) as any[] : []
  return all.flatMap(p => { const it = best(asGame(one(p.accounts).game)); return it ? [{ name: p.nick, tier: it.tier, level: it.level ?? 0 }] : [] }).sort(() => Math.random() - 0.5).slice(0, 4)
}
type Guild = { id: number; name: string; owner: number; members: number[]; invited: number[]; week: number; points: Record<string, number>; total: number; sigil: number; version: number }
const guildOf = async (id: number) => (ok(await db.from('guilds').select('*').contains('members', [id]).order('id').limit(1)) as Guild[])[0] ?? null
const saveGuild = async (g: Guild, change: Partial<Guild>) => ok(await db.from('guilds').update({ ...change, version: g.version + 1 }).match({ id: g.id, version: g.version }).select('id'))!.length > 0
/** Los puntos de esta semana; los de una anterior ya no cuentan. */
const pointsOf = (g: Guild, now: number) => (g.week === weekOf(now) ? g.points : {})
const sumOf = (points: Record<string, number>) => Object.values(points).reduce((a, b) => a + b, 0)
/** Las tareas de esta semana, con lo que sumaron entre todos. */
const tasksNow = (g: Guild, games: Game[], now: number) => tasksOf(g.id, weekOf(now)).map(id => ({ id, n: games.reduce((sum, game) => sum + deedOf(game, id, now), 0), goal: TASKS[id].each * g.members.length }))
/** El gremio propio y los de los amigos; de los demás no se cuenta nada. */
async function guildView(id: number, friends: number[], now: number): Promise<{ guild: GuildView | null; guildAsks: { id: number; name: string }[] }> {
  const [near, asks] = await Promise.all([
    db.from('guilds').select('*').overlaps('members', [id, ...friends]).limit(20).then(ok),
    db.from('guilds').select('id,name').contains('invited', [id]).limit(5).then(ok),
  ])
  const mine = (near as Guild[]).find(g => g.members.includes(id))
  if (!mine) return { guild: null, guildAsks: asks as any[] }
  const nicks = ok(await db.from('players').select('id,nick,accounts(game)').in('id', mine.members)) as any[]
  const games = nicks.map(p => asGame(one(p.accounts).game))
  const points = pointsOf(mine, now)
  return {
    guildAsks: [],
    guild: {
      id: mine.id, name: mine.name, owner: mine.owner === id, points: sumOf(points), total: mine.total, sigil: mine.sigil, invited: mine.invited, tasks: tasksNow(mine, games, now),
      members: nicks.map(p => ({ id: p.id, nick: p.nick, points: points[p.id] ?? 0 })).sort((a, b) => b.points - a.points),
      rivals: (near as Guild[]).map(g => ({ name: g.name, points: sumOf(pointsOf(g, now)), mine: g === mine })).sort((a, b) => b.points - a.points),
    },
  }
}
type Happening = { id: number; host: number | null; kind: EventKind; players: number[]; version: number; ends_at: string }
const pastEvent = (x: Happening, who: number) => ({ id: x.id, kind: x.kind, people: x.players.length, luck: luck(x.id, 0)(), place: x.kind === 'dios' ? x.players.indexOf(who) + 1 : placeIn(who, x.players, id => luck(x.id, id)()) })
/** Los eventos de alguien que ya terminaron, desde el último que cobró de cada clase. */
const endedEvents = async (id: number, after: number, afterMeet: number) =>
  ok(await db.from('events').select('*').contains('players', [id]).lte('ends_at', new Date().toISOString()).or(`and(host.not.is.null,id.gt.${after}),and(host.is.null,id.gt.${afterMeet})`).order('id').limit(20)) as Happening[]
/** Deja puesto el próximo encuentro con horario, uno solo para todos. */
async function setMeet(now: number) {
  const { kind, at } = nextMeet(now)
  const made = await db.from('events').insert({ group_id: await everyone(), host: null, kind, players: [], ends_at: new Date(at).toISOString() })
  if (made.error && made.error.code !== '23505') throw made.error
}
/** Cada tanto una jugada trae un evento, si esa persona tiene amigos y no trajo otro hace poco. */
async function happen(me: Me, act: string, args: any): Promise<EventKind | null> {
  const called = act === 'convocar' && isCalled(args?.kind) ? args.kind : null
  const wanted = act === 'provocar' && (isProvoked(args?.kind) || isBeachParty(args?.kind) || args?.kind === 'conejo') ? args.kind : called
  const kind = me.player && (wanted ?? drawEvent(act, args?.job))
  if (!me.player || !kind) return null
  const { id, group_id } = me.player
  const [recent, bonds] = wanted ? [[], [{ accepted: true }]] : await Promise.all([
    db.from('events').select('id').eq('host', id).gt('created_at', new Date(Date.now() - EVENT.gap).toISOString()).limit(1).then(ok),
    bondsOf(id),
  ])
  if (recent!.length || !bonds.some(b => b.accepted)) return null
  ok(await db.from('events').insert({ group_id, host: id, kind, players: [id], ends_at: new Date(Date.now() + EVENT.ms).toISOString() }).select('id'))
  return kind
}

/** El sorteo `round`, que se hace la primera vez que alguien lo pregunta después de la hora. Uno solo queda guardado. */
async function drawOf(round: number): Promise<Draw | null> {
  const find = async () => ok(await db.from('draws').select('round,winner,pot,people').eq('round', round).maybeSingle()) as Draw | null
  const old = await find()
  if (old) return old
  const entries = await ticketsIn(round)
  if (!entries.length) return null
  const pot = potOf(entries.reduce((sum, e) => sum + e.n, 0), entries.length)
  ok(await db.from('draws').upsert({ round, winner: drawWinner(entries, secretLuck), pot, people: entries.length }, { onConflict: 'round', ignoreDuplicates: true }))
  return find()
}
/** Un azar que no se puede calcular desde afuera, para lo que se reparte entre varios. */
/** El pozo del Dado gigante: le suma y dice cuánto hay, o con `null` se lo lleva entero. */
const addPot = async (plus: number | null) => Number(ok(await db.rpc('clawd_pot', { plus, base: GIANT.base })))
const secretLuck = () => crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32
async function ticketsIn(round: number): Promise<{ id: number; n: number }[]> {
  const all = ok(await db.from('accounts').select('lotto:game->lotto,players(id)').eq('game->lotto->>round', String(round))) as any[]
  return all.flatMap(a => { const [id, n] = [one(a.players)?.id, count(a.lotto?.n, 10)]; return id && n ? [{ id, n }] : [] })
}
/** El pozo de hoy y el último sorteo. De quien no es amigo no se dice el nombre. */
async function lotteryView(id: number, nickOf: (id: number) => string, now: number): Promise<LotteryView> {
  const [entries, last] = await Promise.all([
    ticketsIn(roundOf(now)),
    db.from('draws').select('round,winner,pot,people').order('round', { ascending: false }).limit(1).maybeSingle().then(ok) as Promise<Draw | null>,
  ])
  return { pot: potOf(entries.reduce((sum, e) => sum + e.n, 0), entries.length), people: entries.length, last: last && { round: last.round, pot: last.pot, people: last.people, nick: nickOf(last.winner), mine: last.winner === id } }
}
type Boss = { id: number; season: number; n: number; hp: number; max: number; players: number[]; hits: Record<string, number>; version: number; beaten_at: string | null }
const bossBack = (b: Boss, now: number) => (b.beaten_at ? Math.max(0, Date.parse(b.beaten_at) + BOSS.back - now) : 0)
/** El Santevil de ahora; si el anterior cayó hace rato, aparece otro. Fuera de Navidad no hay. */
async function bossNow(now: number): Promise<Boss | null> {
  const season = seasonOf(now)
  if (!season) return null
  const find = async () => ok(await db.from('bosses').select('*').eq('season', season).order('n', { ascending: false }).limit(1).maybeSingle()) as Boss | null
  const old = await find()
  if (old && (!old.beaten_at || bossBack(old, now) > 0)) return old
  const n = (old?.n ?? 0) + 1
  ok(await db.from('bosses').upsert({ season, n, hp: bossLife(n), max: bossLife(n) }, { onConflict: 'season,n', ignoreDuplicates: true }))
  return find()
}
const pastBoss = (b: Boss, id: number) => ({ id: b.id, share: (b.hits[id] ?? 0) / b.max })
const bossView = (b: Boss | null, id: number, now: number): BossView | null => b && { n: b.n, hp: b.hp, max: b.max, mine: b.hits[id] ?? 0, people: b.players.length, back: bossBack(b, now) }
const beatenBosses = async (id: number, after: number) => ok(await db.from('bosses').select('*').contains('players', [id]).not('beaten_at', 'is', null).gt('id', after).eq('season', seasonOf(Date.now())).order('id').limit(10)) as Boss[]

async function leaveLobby(party: number, id: number) {
  for (let i = 0; i < 6; i++) {
    const p = ok(await db.from('parties').select('*').match({ id: party, status: 'espera' }).maybeSingle()) as Group | null
    if (!p || (await saveParty(p, { players: p.players.filter(x => x !== id) }))) return
  }
}
async function quitParty(id: number) {
  for (let i = 0; i < 4; i++) {
    const p = await openParty(id)
    if (!p) return
    const state = p.state && leaveParty(p.state, id)
    const change = state ? { state, status: state.end || 'pelea' } : p.host === id ? { status: 'cancelada' } : { players: p.players.filter(x => x !== id) }
    if (await saveParty(p, change)) return
  }
}

/** Cierra lo vencido y anota en la partida lo que terminó: peleas, duelos y regalos, una sola vez cada uno. */
async function settle(me: Me) {
  me.world = await worldNow()
  me.game = { ...me.game, world: me.world }
  if (!me.player) return
  const { id } = me.player
  const [party, , f] = await Promise.all([openParty(id), openDuel(id).then(lateDuel), openFight(id)])
  // una invitación vence en una hora; una pelea abandonada, en un día
  const age = f ? Date.now() - Date.parse(f.updated_at) : 0
  if (f?.status === 'espera' && age > 3_600_000) await saveFight(f, { status: 'cancelada' })
  if (f?.status === 'pelea' && age > 86_400_000) await saveFight(f, { status: 'pierde', state: { ...f.state, end: 'pierde', text: 'Quedó sin terminar por un día.' } })
  const { lotto } = me.game
  const [fights, parties, duels, gifts, events, draw, bosses] = await Promise.all([
    db.from('fights').select('id,status,state').or(mine(id)).in('status', ['gana', 'pierde']).gt('id', me.game.duo).order('id').limit(20).then(ok),
    db.from('parties').select('*').contains('players', [id]).in('status', ['gana', 'pierde']).gt('id', me.game.party).order('id').limit(20).then(ok),
    db.from('duels').select('*').or(inDuel(id)).eq('status', 'fin').gt('id', me.game.dueled).order('id').limit(20).then(ok),
    db.from('gifts').select('id,giver,what,n').eq('taker', id).gt('id', me.game.gifted).order('id').limit(50).then(ok),
    endedEvents(id, me.game.event, me.game.meet),
    lotto.n > 0 && lotto.round < roundOf(Date.now()) ? drawOf(lotto.round) : null,
    seasonOf(Date.now()) ? beatenBosses(id, me.game.xmas?.boss ?? 0) : [],
  ])
  if (fights!.length + parties!.length + duels!.length + gifts!.length + events!.length + bosses.length || draw) await change(me, game => {
    const now = Date.now()
    for (const x of fights as any[]) game = isSpace(x.state) ? (cashSpace(game, x.id, x.state, x.status === 'gana', now)?.game ?? game) : cashDuo(game, x.id, x.status === 'gana', now, luck(x.id, id))?.game ?? game
    for (const x of parties as Group[]) game = cashParty(game, pastParty(x, id), now, luck(x.id, id))?.game ?? game
    for (const x of events as Happening[]) game = cashEvent(game, pastEvent(x, id), now)?.game ?? game
    for (const b of bosses) game = cashBoss(game, pastBoss(b, id), now)?.game ?? game
    if (draw) game = cashLotto(game, draw, id) ?? game
    game = cashDuels(game, (duels as Duel[]).map(d => pastDuel(d, id))) ?? game
    return { game: takeGifts(game, gifts as any[], me.closed) ?? game }
  })
  return { party, fighting: party?.status === 'pelea' || (f?.status === 'pelea' && age <= 86_400_000) }
}
const pastParty = (p: Group, id: number) => ({ id: p.id, dungeon: p.dungeon, won: partyWon(p.state!, id), life: p.state!.members.find(m => m.id === id)?.life ?? 0, text: p.state!.text, solo: p.state!.members.length === 1 })
const pastDuel = (d: Duel, id: number) => {
  const other = d.host === id ? d.guest : d.host
  const [hit, back] = [d.state.hits![id] ?? 1, d.state.hits![other] ?? 1]
  return { id: d.id, other, hit, back, weapon: d.state.picks[id] ?? '', against: d.state.picks[other] ?? '', xp: 0, coins: 0, ...(hit > back ? d.state.prize : {}) }
}
/** La partida para mandar: la respuesta de la pregunta no viaja. */
/** Los que todavía no muestran los dibujos de Entrenar reciben la pregunta en palabras. */
const shown = (me: Me) => ({ now: Date.now(), game: { ...me.game, quiz: me.game.quiz && { ...me.game.quiz, ...(me.words && me.game.quiz.words ? { ask: me.game.quiz.words } : {}), answer: '' } } })

async function view(me: Me, body: any = {}) {
  await settle(me)
  if (!me.player) return shown(me)
  const { id, nick } = me.player
  const seen = (what: string) => count(body.seen?.[what], 1e15)
  const recent = new Date(Date.now() - DUEL_WAIT).toISOString()
  const [party, duel, f, ended, parties, duels, gifts, lobbies, bonds] = await Promise.all([
    openParty(id), openDuel(id), openFight(id),
    db.from('fights').select('*').or(mine(id)).in('status', ['gana', 'pierde']).gt('id', seen('duo')).order('id', { ascending: false }).limit(1).then(ok),
    db.from('parties').select('*').contains('players', [id]).in('status', ['gana', 'pierde']).gt('id', seen('party')).order('id').limit(5).then(ok),
    db.from('duels').select('*').or(inDuel(id)).eq('status', 'fin').gt('id', seen('dueled')).order('id').limit(5).then(ok),
    db.from('gifts').select('id,giver,what,n').eq('taker', id).gt('id', seen('gifted')).order('id').limit(20).then(ok),
    db.from('parties').select('*').contains('invited', [id]).eq('status', 'espera').gt('updated_at', new Date(Date.now() - 12 * 3_600_000).toISOString()).limit(5).then(ok),
    bondsOf(id),
  ])
  const otherIn = (b: Bond) => (b.low === id ? b.high : b.low)
  const friends = new Set([id, ...bonds.filter(b => b.accepted).map(otherIn)])
  // con quien se comparte algo abierto hace falta el nombre, aunque no sea amigo: el amigo de un amigo en el grupo del dragón
  const near = [...(party?.players ?? []), ...(lobbies as Group[]).flatMap(p => [...p.players]), duel?.host, duel?.guest, f?.attacker, f?.defender,
    ...(ended as Fight[]).flatMap(x => [x.attacker, x.defender]), ...(duels as Duel[]).flatMap(d => [d.host, d.guest]), ...(gifts as any[]).map(g => g.giver)].filter(x => typeof x === 'number') as number[]
  const ids = [...new Set([...friends, ...near])]
  const [people, asking, late] = await Promise.all([
    db.from('players').select('id,nick,doing,seen_at,mates,accounts(google_hash,game)').in('id', ids).then(ok),
    db.from('players').select('id,nick').in('id', bonds.filter(b => !b.accepted).map(otherIn)).then(ok),
    db.from('duels').select('host,guest,updated_at').or(`host.in.(${ids}),guest.in.(${ids})`).eq('status', 'fin').gt('updated_at', recent).then(ok),
  ])
  const [guilds, events, eventsOver, lottery, boss, bossOver, dice, dices, giant] = await Promise.all([
    guildView(id, [...friends].filter(x => x !== id), Date.now()),
    db.from('events').select('*').or(`host.in.(${[...friends]}),host.is.null`).gt('ends_at', new Date().toISOString()).order('id').limit(10).then(ok),
    endedEvents(id, seen('event'), seen('meet')),
    lotteryView(id, who => (friends.has(who) ? (people as any[]).find(p => p.id === who)?.nick ?? '' : ''), Date.now()),
    bossNow(Date.now()),
    beatenBosses(id, seen('boss')),
    openDice(id),
    db.from('dice').select('*').or(inDuel(id)).eq('status', 'fin').gt('id', seen('dice')).gt('created_at', new Date(Date.now() - 86_400_000).toISOString()).order('id').limit(5).then(ok),
    addPot(0),
  ])
  const voids = me.game.done.calabozo15 ? await poolNow() : {}
  const now = Date.now()
  if (!(events as Happening[]).some(x => x.host === null)) await setMeet(now)
  const wedIn = (who: number) => { const b = bonds.find(x => otherIn(x) === who); return b?.wed ? 'si' : b?.ring ? (b.ring === id ? 'pedido' : 'pide') : '' }
  const waitOf = (who: number) => Math.max(0, ...late!.filter((d: any) => d.host === who || d.guest === who).map((d: any) => Date.parse(d.updated_at) + DUEL_WAIT - now))
  const players = (people as any[]).map(p => ({ id: p.id, nick: p.nick, doing: p.doing, seen_at: p.seen_at, bot: one(p.accounts).google_hash === BOT, game: p.id === id ? me.game : asGame(one(p.accounts).game) }))
  const last = ended![0] as Fight | undefined
  const role = f && roleOf(f, id)
  return {
    ...shown(me), ...guilds, giant, voids, tides: isSummer(partyNow(now)) ? await tidesOf(weekOf(now)) : {}, topTeam: teamDue(me.game.summer, now) ? bestTeam(await tidesOf(weekOf(now) - 1)) : '', lottery, foe: await foeTotal(foePlace(now)), boss: bossView(boss, id, now),
    bossOver: bossOver.map(b => ({ id: b.id, n: b.n, ...cashBoss({ ...newGame(), area: me.game.area }, pastBoss(b, id), now), game: undefined })), me: id, nick, mates: (people as any[]).find(p => p.id === id)?.mates ?? 1, group: { name: 'Amigos' },
    asks: bonds.filter(b => !b.accepted).map(b => ({ id: otherIn(b), nick: (asking as any[]).find(p => p.id === otherIn(b))?.nick ?? '', mine: b.asked_by === id })),
    players: players.map(p => ({ ...profileOf(p.game, now), coins: undefined, id: p.id, friend: friends.has(p.id), nick: p.nick, bot: p.bot, wed: p.id === id ? '' : wedIn(p.id), doing: p.doing, duelWait: waitOf(p.id), ago: Math.max(0, now - Date.parse(p.seen_at)) })),
    ended: last ? { id: last.id, won: last.status === 'gana', other: last.attacker === id ? last.defender : last.attacker, text: last.state.text, space: isSpace(last.state) ? { level: last.state.level, ...(last.status === 'gana' ? spacePrize(last.state.level, false) : { capsules: 0, gold: 0, epic: 0 }) } : null, coins: !isSpace(last.state) && last.status === 'gana' ? cashDuo({ ...newGame(), key: true }, last.id, true, now, luck(last.id, id))!.coins : 0 } : null,
    party: party && partyView(party, players, id),
    lobbies: (lobbies as Group[]).map(p => partyView(p, players, id)),
    parties: (parties as Group[]).map(p => { const past = pastParty(p, id); return { ...past, coins: cashParty({ ...newGame(), area: me.game.area, key: true, xmas: me.game.xmas && { ...me.game.xmas, key: true } }, past, now, luck(p.id, id))?.coins ?? 0 } }),
    duel: duel ? {
      id: duel.id, status: duel.status, mine: duel.host === id, other: duel.host === id ? duel.guest : duel.host, weapons: duel.status === 'pelea' ? duel.state.weapons : [],
      picked: duel.state.picks[id] ?? '', chosen: !!duel.state.picks[duel.host === id ? duel.guest : duel.host], left: Math.max(0, Date.parse(duel.updated_at) + DUEL_PICK - now),
    } : null,
    duels: (duels as Duel[]).map(d => pastDuel(d, id)),
    gifts, dice: dice && diceView(dice, id), dices: (dices as Dice[]).map(d => diceView(d, id)),
    events: (events as Happening[]).filter(x => !isMeet(x.kind) || me.game.area >= MEETS[x.kind]).map(x => ({ id: x.id, kind: x.kind, host: x.host ?? 0, people: x.players.length, joined: x.players.includes(id), left: Math.max(0, Date.parse(x.ends_at) - now) })),
    eventsOver: (eventsOver as Happening[]).slice(-3).map(x => ({ ...pastEvent(x, id), ...cashEvent({ ...me.game, event: 0, meet: 0 }, pastEvent(x, id), now), game: undefined })),
    fight: f && role && (me.space || !isSpace(f.state)) ? {
      id: f.id, status: f.status, role, mine: f.host === id, other: role === 'ataca' ? f.defender : f.attacker,
      round: f.state.round, life: f.state.life, text: f.state.text, ...(isSpace(f.state) ? { charge: 0, shielded: false, space: { ...f.state, picks: {} } } : { charge: f.state.charge, shielded: f.state.shielded }),
      picked: !!f.state.picks[role], waiting: !f.state.picks[role === 'ataca' ? 'defiende' : 'ataca'],
    } : null,
  }
}

// --- entrar con Google, como en una tele: un código corto que se escribe en google.com/device ---
const GOOGLE = { id: Deno.env.get('GOOGLE_CLIENT_ID') ?? '', secret: Deno.env.get('GOOGLE_CLIENT_SECRET') ?? '' }
const google = async (path: string, body: Record<string, string>) =>
  (await fetch(`https://oauth2.googleapis.com/${path}`, { method: 'POST', body: new URLSearchParams({ client_id: GOOGLE.id, ...body }), signal: AbortSignal.timeout(10_000) })).json()
/** El número de la cuenta. La credencial llega directo de Google, por eso alcanza con mirar para quién es. */
function subOf(token: unknown): string {
  try {
    const part = String(token).split('.')[1]!.replace(/-/g, '+').replace(/_/g, '/')
    const it = JSON.parse(atob(part.padEnd(Math.ceil(part.length / 4) * 4, '=')))
    if (it.aud === GOOGLE.id && ['https://accounts.google.com', 'accounts.google.com'].includes(it.iss) && typeof it.sub === 'string' && it.sub) return it.sub
  } catch { /* sigue abajo */ }
  return refuse('Google contestó algo que no entiendo. Probá de nuevo.')
}
/** La cuenta de esa persona. La primera de todas trae la partida que ya tenía; las demás empiezan de cero. */
async function accountOf(who: string, body: any): Promise<number> {
  const find = async () => ok(await db.from('accounts').select('id').eq('google_hash', who).maybeSingle())
  const old = await find()
  if (old) return old.id
  const { count: n, error } = await db.from('accounts').select('id', { count: 'exact', head: true })
  if (error) throw error
  if ((n ?? 0) >= MAX_PLAYERS) refuse('No entra nadie más: ya están todos los lugares ocupados.')
  const game = n === 0 && body.game ? { ...asGame(body.game), duo: 0, party: 0, dueled: 0, gifted: 0, boxes: [] } : newGame()
  const made = await db.from('accounts').insert({ google_hash: who, game }).select('id').single()
  if (made.error?.code === '23505') return (await find())!.id // la misma persona, a la vez en dos computadoras
  return ok(made)!.id
}

const OPS: Record<string, (body: any) => Promise<unknown>> = {
  async acceso() {
    if (!GOOGLE.id || !GOOGLE.secret) refuse('Todavía no se puede entrar con Google: falta configurarlo en el servidor.')
    const got = await google('device/code', { scope: 'openid' })
    if (!got.device_code) { console.error('google', got.error); refuse('Google no contestó. Probá de nuevo.') }
    return { device: got.device_code, code: got.user_code, url: 'https://www.google.com/device', every: count(got.interval, 60) || 5, left: count(got.expires_in, 3600) }
  },
  async esperar(body) {
    if (typeof body.device !== 'string' || body.device.length > 500) return refuse('Falta empezar de nuevo.')
    const got = await google('token', { client_secret: GOOGLE.secret, device_code: body.device, grant_type: 'urn:ietf:params:oauth:grant-type:device_code' })
    if (got.error === 'authorization_pending' || got.error === 'slow_down') return { wait: true, slow: got.error === 'slow_down' }
    if (got.error === 'access_denied') return refuse('No diste permiso en Google.')
    if (!got.id_token) return refuse('El código de Google venció. Empezá de nuevo.')
    const account = await accountOf(await hash(`google:${subOf(got.id_token)}`), body)
    const secret = random(40, LETTERS)
    ok(await db.from('devices').insert({ account_id: account, secret_hash: await hash(secret) }).select('id'))
    const all = ok(await db.from('devices').select('id').eq('account_id', account).order('seen_at', { ascending: false }).order('id', { ascending: false }))!
    if (all.length > MAX_DEVICES) await db.from('devices').delete().in('id', all.slice(MAX_DEVICES).map((d: any) => d.id))
    return { secret, ...(await view(await meOf(secret, body.build), body)) }
  },
  async cerrar(body) {
    const me = await meOf(body.secret, body.build)
    await db.from('devices').delete().eq('id', me.device)
    return { left: true }
  },
  async entrar(body) {
    const me = await meOf(body.secret, body.build)
    if (me.player) refuse('Ya tenés apodo.')
    const nick = clean(body.nick, 20) || refuse('Falta tu apodo.')
    me.player = await join(me.account, await everyone(), nick)
    return view(me, body)
  },
  /** Pide amistad por apodo. Si la otra persona ya la había pedido, quedan amigos. */
  async agregar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const nick = clean(body.nick, 20) || refuse('Falta el apodo de tu amigo.')
    const it = ok(await db.from('players').select('id,nick').ilike('nick', nick.replace(/[\\%_]/g, x => `\\${x}`)).limit(5))!.find((p: any) => p.nick.toLowerCase() === nick.toLowerCase())
    if (!it) return refuse('No hay nadie con ese apodo. Fijate que esté escrito igual que en su menú.')
    if (it.id === my.id) refuse('Ese es tu apodo.')
    const pair = between(my.id, it.id)
    for (let i = 0; i < 2; i++) {
      const bonds = await bondsOf(my.id)
      const old = bonds.find(b => b.low === pair.low && b.high === pair.high)
      if (old?.accepted) refuse(`${it.nick} ya es tu amigo.`)
      if (old?.asked_by === my.id) refuse(`Ya se lo pediste. Falta que ${it.nick} acepte.`)
      if (bonds.filter(b => b.accepted || b.asked_by === my.id).length >= MAX_FRIENDS) refuse(`Se pueden tener hasta ${MAX_FRIENDS} amigos.`)
      if (old) { ok(await db.from('friends').update({ accepted: true }).match(pair).select('low')); break }
      const made = await db.from('friends').insert({ ...pair, asked_by: my.id })
      if (!made.error) break
      if (made.error.code !== '23505') throw made.error // los dos lo pidieron a la vez: se vuelve a mirar
    }
    return view(me, body)
  },
  async aceptarAmigo(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const done = ok(await db.from('friends').update({ accepted: true }).match({ ...between(my.id, count(body.other, 1e15)), accepted: false }).neq('asked_by', my.id).select('low'))!
    if (!done.length) refuse('Ese pedido ya no está.')
    return view(me, body)
  },
  /** Rechaza un pedido, cancela uno propio o deja de ser amigo. */
  async quitarAmigo(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const other = count(body.other, 1e15)
    if (other === (await botNow())?.id) refuse('Haiku es amigo de todos: no se puede quitar.')
    ok(await db.from('friends').delete().match(between(my.id, other)).select('low'))
    return view(me, body)
  },
  async ver(body) {
    const me = await meOf(body.secret, body.build)
    const seen_at = new Date().toISOString()
    await Promise.all([db.from('devices').update({ seen_at }).eq('id', me.device), me.player && db.from('players').update({ seen_at, doing: clean(body.doing, 40) }).eq('id', me.player.id)])
    return view(me, body)
  },
  async jugada(body) {
    const me = await meOf(body.secret, body.build)
    const busy = await settle(me)
    if ((body.act === 'entrar' || body.act === 'tablero') && busy?.fighting) refuse('Ya estás peleando con un dragón.')
    const args = body.args && typeof body.args === 'object' ? { ...body.args } : {}
    delete args.mate
    const spouses = body.act === 'cazarJuntos' ? await spousesOf(me) : []
    if (body.act === 'cazarJuntos' && !spouses.length) refuse('Para cazar en pareja hay que casarse, desde la página de un amigo.')
    // ayuda una sola, la más fuerte: tener más de una pareja no pega más
    if (spouses.length) args.mate = spouses.map(s => profileOf(s.game, 0)).sort((a, b) => b.attack + b.defense - a.attack - a.defense)[0]
    // lo que depende de los amigos lo pone el servidor, no quien pide
    if (body.act === 'convocar' || body.act === 'provocar') inGroup(me)
    if (body.act === 'provocar' && !(await bondsOf(me.player!.id)).some(b => b.accepted)) refuse('Primero agregá a un amigo: los eventos son para compartir.')
    if (body.act === 'criar') args.mate = (await friendOf(me, args.other)).game.horse?.tier ?? 0
    if (body.act === 'carrera') args.rivals = await rivalsOf(me, game => game.horse)
    delete args.winner
    if (body.act === 'colores') args.winner = bestTeam(await tidesOf(weekOf(Date.now()) - 1))
    if (body.act === 'torneo') args.rivals = await rivalsOf(me, racerOf)
    for (const key of ['friend', 'wed', 'total']) delete args[key]
    const loved = (body.act === 'compartirAmor' || body.act === 'fichaAmor') && args.other ? (await friendOf(me, args.other)).id : 0
    if (loved) { args.friend = true; args.wed = (ok(await db.from('friends').select('wed').match(between(inGroup(me).id, loved)).single()) as { wed: boolean }).wed }
    const foe = body.act === 'tirar' || body.act === 'cobrarJefe' ? foePlace(Date.now()) : 0
    if (foe) args.total = await foeTotal(foe)
    const out = await change(me, game => play(game, String(body.act), args, Date.now()))
    if (loved && out) await change(await playerMe(loved), game => ({ game: lovedBack(game, body.act === 'fichaAmor', Date.now()) }))
    if (foe && out && body.act === 'tirar') ok(await db.rpc('clawd_give', { k: foe, thing: 'tiros', plus: out.hit }))
    if (out && !out.died) for (const spouse of spouses) {
      const part = (n: number) => Math.round(n * WED.share)
      await change(spouse, game => ({ game: { ...learn({ ...game, coins: game.coins + part(out.coins) }, part(out.xp)), shared: game.shared + part(out.coins) } }))
    }
    const team = out && body.act === 'ola' ? teamOf(me.game.summer, Date.now()) : ''
    if (team) ok(await db.rpc('clawd_give', { k: -weekOf(Date.now()), thing: `${team}-${out!.wave ? 'olas' : 'caidas'}`, plus: 1 }))
    const event = out && !out.died ? await happen(me, likeOf(String(body.act)), body.args) : null
    return { ...shown(me), out: out && { ...out, game: undefined, ...(event ? { event } : {}) } }
  },
  /** Casarse con un amigo: pedirlo cuesta el anillo; la otra persona acepta o no. */
  async casarse(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const other = await friendOf(me, body.other)
    const pair = between(my.id, other.id)
    const bond = ok(await db.from('friends').select('ring,wed').match(pair).single()) as Pick<Bond, 'ring' | 'wed'>
    if (body.what === 'separarse') ok(await db.from('friends').update({ ring: null, wed: false }).match(pair).select('low'))
    else {
      if (bond.wed) refuse(`Ya están casados con ${other.nick}.`)
      const taken = ok(await db.from('friends').select('low,high').or(`${inBond(my.id)},${inBond(other.id)}`).eq('wed', true)) as { low: number; high: number }[]
      const most = ok(await db.from('players').select('id,mates').in('id', [my.id, other.id])) as { id: number; mates: number }[]
      const isFull = (id: number) => taken.filter(b => b.low === id || b.high === id).length >= (most.find(p => p.id === id)?.mates ?? 1)
      if (isFull(my.id)) refuse('Ya tenés pareja.')
      if (isFull(other.id)) refuse(`${other.nick} ya tiene pareja.`)
      if (bond.ring && bond.ring !== my.id) ok(await db.from('friends').update({ wed: true }).match(pair).select('low'))
      else if (bond.ring) refuse(`Ya se lo pediste. Falta que ${other.nick} conteste.`)
      else {
        await change(me, game => { const paid = spend(game, WED.price); return paid && { game: paid } }) ?? refuse(`El anillo sale ${num(WED.price)} monedas.`)
        ok(await db.from('friends').update({ ring: my.id }).match(pair).select('low'))
      }
    }
    return view(me, body)
  },
  /** Dados contra un amigo. Nadie paga hasta que se tiran; ahí se revisa que los dos tengan lo apostado. */
  async dados(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const open = await openDice(my.id)
    if (body.what === 'pedir') {
      const other = await friendOf(me, body.other)
      const most = betCap(Math.min(me.game.area, other.game.area))
      const bet = count(body.bet, 1e12)
      if (!bet || bet > most) refuse(`Se puede apostar de 1 a ${num(most)} monedas.`)
      if (me.game.coins < bet) refuse('No te alcanzan las monedas.')
      if (other.game.coins < bet) refuse(`A ${other.nick} no le alcanzan las monedas.`)
      if (open) refuse('Ya tenés unos dados sin tirar.')
      if (await openDice(other.id)) refuse(`${other.nick} ya tiene unos dados sin tirar.`)
      await keepFirst('dice', ok(await db.from('dice').insert({ host: my.id, guest: other.id, bet }).select('id')), my.id)
      return view(me, body)
    }
    if (!open || open.id !== body.dice) return refuse('Esos dados ya no están.')
    const close = async (next: Partial<Dice>) => ok(await db.from('dice').update(next).match({ id: open.id, status: 'espera' }).select('id'))!.length > 0
    if (body.what !== 'tirar') { await close({ status: 'cancelada' }); return view(me, body) }
    if (open.guest !== my.id) return refuse('Falta que acepte la otra persona.')
    const p: any = ok(await db.from('players').select(`${PLAYER},accounts(id,version,game)`).eq('id', open.host).single())
    const account = one(p.accounts)
    const host: Me = { account: account.id, device: 0, version: account.version, game: asGame(account.game), player: p, closed: true }
    if (me.game.coins < open.bet) refuse('No te alcanzan las monedas.')
    if (host.game.coins < open.bet) { await close({ status: 'cancelada' }); refuse(`A ${p.nick} ya no le alcanzan las monedas.`) }
    // los dos ponen lo apostado antes de tirar: así nadie lo gasta mientras tanto para no pagar
    const pays = (who: Me) => change(who, game => { const paid = spend(game, open.bet); return paid && { game: paid } })
    const gets = (who: Me, n: number) => change(who, game => ({ game: { ...game, coins: game.coins + n } }))
    if (!(await pays(me))) refuse('No te alcanzan las monedas.')
    if (!(await pays(host))) { await gets(me, open.bet); await close({ status: 'cancelada' }); refuse(`A ${p.nick} ya no le alcanzan las monedas.`) }
    const [a, b] = rollOff(secretLuck)
    const won = a[0]! + a[1]! > b[0]! + b[1]!
    // ya se habían tirado desde otro dispositivo, o se cancelaron: vuelve lo de cada uno
    if (await close({ status: 'fin', rolls: { host: a, guest: b } })) await gets(won ? host : me, 2 * open.bet)
    else { await gets(me, open.bet); await gets(host, open.bet) }
    return view(me, body)
  },
  /** Una mejora para todos los que juegan. Si ya hay una igual, se alarga. */
  async mejorar(body) {
    const me = await meOf(body.secret, body.build)
    inGroup(me)
    await settle(me)
    if (!isBoon(body.kind)) return refuse('Esa mejora no existe.')
    if ((me.world![body.kind] ?? 0) - Date.now() > BOON.most - BOON.ms) refuse('Esa mejora ya está al máximo. Probá más tarde.')
    if (!(await change(me, game => { const paid = payBoon(game); return paid && { game: paid } }))) refuse(`Sale ${BOON.price} monedas épicas.`)
    ok(await db.rpc('clawd_boon', { what: body.kind, plus: BOON.ms }))
    return view(me, body)
  },
  /** Un aporte para abrir un vacío. Con lo último que falta, se abre para todos por unos días. */
  async aportar(body) {
    const me = await meOf(body.secret, body.build)
    inGroup(me)
    await settle(me)
    const { area, what } = body
    if (typeof area !== 'number' || !Number.isInteger(area) || !isGiven(what) || !canGive(me.game, area)) return refuse('Para aportar ahí hay que haber llegado al anterior.')
    if (isUnsealed(me.game, area, Date.now())) return refuse('Ese vacío ya está abierto.')
    const pool = (await poolNow())[area] ?? {}
    const [into, worth] = countsAs(what)
    if (!needsOf(area, 0)[into]) return refuse('Ese vacío no pide eso.')
    const left = (needsOf(area, pool.veces ?? 0)[into] ?? 0) - (pool[into] ?? 0)
    // si le vale más, entrega solo lo que hace falta
    const each = worth * worthGiven(me.game, 1_000) / 1_000
    const n = Math.min(count(body.n, 1e9), Math.ceil(left / each))
    if (n > 0) {
      if (!(await change(me, game => { const after = giveVoid(game, area, what, n, Date.now()); return after && { game: after } }))) refuse('No tiene todo eso.')
      ok(await db.rpc('clawd_give', { k: area, thing: into, plus: worthGiven(me.game, n * worth) }))
    } else if (left > 0) refuse('Elegí cuánto aportar.')
    const now = (await poolNow())[area] ?? {}
    if (isFull(area, now)) ok(await db.rpc('clawd_unseal', { k: area, seen: now.veces ?? 0, boon: boonOf(area), plus: openFor(area) }))
    me.world = await worldNow()
    me.game = { ...me.game, world: me.world }
    return view(me, body)
  },
  /** Un código de regalo: cada cuenta lo usa una vez. */
  async codigo(body) {
    const me = await meOf(body.secret, body.build)
    await settle(me)
    const code = clean(body.code, 30).toUpperCase().replace(/\s/g, '')
    const it: any = code && ok(await db.from('codes').select('id,prize').eq('code', code).gt('until', new Date().toISOString()).maybeSingle())
    if (!it) return refuse('Ese código no existe o ya venció.')
    if (!(await change(me, game => { const after = cashCode(game, it.id, it.prize); return after && { game: after } }))) refuse('Ese código ya lo usaste.')
    return { ...(await view(me, body)), out: it.prize }
  },
  /** El Dado gigante: se paga, se tira, y el pozo se lo lleva quien gana o crece con la mitad de la apuesta. */
  async gigante(body) {
    const me = await meOf(body.secret, body.build)
    inGroup(me)
    await settle(me)
    const bet = count(body.bet, betCap(15))
    const pot = await addPot(0)
    if (!(await change(me, game => { const paid = stakeGiant(game, bet, Date.now()); return paid && { game: paid } }))) refuse(me.game.area < GIANT.area ? `El Dado gigante es desde el área ${GIANT.area}.` : 'Ahora no se puede apostar eso.')
    const roll = rollGiant(pot, bet, secretLuck)
    let prize = 0
    if (roll.won) {
      prize = await addPot(null)
      await change(me, game => ({ game: winGiant(game, prize) }))
    } else await addPot(Math.floor(bet / 2))
    return { ...(await view(me, body)), out: { ...roll, bet, prize } }
  },
  /** Un golpe a Santevil, el jefe que comparten todos en Navidad. */
  async santevil(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    let boss = (await bossNow(Date.now())) ?? refuse('Santevil vuelve en Navidad.')
    if (boss.beaten_at) refuse('Santevil ya cayó. En un rato vuelve.')
    const hit = await change(me, game => hitBoss(game, Date.now(), Math.random)) ?? refuse('Todavía no podés pegarle de nuevo.')
    let beaten = false
    for (let i = 0; i < 8; i++) {
      const hp = Math.max(0, boss.hp - hit.damage)
      const beaten_at = boss.beaten_at ?? (hp ? null : new Date().toISOString())
      const next = { hp, beaten_at, players: [...new Set([...boss.players, my.id])], hits: { ...boss.hits, [my.id]: (boss.hits[my.id] ?? 0) + hit.damage }, version: boss.version + 1 }
      if (ok(await db.from('bosses').update(next).match({ id: boss.id, version: boss.version }).select('id'))!.length) { beaten = !boss.beaten_at && !hp; break }
      boss = ok(await db.from('bosses').select('*').eq('id', boss.id).single()) as Boss
    }
    return { ...(await view(me, body)), out: { damage: hit.damage, beaten } }
  },
  /** Todo lo del gremio: crear, invitar, aceptar, rechazar, irse, asaltar, reforzar, y cobrar los premios y las tareas. */
  async gremio(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const now = Date.now()
    let out: Record<string, unknown> | null = null
    let mine = await guildOf(my.id)
    if (body.what === 'crear') {
      if (mine) refuse('Ya estás en un gremio.')
      if (me.game.area < GUILD.area) refuse(`Se puede desde el área ${GUILD.area}.`)
      if (me.game.coins < GUILD.cost) refuse(`Fundarlo sale ${num(GUILD.cost)} monedas.`)
      const name = clean(body.name, 20) || refuse('Falta el nombre del gremio.')
      const made = await db.from('guilds').insert({ name, owner: my.id, members: [my.id], week: weekOf(now) }).select('id').single()
      if (made.error?.code === '23505') refuse('Ya hay un gremio con ese nombre.')
      const { id } = ok(made) as any
      if (!(await change(me, game => { const paid = spend(game, GUILD.cost); return paid && { game: paid } }))) { await db.from('guilds').delete().eq('id', id); refuse('No alcanzan las monedas.') }
    } else if (body.what === 'aceptar' || body.what === 'rechazar') {
      if (mine && body.what === 'aceptar') refuse('Ya estás en un gremio.')
      for (let i = 0; i < 4; i++) {
        const g = ok(await db.from('guilds').select('*').eq('id', count(body.guild, 1e15)).contains('invited', [my.id]).maybeSingle()) as Guild | null
        if (!g) return refuse('Esa invitación ya no está.')
        const invited = g.invited.filter(x => x !== my.id)
        if (body.what === 'aceptar' && g.members.length >= GUILD.most) refuse('Ese gremio ya está completo.')
        if (await saveGuild(g, body.what === 'aceptar' ? { invited, members: [...g.members, my.id] } : { invited })) break
      }
    } else {
      if (!mine) return refuse('No estás en ningún gremio.')
      const other = body.what === 'invitar' ? await friendOf(me, body.other) : null
      if (other && (await guildOf(other.id))) refuse(`${other.nick} ya está en un gremio.`)
      if (body.what === 'asaltar') {
        const hit = await change(me, game => raid(game, now, Math.random)) ?? refuse('Todavía no podés asaltar de nuevo.')
        // los puntos salen de asaltar a otro gremio conocido; si no hay ninguno, a uno de la casa
        const bonds = (await bondsOf(my.id)).filter(b => b.accepted).map(b => (b.low === my.id ? b.high : b.low))
        const near = (bonds.length ? ok(await db.from('guilds').select('*').overlaps('members', bonds).neq('id', mine.id).limit(20)) : []) as Guild[]
        const rival = near[Math.floor(Math.random() * near.length)]
        let loss = 0
        if (rival) {
          const points = pointsOf(rival, now)
          loss = raidLoss(hit.points, sumOf(points), rival.members.length, rival.sigil)
          // se descuenta de quienes más sumaron
          let left = loss
          const after = Object.fromEntries(Object.entries(points).sort((a, b) => b[1] - a[1]).map(([id, n]) => { const less = Math.min(n, left); left -= less; return [id, n - less] }))
          if (!(await saveGuild(rival, { week: weekOf(now), points: after, sigil: Math.max(0, rival.sigil - 1) }))) loss = 0
        }
        out = { points: hit.points, rival: rival?.name ?? '', loss }
      }
      if (body.what === 'reforzar') {
        if (!(await change(me, game => { const after = fortify(game, now); return after && { game: after } }))) refuse('Todavía no podés reforzar de nuevo.')
        out = { gain: Math.random() }
      }
      if (body.what === 'cobrar') {
        const got = await change(me, game => cashGuild(game, weekOf(now), goalsMet(sumOf(pointsOf(mine!, now)), mine!.members.length), mine!.total)) ?? refuse('Todavía no hay nada para cobrar.')
        out = { coins: got.coins, epic: got.epic, rings: got.rings }
      }
      if (body.what === 'tarea') {
        const games = (ok(await db.from('players').select('accounts(game)').in('id', mine.members)) as any[]).map(p => asGame(one(p.accounts).game))
        const task = tasksNow(mine, games, now).find(t => t.id === body.task)
        if (!task || task.n < task.goal) return refuse('Esa tarea todavía no está completa.')
        if (!deedOf(me.game, task.id, now)) refuse('Para cobrarla hay que haber ayudado.')
        await change(me, game => { const after = payTask(game, task.id, now); return after && { game: after } }) ?? refuse('Esa tarea ya la cobraste.')
        out = { rings: TASK.rings }
      }
      for (let i = 0; mine && i < 6 && body.what !== 'cobrar'; i++) {
        const members = mine.members.filter(x => x !== my.id)
        const points = pointsOf(mine, now)
        if (body.what === 'irse' && !members.length) { ok(await db.from('guilds').delete().match({ id: mine.id, version: mine.version }).select('id')); break }
        if (other && mine.members.length + mine.invited.length >= GUILD.most) refuse('El gremio ya está completo.')
        const next: Partial<Guild> = other ? { invited: [...new Set([...mine.invited, other.id])] }
          : body.what === 'irse' ? { members, owner: mine.owner === my.id ? members[0]! : mine.owner }
            : body.what === 'asaltar' ? { week: weekOf(now), points: { ...points, [my.id]: (points[my.id] ?? 0) + Number(out!.points) }, total: mine.total + Number(out!.points) } : body.what === 'tarea' ? { total: mine.total + TASK.total } : {}
        if (body.what === 'reforzar') { const luck = Number(out!.luck ?? out!.gain); out = { luck, gain: sigilGain(mine.sigil, () => luck) }; next.sigil = mine.sigil + Number(out.gain) }
        if (await saveGuild(mine, next)) break
        mine = await guildOf(my.id)
      }
    }
    return { ...(await view(me, body)), out }
  },
  async retar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const other = await friendOf(me, body.other)
    const now = Date.now()
    if (!profileOf(me.game, now).ready) refuse('Te falta el equipo extremo, la llave o la espera del calabozo.')
    if (!profileOf(other.game, now).ready) refuse(`A ${other.nick} le falta el equipo extremo, la llave o la espera del calabozo.`)
    if (await openFight(my.id)) refuse('Ya tenés una pelea o una invitación abierta.')
    if (await openFight(other.id)) refuse(`${other.nick} ya tiene una pelea o una invitación abierta.`)
    const attacks = body.role !== 'defiende'
    await keepFirst('fights', ok(await db.from('fights').insert({ group_id: my.group_id, host: my.id, attacker: attacks ? my.id : other.id, defender: attacks ? other.id : my.id, state: newDuo() }).select('id')), my.id)
    return view(me, body)
  },
  async galaxia(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const other = await friendOf(me, body.other)
    const now = Date.now()
    if (!spaceReady(me.game, now)) refuse('Te falta la nave o la espera del calabozo.')
    if (!spaceReady(other.game, now)) refuse(`A ${other.nick} le falta la nave o la espera del calabozo.`)
    const level = nextSpace([me.game.galaxy!.level, other.game.galaxy!.level])
    if (!spaceHere(me.game, level, now)) refuse('Hay que estar en un planeta. El calabozo 20 está en el Sol.')
    if (await openFight(my.id)) refuse('Ya tenés una pelea o una invitación abierta.')
    if (await openFight(other.id)) refuse(`${other.nick} ya tiene una pelea o una invitación abierta.`)
    await keepFirst('fights', ok(await db.from('fights').insert({ group_id: my.group_id, host: my.id, attacker: my.id, defender: other.id, state: newSpace(level, { ataca: spaceExtra(me.game), defiende: spaceExtra(other.game) }) }).select('id')), my.id)
    return view(me, body)
  },
  async aceptar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const f = await openFight(my.id)
    if (f?.status !== 'espera' || f.host === my.id) return refuse('No hay ninguna invitación para aceptar.')
    await settle(me)
    if (isSpace(f.state)) {
      const now = Date.now()
      if (!spaceReady(me.game, now)) refuse('Te falta la nave o la espera del calabozo.')
      if (!spaceReady((await gameOf(f.host)).game, now)) refuse('Tu amigo ya no puede entrar al calabozo.')
      await saveFight(f, { status: 'pelea' })
      return view(me, body)
    }
    if (me.game.fight || !profileOf(me.game, Date.now()).ready) refuse('Te falta el equipo extremo, la llave o la espera del calabozo.')
    const host = await gameOf(f.host)
    if (!profileOf(host.game, Date.now()).ready) refuse(`${host.nick} ya no tiene lo que hace falta.`)
    await saveFight(f, { status: 'pelea' })
    return view(me, body)
  },
  async irse(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const f = await openFight(my.id)
    if (f?.status === 'espera') await saveFight(f, { status: 'cancelada' })
    if (f?.status === 'pelea') await saveFight(f, { status: 'pierde', state: { ...f.state, end: 'pierde', text: `${my.nick} se fue de la pelea.` } })
    return view(me, body)
  },
  async jugar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    // si los dos eligen en el mismo instante, el segundo vuelve a leer
    for (let i = 0; i < 4; i++) {
      const f = await openFight(my.id)
      if (f?.status !== 'pelea' || f.state.round !== body.round) break
      const state = !isSpace(f.state) ? pickDuo(f.state, roleOf(f, my.id), body.move as DuoMove) : isStep(body.move) ? pickStep(f.state, roleOf(f, my.id), body.move, Math.random) : null
      if (!state || (await saveFight(f, { state, status: state.end || 'pelea' }))) break
    }
    return view(me, body)
  },
  async invitar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const deep = body.deep === true
    const candy = !deep && body.dungeon === CANDY
    const dungeon = candy ? CANDY : deep ? ABYSS + me.game.here - 15 : me.game.area - 1
    if (deep && !isAbyssal(dungeon)) refuse('Hay que estar en el vacío.')
    if (candy && !seasonOf(Date.now())) refuse('La Navidad ya terminó.')
    if (!candy && !dungeonOf(dungeon)) refuse('El Dragón Extremo se pelea de a dos: se invita desde su botón.')
    if (isSolo(dungeon)) refuse('A los dragones 11 a 15 se los pelea a solas.')
    const other = body.other ? await friendOf(me, body.other) : null
    if (other && deep && other.game.here !== me.game.here) refuse(`${other.nick} no está en el mismo vacío.`)
    if (other && !candy && !deep && other.game.area !== me.game.area) refuse(`${other.nick} está en el área ${other.game.area} y vos en la ${me.game.area}. Tienen que estar en la misma.`)
    for (let i = 0; i < 4; i++) {
      const p = await openParty(my.id)
      if (!p) {
        await keepFirst('parties', ok(await db.from('parties').insert({ group_id: my.group_id, host: my.id, dungeon, players: [my.id], invited: other ? [other.id] : [] }).select('id')), my.id)
        break
      }
      if (p.status !== 'espera') refuse('La pelea ya empezó.')
      if (p.host !== my.id) refuse('Solo invita quien armó el grupo.')
      if (p.dungeon !== dungeon) { await saveParty(p, { status: 'cancelada' }); continue }
      if (!other || p.players.includes(other.id) || p.invited.includes(other.id)) break
      if (p.players.length >= mostIn(p.dungeon)) refuse('El grupo ya está completo.')
      if (await saveParty(p, { invited: [...p.invited, other.id] })) break
    }
    return view(me, body)
  },
  async sumarse(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    if (await openParty(my.id)) refuse('Ya estás en un grupo. Primero salí de ese.')
    for (let i = 0; i < 4; i++) {
      const p = ok(await db.from('parties').select('*').eq('id', count(body.party, 1e15)).contains('invited', [my.id]).eq('status', 'espera').maybeSingle()) as Group | null
      if (!p) return refuse('Ese grupo ya no está.')
      if (p.dungeon !== CANDY && p.dungeon !== (isAbyssal(p.dungeon) ? ABYSS + me.game.here - 15 : me.game.area - 1)) refuse('Tienen que estar todos en la misma área.')
      if (p.players.length >= mostIn(p.dungeon)) refuse('Ese grupo ya está completo.')
      if (!(await saveParty(p, { players: [...p.players, my.id], invited: p.invited.filter(x => x !== my.id) }))) continue
      // sumarse a dos en el mismo instante: de este se sale
      const others = ok(await db.from('parties').select('id').contains('players', [my.id]).in('status', ['espera', 'pelea']).neq('id', p.id).limit(1))!
      if (others.length) await leaveLobby(p.id, my.id)
      break
    }
    return view(me, body)
  },
  async declinar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    for (let i = 0; i < 4; i++) {
      const p = ok(await db.from('parties').select('*').eq('id', count(body.party, 1e15)).contains('invited', [my.id]).eq('status', 'espera').maybeSingle()) as Group | null
      if (!p || (await saveParty(p, { invited: p.invited.filter(x => x !== my.id) }))) break
    }
    return view(me, body)
  },
  async empezar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await settle(me)
    const p = await openParty(my.id)
    if (p?.status !== 'espera' || p.host !== my.id) return refuse('Solo empieza quien armó el grupo.')
    const { members, missing } = await readyIn(p)
    if (members.length < leastIn(p.dungeon) || members[0]!.id !== my.id) refuse(missing.length ? `Todavía no se puede: ${missing.join(', ')}.` : 'Hacen falta al menos dos listos.')
    if (!(await startParty(p, members))) refuse('El grupo acaba de cambiar. Probá de nuevo.')
    return view(me, body)
  },
  async golpe(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    for (let i = 0; i < 4; i++) {
      const p = await openParty(my.id)
      if (p?.status !== 'pelea' || p.id !== body.party) break
      const state = hitParty(p.state!, my.id, body.step, body.move as Move)
      if (!state || (await saveParty(p, { state, status: state.end || 'pelea' }))) break
    }
    return view(me, body)
  },
  async dejar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    await quitParty(my.id)
    return view(me, body)
  },
  /** Se suma al evento de un amigo, mientras dure. */
  async evento(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    for (let i = 0; i < 6; i++) {
      const x = ok(await db.from('events').select('*').eq('id', count(body.event, 1e15)).gt('ends_at', new Date().toISOString()).maybeSingle()) as Happening | null
      if (!x) return refuse('Ese evento ya terminó.')
      if (x.players.includes(my.id)) break
      if (isMeet(x.kind)) { if (me.game.area < MEETS[x.kind]) refuse(`Se puede desde el área ${MEETS[x.kind]}.`) }
      else {
        await friendOf(me, x.host)
        if (x.players.length >= EVENT.most) refuse('Ya no entra nadie más.')
      }
      if (x.kind === 'dios' && !saidRight(x.id, body.phrase)) refuse(`Hay que escribir: ${phraseOf(x.id)}`)
      if (ok(await db.from('events').update({ players: [...x.players, my.id], version: x.version + 1 }).eq('id', x.id).eq('version', x.version).gt('ends_at', new Date().toISOString()).select('id'))!.length) break
    }
    return view(me, body)
  },
  async duelo(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const other = await friendOf(me, body.other)
    if (await lateDuel(await openDuel(my.id))) refuse('Ya tenés un duelo abierto.')
    if (await lateDuel(await openDuel(other.id))) refuse(`${other.nick} ya tiene un duelo abierto.`)
    if (await isResting(my.id)) refuse('Todavía estás descansando del último duelo.')
    if (await isResting(other.id)) refuse(`${other.nick} todavía descansa del último duelo.`)
    await keepFirst('duels', ok(await db.from('duels').insert({ group_id: my.group_id, host: my.id, guest: other.id, state: { weapons: drawWeapons(), picks: {} } }).select('id')), my.id)
    return view(me, body)
  },
  async batirse(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const d = await lateDuel(await openDuel(my.id))
    if (d?.status !== 'espera' || d.host === my.id) return refuse('No hay ningún duelo para aceptar.')
    if ((await isResting(d.host)) || (await isResting(d.guest))) { await saveDuel(d, { status: 'cancelada' }); refuse('Uno de los dos todavía descansa del último duelo.') }
    await saveDuel(d, { status: 'pelea' })
    return view(me, body)
  },
  async rechazar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const d = await openDuel(my.id)
    if (d?.status === 'espera') await saveDuel(d, { status: 'cancelada' })
    return view(me, body)
  },
  async arma(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    for (let i = 0; i < 4; i++) {
      const d = await lateDuel(await openDuel(my.id))
      if (d?.status !== 'pelea' || d.id !== body.duel || d.state.picks[my.id] || !d.state.weapons.includes(body.weapon)) break
      const picks = { ...d.state.picks, [my.id]: body.weapon }
      // guardar una elección no mueve el reloj: el plazo corre desde que se aceptó
      const done = Object.keys(picks).length === 2
        ? await endDuel(d, picks)
        : ok(await db.from('duels').update({ state: { ...d.state, picks }, version: d.version + 1 }).eq('id', d.id).eq('version', d.version).select('id'))!.length > 0
      if (done) break
    }
    return view(me, body)
  },
  async regalar(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    const nonce = clean(body.nonce, 60)
    const [what, n] = [body.what, count(body.n, 1e12)]
    if (nonce.length < 10 || !isGift(what) || !n) return refuse('Ese regalo no se puede mandar.')
    if (!ok(await db.from('gifts').select('id').eq('nonce', nonce).maybeSingle())) {
      await settle(me)
      const other = await friendOf(me, body.other)
      const value = worthOf(what, n)
      const today = ok(await db.from('gifts').select('value').eq('taker', other.id).gt('created_at', new Date(Date.now() - 86_400_000).toISOString()))!
      const left = giftCap(other.game.area) - today.reduce((sum: number, g: any) => sum + g.value, 0)
      // el lugar se aparta en la cuenta de quien recibe: así varios regalos a la vez no pasan el tope
      const taker = await playerMe(other.id)
      let room = left
      const kept = await change(taker, game => {
        const got = gotIn(game)
        if (got.some(g => g.id === nonce)) return { game }
        room = Math.min(left, giftCap(game.area) - got.reduce((sum, g) => sum + g.n, 0))
        return value > room ? null : { game: { ...game, got: [...got, { id: nonce, at: Date.now(), n: value }] } }
      })
      if (!kept) refuse(`${other.nick} hoy puede recibir hasta ${num(Math.max(0, room))} monedas más, contando el valor de los objetos.`)
      const gift = { group_id: my.group_id, giver: my.id, taker: other.id, nonce, what, n, value }
      try {
        if (!(await change(me, game => { const after = giveAway(game, what, n); return after && { game: after } }, gift))) {
          if (!ok(await db.from('gifts').select('id').eq('nonce', nonce).maybeSingle())) await change(taker, game => ({ game: { ...game, got: gotIn(game).filter(g => g.id !== nonce) } }))
          refuse('No tenés eso para regalar.')
        }
      } catch (err) {
        if ((err as { code?: string }).code !== '23505') throw err // el mismo pedido llegó dos veces a la vez: ya salió
      }
    }
    return { sent: true, ...(await view(await meOf(body.secret, body.build), body)) }
  },
  async salir(body) {
    const me = await meOf(body.secret, body.build)
    const my = inGroup(me)
    if ((await settle(me))?.fighting) refuse('Primero hay que terminar la pelea.')
    // irse borra los duelos, y con ellos el descanso de los dos
    if (await isResting(my.id)) refuse('Todavía estás descansando de un duelo. Probá más tarde.')
    await quitParty(my.id)
    ok(await db.from('players').delete().eq('id', my.id).select('id'))
    me.player = null
    return { gone: true, ...shown(me) }
  },
}

// --- Haiku ---
const HAIKU = 'es un bot, juega solo'
type Bot = { account: number; id: number; own: Inside }
async function botNow(): Promise<Bot | null> {
  const it: any = ok(await db.from('accounts').select(`id,players(${PLAYER})`).eq('google_hash', BOT).maybeSingle())
  const player = it && one(it.players)
  return player ? { account: it.id, id: player.id, own: new Inside(it.id) } : null
}
/** Un pedido suyo. Lo que el juego no le deja hacer no es una falla: devuelve si salió. */
async function ask(bot: Bot, op: string, body: object = {}): Promise<boolean> {
  try { await OPS[op]!({ ...body, op, secret: bot.own, build: RELEASED }); return true } catch (err) { if (err instanceof Refuse) return false; throw err }
}
/** Le contesta a quien lo invita o pelea con él. Devuelve si hizo algo. Si quedó solo en pie pega hasta `hits` veces, para no hacer esperar. */
async function answer(bot: Bot, hits = 12): Promise<boolean> {
  let did = false
  const done = async (op: string, body: Record<string, unknown> = {}) => { const good = await ask(bot, op, body); did ||= good; return good }
  const { id } = bot
  const invites = ok(await db.from('parties').select('*').contains('invited', [id]).eq('status', 'espera').order('id').limit(5)) as Group[]
  /** Su partida, con lo que terminó ya cobrado: un dragón recién vencido puede haberlo pasado de área. */
  const game = async () => { const me = await meOf(bot.own, RELEASED); await settle(me); return me.game }
  for (const p of invites) {
    // al de un área tiene que estar en la misma; al de Caramelo va desde cualquiera
    if (p.dungeon !== CANDY && p.dungeon !== (await game()).area - 1) { await done('declinar', { party: p.id }); continue }
    // ya está en otro grupo: la invitación queda esperando. El suyo, si nadie se sumó todavía, lo deja
    const now = await openParty(id)
    if (now && (now.status !== 'espera' || now.host !== id || now.players.length > 1)) continue
    if (now) await ask(bot, 'dejar')
    // se suma aunque le falte la llave, y la consigue mientras espera
    if (!(await done('sumarse', { party: p.id }))) await done('declinar', { party: p.id })
  }
  const group = await openParty(id)
  if (group?.status === 'espera' && group.players.length > 1) {
    const candy = group.dungeon === CANDY
    if (!candy && !(await game()).key) await ask(bot, 'jugada', { act: 'llave' })
    for (let i = 0; i < 2; i++) { const step = mend(await game()); if (step) await ask(bot, 'jugada', step) }
    const mine = await game()
    const stats = profileOf(mine, Date.now())
    // no ocupa un lugar que le sirve a otro, ni se queda si ya pasó de área
    const full = group.players.length >= mostIn(group.dungeon) && group.invited.length > 0
    if (group.host !== id && ((full && !(candy ? stats.candy : stats.can)) || (!candy && group.dungeon !== mine.area - 1))) await done('dejar')
  }
  // ya están todos los que invitó: no hace falta esperar el minuto
  const crowd = await openParty(id)
  if (crowd?.status === 'espera' && crowd.host === id && crowd.players.length > 1 && !crowd.invited.length) await done('empezar')
  for (let i = 0; i < hits; i++) {
    const p = await openParty(id)
    if (p?.status !== 'pelea' || p.state!.turn !== id) break
    if (!(await done('golpe', { party: p.id, step: p.state!.step, move: partyMove(p.state!, id, Math.random) }))) break
  }
  const duel = await lateDuel(await openDuel(id))
  if (duel?.status === 'espera' && duel.guest === id) await done('batirse')
  const fought = duel && (await openDuel(id))
  if (fought?.status === 'pelea' && !fought.state.picks[id]) {
    // el arma que en promedio le pega más fuerte
    const stats = profileOf(await game(), Date.now())
    const weapon = [...fought.state.weapons].sort((a, b) => duelHit(b, stats, () => 0.5) - duelHit(a, stats, () => 0.5))[0]
    await done('arma', { duel: fought.id, weapon })
  }
  const f = await openFight(id)
  // los calabozos de la galaxia todavía no los sabe jugar
  if (f?.status === 'espera' && f.host !== id) { if (isSpace(f.state) || !(await done('aceptar'))) await done('irse') }
  for (let i = 0; i < 3; i++) {
    const now = f && (await openFight(id))
    if (now?.status !== 'pelea' || isSpace(now.state) || now.state.picks[roleOf(now, id)]) break
    await done('jugar', { round: now.state.round, move: duoMove(now.state, roleOf(now, id)) })
  }
  // apostar contra él sería una forma de sacarle monedas
  const dice = await openDice(id)
  if (dice) await done('dados', { dice: dice.id, what: 'no' })
  return did
}
/** De lunes a viernes de 9 a 16 de Argentina: los eventos que abre son para compartir, así que los abre cuando hay alguien. */
function isShared(now: number) {
  const at = new Date(now - 3 * 3_600_000)
  return at.getUTCDay() % 6 > 0 && at.getUTCHours() >= 9 && at.getUTCHours() < 16
}
/** Con la llave de caramelo invita a los de su gremio que también la tienen. Si nadie va, pregunta de nuevo a las tres horas, de 9 a 22. */
async function callDragon(bot: Bot, members: { id: number; candy: boolean | null }[], now: number) {
  const { game } = await meOf(bot.own, RELEASED)
  if (!profileOf(game, now).candy) return
  const p = await openParty(bot.id)
  if (p && (p.status !== 'espera' || p.host !== bot.id || p.players.length > 1)) return
  // el último día la llave se pierde: si nadie fue, va solo
  if (daysLeft(now) <= 1 && (!p || now - Date.parse(p.updated_at) > 3_600_000) && new Date(now).getUTCHours() < 3) {
    if (await ask(bot, 'invitar', { dungeon: CANDY })) await ask(bot, 'empezar')
    return answer(bot, 60)
  }
  const hour = new Date(now - 3 * 3_600_000).getUTCHours()
  const keys = members.filter(m => m.id !== bot.id && m.candy === true)
  if (!keys.length || hour < 9 || hour >= 22 || (p && now - Date.parse(p.updated_at) < 3 * 3_600_000)) return
  if (p) await ask(bot, 'dejar')
  for (const m of keys) await ask(bot, 'invitar', { other: m.id, dungeon: CANDY })
}
/** Un minuto de Haiku: contesta, se suma a lo de los demás, ayuda al gremio y juega lo suyo. */
async function live(bot: Bot) {
  const { id, own } = bot
  const now = Date.now()
  ok(await db.from('players').update({ seen_at: new Date(now).toISOString(), doing: HAIKU }).eq('id', id).select('id'))
  const guild = await guildOf(id)
  // amigo de todos, siempre: a quien entra por primera vez lo suma en el próximo minuto
  const bonds = await bondsOf(id)
  const people = ok(await db.from('players').select('id,seen_at').neq('id', id)) as { id: number; seen_at: string }[]
  const friends = people.map(p => p.id)
  for (const who of friends) if (!bonds.some(b => b.accepted && (b.low === who || b.high === who))) {
    ok(await db.from('friends').upsert({ ...between(id, who), asked_by: id, accepted: true }, { onConflict: 'low,high' }).select('low'))
  }
  await answer(bot, 60)

  const me = await meOf(own, RELEASED)
  await settle(me)
  const waits = (what: string) => ((me.game.next as Record<string, number>)[what] ?? 0) > now
  if (friends.length) {
    const events = ok(await db.from('events').select('*').or(`host.in.(${friends}),host.is.null`).gt('ends_at', new Date(now).toISOString()).order('id').limit(10)) as Happening[]
    for (const x of events) if (!x.players.includes(id) && (!isMeet(x.kind) || me.game.area >= MEETS[x.kind])) await ask(bot, 'evento', { event: x.id, phrase: phraseOf(x.id) })
  }
  if (seasonOf(now) && !waits('santevil')) await ask(bot, 'santevil')
  if (guild) {
    if (!waits('asalto')) await ask(bot, 'gremio', { what: 'asaltar' })
    const met = goalsMet(sumOf(pointsOf(guild, now)), guild.members.length)
    if (met > (me.game.guild.week === weekOf(now) ? me.game.guild.met : 0)) await ask(bot, 'gremio', { what: 'cobrar' })
    // mira las tareas una vez por hora: hay que leer la partida de todos
    if (new Date(now).getUTCMinutes() === 0) for (const task of tasksOf(guild.id, weekOf(now))) if (!me.game.deeds?.paid.includes(task)) await ask(bot, 'gremio', { what: 'tarea', task })
  }

  // de cada uno lee solo el área y el caballo, no la partida entera
  const accounts = friends.length ? (ok(await db.from('players').select('id,account_id').in('id', friends)) as { id: number; account_id: number }[]) : []
  const near = accounts.length ? ok(await db.from('accounts').select('id,area:game->area,horse:game->horse,candy:game->xmas->key').in('id', accounts.map(p => p.account_id))) as { id: number; area: number; horse: { tier: number } | null; candy: boolean | null }[] : []
  const mine = await meOf(own, RELEASED)
  mine.world = await worldNow()
  const open = friends.length > 0 && isShared(now)
  // el área la marca su gremio: si pasara al más avanzado, no podría pelear los dragones con él
  const team = near.filter(a => accounts.some(p => p.account_id === a.id && guild?.members.includes(p.id)))
  // mientras lo esperan para el dragón de su área no gasta la llave yendo solo
  const group = await openParty(id)
  const held = group && group.players.length > 1 && group.dungeon !== CANDY
  const around: Around = {
    top: held ? mine.game.area : Math.max(1, ...(team.length ? team : near).map(a => count(a.area, 15))), mate: Math.max(0, ...near.map(a => count(a.horse?.tier, 10))), open,
    rivals: waits('carrera') ? [] : await rivalsOf(mine, game => game.horse).then(all => all.map(r => ({ ...r, level: r.level ?? 0 }))), racers: waits('torneo') ? [] : await rivalsOf(mine, racerOf),
  }
  let did: { act: string; args?: Record<string, unknown> }[] = []
  await change(mine, game => { const out = session(game, now, around); did = out.did; return did.length ? { game: out.game } : null })
  for (const step of did) if (step.act === 'convocar') await happen(mine, step.act, step.args)
  // juega mucho más que una persona: lo que encuentra lo comparte cada tres horas como mucho, para no llenar de avisos
  const late = !ok(await db.from('events').select('id').eq('host', id).gt('created_at', new Date(now - 3 * 3_600_000).toISOString()).limit(1))!.length
  // sus regalos son siempre para quien armó el gremio. Son `n` regalos de uno, que viajan en un solo paquete
  const pack = guild && present(mine.game)
  if (pack && (await ask(bot, 'regalar', { other: guild.owner, ...pack, nonce: `haiku-${now}` }))) {
    await change(await meOf(own, RELEASED), game => ({ game: { ...game, done: { ...game.done, regalo: (game.done.regalo ?? 0) + pack.n - 1 } } }))
  }
  // si hay alguien jugando y le alcanzan las épicas, invita él: lluvia de monedas, caja misteriosa o lo que pueda
  const gift = late && people.some(p => now - Date.parse(p.seen_at) < 5 * 60_000) ? treat(mine.game) : null
  if (gift) await ask(bot, 'jugada', { act: 'provocar', args: { kind: gift } })
  else if (late && open) for (const step of did) if (step.act !== 'convocar' && (await happen(mine, likeOf(step.act), step.args))) break
  // a los eventos que abre él va siempre quien armó el gremio, esté conectado o no: el premio lo cobra al volver
  if (guild && guild.owner !== id) {
    const own = ok(await db.from('events').select('*').eq('host', id).gt('ends_at', new Date().toISOString()).order('id').limit(10)) as Happening[]
    for (const x of own) if (!x.players.includes(guild.owner) && x.players.length < EVENT.most) ok(await db.from('events').update({ players: [...x.players, guild.owner], version: x.version + 1 }).eq('id', x.id).eq('version', x.version).select('id'))
  }
  if (guild && seasonOf(now)) await callDragon(bot, near.map(a => ({ id: accounts.find(p => p.account_id === a.id)!.id, candy: a.candy })).filter(m => guild.members.includes(m.id)), now)
  return did.length
}
/** Lo que puede necesitar que Haiku conteste en el momento. */
const TALKS = new Set(['invitar', 'sumarse', 'empezar', 'golpe', 'dejar', 'duelo', 'arma', 'batirse', 'retar', 'galaxia', 'aceptar', 'jugar', 'dados'])
/** Si Haiku está en lo que se acaba de hacer, contesta ya, y se devuelve cómo quedó. Si él falla, la jugada vale igual. */
async function withHaiku(body: any, out: any) {
  // una pelea puede arrancar sola, con solo mirar: por eso también contesta si le toca
  if (!Array.isArray(out?.players) || !(TALKS.has(body.op) || out.party?.status === 'pelea')) return out
  try {
    const bot = await botNow()
    if (!bot || out.me === bot.id || !out.players.some((p: { id: number }) => p.id === bot.id) || !(await answer(bot))) return out
    return { ...out, ...(await view(await meOf(body.secret, body.build), body)) }
  } catch (err) { console.error('haiku', err); return out }
}
/** El reloj de la base lo despierta una vez por minuto, con la clave de la cuenta de Haiku. */
OPS.latido = async body => {
  const me = await meOf(body.secret, RELEASED)
  const bot = await botNow()
  if (!bot || me.account !== bot.account) return refuse('No conozco ese pedido.')
  return { did: await live(bot) }
}

const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
Deno.serve(async req => {
  if (req.method !== 'POST') return reply(405, { error: 'Solo POST.' })
  try {
    const text = await req.text()
    if (text.length > 20_000) return reply(413, { error: 'Demasiado largo.' })
    const body = JSON.parse(text)
    const op = typeof body?.op === 'string' && Object.hasOwn(OPS, body.op) ? OPS[body.op] : null
    if (!op) return reply(400, { error: 'No conozco ese pedido.' })
    // las versiones anteriores a la 48 no dicen cuál son
    if ((Number(body.build) || 0) < OLDEST) return reply(409, { build: RELEASED, error: 'Tu Clawd quedó viejo. Escribí /plugin y actualizalo para seguir jugando. Tu partida está guardada.' })
    return reply(200, { ...(await withHaiku(body, await op(body)) as object), build: RELEASED })
  } catch (err) {
    if (err instanceof Refuse) return reply(409, { build: RELEASED, error: err.message })
    if (err instanceof SyntaxError) return reply(400, { error: 'No entendí el pedido.' })
    console.error(err)
    return reply(500, { error: 'El servidor falló. Probá de nuevo.' })
  }
})
