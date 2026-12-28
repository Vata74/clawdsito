// La función `clawd` de Supabase. Se publica con clawd-pet/hooks/duo.ts al lado, como ./duo.ts.
// No usa los usuarios de Supabase: cada jugador tiene una clave propia y acá se guarda solo su huella.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { type Duo, type DuoMove, newDuo, pickDuo, type Role } from './duo.ts'

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
const MAX_PLAYERS = 12
const MAX_GROUPS = 20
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
const profileOf = (raw: any) => ({
  level: count(raw?.level, 100_000), area: count(raw?.area, 20), attack: count(raw?.attack, 1e6), defense: count(raw?.defense, 1e6),
  life: count(raw?.life, 1e6), max: count(raw?.max, 1e6), ready: raw?.ready === true, doing: clean(raw?.doing, 40),
})

type Player = { id: number; group_id: number; nick: string; profile: any; seen_at: string }
type Fight = { id: number; group_id: number; attacker: number; defender: number; host: number; status: string; state: Duo; version: number; updated_at: string }

async function playerOf(secret: unknown): Promise<Player> {
  if (typeof secret !== 'string' || secret.length < 20 || secret.length > 100) return refuse('No estás en ningún grupo.')
  return ok(await db.from('players').select('id,group_id,nick,profile,seen_at').eq('secret_hash', await hash(secret)).maybeSingle()) ?? refuse('Ya no estás en el grupo.')
}
async function join(groupId: number, nick: string) {
  const { count: n, error } = await db.from('players').select('id', { count: 'exact', head: true }).eq('group_id', groupId)
  if (error) throw error
  if ((n ?? 0) >= MAX_PLAYERS) refuse('El grupo está lleno.')
  const secret = random(40, LETTERS)
  const made = await db.from('players').insert({ group_id: groupId, nick, secret_hash: await hash(secret) }).select('id,group_id,nick,profile,seen_at').single()
  if (made.error?.code === '23505') refuse('Ya hay alguien con ese apodo en el grupo.')
  return { secret, me: ok(made) as Player }
}
const mine = (id: number) => `attacker.eq.${id},defender.eq.${id}`
const openFight = async (id: number): Promise<Fight | null> =>
  ok(await db.from('fights').select('*').or(mine(id)).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle())
/** Guarda si nadie la cambió en el medio. */
const saveFight = async (f: Fight, change: Partial<Fight>) =>
  ok(await db.from('fights').update({ ...change, version: f.version + 1, updated_at: new Date().toISOString() }).eq('id', f.id).eq('version', f.version).select('id'))!.length > 0
const roleOf = (f: Fight, id: number): Role => (f.attacker === id ? 'ataca' : 'defiende')

async function view(me: Player) {
  const [group, players, fights] = await Promise.all([
    db.from('groups').select('name,code').eq('id', me.group_id).single().then(ok),
    db.from('players').select('id,nick,profile,seen_at').eq('group_id', me.group_id).then(ok),
    db.from('fights').select('*').or(mine(me.id)).neq('status', 'cancelada').order('id', { ascending: false }).limit(1).then(ok),
  ])
  let f = fights![0] as Fight | undefined
  // una invitación vence en una hora; una pelea abandonada, en un día
  const age = f ? Date.now() - Date.parse(f.updated_at) : 0
  if (f?.status === 'espera' && age > 3_600_000) { await saveFight(f, { status: 'cancelada' }); f = undefined }
  if (f?.status === 'pelea' && age > 86_400_000) { await saveFight(f, { status: 'pierde', state: { ...f.state, end: 'pierde', text: 'Quedó sin terminar por un día.' } }); f = { ...f, status: 'pierde' } }
  const role = f && roleOf(f, me.id)
  return {
    me: me.id, nick: me.nick, group,
    players: players!.map((p: any) => ({ id: p.id, nick: p.nick, ...p.profile, ago: Math.max(0, Date.now() - Date.parse(p.seen_at)) })),
    fight: f && role ? {
      id: f.id, status: f.status, role, mine: f.host === me.id, other: role === 'ataca' ? f.defender : f.attacker,
      round: f.state.round, charge: f.state.charge, life: f.state.life, text: f.state.text, shielded: f.state.shielded,
      picked: !!f.state.picks[role], waiting: !f.state.picks[role === 'ataca' ? 'defiende' : 'ataca'],
    } : null,
  }
}

const OPS: Record<string, (body: any) => Promise<unknown>> = {
  async crear(body) {
    const nick = clean(body.nick, 20) || refuse('Falta tu apodo.')
    const name = clean(body.name, 30) || `Grupo de ${nick}`
    const { count: n, error } = await db.from('groups').select('id', { count: 'exact', head: true })
    if (error) throw error
    if ((n ?? 0) >= MAX_GROUPS) refuse('No entran más grupos en este servidor.')
    const group = ok(await db.from('groups').insert({ name: name.slice(0, 30), code: random(10, LETTERS) }).select('id').single())!
    const { secret, me } = await join(group.id, nick)
    return { secret, ...(await view(me)) }
  },
  async entrar(body) {
    const nick = clean(body.nick, 20) || refuse('Falta tu apodo.')
    const code = String(body.code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '')
    const group = ok(await db.from('groups').select('id').eq('code', code).maybeSingle()) ?? refuse('Ese código no es de ningún grupo.')
    const { secret, me } = await join(group!.id, nick)
    return { secret, ...(await view(me)) }
  },
  async ver(body) {
    const me = await playerOf(body.secret)
    if (body.profile) {
      me.profile = profileOf(body.profile)
      ok(await db.from('players').update({ profile: me.profile, seen_at: new Date().toISOString() }).eq('id', me.id).select('id'))
    }
    return view(me)
  },
  async retar(body) {
    const me = await playerOf(body.secret)
    const other = ok(await db.from('players').select('id,nick,profile').eq('id', count(body.other, 1e15)).eq('group_id', me.group_id).neq('id', me.id).maybeSingle()) ?? refuse('Esa persona no está en el grupo.')
    if (!me.profile?.ready) refuse('Te falta el equipo extremo, la llave o la espera del calabozo.')
    if (!other!.profile?.ready) refuse(`A ${other!.nick} le falta el equipo extremo, la llave o la espera del calabozo.`)
    if (await openFight(me.id)) refuse('Ya tenés una pelea o una invitación abierta.')
    if (await openFight(other!.id)) refuse(`${other!.nick} ya tiene una pelea o una invitación abierta.`)
    const attacks = body.role !== 'defiende'
    ok(await db.from('fights').insert({ group_id: me.group_id, host: me.id, attacker: attacks ? me.id : other!.id, defender: attacks ? other!.id : me.id, state: newDuo() }).select('id'))
    return view(me)
  },
  async aceptar(body) {
    const me = await playerOf(body.secret)
    const f = await openFight(me.id)
    if (f?.status !== 'espera' || f.host === me.id) return refuse('No hay ninguna invitación para aceptar.')
    if (!me.profile?.ready) refuse('Te falta el equipo extremo, la llave o la espera del calabozo.')
    await saveFight(f, { status: 'pelea' })
    return view(me)
  },
  async irse(body) {
    const me = await playerOf(body.secret)
    const f = await openFight(me.id)
    if (f?.status === 'espera') await saveFight(f, { status: 'cancelada' })
    if (f?.status === 'pelea') await saveFight(f, { status: 'pierde', state: { ...f.state, end: 'pierde', text: `${me.nick} se fue de la pelea.` } })
    return view(me)
  },
  async jugar(body) {
    const me = await playerOf(body.secret)
    // si los dos eligen en el mismo instante, el segundo vuelve a leer
    for (let i = 0; i < 4; i++) {
      const f = await openFight(me.id)
      if (f?.status !== 'pelea' || f.state.round !== body.round) break
      const state = pickDuo(f.state, roleOf(f, me.id), body.move as DuoMove)
      if (!state || (await saveFight(f, { state, status: state.end || 'pelea' }))) break
    }
    return view(me)
  },
  async salir(body) {
    const me = await playerOf(body.secret)
    ok(await db.from('players').delete().eq('id', me.id).select('id'))
    const { count: n } = await db.from('players').select('id', { count: 'exact', head: true }).eq('group_id', me.group_id)
    if (n === 0) await db.from('groups').delete().eq('id', me.group_id)
    return { left: true }
  },
}

const reply = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
Deno.serve(async req => {
  if (req.method !== 'POST') return reply(405, { error: 'Solo POST.' })
  try {
    const text = await req.text()
    if (text.length > 4000) return reply(413, { error: 'Demasiado largo.' })
    const body = JSON.parse(text)
    const op = typeof body?.op === 'string' && Object.hasOwn(OPS, body.op) ? OPS[body.op] : null
    if (!op) return reply(400, { error: 'No conozco ese pedido.' })
    return reply(200, await op(body))
  } catch (err) {
    if (err instanceof Refuse) return reply(409, { error: err.message })
    if (err instanceof SyntaxError) return reply(400, { error: 'No entendí el pedido.' })
    console.error(err)
    return reply(500, { error: 'El servidor falló. Probá de nuevo.' })
  }
})
