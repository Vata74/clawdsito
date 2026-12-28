import { expect, mock, test } from 'claude-code/testing'

import {
  asGame, attackOf, buyBoost, buyBox, buyKey, buyPotions, collect, cook, craft, daily, dealsOf, defenseOf, duoReady, enchant, enter, farm, fromFirst, heal, JOB_NAMES, JOBS, join, JUICE,
  learn, listItems, maxLife, needOf, newGame, num, open, quiz, sell, cashDuo, cashParty, split, strike, swap, train, trip, tripRange, WAITS, waitOf, weekly, work,
} from '../hooks/game'
import { AREAS, areaOf, BOXES, countOf, DUNGEONS, GEAR, ITEMS, KINDS, PARTS } from '../hooks/world'
import { parseSong, songLine } from '../hooks/music'

import { newDuo, pickDuo } from '../hooks/duo'
import { drawWeapons, duelHit, duelPrize } from '../hooks/duel'
import type { Duo, DuoMove } from '../hooks/duo'
import { hitParty, leaveParty, newParty, partyWon } from '../hooks/dragons'
import type { Member, Party } from '../hooks/dragons'
import { GAME_SPRITES, ICONS } from '../hooks/game-sprites'

const NOW = 1_700_000_000_000
const props = { hasSurvey: false, isWorking: false, maxRows: 20, bodyColumns: 160, scroll: { offset: 0, bodyRows: 20 }, view: {} }
const BAND = { plugin: 'clawd-pet', component: 'AbovePrompt', props } as const
const BAG = { plugin: 'clawd-pet', component: 'Pane', requestId: 'clawd', props: { title: 'Clawd', isFocused: false, bodyColumns: 40, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

function world(on: any, opts: { game?: unknown; full?: boolean; song?: string | null } = {}) {
  const clock = mock.clock(on, { now: NOW })
  const store = new Map<string, unknown>(opts.game ? [[(opts.game as any).v === 2 ? 'aventura' : 'partida', opts.game]] : [])
  const opened: string[] = []
  const ran: string[] = []
  const sprites: string[] = [] // la animación de cada cuadro que pintó la terminal
  const player = { song: opts.song ?? '' }
  on('store.get', async (_: any, e: any) => ({ value: store.get(e.key) }))
  on('store.keys', async () => ({ value: [...store.keys()] }))
  on('store.delete', async (_: any, e: any) => ({ value: store.delete(e.key) }))
  on('store.set', async (_: any, e: any) => {
    if (opts.full && e.key === 'aventura') throw new Error('store full')
    store.set(e.key, e.value)
    return { value: undefined }
  })
  on('env.get', async (_: any, e: any) => ({ value: e.name === 'HOME' ? '/home/me' : undefined }))
  on('fs.read', async (_: any, e: any) => ({ value: '{}', path: e.path }))
  on('fs.exists', async (_: any, e: any) => ({ value: !String(e.path).endsWith('clawd-pet.json') }))
  on('fs.write', async () => ({ value: undefined }))
  on('fs.list', async () => ({ value: [] }))
  on('session.start', async (_: any, e: any) => ({ cwd: e.cwd }))
  on('command.register', async (_: any, e: any) => ({ value: { command: e.name } }))
  on('command.list', async () => ({ value: [] }))
  on('process.run', async (_: any, e: any) => {
    if (e.argv[0] === 'playerctl') ran.push(e.argv.slice(1).join(' '))
    if (e.argv[0] === 'playerctl' && opts.song === null) throw new Error('ENOENT')
    return { value: { exitCode: 0, stdout: e.argv[0] === 'playerctl' ? player.song : '14\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
  })
  on('ui.render', { component: 'AbovePrompt' }, async () => ({ type: 'Box', props: {}, children: [] }))
  on('ui.blit', async (_: any, e: any) => {
    sprites.push(e.source?.file?.match(/frames\/([^/]+)\//)?.[1] ?? '')
    return { value: {} }
  })
  on('ui.log', async () => ({ value: undefined }))
  const toasts: { text: string; options: any }[] = []
  on('ui.toast', async (_: any, e: any) => {
    toasts.push({ text: e.text, options: e.options ?? e })
    return { value: undefined }
  })
  on('ui.open', async (_: any, e: any) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  on('prompt.submit', async () => ({ text: 'hi' }))
  on('tool.call', async () => ({ result: 'ok', text: 'ok' }))
  on('turn.complete', async () => ({ text: '' }))
  return { clock, store, opened, toasts, ran, player, sprites, game: () => asGame(store.get('aventura')) }
}
const boot = ($: any, surface = 'desktop') => $.session.start({ surface, isInteractive: true, cwd: '/work' })
const run = async ($: any, command: string) => (await $.command.run({ command, args: '' })).text as string
const clip = async (ui: any) => (await ui.findAll({ type: 'Svg' })).map((s: any) => s.props).find((p: any) => /^Clawd: /.test(p.alt))

/** Una partida en el área `area`, con lo que haga falta. */
const at = (area: number, more: Record<string, unknown> = {}) => asGame({ ...newGame(), area, here: area, ...more })
/** Con qué se entra a cada calabozo: espada, armadura, sus encantamientos, jugos y refuerzo, según la tabla de la wiki. */
const READY = [['madera', 'pez', 0, 0, 0, 0], ['pez', 'lobo', 5, 5, 0, 0], ['zombi', 'epica', 5, 5, 0, 0], ['zombi', 'epica', 5, 6, 0, 0], ['rubi', 'epica', 7, 7, 0, 50], ['moneda', 'moneda', 6, 7, 0, 50], ['moneda', 'moneda', 6, 8, 5, 0], ['moneda', 'moneda', 6, 8, 5, 50], ['moneda', 'extrema', 6, 6, 5, 0]] as const
const ready = (i: number, level = DUNGEONS[i]!.level) => {
  const [espada, armadura, es, ea, juice, boost] = READY[i]!
  const g = at(i + 1, { level, key: true, juice, gear: { espada, armadura }, enchant: { espada: es, armadura: ea } })
  return { ...g, life: maxLife(g) + boost }
}

test('las tablas cierran: todo objeto se consigue, tiene ícono y dibujo, y todo monstruo está dibujado', async () => {
  const listed = KINDS.flatMap(k => k.items)
  expect([...listed].sort()).toEqual([...ITEMS].sort())
  for (const item of ITEMS) expect([item, !!ICONS[item], !!GAME_SPRITES[`Loot_${item}`]]).toEqual([item, true, true])
  expect(AREAS.length).toBe(10)
  for (const area of AREAS) {
    for (const { id } of area.hunt) expect([id, !!GAME_SPRITES[`Hunt_${id}`]]).toEqual([id, true])
    for (const { id } of area.adventure) expect([id, !!GAME_SPRITES[`Win_${id}`]]).toEqual([id, true])
  }
  DUNGEONS.forEach((_, i) => { for (const kind of ['Fight', 'Guard', 'Win']) expect(!!GAME_SPRITES[`${kind}_dragon${i + 1}`]).toBe(true) })
  for (const kind of ['Guard', 'Win']) expect(!!GAME_SPRITES[`${kind}_dragon10`]).toBe(true)
  // nada que se fabrique para un calabozo pide algo de un área posterior
  READY.forEach(([espada, armadura], i) => { for (const [slot, id] of [['espada', espada], ['armadura', armadura]] as const) for (const item of Object.keys(GEAR[slot].find(p => p.id === id)!.items)) expect([id, item, areaOf(item as never) <= i + 1]).toEqual([id, item, true]) })
})

test('ataque, defensa y vida dan lo mismo que la tabla de Epic RPG', async () => {
  // el calabozo 7 pide 257 y 234; con las monedas y los jugos da eso
  DUNGEONS.forEach((d, i) => {
    const g = ready(i)
    expect([d.name, Math.abs(attackOf(g) - d.attack) <= 17, Math.abs(defenseOf(g) - d.defense) <= 48]).toEqual([d.name, true, true])
  })
  for (const i of [0, 1, 2, 3, 4, 5]) expect([attackOf(ready(i)), defenseOf(ready(i))]).toEqual([DUNGEONS[i]!.attack, DUNGEONS[i]!.defense])
  expect(maxLife({ level: 30 })).toBe(245)
  expect(needOf(5)).toBe(3125)
})

test('los nombres en plural', async () => {
  expect(listItems({ tronco: 3, epico: 2, pez: 1, piel: 2 })).toMatch(/2 pieles de lobo/)
  expect(['tronco', 'super', 'pez', 'dorado', 'rubi', 'pan', 'chip', 'papa'].map(i => countOf(i as never, 2))).toEqual(['2 troncos', '2 troncos súper', '2 peces', '2 peces dorados', '2 rubíes', '2 panes', '2 chips', '2 papas'])
  for (const item of ITEMS) expect(countOf(item, 5)).toMatch(/^5 \S+s( |$)/)
})

test('los niveles', async () => {
  const g = learn(newGame(), 125 + 500 + 10)
  expect(g).toMatchObject({ level: 3, xp: 10, life: 110 })
})

test('trabajar: cada herramienta trae más, y cada cosa sale solo desde su área', { timeoutMs: 20_000 }, async () => {
  for (const job of JOB_NAMES)
    for (let area = 1; area <= 10; area++)
      for (let i = 0; i < 300; i++) {
        const haul = work(job, area)
        if (area < JOBS[job].tiers[0]!) { expect(haul).toBe(null); continue }
        expect(haul!.coins + Object.values(haul!.items).reduce((a, b) => a + b, 0)).toBeGreaterThan(0)
        for (const item of Object.keys(haul!.items)) expect([job, area, item, areaOf(item as never) <= area]).toEqual([job, area, item, true])
      }
  expect(work('talar', 1, () => 0.999)!.items).toEqual({ tronco: 2 })
  expect(work('talar', 9, () => 0.999)!.items).toEqual({ tronco: 15 })
  expect(work('minar', 5, () => 0.5)).toMatchObject({ coins: 5000, best: 'moneda' })
  const g = collect(at(1), 'talar', { items: { tronco: 2 }, best: 'tronco', coins: 0 }, NOW)
  expect(g).toMatchObject({ items: { tronco: 2 }, done: { talar: 1 } })
  expect(waitOf(g, 'trabajo', NOW)).toBe(WAITS.trabajo)
  expect(waitOf(g, 'trabajo', NOW - 10 * WAITS.trabajo)).toBe(WAITS.trabajo) // un reloj atrasado no alarga la espera
})

test('cazar: ataque y defensa restan daño; el que cae pierde un nivel', async () => {
  const weak = trip(at(1), 'cazar', NOW, () => 0.5)
  expect(weak.died).toBe(false)
  expect(weak.game.life).toBe(100 - weak.lost)
  const strong = trip(at(1, { gear: { espada: 'zombi', armadura: 'epica' } }), 'cazar', NOW, () => 0.5)
  expect(strong.lost).toBe(0)
  const fall = trip(at(3, { level: 6, xp: 900, coins: 70, life: 5, items: { rubi: 1 } }), 'aventura', NOW, () => 0.5)
  expect(fall.died).toBe(true)
  expect(fall.game).toMatchObject({ level: 5, xp: 0, life: 120, coins: 70, items: { rubi: 1 } })
  expect(trip(at(1, { life: 1 }), 'cazar', NOW).game.level).toBe(1)
  // el refuerzo se gasta primero, y no vuelve
  expect(trip(at(1, { life: 150 }), 'cazar', NOW, () => 0.5).game.life).toBe(150 - weak.lost)
})

test('curarse', async () => {
  expect(heal(at(1, { life: 40, potions: 1 }))).toMatchObject({ life: 100, potions: 0 })
  expect(heal(at(1, { life: 100, potions: 1 }))).toBe(null)
  expect(heal(at(1, { life: 40 }))).toBe(null)
  expect(heal(at(4, { life: 40, items: { pan: 1 } }), 'pan')).toMatchObject({ life: 105, items: {} })
})

test('fabricar, juntar, desarmar, cambiar y cocinar cobran justo', async () => {
  const g = at(1, { items: { tronco: 16, epico: 1 } })
  expect(craft(g, 'espada', 'madera')).toMatchObject({ items: { tronco: 1 }, gear: { espada: 'madera' }, enchant: { espada: 0 } })
  expect(craft(g, 'espada', 'pez')).toBe(null)
  expect(craft(at(1, { level: 1, items: { epico: 5, dorado: 20 } }), 'espada', 'pez')).toBe(null) // pide nivel 2
  expect(craft(at(1, { coins: 200 }), 'espada', 'basica')).toMatchObject({ coins: 50, gear: { espada: 'basica' } })
  expect(join(at(1, { items: { tronco: 60 } }), 'epico', 2)!.items).toEqual({ tronco: 10, epico: 2 })
  expect(join(at(1, { items: { tronco: 60 } }), 'epico', 3)).toBe(null)
  expect(join(at(1, { items: { epico: 10 } }), 'super')).toBe(null) // es del área 2
  expect(split(at(1, { items: { epico: 2 } }), 'epico', 2)!.items).toEqual({ tronco: 40 })
  // desarmar y volver a juntar nunca gana
  for (const [item, part] of Object.entries(PARTS)) expect([item, part!.back < part!.n]).toEqual([item, true])
  // la ganancia del área 5 a la 6: 3,75 veces
  const five = at(5, { items: { tronco: 400 } })
  const buyApples = dealsOf(five).find(d => d.get === 'manzana')!
  const apples = swap(five, buyApples, 100)!
  expect(apples.items).toEqual({ manzana: 100 })
  const six = { ...apples, area: 6 }
  expect(swap(six, dealsOf(six).find(d => d.give === 'manzana')!, 100)!.items).toEqual({ tronco: 1500 })
  expect(swap(five, buyApples, 101)).toBe(null)
  expect(swap(five, buyApples, 0)).toBe(null)
  const drunk = cook(at(5, { items: { ...JUICE.items } }))!
  expect(drunk).toMatchObject({ juice: 1, items: {} })
  expect(attackOf(drunk) - attackOf(at(5))).toBe(5)
  expect(cook({ ...drunk, juice: 5, items: { ...JUICE.items } })).toBe(null)
})

test('encantar, comprar, vender y abrir cajas', async () => {
  const armed = at(2, { coins: 5000, gear: { espada: 'pez' } })
  const shiny = enchant(armed, 'espada', () => 0)!
  expect(shiny.coins).toBe(3000)
  expect(attackOf(shiny)).toBeGreaterThan(attackOf(armed))
  expect(enchant(armed, 'armadura')).toBe(null)
  expect(enchant(at(1, { coins: 5000, gear: { espada: 'pez' } }), 'espada')).toBe(null)
  expect(craft({ ...shiny, items: { manzana: 65, tronco: 40, super: 1 }, level: 4 }, 'espada', 'manzana')!.enchant.espada).toBe(0)
  expect(buyPotions(at(1), 10)).toMatchObject({ coins: 0, potions: 10 })
  expect(buyPotions(at(1), 11)).toBe(null)
  expect(buyKey(at(1, { coins: 5000 }))).toMatchObject({ coins: 0, key: true })
  expect(buyKey(at(1, { coins: 9000, key: true }))).toBe(null)
  expect(buyKey(at(10, { coins: 10_000_000 }))).toMatchObject({ coins: 0, key: true })
  expect(buyBoost(at(1, { coins: 10_000, life: 20 }), 0)).toMatchObject({ coins: 0, life: 110 })
  const boxed = buyBox(at(1, { coins: 9000, level: 2 }), 'caja0', NOW)!
  expect(boxed).toMatchObject({ coins: 8200, items: { caja0: 1 } })
  expect(buyBox(boxed, 'caja0', NOW + 1000)).toBe(null)
  expect(buyBox(at(1, { coins: 9000, level: 1 }), 'caja0', NOW)).toBe(null)
  expect(sell(at(1, { coins: 0, items: { epico: 3 } }), 'epico', 99)).toMatchObject({ coins: 300, items: {} })
  expect(sell(at(1), 'epico', 1)).toBe(null)
  for (const box of BOXES)
    for (const area of [1, 3, 10])
      for (let i = 0; i < 100; i++) {
        const out = open(at(area, { items: { [box]: 1 } }), box)!
        for (const item of Object.keys(out.items)) expect([box, area, item, areaOf(item as never) <= area || item === 'super']).toEqual([box, area, item, true])
      }
})

test('la huerta, los premios y el entrenamiento', async () => {
  expect(farm(at(3, { items: { semilla: 1 } }), NOW)).toBe(null)
  const crop = farm(at(4, { items: { semilla: 1 } }), NOW, () => 0.5)!
  expect(crop.game.items).toEqual({ zanahoria: 3 })
  expect(daily(at(3), NOW)).toMatchObject({ coins: 250 + 4725, potions: 6 })
  expect(daily(daily(at(3), NOW)!, NOW + 1000)).toBe(null)
  expect(weekly(at(5), NOW)).toMatchObject({ coins: 250 + 93_750, items: { caja2: 1 } })
  expect(train(at(1), NOW)).toBe(null)
  expect(waitOf(train(at(2), NOW)!, 'entrenar', NOW)).toBe(WAITS.entrenar)
  for (let i = 0; i < 500; i++) {
    const q = quiz(at(6, { items: { rubi: i % 7 } }))
    expect(q.options).toContain(q.answer)
    expect(q.ask).not.toMatch(/-\d/)
  }
})

test('el calabozo: llave, turnos, premio y derrota', async () => {
  expect(enter(at(1), NOW)).toBe(null)
  const inside = enter(ready(0), NOW)!
  expect(inside).toMatchObject({ key: false, fight: { hp: 50 } })
  expect(enter({ ...inside, key: true }, NOW)).toBe(null)
  expect(strike(inside, 'cura')).toBe(null) // el primero no la tiene
  const bite = strike(inside, 'mordida', () => 0.5)!
  expect(bite.game.fight!.hp).toBe(50 - 11)
  expect(bite.game.life).toBe(120 - (37 - 14))
  expect(asGame(JSON.parse(JSON.stringify(bite.game)))).toEqual(bite.game) // sobrevive a guardarse
  const won = strike({ ...inside, fight: { ...inside.fight!, hp: 5 } }, 'mordida', () => 0.5)!
  expect(won.end).toBe('gana')
  expect(won.game).toMatchObject({ area: 2, here: 2, fight: null, done: { calabozo1: 1 } })
  expect(won.coins >= 10_000 && won.coins <= 45_000).toBe(true)
  const lost = strike({ ...inside, life: 3 }, 'mordida', () => 0.5)!
  expect(lost.end).toBe('pierde')
  expect(lost.game).toMatchObject({ life: 1, area: 1, key: false, fight: null, level: 5 })
  // la segunda fase, y no hay tercera
  const second = strike({ ...inside, fight: { ...inside.fight!, hp: 1 } }, 'mordida', () => 0.01)!
  expect(second.game.fight).toMatchObject({ hp: 60, second: true })
  expect(strike({ ...inside, life: 999, fight: { ...second.game.fight!, hp: 1 } }, 'mordida', () => 0.01)!.end).toBe('gana')
})

test('cada calabozo se puede con lo que recomienda y cuesta sin el nivel', async () => {
  const rate = (i: number, level: number) => {
    let wins = 0
    for (let n = 0; n < 2000; n++) {
      let g = enter(ready(i, level), NOW)!
      for (;;) {
        const d = DUNGEONS[i]!
        const hit = g.fight!.at - defenseOf(g)
        const last = g.fight!.hp <= attackOf(g) * 1.2
        const turn = strike(g, last ? 'mordida' : d.moves.includes('cura') && g.life <= hit * 1.2 && maxLife(g) * 0.2 > hit ? 'cura' : 'poder')!
        g = turn.game
        if (turn.end !== 'sigue') { if (turn.end === 'gana') wins++; break }
      }
    }
    return wins / 2000
  }
  const table = DUNGEONS.map((d, i) => [rate(i, d.level), rate(i, Math.max(1, d.level - 4))])
  for (const [now] of table) expect(now!).toBeGreaterThan(0.4)
  for (const [now, early] of table) expect(now! + 0.05).toBeGreaterThan(early!)
})

test('pasa la partida de la primera versión y repara una dañada', async () => {
  const g = fromFirst({ v: 1, coins: 60, xp: 130, items: { piedra: 10, hierro: 1, madera: 4, sardina: 2, trucha: 1, gema: 1 }, potions: 2 })
  expect(g).toMatchObject({ v: 2, level: 3, xp: 0, coins: 250 + 60 + 10 + 8, potions: 2, items: { tronco: 4, pez: 3, rubi: 1 }, area: 1, life: 110 })
  expect(fromFirst(undefined)).toEqual(newGame())
  expect(asGame({ coins: -3, level: 'x', area: 99, here: 50, items: { tronco: 2.7, pez: null }, gear: { espada: 'nada' }, otra: 1 })).toMatchObject({ coins: 0, level: 1, area: 10, here: 10, items: { tronco: 2 }, gear: { espada: '' }, otra: 1 })
  expect(num(1234567)).toBe('1.234.567')
})

for (const [job, sprite, area] of [['talar', 'Chopping', 1], ['pescar', 'Fishing', 1], ['recoger', 'Picking', 3], ['minar', 'Mining', 5]] as const)
  test(`/${job} guarda, anima entero aunque Claude trabaje y comparte la espera`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(area) })
    await boot($)
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
    expect(await run($, job)).toMatch(/^Clawd trajo \d/)
    expect(w.game().done[job]).toBe(1)
    await w.clock.advance(300)
    const art = await clip(ui)
    expect(art.source.match(/<g visibility/g).length).toBe(GAME_SPRITES[sprite]!.deltas.length + 1)
    expect(art.source.length).toBeLessThan(131_072)
    await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
    await w.clock.advance(500)
    expect((await clip(ui)).source).toBe(art.source)
    const before = w.game()
    expect(await run($, 'talar')).toMatch(/descansando.*4:59|descansando.*5:00/)
    expect(w.game()).toEqual(before)
    await ui.unmount()
    await boot($, 'terminal')
    const term = await $.ui.mount({ ...BAND, surface: 'terminal' } as never) as any
    await w.clock.advance(WAITS.trabajo)
    w.sprites.length = 0
    await run($, job)
    await w.clock.advance(5000)
    expect(w.sprites).toContain(sprite)
    await term.unmount()
  })

test('lo que todavía no se abrió lo dice, y no gasta la espera', async ($, on) => {
  const w = world(on)
  await boot($)
  expect(await run($, 'minar')).toMatch(/área 5/)
  expect(await run($, 'recoger')).toMatch(/área 3/)
  expect(await run($, 'cultivar')).toMatch(/área 4/)
  expect(await run($, 'entrenar')).toMatch(/área 2/)
  expect(await run($, 'talar')).toMatch(/trajo/)
  expect(w.game().done).toEqual({ talar: 1 })
  expect(await run($, 'esperas')).toMatch(/✅ Cazar\n✅ Aventura\n⏳ Trabajar: 5:00/)
  expect(await run($, 'perfil')).toMatch(/nivel 1 .*área 1\nVida 100 de 100 · Ataque 1 · Defensa 1/)
})

test('sin lugar para guardar, avisa', async ($, on) => {
  world(on, { full: true })
  await boot($)
  expect(await run($, 'talar')).toMatch(/No pude guardar/)
  expect(await run($, 'cazar')).toMatch(/No pude guardar/)
})

test('cada respuesta de Claude suma experiencia', async ($, on) => {
  const w = world(on, { game: at(2, { xp: 10 }) })
  await boot($)
  await $.turn.complete({ answer: 'listo', reason: 'answer' } as never)
  expect(w.game().xp).toBe(30)
})

for (const part of [0, 1, 2])
  test(`cazar y salir de aventura en cada área, con sus dibujos: ${part + 1} de 3`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(10, { level: 100, life: 595, gear: { espada: 'extrema', armadura: 'extrema' }, enchant: { espada: 10, armadura: 10 } }) })
    await boot($)
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
    const seen = new Set<string>()
    for (let here = 1 + part; here <= 10; here += 3) {
      for (const [command, prefix, foes] of [['cazar', 'Hunt', AREAS[here - 1]!.hunt], ['aventura', 'Win', AREAS[here - 1]!.adventure]] as const) {
        w.store.set('aventura', { ...w.game(), here, next: {} })
        const text = await run($, command)
        const foe = foes.find(f => text.includes(`venció a ${f.name} `))
        expect([text, !!foe]).toEqual([text, true])
        await w.clock.advance(300)
        const { source } = await clip(ui)
        const name = `${prefix}_${foe!.id}`
        expect(source.length).toBeLessThan(131_072)
        expect([name, source.match(/<g visibility/g).length]).toEqual([name, GAME_SPRITES[name]!.deltas.length + 1])
        seen.add(name)
        await w.clock.advance(8000)
      }
    }
    expect(seen.size).toBeGreaterThan(4)
    await ui.unmount()
  })

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`todo desde el panel: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(1, { coins: 6700, level: 5, life: 60, items: { tronco: 65, pez: 20, caja0: 1 } }) })
    await boot($, surface)
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    await band.press({ key: 'menu' })
    expect(w.opened).toEqual(['clawd'])
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await shows(/^6\.700( monedas)?$/)
    await shows(/Ataque 9 \(tiene \d+\)/)
    // taller
    await bag.press({ key: 'ver-taller' })
    await bag.press({ key: 'juntar-epico' })
    await bag.press({ key: 'fabricar-espada-madera' })
    await bag.press({ key: 'fabricar-armadura-pez' })
    expect(w.game()).toMatchObject({ gear: { espada: 'madera', armadura: 'pez' }, items: { tronco: 15, caja0: 1 } })
    await bag.press({ key: 'cambiar-tronco-pez' })
    expect(w.game().items).toMatchObject({ tronco: 14, pez: 1 })
    // mochila
    await bag.press({ key: 'ver-mochila' })
    await bag.press({ key: 'abrir-caja0' })
    expect(w.game().items.caja0).toBe(undefined)
    await bag.press({ key: 'vender' })
    const coins = w.game().coins
    await bag.press({ key: 'vender-pez' })
    expect(w.game().coins).toBe(coins + 20)
    // tienda
    await bag.press({ key: 'ver-tienda' })
    await bag.press({ key: 'pocion' })
    await bag.press({ key: 'pocion-10' })
    await bag.press({ key: 'comprar-llave' })
    await bag.press({ key: 'comprar-caja0' })
    expect(w.game()).toMatchObject({ potions: 11, key: true })
    // jugar
    await bag.press({ key: 'ver-jugar' })
    await bag.press({ key: 'curar' })
    expect(w.game()).toMatchObject({ life: 120, potions: 10 })
    await shows(/Está listo para pelear/)
    await bag.press({ key: 'cazar' })
    await bag.press({ key: 'talar' })
    await bag.press({ key: 'diario' })
    await bag.press({ key: 'semanal' })
    expect(w.game().done).toMatchObject({ cazar: 1, talar: 1 })
    await shows(/^Descansa 5:00$/)
    await shows(/^En 23 h 50 min$/)
    await w.clock.advance(20_000)
    await bag.press({ key: 'entrar' })
    expect(w.game().fight).toMatchObject({ dungeon: 0, hp: 50 })
    expect(await run($, 'cazar')).toMatch(/está peleando con Dragón Abuelo/)
    await bag.press({ key: 'mordida' })
    await shows(/Peleando/)
    for (let i = 0; i < 40 && w.game().fight; i++) {
      await w.clock.advance(5000)
      if (w.game().fight) await bag.press({ key: 'mordida' })
    }
    expect(w.game().fight).toBe(null)
    await w.clock.advance(9000)
    await shows(w.game().area === 2 ? /Dragón Bisabuelo/ : /Dragón Abuelo/)
    await bag.unmount()
    await band.unmount()
  })

for (const part of [0, 1, 2])
  test(`los dragones, dibujados enteros: ${part + 1} de 3`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(1) })
    await boot($)
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
    const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
    for (let i = part; i < 9; i += 3) {
      const inside = enter({ ...ready(i), life: 5000, level: 900 }, NOW)!
      const d = DUNGEONS[i]!
      const check = async (kind: string) => {
        await w.clock.advance(300)
        const { source } = await clip(ui)
        const name = `${kind}_dragon${i + 1}`
        expect(source.length).toBeLessThan(131_072)
        expect([name, source.match(/<g visibility/g).length]).toEqual([name, GAME_SPRITES[name]!.deltas.length + 1])
        await w.clock.advance(9000)
      }
      w.store.set('aventura', { ...inside, fight: { ...inside.fight!, hp: 1e7, max: 1e7 } })
      await run($, 'calabozo')
      await bag.press({ key: d.moves.at(-1) === 'cura' || d.moves.at(-1) === 'esquiva' ? d.moves.at(-1)! : 'mordida' })
      await check(d.moves.at(-1) === 'cura' || d.moves.at(-1) === 'esquiva' ? 'Guard' : 'Fight')
      w.store.set('aventura', { ...inside, fight: { ...inside.fight!, hp: 1, second: true } })
      await run($, 'calabozo')
      await bag.press({ key: 'mordida' })
      expect(w.game().area).toBe(Math.min(10, i + 2))
      await check('Win')
    }
    await bag.unmount()
    await ui.unmount()
  })

test('entrenar pregunta en el panel y paga si acierta', async ($, on) => {
  const w = world(on, { game: at(2) })
  await boot($)
  const text = await run($, 'entrenar')
  expect(text).toMatch(/Se contesta desde el panel/)
  const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
  const options = (await bag.findAll({ type: 'Button' })).map((b: any) => b.key).filter((k: any) => /^opcion-/.test(k ?? ''))
  expect(options.length).toBeGreaterThan(1)
  await bag.press({ key: options[0] })
  expect(await bag.find({ type: 'Text', text: /^Entrenamiento$/ })).toBeUndefined()
  expect(await run($, 'entrenar')).toMatch(/Puede entrenar en/)
  expect(w.game().done.entrenar).toBe(1)
  await bag.unmount()
})

test('la partida vieja se conserva en la primera acción', async ($, on) => {
  const w = world(on, { game: { v: 1, coins: 60, xp: 30, items: { piedra: 10, hierro: 1 } } })
  await boot($)
  await run($, 'talar')
  expect(w.game()).toMatchObject({ v: 2, coins: 328, level: 1, xp: 0 })
  expect(w.store.get('partida')).toMatchObject({ v: 1, coins: 60 })
})

// --- de a dos ---
const DEFENDS: DuoMove[][] = [
  ['debilitar', 'proteger', 'reforzar', 'reforzar', 'proteger', 'proteger', 'proteger', 'proteger', 'invulnerable', 'curar', 'proteger', 'proteger', 'proteger', 'proteger', 'proteger'],
  ['debilitar', 'proteger', 'proteger', 'proteger', 'reforzar', 'reforzar', 'invulnerable', 'curar', 'proteger', 'proteger', 'proteger', 'proteger', 'proteger'],
]
const duel = (defends: DuoMove[], charges: number) => {
  let d = newDuo()
  for (let i = 0; !d.end; i++) {
    if (d.life.defiende > 0) d = pickDuo(d, 'defiende', defends[i] ?? 'proteger') ?? pickDuo(d, 'defiende', 'proteger')!
    d = pickDuo(d, 'ataca', i < charges ? 'cargar' : 'atacar')!
  }
  return d
}
test('el dragón de a dos: ganan los dos órdenes de la wiki, y no apurarse, pasarse o improvisar', async () => {
  for (const order of DEFENDS) expect(duel(order, 20).end).toBe('gana')
  expect(duel(DEFENDS[1]!, 19).end).toBe('pierde')
  expect(duel(DEFENDS[1]!, 21).end).toBe('pierde')
  expect(duel(['proteger'], 20).end).toBe('pierde')
  expect(duel(['debilitar', 'proteger'], 20).end).toBe('pierde')
  const one = pickDuo(newDuo(), 'ataca', 'cargar')!
  expect(one.round).toBe(1) // espera al otro
  expect(pickDuo(one, 'ataca', 'cargar')).toBe(null)
  expect(pickDuo(one, 'defiende', 'cargar')).toBe(null)
  expect(pickDuo(one, 'defiende', 'constructor' as never)).toBe(null)
})

const EXTREME = { level: 60, key: true, gear: { espada: 'extrema', armadura: 'extrema' } }
test('la pelea de a dos se cobra una sola vez, con espera', async () => {
  const g = at(10, { ...EXTREME, life: 200, coins: 5 })
  expect(duoReady(g, NOW)).toBe(true)
  for (const more of [{ key: false }, { area: 9 }, { gear: { espada: 'extrema', armadura: 'electronica' } }, { next: { calabozo: NOW + 1000 } }]) expect(duoReady({ ...g, ...more } as never, NOW)).toBe(false)
  const won = cashDuo(g, 7, true, NOW, () => 0)!
  expect(won.game).toMatchObject({ coins: 250_005, key: false, life: 200, duo: 7, area: 10, done: { calabozo10: 1 } })
  expect(cashDuo(won.game, 7, true, NOW)).toBe(null)
  expect(duoReady({ ...won.game, key: true }, NOW)).toBe(false)
  expect(cashDuo(g, 7, false, NOW)!.game).toMatchObject({ coins: 5, key: false, life: 1, done: {} })
  expect(asGame(JSON.parse(JSON.stringify(won.game)))).toEqual(won.game)
})

const fighter = (id: number): Member => ({ id, nick: id === 1 ? 'Vale' : 'Beto', attack: 9, defense: 14, life: 100, max: 100, gone: false })
/** Un servidor de mentira con un amigo, Beto, que juega solo. */
function server(on: any) {
  const s = { asked: [] as any[], up: true, gone: false, lost: false, refuse: '', duel: null as any, duels: [] as any[], gifts: [] as any[], group: null as any, state: null as Party | null, past: [] as any[], got: new Map<string, any>(), fight: null as any, duo: newDuo() as Duo, beto: { id: 2, nick: 'Beto', level: 70, area: 10, attack: 400, defense: 400, ready: true, doing: 'pescando', ago: 5000 } }
  on('http.fetch', async (_: any, e: any) => {
    if (!s.up) throw new Error('sin red')
    const body = JSON.parse(e.init?.body ?? e.body)
    s.asked.push(body)
    const say = (status: number, value: unknown) => ({ value: { status, ok: status === 200, headers: {}, text: JSON.stringify(value) } })
    if (body.op === 'entrar' && body.code !== 'CODIGO2345') return say(409, { error: 'Ese código no es de ningún grupo.' })
    if (s.gone) return say(409, { error: 'Ya no estás en el grupo.' })
    if (body.op === 'salir') return say(200, { left: true })
    if (body.op === 'duelo') s.duel = { id: 31, status: 'espera', mine: true, other: 2, weapons: [], picked: '', left: 600_000 }
    if (body.op === 'batirse') s.duel = { ...s.duel, status: 'pelea', weapons: ['daga', 'regla', 'iman'] }
    if (body.op === 'rechazar') s.duel = null
    if (body.op === 'arma') { s.duel = null; s.duels = [{ id: 31, other: 2, hit: 90, back: 40, weapon: body.weapon, against: 'iman', xp: 50, coins: 700 }] }
    if (body.op === 'regalar') {
      if (s.refuse) return say(409, { error: s.refuse })
      s.got.set(body.nonce, body)
      if (s.lost) throw new Error('se cortó antes de la respuesta')
    }
    if (body.op === 'juntar') s.group = { id: 7, status: 'espera', host: 1, dungeon: s.beto.area - 1, in: [1] }
    if (body.op === 'sumarse') s.group.in = [2, 1]
    if (body.op === 'dejar') s.group = null
    if (body.op === 'empezar') { s.group.status = 'pelea'; s.state = newParty(s.group.dungeon, [1, 2].map(fighter), 1_000) }
    if (body.op === 'golpe') {
      s.state = hitParty(s.state!, 1, body.step, body.move, () => 0.5) ?? s.state
      if (!s.state!.end) s.state = hitParty(s.state!, 2, s.state!.step, 'mordida', () => 0.5)!
      if (s.state!.end) { s.past = [{ id: 7, dungeon: s.group.dungeon, won: s.state!.end === 'gana', life: s.state!.members[0]!.life, text: s.state!.text }]; s.group = null }
    }
    if (body.op === 'retar') s.fight = { id: 5, status: 'espera', role: body.role, mine: true, other: 2 }
    if (body.op === 'aceptar') s.fight.status = 'pelea'
    if (body.op === 'irse') s.fight = null
    if (body.op === 'jugar') {
      if (s.duo.life.defiende > 0) s.duo = pickDuo(s.duo, 'defiende', DEFENDS[1]![s.duo.round - 1] ?? 'proteger')!
      s.duo = pickDuo(s.duo, 'ataca', body.move)!
      if (s.duo.end) s.fight.status = s.duo.end
    }
    return say(200, {
      ...(body.op === 'crear' || body.op === 'entrar' ? { secret: 'S'.repeat(40) } : {}),
      me: 1, nick: 'Vale', group: { name: 'Grupo de Vale', code: 'CODIGO2345' }, players: [{ id: 1, nick: 'Vale', level: 60, area: 10, ago: 0 }, s.beto],
      party: s.group?.in.includes(1) ? { ...s.group, ...(s.group.status === 'pelea' ? { ...s.state, left: 290_000 } : { members: s.group.in.map(fighter) }) } : null,
      lobbies: s.group && !s.group.in.includes(1) ? [{ ...s.group, members: s.group.in.map(fighter) }] : [], parties: s.past.filter(p => p.id > body.partied),
      duel: s.duel, duels: s.duels.filter(d => d.id > body.dueled), gifts: s.gifts.filter(g => g.id > body.gifted),
      ended: ['gana', 'pierde'].includes(s.fight?.status) ? { id: s.fight.id, won: s.fight.status === 'gana', other: 2, text: s.duo.text } : null,
      fight: s.fight && { ...s.fight, round: s.duo.round, charge: s.duo.charge, life: s.duo.life, text: s.duo.text, shielded: s.duo.shielded, picked: false, waiting: true },
    })
  })
  return s
}

test('sin grupo no se manda nada; crear, entrar, salir y sin red', async ($, on) => {
  const w = world(on)
  const s = server(on)
  await boot($)
  await w.clock.advance(30 * 60_000)
  expect(s.asked).toEqual([])
  const grupo = async (args = '') => (await $.command.run({ command: 'grupo', args } as never) as any).text as string
  expect(await grupo()).toMatch(/No estás en ningún grupo/)
  expect(await grupo('crear')).toMatch(/Falta tu apodo/)
  expect(await grupo('entrar MALO Vale')).toBe('Ese código no es de ningún grupo.')
  expect(await grupo('crear Vale')).toMatch(/código a tus amigos: CODIGO2345/)
  expect(await grupo('crear Otro')).toMatch(/Ya estás en un grupo/)
  expect(await grupo()).toBe('Grupo de Vale · código CODIGO2345\n1. Beto: área 10, nivel 70\n2. Vale: área 10, nivel 60')
  // lo que se manda es solo del juego
  expect(Object.keys(s.asked.at(-1).profile).sort()).toEqual(['area', 'attack', 'can', 'coins', 'defense', 'doing', 'enchant', 'gear', 'level', 'life', 'max', 'ready'])
  s.up = false
  expect(await grupo()).toMatch(/No pude conectarme/)
  expect(await run($, 'talar')).toMatch(/trajo/) // el juego propio sigue
  s.up = true
  expect(await grupo('salir')).toMatch(/Saliste/)
  const n = s.asked.length
  await w.clock.advance(30 * 60_000)
  expect(s.asked.length).toBe(n)
  expect(await grupo('entrar CODIGO2345 Vale')).toMatch(/Entraste a Grupo de Vale/)
  s.gone = true
  await w.clock.advance(11 * 60_000)
  expect(w.store.has('amigos')).toBe(false)
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`pelear de a dos desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(10, { ...EXTREME, life: 395 }) })
    const s = server(on)
    w.store.set('amigos', { secret: 'S'.repeat(40) })
    await boot($, surface)
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    await shows(/1\. Beto/)
    await shows(/Estás listo/)
    await bag.press({ key: 'retar-ataca-2' })
    await shows(/Esperando a Beto/)
    s.fight.status = 'pelea' // Beto acepta
    const quiet = s.asked.length
    await w.clock.advance(21_000)
    expect(s.asked.length > quiet).toBe(true)
    await shows(/Ronda 1/)
    for (let i = 0; i < 20; i++) await bag.press({ key: 'duo-cargar' })
    await shows(/Ronda 21/)
    await shows(/Espada en 100%/)
    await bag.press({ key: 'duo-atacar' })
    expect(w.game()).toMatchObject({ key: false, duo: 5, done: { calabozo10: 1 } })
    const { coins } = w.game()
    expect(coins >= 250_250).toBe(true)
    await w.clock.advance(60_000)
    expect(w.game().coins).toBe(coins) // no se cobra de nuevo
    await bag.unmount()
    await band.unmount()
  })

test('el dragón en grupo: vida, turnos, caídas, irse y cobrar', () => {
  const four = [1, 2, 3, 4].map(fighter)
  expect([2, 3, 4].map(n => newParty(0, four.slice(0, n), 0)).map(p => [p.max, p.until])).toEqual([[50, 300_000], [75, 450_000], [100, 600_000]]) // la wiki
  let p = newParty(0, four.slice(0, 3), 0)
  expect(hitParty(p, 2, 0, 'mordida')).toBe(null)
  expect(hitParty(p, 1, 1, 'mordida')).toBe(null)
  expect(hitParty(p, 1, 0, 'cura')).toBe(null)
  p = hitParty(p, 1, 0, 'mordida', () => 0.5)!
  expect([p.turn, p.step, p.hp, p.members[0]!.life]).toEqual([2, 1, 64, 77])
  p = leaveParty(p, 2)
  expect(p.turn).toBe(3)
  p = hitParty({ ...p, members: p.members.map(m => (m.id === 3 ? { ...m, life: 1 } : m)) }, 3, p.step, 'mordida', () => 0.5)!
  expect([p.turn, p.end]).toEqual([1, '']) // el 3 cayó y el 2 se fue: vuelve el 1
  const won = hitParty({ ...p, hp: 1 }, 1, p.step, 'mordida', () => 0.5)!
  expect([won.end, partyWon(won, 1), partyWon(won, 2), partyWon(won, 3)]).toEqual(['gana', true, false, true])
  expect(leaveParty(p, 1).end).toBe('pierde')
  const g = at(1, { key: true, life: 80 })
  const paid = cashParty(g, { id: 4, dungeon: 0, won: true, life: 0, text: '' }, NOW, () => 0)!
  expect(paid.game).toMatchObject({ area: 2, here: 2, key: false, life: 1, party: 4, coins: g.coins + 10_000, done: { calabozo1: 1 } })
  expect(cashParty(paid.game, { id: 4, dungeon: 0, won: true, life: 9, text: '' }, NOW)).toBe(null)
  expect(waitOf(paid.game, 'calabozo', NOW)).toBe(WAITS.calabozo)
  expect(cashParty(g, { id: 4, dungeon: 0, won: false, life: 50, text: '' }, NOW)!.game).toMatchObject({ area: 1, key: false, life: 1 })
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`el dragón en grupo desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(1, { key: true, level: 5 }) })
    const s = server(on)
    s.beto = { ...s.beto, area: 1, ready: false }
    w.store.set('amigos', { secret: 'S'.repeat(40) })
    await boot($, surface)
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    await bag.press({ key: 'ver-jugar' })
    await bag.press({ key: 'juntar' })
    await shows(/Esperando que se sume alguien del área 1/)
    expect((await bag.findAll({ type: 'Button' })).some((b: any) => b.key === 'empezar' || b.key === 'entrar')).toBe(false)
    s.group.in = [1, 2] // Beto se suma
    await w.clock.advance(6000)
    await shows(/^Beto$/)
    await bag.press({ key: 'empezar' })
    await shows(/Te toca: elegí un golpe/)
    await shows(/Pelea en grupo/)
    for (let i = 0; i < 9 && !s.past.length; i++) await bag.press({ key: 'grupo-mordida' })
    expect(w.game()).toMatchObject({ area: 2, key: false, party: 7, done: { calabozo1: 1 } })
    const { coins } = w.game()
    await w.clock.advance(130_000)
    expect(w.game().coins).toBe(coins)
    await shows(/Dragón Bisabuelo/)
    await bag.unmount()
  })

test('una animación de una vez termina en un solo cuadro, sin otro encima', async ($, on) => {
  const w = world(on, { game: at(1) })
  await boot($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await run($, 'talar')
  await w.clock.advance(300)
  const { source } = await clip(band)
  const plays = source.match(/<animate [^>]*>/g)
  expect(plays.length).toBeGreaterThan(10)
  for (const play of plays) expect(play).toMatch(/repeatCount="1" fill="freeze"/)
  await band.unmount()
})

test('un amigo que arma grupo avisa, y se puede sumar y salir', async ($, on) => {
  const w = world(on, { game: at(1, { key: true }) })
  const s = server(on)
  s.beto = { ...s.beto, area: 1, ready: false }
  s.group = { id: 7, status: 'espera', host: 2, dungeon: 0, in: [2] }
  w.store.set('amigos', { secret: 'S'.repeat(40) })
  await boot($)
  await w.clock.advance(100)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'sumarse-7' })
  expect(await bag.find({ type: 'Text', text: /Empieza cuando Beto quiera/ })).toBeDefined()
  await bag.press({ key: 'dejar' })
  expect(await bag.find({ type: 'Text', text: /Empieza cuando/ })).toBeUndefined()
  await bag.unmount()
  await band.unmount()
})

test('una invitación avisa, y una pelea quieta deja de preguntar seguido', async ($, on) => {
  const w = world(on, { game: at(10, { ...EXTREME }) })
  const s = server(on)
  w.store.set('amigos', { secret: 'S'.repeat(40) })
  s.fight = { id: 9, status: 'espera', role: 'defiende', mine: false, other: 2 }
  await boot($)
  await w.clock.advance(100)
  const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'ver-amigos' })
  expect(await bag.find({ type: 'Text', text: /Beto te invita/ })).toBeDefined()
  await bag.press({ key: 'aceptar' })
  expect(await bag.find({ type: 'Text', text: /Vida de Beto|Ronda 1/ })).toBeDefined()
  await bag.press({ key: 'ver-tienda' })
  const n = s.asked.length
  await w.clock.advance(60_000)
  expect(s.asked.length - n > 15 && s.asked.length - n < 25).toBe(true)
  await w.clock.advance(10 * 60_000)
  const m = s.asked.length
  await w.clock.advance(30 * 60_000)
  expect(s.asked.length - m <= 16).toBe(true) // cada 2 minutos
  await bag.unmount()
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`duelo desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(3, { coins: 100 }) })
    const s = server(on)
    w.store.set('amigos', { secret: 'S'.repeat(40) })
    await boot($, surface)
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    // con la pestaña abierta, un desafío ajeno llega en 20 segundos
    s.duel = { id: 30, status: 'espera', mine: false, other: 2, weapons: [], picked: '', left: 600_000 }
    await w.clock.advance(21_000)
    await shows(/Beto te desafía/)
    await bag.press({ key: 'rechazar' })
    await bag.press({ key: 'duelo-2' })
    await shows(/Esperando que Beto acepte/)
    s.duel = { ...s.duel, status: 'pelea', weapons: ['daga', 'regla', 'iman'] }
    await w.clock.advance(21_000)
    await shows(/Duelo con Beto/)
    await shows(/Usa tu nivel/)
    await bag.press({ key: 'arma-regla' })
    expect(s.asked.find(b => b.op === 'arma')).toMatchObject({ duel: 31, weapon: 'regla' })
    expect(w.game()).toMatchObject({ coins: 800, dueled: 31, done: { duelo: 1, dueloGanado: 1 } })
    s.duels = [{ ...s.duels[0] }] // llega de nuevo
    await w.clock.advance(60_000)
    expect(w.game().coins).toBe(800)
    await bag.unmount()
  })

test('regalos: salen una sola vez aunque se corte, vuelven si no se puede, y se reciben una vez', async ($, on) => {
  const w = world(on, { game: at(3, { coins: 5000, items: { tronco: 10 } }) })
  const s = server(on)
  w.store.set('amigos', { secret: 'S'.repeat(40) })
  await boot($)
  await w.clock.advance(100)
  const regalar = async (args: string) => (await $.command.run({ command: 'regalar', args } as never) as any).text as string
  expect(await regalar('Beto')).toMatch(/Se escribe así/)
  expect(await regalar('Nadie 5')).toMatch(/No hay nadie con ese apodo/)
  expect(await regalar('beto 9.000')).toMatch(/No tenés eso/)
  expect(await regalar('beto 1.000')).toBe('Le regalaste 1.000 monedas a Beto.')
  expect(w.game()).toMatchObject({ coins: 4000, outbox: null, done: { regalo: 1 } })
  // llegó, pero la respuesta se perdió: se reenvía con el mismo número
  s.lost = true
  expect(await regalar('Beto 500')).toMatch(/No hay conexión/)
  expect(w.game()).toMatchObject({ coins: 3500, outbox: { n: 500 } })
  expect(await regalar('Beto 100')).toMatch(/regalo anterior|No hay conexión/)
  s.lost = false
  await w.clock.advance(11 * 60_000)
  expect(w.game()).toMatchObject({ coins: 3500, outbox: null })
  expect(s.got.size).toBe(2)
  // el servidor dice que no: vuelve a la mochila
  s.refuse = 'Beto hoy puede recibir hasta 0 monedas más.'
  expect(await regalar('Beto 500')).toMatch(/puede recibir hasta 0/)
  expect(w.game()).toMatchObject({ coins: 3500, outbox: null })
  s.refuse = ''
  s.gifts = [{ id: 4, giver: 2, what: 'monedas', n: 250 }, { id: 5, giver: 2, what: 'tronco', n: 3 }, { id: 6, giver: 2, what: 'constructor', n: 3 }]
  await w.clock.advance(11 * 60_000)
  expect(w.game()).toMatchObject({ coins: 3750, gifted: 6, items: { tronco: 13 } })
  await w.clock.advance(30 * 60_000)
  expect(w.game().coins).toBe(3750)
  // un objeto, desde el menú
  const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'ver-amigos' })
  await bag.press({ key: 'regalar-2' })
  await bag.press({ key: 'dar-tronco' })
  expect(w.game().items.tronco).toBe(12)
  await bag.unmount()
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`el nombre se cambia desde el menú y encabeza los avisos: ${surface}`, async ($, on) => {
    const w = world(on, { game: at(1, { ...EXTREME, level: 2, xp: 499, life: 100 }) })
    await boot($, surface)
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    await bag.press({ key: 'nombre' })
    await bag.input({ key: 'nombre-nuevo', text: '  Bruno ' })
    expect(await bag.find({ type: 'Text', text: /^Bruno$/ })).toBeDefined()
    expect(await band.find({ type: 'Text', text: /^Bruno$/ })).toBeDefined()
    await run($, 'cazar')
    await w.clock.advance(10_000)
    expect(w.game().level).toBe(3)
    if (surface === 'terminal') expect(w.toasts.filter(t => t.text === 'Bruno llegó a nivel 3')[0]!.options.place).toBe('bar')
    else expect(w.toasts).toEqual([])
    await bag.unmount()
    await band.unmount()
  })

test('el aviso se ve en la línea de Clawd y se va solo', async ($, on) => {
  const w = world(on, { game: at(3) })
  const s = server(on)
  w.store.set('amigos', { secret: 'S'.repeat(40) })
  await boot($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await w.clock.advance(100)
  s.gifts = [{ id: 4, giver: 2, what: 'monedas', n: 250 }]
  await w.clock.advance(120_500)
  expect(await band.find({ type: 'Text', text: /^Beto te regaló 250 monedas\.$/ })).toBeDefined()
  await w.clock.advance(8000)
  expect(await band.find({ type: 'Text', text: /Beto te regaló/ })).toBeUndefined()
  expect(w.toasts).toEqual([])
  await band.unmount()
})

test('/nombre', async ($, on) => {
  world(on)
  await boot($)
  const nombre = async (args: string) => (await $.command.run({ command: 'nombre', args } as never) as any).text
  expect(await nombre('')).toBe('Se llama Clawd. Para cambiarlo: /nombre Bruno')
  expect(await nombre('<b>Bruno</b>')).toBe('Ahora se llama bBruno/b.')
  expect(await nombre('Bruno')).toBe('Ahora se llama Bruno.')
})

test('lo que se anuncia de cada salida es lo que pasa', () => {
  for (const area of [1, 3, 7]) for (const kind of ['cazar', 'aventura'] as const) {
    const g = at(area, { level: 3, life: 100_000, gear: { espada: 'madera', armadura: 'pez' } })
    const { lost, coins } = tripRange(g, kind)
    for (let i = 0; i < 300; i++) {
      const out = trip(g, kind, NOW)
      expect(out.lost >= lost[0] && out.lost <= lost[1] && out.coins >= coins[0] && out.coins <= coins[1]).toBe(true)
    }
  }
  const mine = at(1, { level: 3, gear: { espada: '', armadura: '' } })
  expect([tripRange(mine, 'cazar').lost, tripRange(mine, 'aventura').lost]).toEqual([[12, 22], [51, 61]])
})

test('para el dragón solo hace falta la llave', () => {
  expect(enter(at(1, { level: 1, key: true }), NOW)).toMatchObject({ key: false, fight: { dungeon: 0 } })
  expect(enter(at(1, { level: 90, key: false }), NOW)).toBe(null)
})

test('duelos: las armas y el golpe', () => {
  for (let i = 0; i < 50; i++) expect(new Set(drawWeapons()).size).toBe(3)
  expect(duelHit(undefined, { level: 90 })).toBe(1)
  expect(duelHit('iman', { enchant: 0 })).toBe(1)
  expect(duelHit('daga', { attack: 450 }, () => 0.5)).toBe(100)
  expect([duelHit('daga', { attack: 450 }, () => 0), duelHit('daga', { attack: 450 }, () => 1)]).toEqual([75, 125])
  expect(duelPrize(10, () => 0.5)).toEqual({ xp: 790, coins: 2125 })
})

const SONG = 'firefox.1\tPaused\t\tUn video\nspotify\tPlaying\tNicky Jam\tEl Perdón (with Enrique Iglesias)\n'

test('la canción: elige lo que suena, limpia el título y se acorta', async () => {
  const song = parseSong(SONG)!
  expect(song).toEqual({ player: 'spotify', title: 'El Perdón (with Enrique Iglesias)', artist: 'Nicky Jam', playing: true })
  expect(songLine(song, 160)).toBe('♪ El Perdón · Nicky Jam')
  expect(songLine(song, 80)).toBe('♪ El Perdón')
  expect(songLine({ ...song, title: 'x'.repeat(90), artist: '' }, 160)).toBe(`♪ ${'x'.repeat(27)}…`)
  expect(parseSong('')).toBe(null)
  expect(parseSong('spotify\tStopped\ta\tb')).toBe(null)
  expect(parseSong('firefox.1\tPaused\t\tUn video')!.playing).toBe(false)
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`la línea muestra la canción y el panel la controla: ${surface}`, async ($, on) => {
    const w = world(on, { song: SONG })
    await boot($, surface)
    const ui = await $.ui.mount({ ...BAND, surface } as never) as any
    const line = async () => (await ui.findAll({ type: 'Text' })).map((t: any) => t.text).find((t: string) => /^Clawd.*·/.test(t))
    await w.clock.advance(1000)
    const wide = surface === 'terminal' || surface === 'desktop'
    if (wide) expect(await line()).toBe('Clawd Nivel 1 · ♪ El Perdón · Nicky Jam')
    else expect(await line()).toBe('Clawd · ♪ El Perdón')
    await $.prompt.submit({ text: 'hi' } as never)
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    await bag.press({ key: 'ver-mochila' })
    expect(await bag.find({ type: 'Text', text: /Nicky/ })).toBeUndefined() // la música se ve en la línea, sin botones
    w.player.song = ''
    await w.clock.advance(4000)
    expect(await line()).not.toMatch(/♪/)
    expect(await bag.find({ type: 'Text', text: /Nicky/ })).toBeUndefined()
    await bag.unmount()
    await ui.unmount()
  })

test('mientras Claude trabaja se ven la canción y la tarea', async ($, on) => {
  const w = world(on, { song: SONG })
  await boot($)
  await $.tool.call({ tool: 'Edit', file_path: '/work/a.ts' } as never)
  const ui = await $.ui.mount({ ...BAND, props: { ...props, isWorking: true }, surface: 'desktop' } as never) as any
  await w.clock.advance(1000)
  expect(await ui.find({ type: 'Text', text: /♪ El Perdón · Nicky Jam · \S/ })).toBeDefined()
  await ui.unmount()
})

test("/musica dice qué suena", async ($, on) => {
  const w = world(on, { song: SONG })
  await boot($)
  expect(await run($, 'musica')).toBe('Sonando: El Perdón (with Enrique Iglesias), de Nicky Jam.')
})

test('sin playerctl, Clawd sigue igual', async ($, on) => {
  world(on, { song: null })
  await boot($)
  expect(await run($, 'musica')).toMatch(/No encuentro/)
})

test('con música baila sin dormirse, y para cuando se corta', { timeoutMs: 20_000 }, async ($, on) => {
  const w = world(on, { song: SONG })
  await boot($, 'terminal')
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' } as never) as any
  const dances = ['Hula', 'DancingHappy', 'BreakDancing']
  const share = () => w.sprites.filter(s => dances.includes(s)).length / w.sprites.length
  await w.clock.advance(5000)
  w.sprites.length = 0
  // cuatro minutos: sin música, a los tres ya estaría durmiendo
  await w.clock.advance(4 * 60_000)
  expect(w.sprites.length).toBeGreaterThan(500)
  expect(share()).toBeGreaterThan(0.7)
  expect(new Set(w.sprites.filter(s => dances.includes(s))).size).toBe(3)
  expect(w.sprites).not.toContain('Meditating')
  w.player.song = SONG.replace('Playing', 'Paused')
  await w.clock.advance(5000)
  w.sprites.length = 0
  await w.clock.advance(60_000)
  expect(share() < 0.7).toBe(true)
  await ui.unmount()
})

