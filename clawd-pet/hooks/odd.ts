/**
 * Lo raro: cada tanto una jugada trae una escena con opciones, y cada opción sale bien o mal. Corre también en
 * el servidor. No importa nada de game.ts, que lo usa a él.
 */
import type { Career } from './careers.ts'
import type { Item, Items } from './world.ts'

/** `coins` y `xp` van en veces el área al cuadrado; `life`, en partes de la vida máxima. */
export type Turnout = {
  text: string; coins?: number; xp?: number; epic?: number; items?: Items; life?: number
  /** Niveles que suma o resta. */
  levels?: number
  /** Vida máxima que suma o resta, como la de la cocina: hasta viajar. */
  heart?: number
  /** Experiencia de un oficio. */
  career?: readonly [Career, number]
  /** El encantamiento, por número, que le queda a la pieza menos encantada. */
  enchant?: number
  /** Cosas que salen de a varias: entre cuántas y cuántas. */
  some?: readonly [Item, number, number]
  /** Las `items` se multiplican por los viajes en el tiempo. */
  perTravel?: true
}
export type Choice = { label: string; chance: number; good: Turnout; bad: Turnout }
type Scene = { label: string; icon: string; text: string; from: string; chance: number; area: number; choices: readonly Choice[] }
const none: Turnout = { text: 'No pasó nada.' }
export const ODDITIES = {
  horda: { label: 'Una horda de zombis', icon: 'ojo', text: 'Rodearon a Clawd y se vienen despacito.', from: 'cazar', chance: 0.012, area: 3, choices: [
    { label: 'Pelear', chance: 0.5, good: { text: 'Los corrió a todos.', levels: 1 }, bad: { text: 'Eran muchos.', life: -0.35 } },
    { label: 'Unirse a la horda', chance: 1, good: { text: 'Caminó un rato con ellos y le regalaron ojos.', some: ['ojo', 3, 7] }, bad: none },
    { label: 'Llorar', chance: 1, good: { text: 'Les dio pena y se fueron.' }, bad: none },
  ] },
  trabada: { label: 'Una caja trabada', icon: 'caja1', text: 'Había otra caja adentro, y no se quiere abrir.', from: 'abrir', chance: 0.03, area: 1, choices: [
    { label: 'Pelear con la caja', chance: 1, good: { text: 'La hizo pedazos, y aprendió mucho de cajas.', career: ['cajero', 400] }, bad: none },
    { label: 'Hechizarla', chance: 0.05, good: { text: 'Se transformó en una caja ultra.', items: { caja5: 1 } }, bad: { text: 'La caja desapareció.' } },
    { label: 'Llorar', chance: 0.3, good: { text: 'La caja se conmovió y se volvió épica.', items: { caja3: 1 } }, bad: { text: 'Se abrió un poquito.', items: { caja1: 1 } } },
  ] },
  pocima: { label: 'Un hombre misterioso', icon: 'pocion', text: 'Mientras se curaba, alguien le robó una poción.', from: 'curar', chance: 0.0075, area: 3, choices: [
    { label: 'Buscarlo y pelear', chance: 0.5, good: { text: 'Lo encontró y le ganó.', levels: 1 }, bad: { text: 'Lo encontró, y perdió.', levels: -1 } },
    { label: 'Llorar', chance: 1, good: { text: 'Lloró un rato y siguió con lo suyo.' }, bad: none },
  ] },
  brillo: { label: 'El encantamiento salió raro', icon: 'estrella', text: 'El equipo empezó a temblar y a echar humo.', from: 'encantar', chance: 0.004, area: 4, choices: [
    { label: 'Arreglarlo', chance: 0.5, good: { text: 'Quedó mejor que antes.', heart: 5 }, bad: { text: 'Se quemó las pinzas.', heart: -5 } },
    { label: 'Encantar de nuevo', chance: 0.15, good: { text: 'Salió un encantamiento altísimo.', enchant: 10 }, bad: { text: 'Explotó. El equipo está bien; Clawd, no tanto.', life: -1 } },
    { label: 'Llorar', chance: 1, good: { text: 'El humo se fue solo.' }, bad: none },
  ] },
  brote: { label: 'Algo raro en la huerta', icon: 'semilla', text: 'La semilla salió caminando y lo mira mal.', from: 'cultivar', chance: 0.05, area: 4, choices: [
    { label: 'Pelear', chance: 0.05, good: { text: 'Fue la pelea de su vida.', levels: 20, items: { semilla: 1 } }, bad: { text: 'Se rindió enseguida.', items: { semilla: 1 } } },
    { label: 'Plantar otra', chance: 1, good: { text: 'Esta vez se quedó quieta.', items: { semilla: 1 } }, bad: none },
    { label: 'Llorar', chance: 1, good: { text: 'La semilla le trajo un pan.', items: { semilla: 1, pan: 1 } }, bad: none },
  ] },
  cofre: { label: 'Un dragón de rubí', icon: 'rubi', text: 'No encontró nada, salvo un dragón que duerme arriba de sus rubíes.', from: 'trabajar', chance: 0.006, area: 5, choices: [
    { label: 'Pelear', chance: 1, good: { text: 'El dragón se fue volando y dejó los rubíes.', items: { rubi: 10 }, perTravel: true }, bad: none },
    { label: 'Dormir al lado', chance: 1, good: { text: 'Al despertar, el dragón le había dejado unos rubíes.', items: { rubi: 2 }, perTravel: true }, bad: none },
    { label: 'Llorar', chance: 1, good: { text: 'El dragón le convidó una galletita.', items: { galletita: 1 } }, bad: none },
  ] },
} as const satisfies Record<string, Scene>
export type Oddity = keyof typeof ODDITIES
export const isOddity = (kind: unknown): kind is Oddity => typeof kind === 'string' && Object.hasOwn(ODDITIES, kind)
/** Se va sola a la media hora. */
export const ODD_MS = 30 * 60_000
/** La que trae esta jugada; casi siempre, ninguna. */
export function drawOddity(act: string, area: number, random: () => number, times = 1): Oddity | null {
  for (const [kind, it] of Object.entries(ODDITIES) as [Oddity, Scene][]) if (it.from === act && area >= it.area) return random() < it.chance * times ? kind : null
  return null
}
