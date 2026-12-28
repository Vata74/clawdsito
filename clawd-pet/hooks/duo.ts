/**
 * El dragón 10, de a dos. Estas reglas corren en el servidor (server/index.ts), que decide cada ronda;
 * el mod solo usa los nombres de los movimientos. Los dos eligen a la vez y la ronda se juega cuando
 * están las dos elecciones. La wiki da los roles, los movimientos y el orden; los números son propios,
 * puestos para que los dos órdenes que publica ganen.
 */
export type Role = 'ataca' | 'defiende'
export type DuoMove = 'cargar' | 'atacar' | 'debilitar' | 'proteger' | 'reforzar' | 'invulnerable' | 'curar'
export const DUO_MOVES: Record<Role, Partial<Record<DuoMove, { label: string; about: string }>>> = {
  ataca: {
    cargar: { label: 'Cargar', about: 'suma 5% a la espada; pasarse de 100% la rompe' },
    atacar: { label: 'Atacar', about: 'solo sirve con la espada en 100% justo' },
  },
  defiende: {
    debilitar: { label: 'Debilitar', about: 'el dragón pega la mitad por el resto de la pelea' },
    proteger: { label: 'Proteger', about: 'recibe el golpe en lugar del que ataca' },
    reforzar: { label: 'Reforzar', about: 'carga la armadura: recibe menos al proteger (dos veces)' },
    invulnerable: { label: 'Invulnerable', about: 'nadie recibe daño por dos rondas (una sola vez)' },
    curar: { label: 'Curar', about: 'el que defiende recupera 60 de vida' },
  },
}
export const DUO = { name: 'Dragón Extremo', key: 10_000_000, coins: [250_000, 350_000] as const, life: { ataca: 310, defiende: 100 }, hit: 60 }
export type Duo = {
  round: number; charge: number; life: Record<Role, number>
  weak: boolean; armor: number; shield: number; shielded: boolean
  picks: Partial<Record<Role, DuoMove>>; text: string; end: '' | 'gana' | 'pierde'
}
export const newDuo = (): Duo => ({
  round: 1, charge: 0, life: { ...DUO.life }, weak: false, armor: 0, shield: 0, shielded: false, picks: {}, text: '', end: '',
})
/** Lo que elige un jugador; null si no puede. Si ya están todos, juega la ronda. */
export function pickDuo(duo: Duo, role: Role, move: DuoMove): Duo | null {
  if (duo.end || duo.picks[role] || duo.life[role] <= 0 || !Object.hasOwn(DUO_MOVES[role], move)) return null
  if (move === 'invulnerable' && duo.shielded) return null
  const next = { ...duo, picks: { ...duo.picks, [role]: move } }
  return next.picks.ataca && (next.picks.defiende || next.life.defiende <= 0) ? playRound(next) : next
}
function playRound(duo: Duo): Duo {
  const { ataca, defiende } = duo.picks
  const d: Duo = { ...duo, life: { ...duo.life }, picks: {}, round: duo.round + 1 }
  const said: string[] = []
  if (ataca === 'atacar') {
    if (d.charge === 100) return { ...d, end: 'gana', text: `¡La espada cargada partió al ${DUO.name}!` }
    said.push(`Atacó con la espada en ${d.charge}%: no le hizo nada y perdió la carga.`)
    d.charge = 0
  } else {
    d.charge += 5
    if (d.charge > 100) return { ...d, end: 'pierde', text: 'La espada pasó de 100% y se rompió.' }
    said.push(`Espada en ${d.charge}%.`)
  }
  if (defiende === 'debilitar') { d.weak = true; said.push('El dragón quedó débil.') }
  if (defiende === 'reforzar') { d.armor = Math.min(2, d.armor + 1); said.push('Armadura reforzada.') }
  if (defiende === 'invulnerable') { d.shield = 2; d.shielded = true }
  if (defiende === 'curar') { d.life.defiende = Math.min(DUO.life.defiende, d.life.defiende + 60); said.push('Se curó.') }
  if (d.shield > 0) {
    d.shield--
    said.push('El golpe rebotó.')
  } else {
    const hit = d.weak ? DUO.hit / 2 : DUO.hit
    const who: Role = defiende === 'proteger' ? 'defiende' : 'ataca'
    const lost = who === 'defiende' ? Math.round(hit * [1, 0.75, 0.5][d.armor]!) : hit
    d.life[who] = Math.max(0, d.life[who] - lost)
    said.push(`El dragón le sacó ${lost} al que ${who}.`)
    if (who === 'defiende' && !d.life.defiende) said.push('Cayó protegiendo: el que ataca sigue solo.')
  }
  d.text = said.join(' ')
  return d.life.ataca > 0 ? d : { ...d, end: 'pierde', text: `${d.text} El que ataca no aguantó.` }
}
