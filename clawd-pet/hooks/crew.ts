/** El grupo de amigos: lo que se le pide al servidor y lo que contesta. El código del servidor está en /server. */
import type { DuoMove, Role } from './duo'
export const CREW_URL = 'https://roufiqhgiugmurwuxtqy.supabase.co/functions/v1/clawd'
export type Friend = { id: number; nick: string; level: number; area: number; attack: number; defense: number; ready: boolean; doing: string; ago: number }
export type DuoFight = {
  id: number; status: 'espera' | 'pelea' | 'gana' | 'pierde'; role: Role; mine: boolean; other: number
  round: number; charge: number; life: Record<Role, number>; text: string; shielded: boolean; picked: boolean; waiting: boolean
}
export type Crew = { me: number; nick: string; name: string; code: string; players: Friend[]; fight: DuoFight | null }
const count = (n: unknown) => (typeof n === 'number' && Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0)
const text = (s: unknown, max: number) => (typeof s === 'string' ? s.replace(/[<>\n\r]/g, '').slice(0, max) : '')
/** Lo que mandó el servidor, o null si no tiene la forma esperada. */
export function asCrew(raw: any): Crew | null {
  if (!count(raw?.me) || !Array.isArray(raw.players) || !raw.group) return null
  const f = raw.fight
  return {
    me: count(raw.me), nick: text(raw.nick, 20), name: text(raw.group.name, 30), code: text(raw.group.code, 20),
    players: raw.players.slice(0, 20).map((p: any) => ({
      id: count(p?.id), nick: text(p?.nick, 20), level: count(p?.level), area: count(p?.area), attack: count(p?.attack), defense: count(p?.defense),
      ready: p?.ready === true, doing: text(p?.doing, 40), ago: count(p?.ago),
    })),
    fight: f && ['espera', 'pelea', 'gana', 'pierde'].includes(f.status) && ['ataca', 'defiende'].includes(f.role) ? {
      id: count(f.id), status: f.status, role: f.role, mine: f.mine === true, other: count(f.other), round: count(f.round), charge: count(f.charge),
      life: { ataca: count(f.life?.ataca), defiende: count(f.life?.defiende) }, text: text(f.text, 300), shielded: f.shielded === true, picked: f.picked === true, waiting: f.waiting === true,
    } : null,
  }
}
/** Del mejor al menos avanzado. */
export const ranking = (crew: Crew) => [...crew.players].sort((a, b) => b.area - a.area || b.level - a.level || a.nick.localeCompare(b.nick))
export const agoText = (ms: number) => (ms < 15 * 60_000 ? 'ahora' : ms < 3_600_000 ? `hace ${Math.floor(ms / 60_000)} min` : ms < 86_400_000 ? `hace ${Math.floor(ms / 3_600_000)} h` : `hace ${Math.floor(ms / 86_400_000)} d`)
export type { DuoMove, Role }
