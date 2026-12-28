// La función `clawd` de Supabase. Se publica con duo.ts, duel.ts y dragons.ts, de clawd-pet/hooks, al lado.
// No usa los usuarios de Supabase: cada jugador tiene una clave propia y acá se guarda solo su huella.
import { createClient } from 'npm:@supabase/supabase-js@2'
import { DUEL_PICK, DUEL_WAIT, drawWeapons, duelHit, duelPrize, giftCap, type Weapon } from './duel.ts'
import { DUNGEONS, hitParty, leaveParty, type Member, type Move, newParty, PARTY, partyWon, type Party } from './dragons.ts'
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
  life: count(raw?.life, 1e6), max: count(raw?.max, 1e6), coins: count(raw?.coins, 1e15), gear: count(raw?.gear, 1e6), enchant: count(raw?.enchant, 1e4), ready: raw?.ready === true, can: raw?.can === true, doing: clean(raw?.doing, 40),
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

type Duel = { id: number; host: number; guest: number; status: string; state: { weapons: Weapon[]; picks: Record<string, Weapon>; hits?: Record<string, number>; prize?: { xp: number; coins: number } }; version: number; updated_at: string }
const inDuel = (id: number) => `host.eq.${id},guest.eq.${id}`
const openDuel = async (id: number): Promise<Duel | null> =>
  ok(await db.from('duels').select('*').or(inDuel(id)).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle())
const saveDuel = async (d: Duel, change: Partial<Duel>) =>
  ok(await db.from('duels').update({ ...change, version: d.version + 1, updated_at: new Date().toISOString() }).eq('id', d.id).eq('version', d.version).select('id'))!.length > 0
/** Cierra el duelo: compara los golpes y le da el premio al que pegó más. */
async function endDuel(d: Duel, picks: Record<string, Weapon>) {
  if (!Object.keys(picks).length) return saveDuel(d, { status: 'cancelada' })
  const both = ok(await db.from('players').select('id,profile').in('id', [d.host, d.guest]))!
  const hits = Object.fromEntries(both.map((p: any) => [p.id, duelHit(picks[p.id], p.profile)]))
  const level = Math.max(1, Math.min(...both.map((p: any) => p.profile?.level ?? 1)))
  return saveDuel(d, { status: 'fin', state: { ...d.state, picks, hits, prize: duelPrize(level) } })
}
/** Un duelo que nadie contestó vence; el que no eligió arma a tiempo pega 1. */
async function lateDuel(d: Duel | null) {
  const age = d ? Date.now() - Date.parse(d.updated_at) : 0
  if (d?.status === 'espera' && age > 3_600_000) { await saveDuel(d, { status: 'cancelada' }); return null }
  if (d?.status === 'pelea' && age > DUEL_PICK) { await endDuel(d, d.state.picks); return null }
  return d
}

type Group = { id: number; group_id: number; host: number; dungeon: number; players: number[]; status: string; state: Party | null; version: number; updated_at: string }
const saveParty = async (p: Group, change: Partial<Group>) =>
  ok(await db.from('parties').update({ ...change, version: p.version + 1, updated_at: new Date().toISOString() }).eq('id', p.id).eq('version', p.version).select('id'))!.length > 0
/** El grupo donde está esta persona, juntándose o peleando. Cierra lo que venció: una hora sin empezar, o el tiempo de la pelea. */
async function openParty(id: number): Promise<Group | null> {
  const p = ok(await db.from('parties').select('*').contains('players', [id]).in('status', ['espera', 'pelea']).order('id', { ascending: false }).limit(1).maybeSingle()) as Group | null
  if (p?.status === 'espera' && Date.now() - Date.parse(p.updated_at) > 3_600_000) { await saveParty(p, { status: 'cancelada' }); return null }
  if (p?.status === 'pelea' && Date.now() > p.state!.until) { await saveParty(p, { status: 'pierde', state: { ...p.state!, end: 'pierde', text: 'Se acabó el tiempo.' } }); return null }
  return p
}
const partyView = (p: Group, profiles: any[]) => ({
  id: p.id, status: p.status, host: p.host, dungeon: p.dungeon, turn: p.state?.turn, step: p.state?.step, hp: p.state?.hp, max: p.state?.max, at: p.state?.at, text: p.state?.text,
  left: p.state ? Math.max(0, p.state.until - Date.now()) : 0,
  members: p.state?.members.map(m => ({ id: m.id, life: m.life, max: m.max, gone: m.gone })) ?? p.players.map(id => { const it = profiles.find(x => x.id === id)?.profile; return { id, life: it?.life, max: it?.max, gone: false } }),
})

async function quitParty(id: number) {
  for (let i = 0; i < 4; i++) {
    const p = await openParty(id)
    if (!p) return
    const state = p.state && leaveParty(p.state, id)
    const change = state ? { state, status: state.end || 'pelea' } : p.host === id ? { status: 'cancelada' } : { players: p.players.filter(x => x !== id) }
    if (await saveParty(p, change)) return
  }
}

async function view(me: Player, body: any = {}) {
  const duel = await lateDuel(await openDuel(me.id))
  const recent = new Date(Date.now() - DUEL_WAIT).toISOString()
  const [ended, duels, gifts, late] = await Promise.all([
    db.from('fights').select('*').or(mine(me.id)).in('status', ['gana', 'pierde']).order('id', { ascending: false }).limit(1).then(ok),
    db.from('duels').select('*').or(inDuel(me.id)).eq('status', 'fin').gt('id', count(body.dueled, 1e15)).order('id').limit(5).then(ok),
    db.from('gifts').select('id,giver,what,n').eq('taker', me.id).gt('id', count(body.gifted, 1e15)).order('id').limit(20).then(ok),
    db.from('duels').select('host,guest,updated_at').eq('group_id', me.group_id).eq('status', 'fin').gt('updated_at', recent).then(ok),
  ])
  const waitOf = (id: number) => Math.max(0, ...late!.filter((d: any) => d.host === id || d.guest === id).map((d: any) => Date.parse(d.updated_at) + DUEL_WAIT - Date.now()))
  const last = ended![0] as Fight | undefined
  const party = await openParty(me.id)
  const [lobbies, parties] = await Promise.all([
    party ? [] : db.from('parties').select('*').eq('group_id', me.group_id).eq('status', 'espera').eq('dungeon', (me.profile?.area ?? 0) - 1).gt('updated_at', new Date(Date.now() - 3_600_000).toISOString()).limit(5).then(ok),
    db.from('parties').select('*').contains('players', [me.id]).in('status', ['gana', 'pierde']).gt('id', count(body.partied, 1e15)).order('id').limit(5).then(ok),
  ])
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
    players: players!.map((p: any) => ({ id: p.id, nick: p.nick, ...p.profile, coins: undefined, duelWait: waitOf(p.id), ago: Math.max(0, Date.now() - Date.parse(p.seen_at)) })),
    ended: last ? { id: last.id, won: last.status === 'gana', other: last.attacker === me.id ? last.defender : last.attacker, text: last.state.text } : null,
    party: party && partyView(party, players!),
    lobbies: (lobbies as Group[]).map(p => partyView(p, players!)),
    parties: (parties as Group[]).map(p => ({ id: p.id, dungeon: p.dungeon, won: partyWon(p.state!, me.id), life: p.state!.members.find(m => m.id === me.id)?.life ?? 0, text: p.state!.text })),
    duel: duel ? {
      id: duel.id, status: duel.status, mine: duel.host === me.id, other: duel.host === me.id ? duel.guest : duel.host, weapons: duel.status === 'pelea' ? duel.state.weapons : [],
      picked: duel.state.picks[me.id] ?? '', left: Math.max(0, Date.parse(duel.updated_at) + DUEL_PICK - Date.now()),
    } : null,
    duels: (duels as Duel[]).map(d => {
      const other = d.host === me.id ? d.guest : d.host
      const [hit, back] = [d.state.hits![me.id] ?? 1, d.state.hits![other] ?? 1]
      return { id: d.id, other, hit, back, weapon: d.state.picks[me.id] ?? '', against: d.state.picks[other] ?? '', ...(hit > back ? d.state.prize : { xp: 0, coins: 0 }) }
    }),
    gifts,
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
    return view(me, body)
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
    return view(me, body)
  },
  async aceptar(body) {
    const me = await playerOf(body.secret)
    const f = await openFight(me.id)
    if (f?.status !== 'espera' || f.host === me.id) return refuse('No hay ninguna invitación para aceptar.')
    if (!me.profile?.ready) refuse('Te falta el equipo extremo, la llave o la espera del calabozo.')
    await saveFight(f, { status: 'pelea' })
    return view(me, body)
  },
  async irse(body) {
    const me = await playerOf(body.secret)
    const f = await openFight(me.id)
    if (f?.status === 'espera') await saveFight(f, { status: 'cancelada' })
    if (f?.status === 'pelea') await saveFight(f, { status: 'pierde', state: { ...f.state, end: 'pierde', text: `${me.nick} se fue de la pelea.` } })
    return view(me, body)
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
    return view(me, body)
  },
  async juntar(body) {
    const me = await playerOf(body.secret)
    if (!me.profile?.can || !DUNGEONS[me.profile.area - 1]) refuse('Te falta la llave, o todavía estás esperando para volver a entrar.')
    if (await openParty(me.id)) refuse('Ya estás en un grupo para el dragón.')
    ok(await db.from('parties').insert({ group_id: me.group_id, host: me.id, dungeon: me.profile.area - 1, players: [me.id] }).select('id'))
    return view(me, body)
  },
  async sumarse(body) {
    const me = await playerOf(body.secret)
    if (!me.profile?.can) refuse('Te falta la llave, o todavía estás esperando para volver a entrar.')
    if (await openParty(me.id)) refuse('Ya estás en un grupo para el dragón.')
    for (let i = 0; i < 4; i++) {
      const p = ok(await db.from('parties').select('*').eq('id', count(body.party, 1e15)).eq('group_id', me.group_id).eq('status', 'espera').maybeSingle()) as Group | null
      if (!p) return refuse('Ese grupo ya no está.')
      if (p.dungeon !== me.profile.area - 1) refuse('Tienen que estar todos en la misma área.')
      if (p.players.length >= PARTY.most) refuse('Ese grupo ya está completo.')
      if (await saveParty(p, { players: [...p.players, me.id] })) break
    }
    return view(me, body)
  },
  async empezar(body) {
    const me = await playerOf(body.secret)
    const p = await openParty(me.id)
    if (p?.status !== 'espera' || p.host !== me.id) return refuse('Solo empieza quien armó el grupo.')
    const all = ok(await db.from('players').select('id,nick,profile,seen_at').in('id', p.players))!
    // el que se desconectó o ya no puede entrar no va: su turno trabaría a los demás
    const members: Member[] = p.players.flatMap(id => {
      const it = all.find((x: any) => x.id === id)
      const { attack, defense, life, max, can, area } = it?.profile ?? {}
      return it && can && life > 0 && area === p.dungeon + 1 && Date.now() - Date.parse(it.seen_at) < 120_000 ? [{ id, nick: it.nick, attack, defense, life, max, gone: false }] : []
    })
    if (members.length < 2 || members[0]!.id !== me.id) refuse('Hacen falta al menos dos conectados, con la llave.')
    if (!(await saveParty(p, { status: 'pelea', players: members.map(m => m.id), state: newParty(p.dungeon, members, Date.now()) }))) refuse('El grupo acaba de cambiar. Probá de nuevo.')
    return view(me, body)
  },
  async golpe(body) {
    const me = await playerOf(body.secret)
    for (let i = 0; i < 4; i++) {
      const p = await openParty(me.id)
      if (p?.status !== 'pelea' || p.id !== body.party) break
      const state = hitParty(p.state!, me.id, body.step, body.move as Move)
      if (!state || (await saveParty(p, { state, status: state.end || 'pelea' }))) break
    }
    return view(me, body)
  },
  async dejar(body) {
    const me = await playerOf(body.secret)
    await quitParty(me.id)
    return view(me, body)
  },
  async duelo(body) {
    const me = await playerOf(body.secret)
    const other = ok(await db.from('players').select('id,nick').eq('id', count(body.other, 1e15)).eq('group_id', me.group_id).neq('id', me.id).maybeSingle()) ?? refuse('Esa persona no está en el grupo.')
    if (await lateDuel(await openDuel(me.id))) refuse('Ya tenés un duelo abierto.')
    if (await lateDuel(await openDuel(other!.id))) refuse(`${other!.nick} ya tiene un duelo abierto.`)
    const recent = new Date(Date.now() - DUEL_WAIT).toISOString()
    for (const [id, text] of [[me.id, 'Todavía estás descansando del último duelo.'], [other!.id, `${other!.nick} todavía descansa del último duelo.`]] as const)
      if (ok(await db.from('duels').select('id').or(inDuel(id)).eq('status', 'fin').gt('updated_at', recent).limit(1))!.length) refuse(text)
    ok(await db.from('duels').insert({ group_id: me.group_id, host: me.id, guest: other!.id, state: { weapons: drawWeapons(), picks: {} } }).select('id'))
    return view(me, body)
  },
  async batirse(body) {
    const me = await playerOf(body.secret)
    const d = await lateDuel(await openDuel(me.id))
    if (d?.status !== 'espera' || d.host === me.id) return refuse('No hay ningún duelo para aceptar.')
    await saveDuel(d, { status: 'pelea' })
    return view(me, body)
  },
  async rechazar(body) {
    const me = await playerOf(body.secret)
    const d = await openDuel(me.id)
    if (d?.status === 'espera') await saveDuel(d, { status: 'cancelada' })
    return view(me, body)
  },
  async arma(body) {
    const me = await playerOf(body.secret)
    for (let i = 0; i < 4; i++) {
      const d = await lateDuel(await openDuel(me.id))
      if (d?.status !== 'pelea' || d.id !== body.duel || d.state.picks[me.id] || !d.state.weapons.includes(body.weapon)) break
      const picks = { ...d.state.picks, [me.id]: body.weapon }
      // guardar una elección no mueve el reloj: el plazo corre desde que se aceptó
      const done = Object.keys(picks).length === 2
        ? await endDuel(d, picks)
        : ok(await db.from('duels').update({ state: { ...d.state, picks }, version: d.version + 1 }).eq('id', d.id).eq('version', d.version).select('id'))!.length > 0
      if (done) break
    }
    return view(me, body)
  },
  async regalar(body) {
    const me = await playerOf(body.secret)
    const nonce = clean(body.nonce, 60)
    const [what, n, value] = [clean(body.what, 20), count(body.n, 1e12), count(body.value, 1e12)]
    if (nonce.length < 10 || !what || !n || !value) refuse('Ese regalo no se puede mandar.')
    if (!ok(await db.from('gifts').select('id').eq('nonce', nonce).maybeSingle())) {
      const other = ok(await db.from('players').select('id,nick,profile').eq('id', count(body.other, 1e15)).eq('group_id', me.group_id).neq('id', me.id).maybeSingle()) ?? refuse('Esa persona no está en el grupo.')
      const today = ok(await db.from('gifts').select('value').eq('taker', other!.id).gt('created_at', new Date(Date.now() - 86_400_000).toISOString()))!
      const left = giftCap(other!.profile?.area ?? 1) - today.reduce((sum: number, g: any) => sum + g.value, 0)
      if (value > left) refuse(`${other!.nick} hoy puede recibir hasta ${Math.max(0, left)} monedas más, contando el valor de los objetos.`)
      const made = await db.from('gifts').insert({ group_id: me.group_id, giver: me.id, taker: other!.id, nonce, what, n, value }).select('id')
      if (made.error && made.error.code !== '23505') throw made.error
    }
    return { sent: true, ...(await view(me, body)) }
  },
  async salir(body) {
    const me = await playerOf(body.secret)
    await quitParty(me.id)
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
