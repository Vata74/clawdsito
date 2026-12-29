/**
 * Lo raro: cada tanto una jugada trae una escena con opciones, y cada opción sale bien o mal. Corre también en
 * el servidor. No importa nada de game.ts, que lo usa a él.
 */
import type { Items } from './world.ts'

/** `coins` y `xp` van en veces el área al cuadrado; `life`, en partes de la vida máxima. */
export type Turnout = { text: string; coins?: number; xp?: number; epic?: number; items?: Items; life?: number }
export type Choice = { label: string; chance: number; good: Turnout; bad: Turnout }
type Scene = { label: string; icon: string; text: string; from: string; chance: number; area: number; choices: readonly Choice[] }
const none: Turnout = { text: 'No pasó nada.' }
export const ODDITIES = {
  horda: { label: 'Una horda de zombis', icon: 'ojo', text: 'Rodearon a Clawd y se vienen despacito.', from: 'cazar', chance: 0.012, area: 3, choices: [
    { label: 'Pelear', chance: 0.5, good: { text: 'Los corrió a todos.', coins: 150, xp: 100, items: { ojo: 1 } }, bad: { text: 'Eran muchos.', life: -0.35 } },
    { label: 'Esconderse', chance: 0.8, good: { text: 'Pasaron de largo y se les cayó algo.', coins: 40 }, bad: { text: 'Lo encontró uno con buen olfato.', life: -0.15 } },
    { label: 'Llorar', chance: 0.15, good: { text: 'Lloraron todos juntos. Le regalaron lo que tenían.', epic: 2 }, bad: { text: 'No tienen corazón, literal.', life: -0.2 } },
  ] },
  trabada: { label: 'Una caja trabada', icon: 'caja1', text: 'Había otra caja adentro, y no se quiere abrir.', from: 'abrir', chance: 0.03, area: 1, choices: [
    { label: 'Tirar fuerte', chance: 0.4, good: { text: 'Cedió de golpe.', items: { caja2: 1 } }, bad: { text: 'Se quedó con la manija en la pinza.' } },
    { label: 'Pedirle por favor', chance: 0.2, good: { text: 'Con educación se abre todo.', items: { caja3: 1 } }, bad: { text: 'La caja lo ignoró.' } },
    { label: 'Venderla cerrada', chance: 1, good: { text: 'Alguien la compró sin preguntar.', coins: 80 }, bad: none },
  ] },
  pocima: { label: 'Una poción rara', icon: 'pocion', text: 'Esta poción es de otro color y hace burbujas.', from: 'curar', chance: 0.02, area: 3, choices: [
    { label: 'Tomarla igual', chance: 0.5, good: { text: 'Se siente más despierto que nunca.', xp: 200 }, bad: { text: 'Le cayó pésimo.', life: -0.4 } },
    { label: 'Olerla', chance: 0.6, good: { text: 'Era perfume caro. Lo vendió.', coins: 100 }, bad: { text: 'Se mareó un poco.', life: -0.1 } },
    { label: 'Tirarla', chance: 0.1, good: { text: 'Donde cayó creció una moneda épica.', epic: 1 }, bad: none },
  ] },
  brillo: { label: 'El equipo brilla', icon: 'estrella', text: 'Desde que lo encantó hace un ruidito.', from: 'encantar', chance: 0.015, area: 4, choices: [
    { label: 'Escuchar', chance: 0.4, good: { text: 'Le contó un secreto muy útil.', xp: 250 }, bad: { text: 'Hablaba de política.' } },
    { label: 'Sacudirlo', chance: 0.5, good: { text: 'Cayeron monedas de adentro.', coins: 200 }, bad: { text: 'Le devolvió la sacudida.', life: -0.2 } },
    { label: 'Agradecerle', chance: 0.2, good: { text: 'Le hizo un regalo.', epic: 2 }, bad: { text: 'De nada, contestó.' } },
  ] },
  brote: { label: 'Un brote gigante', icon: 'semilla', text: 'Lo que plantó no para de crecer.', from: 'cultivar', chance: 0.05, area: 4, choices: [
    { label: 'Regarlo', chance: 0.6, good: { text: 'Dio de todo.', items: { papa: 8, zanahoria: 8, pan: 4 } }, bad: { text: 'Se pasó de agua.' } },
    { label: 'Treparlo', chance: 0.4, good: { text: 'Arriba había un castillo con la puerta abierta.', coins: 300 }, bad: { text: 'Se cayó de bastante alto.', life: -0.3 } },
    { label: 'Hablarle', chance: 0.7, good: { text: 'Le dio semillas.', items: { semilla: 3 } }, bad: { text: 'Es una planta.' } },
  ] },
  cofre: { label: 'Un cofre enterrado', icon: 'caja2', text: 'Trabajando pegó contra algo duro.', from: 'trabajar', chance: 0.012, area: 5, choices: [
    { label: 'Abrirlo', chance: 0.6, good: { text: 'Estaba lleno.', coins: 250 }, bad: { text: 'Tenía una trampa.', life: -0.3 } },
    { label: 'Buscar al dueño', chance: 0.25, good: { text: 'Apareció, y fue muy agradecido.', epic: 3 }, bad: { text: 'Se lo llevó sin decir gracias.' } },
    { label: 'Volver a taparlo', chance: 0.5, good: { text: 'Al taparlo encontró un rubí.', items: { rubi: 1 } }, bad: none },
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
