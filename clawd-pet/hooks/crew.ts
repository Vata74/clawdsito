/** El grupo de amigos: lo que se le pide al servidor y lo que contesta. El código del servidor está en /server. */
import { COLORS, isColorSip, type Tides } from './summer.ts'
import type { DuoMove, Role } from './duo.ts'
import { asSpace, type Space } from './galaxy.ts'
import { BADGES, isBack, isDance } from './flair.ts'
import { dungeonOf } from './dragons.ts'
import { GIFTS, type Pool } from './abyss.ts'
import { ITEMS } from './world.ts'
import type { Game, PastParty } from './game.ts'
import { WEAPONS } from './duel.ts'
import { isColor, isHat } from './looks.ts'
import type { Weapon } from './duel.ts'
import { type EventKind, isEvent } from './events.ts'
import { type GuildView, isTask } from './guild.ts'
import type { LotteryView } from './lottery.ts'
import type { BossView } from './xmas.ts'
export const CREW_URL = 'https://roufiqhgiugmurwuxtqy.supabase.co/functions/v1/clawd'
/** `friend` es falso para quien solo comparte una pelea: el amigo de un amigo. */
export type Friend = { bot: boolean; pins: string[]; space: number; spaceCan: boolean; cups: number; badge: string; back: string; dance: string; wed: '' | 'si' | 'pide' | 'pedido'; id: number; friend: boolean; nick: string; level: number; area: number; here: number; deepCan: boolean; attack: number; defense: number; life: number; max: number; ready: boolean; candy: boolean; title: string; travels: number; pet: string; petTier: number; horse: number; horseLevel: number; can: boolean; key: boolean; name: string; color: string; hat: string; doing: string; ago: number; duelWait: number }
export type OpenDuel = { id: number; status: 'espera' | 'pelea'; mine: boolean; other: number; weapons: Weapon[]; picked: Weapon | ''; chosen: boolean; left: number }
export type PastDuel = { id: number; other: number; hit: number; back: number; weapon: Weapon | ''; against: Weapon | ''; xp: number; coins: number }
export type DuoFight = {
  id: number; status: 'espera' | 'pelea' | 'gana' | 'pierde'; role: Role; mine: boolean; other: number
  round: number; charge: number; life: Record<Role, number>; text: string; shielded: boolean; picked: boolean; waiting: boolean
  /** El tablero, si es un calabozo de la GALAXIA. */
  space: Space | null
}
/** Un grupo para el dragón: uno que se está juntando (`espera`), o la pelea en curso. */
export type PartyView = {
  id: number; status: 'espera' | 'pelea'; host: number; dungeon: number; invited: number[]; members: { id: number; life: number; max: number; gone: boolean }[]
  turn: number; step: number; hp: number; max: number; at: number; text: string; left: number
}
/** Dados contra un amigo, sin tirar o ya tirados. */
export type DiceView = { id: number; mine: boolean; other: number; bet: number; own: number[]; theirs: number[] }
/** Uno que está pasando, y uno que ya pasó con lo que dejó. */
export type OpenEvent = { id: number; kind: EventKind; host: number; people: number; joined: boolean; left: number }
export type EndedEvent = { id: number; kind: EventKind; people: number; won: boolean; coins: number; levels: number; place: number; epic: number; items: Record<string, number>; cocos: number; beach: number; eggs: number; gold: number }
export type Crew = { me: number; nick: string; name: string; players: Friend[]; asks: { id: number; nick: string; mine: boolean }[]; fight: DuoFight | null
  ended: { id: number; won: boolean; other: number; text: string; coins: number; space: { level: number; capsules: number; gold: number; epic: number; pearls: number } | null } | null
  party: PartyView | null; lobbies: PartyView[]; parties: (PastParty & { coins: number })[]
  duel: OpenDuel | null; duels: PastDuel[]; gifts: { id: number; giver: number; what: string; n: number }[]
  dice: DiceView | null; dices: DiceView[]
  events: OpenEvent[]; eventsOver: EndedEvent[]
  guild: GuildView | null; guildAsks: { id: number; name: string }[]
  /** Cuántas parejas puede tener quien mira. */
  mates: number
  /** Lo juntado entre todos para abrir cada vacío. */
  voids: Pool
  /** Las olas y caídas de cada equipo esta semana, y el que ganó la pasada. */
  tides: Tides; topTeam: string
  /** Lo que le tiraron entre todos al jefe de la fiesta. */
  foe: number
  giant: number; lottery: LotteryView | null; boss: BossView | null; bossOver: { id: number; n: number; copos: number; coins: number }[]
}
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0)
const text = (s: unknown, max: number) => (typeof s === 'string' ? s.replace(/[<>\n\r]/g, '').slice(0, max) : '')
const weapon = (w: unknown): Weapon | '' => (typeof w === 'string' && Object.hasOwn(WEAPONS, w) ? (w as Weapon) : '')
const list = (raw: unknown) => (Array.isArray(raw) ? raw.slice(0, 20) : [])
const party = (p: any): PartyView | null => (p && ['espera', 'pelea'].includes(p.status) && dungeonOf(count(p.dungeon)) ? {
  id: count(p.id), status: p.status, host: count(p.host), dungeon: count(p.dungeon), invited: list(p.invited).map(count), turn: count(p.turn), step: count(p.step), hp: count(p.hp), max: count(p.max), at: count(p.at), text: text(p.text, 300), left: count(p.left),
  members: list(p.members).map((m: any) => ({ id: count(m?.id), life: count(m?.life), max: count(m?.max), gone: m?.gone === true })),
} : null)
const diceOf = (d: any): DiceView | null => (count(d?.id) ? { id: count(d.id), mine: d.mine === true, other: count(d.other), bet: count(d.bet), own: list(d.own).map(count), theirs: list(d.theirs).map(count) } : null)
/** Lo que mandó el servidor, o null si no tiene la forma esperada. */
export function asCrew(raw: any): Crew | null {
  if (!count(raw?.me) || !Array.isArray(raw.players) || !raw.group) return null
  const f = raw.fight
  const d = raw.duel
  return {
    me: count(raw.me), mates: Math.max(1, count(raw.mates)), nick: text(raw.nick, 20), name: text(raw.group.name, 30),
    players: raw.players.slice(0, 60).map((p: any) => ({
      id: count(p?.id), bot: p?.bot === true, friend: p?.friend !== false, nick: text(p?.nick, 20), level: count(p?.level), area: count(p?.area), here: count(p?.here), deepCan: p?.deepCan === true, attack: count(p?.attack), defense: count(p?.defense),
      life: count(p?.life), max: count(p?.max), ready: p?.ready === true, candy: p?.candy === true, title: text(p?.title, 20), travels: count(p?.travels), pet: text(p?.pet, 12), petTier: count(p?.petTier), horse: count(p?.horse), horseLevel: count(p?.horseLevel), cups: count(p?.cups), space: typeof p?.space === 'number' && p.space >= 0 ? count(p.space) : -1, spaceCan: p?.spaceCan === true, can: p?.can === true, key: p?.key === true,
      name: text(p?.name, 12), badge: typeof p?.badge === 'string' && Object.hasOwn(BADGES, p.badge) ? p.badge : '', pins: list(p?.pins).filter((id: unknown) => typeof id === 'string' && Object.hasOwn(BADGES, id)).slice(0, 4) as string[], back: isBack(p?.back) ? p.back : '', dance: isDance(p?.dance) ? p.dance : '', color: isColor(p?.color) ? p.color : '', hat: isHat(p?.hat) ? p.hat : '', wed: ['si', 'pide', 'pedido'].includes(p?.wed) ? p.wed : '', doing: text(p?.doing, 40), ago: count(p?.ago), duelWait: count(p?.duelWait),
    })),
    asks: list(raw.asks).map((p: any) => ({ id: count(p?.id), nick: text(p?.nick, 20), mine: p?.mine === true })),
    ended: raw.ended ? { id: count(raw.ended.id), won: raw.ended.won === true, other: count(raw.ended.other), text: text(raw.ended.text, 300), coins: count(raw.ended.coins), space: count(raw.ended.space?.level) ? { level: count(raw.ended.space.level), capsules: count(raw.ended.space.capsules), pearls: count(raw.ended.space.pearls), gold: count(raw.ended.space.gold), epic: count(raw.ended.space.epic) } : null } : null,
    party: party(raw.party), lobbies: list(raw.lobbies).map(party).filter(p => p !== null) as PartyView[],
    parties: list(raw.parties).map((p: any) => ({ id: count(p?.id), dungeon: count(p?.dungeon), won: p?.won === true, life: count(p?.life), text: text(p?.text, 300), solo: p?.solo === true, coins: count(p?.coins) })),
    duel: d && ['espera', 'pelea'].includes(d.status) ? { id: count(d.id), status: d.status, mine: d.mine === true, other: count(d.other), weapons: list(d.weapons).map(weapon).filter(w => w !== '') as Weapon[], picked: weapon(d.picked), chosen: d.chosen === true, left: count(d.left) } : null,
    duels: list(raw.duels).map((p: any) => ({ id: count(p?.id), other: count(p?.other), hit: count(p?.hit), back: count(p?.back), weapon: weapon(p?.weapon), against: weapon(p?.against), xp: count(p?.xp), coins: count(p?.coins) })),
    gifts: list(raw.gifts).map((p: any) => ({ id: count(p?.id), giver: count(p?.giver), what: text(p?.what, 20), n: count(p?.n) })).filter(p => p.n > 0),
    dice: diceOf(raw.dice), dices: list(raw.dices).map(diceOf).filter(d => d !== null) as DiceView[],
    guild: count(raw.guild?.id) ? {
      id: count(raw.guild.id), name: text(raw.guild.name, 20), owner: raw.guild.owner === true, points: count(raw.guild.points), total: count(raw.guild.total), sigil: count(raw.guild.sigil), invited: list(raw.guild.invited).map(count),
      tasks: list(raw.guild.tasks).filter((t: any) => isTask(t?.id)).map((t: any) => ({ id: t.id, n: count(t.n), goal: count(t.goal) })),
      members: list(raw.guild.members).map((p: any) => ({ id: count(p?.id), nick: text(p?.nick, 20), points: count(p?.points) })),
      rivals: list(raw.guild.rivals).map((p: any) => ({ name: text(p?.name, 20), points: count(p?.points), mine: p?.mine === true })),
    } : null,
    guildAsks: list(raw.guildAsks).map((p: any) => ({ id: count(p?.id), name: text(p?.name, 20) })),
    tides: Object.fromEntries(COLORS.map(id => [id, { olas: count(raw.tides?.[id]?.olas), caidas: count(raw.tides?.[id]?.caidas) }])), topTeam: isColorSip(raw.topTeam) ? raw.topTeam : '',
    voids: Object.fromEntries(Object.entries(raw.voids && typeof raw.voids === 'object' ? raw.voids : {}).map(([k, had]: [string, any]) => [k, Object.fromEntries(['veces', ...Object.keys(GIFTS)].map(what => [what, count(had?.[what])]))])),
    giant: count(raw.giant), foe: count(raw.foe), lottery: raw.lottery ? { pot: count(raw.lottery.pot), people: count(raw.lottery.people), last: raw.lottery.last ? { round: count(raw.lottery.last.round), pot: count(raw.lottery.last.pot), people: count(raw.lottery.last.people), nick: text(raw.lottery.last.nick, 20), mine: raw.lottery.last.mine === true } : null } : null,
    boss: count(raw.boss?.max) ? { n: count(raw.boss.n), hp: count(raw.boss.hp), max: count(raw.boss.max), mine: count(raw.boss.mine), people: count(raw.boss.people), back: count(raw.boss.back) } : null,
    bossOver: list(raw.bossOver).map((p: any) => ({ id: count(p?.id), n: count(p?.n), copos: count(p?.copos), coins: count(p?.coins) })),
    events: list(raw.events).filter((p: any) => isEvent(p?.kind)).map((p: any) => ({ id: count(p.id), kind: p.kind, host: count(p.host), people: count(p.people), joined: p.joined === true, left: count(p.left) })),
    eventsOver: list(raw.eventsOver).filter((p: any) => isEvent(p?.kind)).map((p: any) => ({
      id: count(p.id), kind: p.kind, people: count(p.people), won: p.won === true, coins: count(p.coins), levels: count(p.levels), place: count(p.place), epic: count(p.epic), cocos: count(p.cocos), beach: count(p.beach), eggs: count(p.eggs), gold: count(p.gold),
      items: Object.fromEntries(ITEMS.filter(item => count(p.items?.[item])).map(item => [item, count(p.items[item])])),
    })),
    fight: f && ['espera', 'pelea', 'gana', 'pierde'].includes(f.status) && ['ataca', 'defiende'].includes(f.role) ? {
      id: count(f.id), status: f.status, role: f.role, mine: f.mine === true, other: count(f.other), round: count(f.round), charge: count(f.charge),
      life: { ataca: count(f.life?.ataca), defiende: count(f.life?.defiende) }, text: text(f.text, 300), shielded: f.shielded === true, picked: f.picked === true, waiting: f.waiting === true, space: asSpace(f.space),
    } : null,
  }
}
/** Uno y sus amigos, del mejor al menos avanzado. */
export const ranking = (crew: Crew) => crew.players.filter(p => p.friend).sort((a, b) => b.area - a.area || b.level - a.level || a.nick.localeCompare(b.nick))
/** Las tablas: por qué se ordenan los amigos y qué se muestra. */
export const TABLES = {
  nivel: { label: 'Nivel', of: (p: Friend) => p.area * 10_000 + p.level, text: (p: Friend) => `Nivel ${p.level}, área ${p.area}` },
  fuerza: { label: 'Fuerza', of: (p: Friend) => p.attack + p.defense, text: (p: Friend) => `${p.attack + p.defense}` },
  caballo: { label: 'Caballo', of: (p: Friend) => p.horse * 1000 + p.horseLevel, text: (p: Friend) => (p.horse ? `Rango ${p.horse}, nivel ${p.horseLevel}` : 'Sin caballo') },
  mascota: { label: 'Mascota', of: (p: Friend) => p.petTier, text: (p: Friend) => (p.petTier ? `Rango ${p.petTier}` : 'Sin mascota') },
  viajes: { label: 'Viajes', of: (p: Friend) => p.travels, text: (p: Friend) => `${p.travels}` },
  logros: { label: 'Logros', of: (p: Friend) => p.cups, text: (p: Friend) => `${p.cups}` },
} as const
export type TableName = keyof typeof TABLES
export const tableOf = (crew: Crew, by: TableName) => crew.players.filter(p => p.friend).sort((a, b) => TABLES[by].of(b) - TABLES[by].of(a) || a.nick.localeCompare(b.nick))
export const agoText = (ms: number) => (ms < 15 * 60_000 ? 'ahora' : ms < 3_600_000 ? `hace ${Math.floor(ms / 60_000)} min` : ms < 86_400_000 ? `hace ${Math.floor(ms / 3_600_000)} h` : `hace ${Math.floor(ms / 86_400_000)} d`)
export type { DuoMove, Role }

/** The last of each thing that ended and was told on this computer. */
export type Seen = { dice: number; duo: number; party: number; dueled: number; gifted: number; event: number; meet: number; boss: number; lotto: number }
/** All that a game already counts, as told. */
export const seenIn = (g: Game): Seen => ({ dice: 0, duo: g.duo, party: g.party, dueled: g.dueled, gifted: g.gifted, event: g.event, meet: g.meet, boss: g.xmas?.boss ?? 0, lotto: g.lotto.last })
