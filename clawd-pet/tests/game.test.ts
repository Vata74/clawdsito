import { expect, mock, test } from 'claude-code/testing'

import { asGame, coinsOf, collect, costOf, drink, JOB_MS, JOB_NAMES, JOBS, jobWait, levelOf, newGame, nextRank, priceOf, rankOf, sell, upgrade, work } from '../hooks/game'
import { parseSong, songLine } from '../hooks/music'

import { attackOf, BOSS_MS, defenseOf, fightTurn, heal, hunt, HUNT_MS, lifeOf, maxLife, RETRY_MS, startFight, ZONES } from '../hooks/battle'
import { GAME_SPRITES } from '../hooks/game-sprites'

const NOW = 1_700_000_000_000
const props = { hasSurvey: false, isWorking: false, maxRows: 20, bodyColumns: 160, scroll: { offset: 0, bodyRows: 20 }, view: {} }
const BAND = { plugin: 'clawd-pet', component: 'AbovePrompt', props } as const
const BAG = { plugin: 'clawd-pet', component: 'Pane', requestId: 'clawd-mochila', props: { title: 'Mochila', isFocused: false, bodyColumns: 40, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

function world(on: any, opts: { game?: unknown; full?: boolean; song?: string | null } = {}) {
  const clock = mock.clock(on, { now: NOW })
  const store = new Map<string, unknown>(opts.game ? [['game', opts.game]] : [])
  const opened: string[] = []
  const ran: string[] = []
  const sprites: string[] = [] // la animación de cada cuadro que pintó la terminal
  const player = { song: opts.song ?? '' }
  on('store.get', async (_: any, e: any) => ({ value: store.get(e.key) }))
  on('store.keys', async () => ({ value: [...store.keys()] }))
  on('store.delete', async (_: any, e: any) => ({ value: store.delete(e.key) }))
  on('store.set', async (_: any, e: any) => {
    if (opts.full && e.key === 'partida') throw new Error('store full')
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
  on('ui.toast', async () => ({ value: undefined }))
  on('ui.open', async (_: any, e: any) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  on('prompt.submit', async () => ({ text: 'hi' }))
  on('tool.call', async () => ({ result: 'ok', text: 'ok' }))
  on('turn.complete', async () => ({ text: '' }))
  return { clock, store, opened, ran, player, sprites, game: () => asGame(store.get('partida') ?? store.get('game')) }
}
const boot = ($: any, surface = 'desktop') => $.session.start({ surface, isInteractive: true, cwd: '/work' })
const run = async ($: any, command: string) => (await $.command.run({ command, args: '' })).text as string
const clip = async (ui: any) => (await ui.findAll({ type: 'Svg' })).map((s: any) => s.props).find((p: any) => /^Clawd: /.test(p.alt))

test('minando siempre sale piedra y nada fuera de rango', async () => {
  const best = new Set<string>()
  for (let i = 0; i < 4000; i++) {
    const haul = work('minar')
    best.add(haul.best)
    expect(haul.items.piedra! >= 2 && haul.items.piedra! <= 5).toBe(true)
    expect(haul.coins >= 10 && haul.coins <= 25 && haul.xp >= 8 && haul.xp <= 12).toBe(true)
    expect(haul.items[haul.best]).toBeGreaterThan(0)
  }
  expect([...best].sort()).toEqual(['carbon', 'gema', 'hierro', 'oro', 'piedra'])
})

test('minar suma, y la espera termina a los cinco minutos', async () => {
  const haul = work('minar', 0, () => 0)
  const once = collect(newGame(), NOW, haul)
  const twice = collect(once, NOW + JOB_MS, haul)
  expect(once.items).toEqual({ piedra: 2, carbon: 1, hierro: 1, oro: 1, gema: 1 })
  expect(twice.items.piedra).toBe(4)
  expect(jobWait(once, NOW)).toBe(JOB_MS)
  expect(jobWait(once, NOW + JOB_MS)).toBe(0)
  // con el reloj atrasado un día, la espera sigue siendo de cinco minutos
  expect(jobWait(once, NOW - 86_400_000)).toBe(JOB_MS)
})

test('el nivel y una partida dañada', async () => {
  expect(levelOf(0)).toEqual({ level: 1, into: 0, need: 50 })
  expect(levelOf(50)).toEqual({ level: 2, into: 0, need: 75 })
  expect(levelOf(124).level).toBe(2)
  expect(levelOf(125).level).toBe(3)
  expect(asGame(null)).toEqual(newGame())
  expect(asGame({ coins: 7, xp: 'x', items: { oro: 2, gema: -1 } })).toEqual({ ...newGame(), coins: 7, items: { oro: 2 } })
})

test('/minar guarda, anima entero aunque Claude trabaje, y muestra lo encontrado', async ($, on) => {
  const w = world(on)
  await boot($)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never)
  expect(await run($, 'minar')).toMatch(/^Clawd trajo .*piedra\. \+\d+ monedas/)
  expect(w.game().done.minar).toBe(1)
  await w.clock.advance(300)
  const mining = await clip(ui)
  // el escritorio recibe los 38 cuadros, sin saltear ninguno por tamaño
  expect(mining.source.match(/<g visibility/g).length).toBe(38)
  expect(mining.source.length).toBeLessThan(131_072)
  await $.prompt.submit({ text: 'hi' } as never)
  await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
  await w.clock.advance(500)
  expect((await clip(ui)).source).toBe(mining.source)
  await w.clock.advance(2800)
  expect((await clip(ui)).source.match(/<g visibility/g).length).toBe(16)
  await w.clock.advance(1500)
  expect((await ui.find({ type: 'Text', text: /\+.*piedra/ }))).toBeDefined()
  await ui.unmount()
})

test('descansa cinco minutos, y si no se puede guardar no regala nada', async ($, on) => {
  const w = world(on)
  await boot($)
  await run($, 'minar')
  const before = w.game()
  expect(await run($, 'minar')).toMatch(/descansando.*5:00/)
  expect(w.game()).toEqual(before)
  await w.clock.advance(JOB_MS)
  expect(await run($, 'minar')).toMatch(/trajo/)
  expect(w.game().done.minar).toBe(2)
})

test('sin lugar para guardar, avisa', async ($, on) => {
  world(on, { full: true })
  await boot($)
  expect(await run($, 'minar')).toMatch(/No pude guardar/)
})

test('cada respuesta de Claude suma experiencia', async ($, on) => {
  const w = world(on, { game: { ...newGame(), xp: 10 } })
  await boot($)
  await $.turn.complete({ answer: 'listo', reason: 'answer' } as never)
  expect(w.game().xp).toBe(12)
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`el botón abre la mochila y desde ahí se mina: ${surface}`, async ($, on) => {
    const w = world(on, { game: { ...newGame(), coins: 42, items: { hierro: 3, gema: 1 } } })
    await boot($, surface)
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    await band.press({ key: 'mochila' })
    expect(w.opened).toEqual(['clawd-mochila'])
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    expect(await bag.find({ type: 'Text', text: /42 monedas/ })).toBeDefined()
    expect(await bag.find({ type: 'Text', text: /^Hierro$/ })).toBeDefined()
    expect(await bag.find({ type: 'Text', text: /^Oro$/ })).toBeUndefined()
    await bag.press({ key: 'minar' })
    expect(w.game().done.minar).toBe(1)
    expect(await bag.find({ type: 'Text', text: /vuelve a trabajar en 5:00/ })).toBeDefined()
    await w.clock.advance(61_000)
    expect(await bag.find({ type: 'Text', text: /vuelve a trabajar en (4:0|3:5)/ })).toBeDefined()
    await bag.unmount()
    await band.unmount()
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

test('los rangos dan más monedas', async () => {
  expect(rankOf(1)).toEqual({ level: 1, name: 'Novato', bonus: 0 })
  expect(rankOf(9).name).toBe('Aprendiz')
  expect(rankOf(400).name).toBe('Mítico')
  expect(nextRank(1)!.name).toBe('Aprendiz')
  expect(nextRank(100)).toBe(null)
  const haul = { ...work('minar', 0, () => 0), coins: 20 }
  expect(coinsOf(newGame(), haul)).toBe(20)
  expect(coinsOf({ ...newGame(), xp: 350 }, haul)).toBe(22) // nivel 5
  expect(collect({ ...newGame(), xp: 350 }, NOW, haul).coins).toBe(22)
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`la línea muestra la canción y el panel la controla: ${surface}`, async ($, on) => {
    const w = world(on, { song: SONG })
    await boot($, surface)
    const ui = await $.ui.mount({ ...BAND, surface } as never) as any
    const line = async () => (await ui.findAll({ type: 'Text' })).map((t: any) => t.text).find((t: string) => /^Clawd.*·/.test(t))
    await w.clock.advance(1000)
    const wide = surface === 'terminal' || surface === 'desktop'
    if (wide) expect(await line()).toBe('Clawd Nv.1 · ♪ El Perdón · Nicky Jam')
    else expect(await line()).toBe('Clawd · ♪ El Perdón')
    await $.prompt.submit({ text: 'hi' } as never)
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    await bag.press({ key: 'siguiente' })
    expect(w.ran).toContain('-p spotify next')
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

test('/musica, y sin playerctl no pasa nada', async ($, on) => {
  const w = world(on, { song: SONG })
  await boot($)
  expect(await run($, 'musica')).toBe('Sonando: El Perdón (with Enrique Iglesias), de Nicky Jam.')
  expect((await $.command.run({ command: 'musica', args: 'pausa' } as never) as any).text).toBe('Listo.')
  expect(w.ran).toContain('-p spotify play-pause')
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

test('los tres trabajos dan lo suyo, y la herramienta ayuda', async () => {
  for (const job of JOB_NAMES) {
    const kinds: readonly string[] = JOBS[job].items
    const rare = (tier: number) => {
      let n = 0
      for (let i = 0; i < 6000; i++) {
        const haul = work(job, tier)
        expect(Object.keys(haul.items).every(item => kinds.includes(item))).toBe(true)
        if (haul.items[kinds[2] as never]) n++
        const common = haul.items[kinds[0] as never] as number
        if (common < 2 + tier || common > 5 + tier) throw new Error(`${common}`)
      }
      return n / 6000
    }
    expect(Math.abs(rare(0) - 0.22)).toBeLessThan(0.04)
    expect(Math.abs(rare(3) - 0.385)).toBeLessThan(0.04)
  }
})

test('pasa lo guardado por la versión que solo minaba, y no pierde lo que no conoce', async () => {
  const old = { v: 1, coins: 9, xp: 30, mined: 4, mineAt: NOW, items: { piedra: 3 } }
  expect(asGame(old)).toEqual({ ...newGame(), coins: 9, xp: 30, jobAt: NOW, done: { minar: 4, talar: 0, pescar: 0 }, items: { piedra: 3 } })
  expect(asGame(asGame(old))).toEqual(asGame(old))
  expect(asGame({ ...old, casa: 1, items: { cosa: 2 } })).toMatchObject({ casa: 1, items: { cosa: 2 } })
})

test('mejorar cobra justo, y no se puede sin tener todo', async () => {
  const rich = { ...newGame(), coins: 2000, items: { piedra: 15, madera: 10, sardina: 6, hierro: 4, miel: 4, pulpo: 4, oro: 2, ambar: 2, dorado: 2, perla: 1 } }
  const one = upgrade(rich, 'cana')!
  expect(one.coins).toBe(1900)
  expect(one.tools).toEqual({ pico: 0, hacha: 0, cana: 1 })
  expect(one.items.piedra).toBeUndefined()
  expect(one.items.sardina).toBe(1)
  const three = upgrade(upgrade(one, 'cana')!, 'cana')!
  expect(three).toMatchObject({ coins: 0, tools: { cana: 3 }, items: { sardina: 1 } })
  expect(costOf(three, 'cana')).toBe(null)
  expect(upgrade(three, 'cana')).toBe(null)
  expect(upgrade({ ...rich, coins: 99 }, 'pico')).toBe(null)
  expect(upgrade({ ...rich, items: { ...rich.items, sardina: 4 } }, 'pico')).toBe(null)
})

test('vender y el café', async () => {
  const g = { ...newGame(), coins: 60, jobAt: NOW + 1000, items: { gema: 2 } }
  expect(priceOf('gema')).toBe(100)
  expect(sell(g, 'gema', 1)).toMatchObject({ coins: 160, items: { gema: 1 } })
  expect(sell(g, 'gema', 99)).toEqual({ ...g, coins: 260, items: {} })
  expect(sell(g, 'oro', 1)).toBe(null)
  expect(jobWait(drink(g, NOW)!, NOW)).toBe(0)
  expect(drink(g, NOW + 5000)).toBe(null) // ya descansó
  expect(drink({ ...g, coins: 59 }, NOW)).toBe(null)
})

for (const [job, sprite] of [['talar', 'Chopping'], ['pescar', 'Fishing']] as const)
  test(`/${job} anima entero y comparte la espera`, async ($, on) => {
    const w = world(on)
    await boot($)
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never)
    expect(await run($, job)).toMatch(/^Clawd trajo .*(madera|sardina)\. /)
    expect(w.game().done[job]).toBe(1)
    await w.clock.advance(300)
    const art = await clip(ui)
    expect(art.source.match(/<g visibility/g).length).toBe(38)
    expect(art.source.length).toBeLessThan(131_072)
    expect(await run($, 'minar')).toMatch(/descansando/)
    await ui.unmount()
    await boot($, 'terminal')
    const term = await $.ui.mount({ ...BAND, surface: 'terminal' } as never)
    await w.clock.advance(JOB_MS)
    w.sprites.length = 0
    await run($, job)
    await w.clock.advance(4600)
    expect(w.sprites).toContain(sprite)
    expect(w.sprites.some(s => /^Loot_/.test(s))).toBe(true)
    await term.unmount()
  })

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`la tienda vende, mejora y compra: ${surface}`, async ($, on) => {
    const w = world(on, { game: { ...newGame(), coins: 90, items: { piedra: 16, madera: 10, sardina: 5, carbon: 5 } } })
    await boot($, surface)
    expect(await run($, 'tienda')).toMatch(/90 monedas/)
    expect(w.opened).toEqual(['clawd-mochila'])
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    const says = async (text: RegExp) => !!(await bag.find({ type: 'Text', text }))
    expect(await says(/Falta: 10 monedas/)).toBe(true)
    await bag.press({ key: 'vender-todo-carbon' })
    expect(w.game()).toMatchObject({ coins: 105, items: { piedra: 16 } })
    expect(w.game().items.carbon).toBeUndefined()
    await bag.press({ key: 'mejorar-pico' })
    expect(w.game()).toMatchObject({ coins: 5, tools: { pico: 1 }, items: { piedra: 1 } })
    expect(await says(/Pico de hierro/)).toBe(true)
    expect(await says(/No está cansado/)).toBe(true)
    await bag.press({ key: 'vender-piedra' })
    expect(w.game().coins).toBe(6)
    expect(await says(/No hay nada para vender/)).toBe(true)
    await bag.press({ key: 'ver-mochila' })
    await bag.press({ key: 'talar' })
    expect(w.game().done.talar).toBe(1)
    expect(await says(/vuelve a trabajar en 5:00/)).toBe(true)
    await bag.unmount()
  })

test('comida y café se cobran una vez, y solo si sirven', async ($, on) => {
  const w = world(on, { game: { ...newGame(), coins: 500, jobAt: NOW + JOB_MS } })
  await boot($)
  await run($, 'tienda')
  const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'cafe' })
  expect(w.game()).toMatchObject({ coins: 440, jobAt: 0 })
  expect(await bag.find({ type: 'Text', text: /No está cansado/ })).toBeDefined()
  await bag.press({ key: 'comida' })
  expect(w.game().coins).toBe(425)
  expect(await bag.find({ type: 'Text', text: /Está lleno/ })).toBeDefined()
  await bag.unmount()
})

/** Una partida con ese nivel y ese equipo. */
const hero = (level: number, tier: number, more = {}) => {
  let xp = 0
  while (levelOf(xp).level < level) xp += levelOf(xp).need - levelOf(xp).into
  return { ...newGame(), xp, gear: { espada: tier, armadura: tier }, open: 2, zone: 0, ...more }
}

test('la vida baja cazando, vuelve sola y nunca se pierde nada', async () => {
  let g = newGame()
  expect(lifeOf(g, NOW)).toBe(100)
  const trip = hunt(g, NOW, () => 0.5)
  expect(trip.fell).toBe(false)
  expect(lifeOf(trip.game, NOW)).toBe(100 - trip.lost)
  expect(lifeOf(trip.game, NOW + 3 * 60_000)).toBe(100 - trip.lost + 6)
  expect(lifeOf(trip.game, NOW + 9 * 3_600_000)).toBe(100)
  expect(trip.game.huntAt).toBe(NOW + HUNT_MS)
  // hasta caer: vuelve con un cuarto, y con las mismas monedas y experiencia
  g = { ...newGame(), hurt: 95, hurtAt: NOW, coins: 50, xp: 20, items: { gema: 1 } }
  const fall = hunt(g, NOW, () => 0.5)
  expect(fall.fell).toBe(true)
  expect(fall.game).toMatchObject({ coins: 50, xp: 20, items: { gema: 1 } })
  expect(lifeOf(fall.game, NOW)).toBe(25)
})

test('curarse', async () => {
  const g = { ...newGame(), hurt: 60, hurtAt: NOW, potions: 1, items: { manzana: 1 } }
  const potion = heal(g, NOW, 'pocion')!
  expect(lifeOf(potion, NOW)).toBe(90)
  expect(potion.potions).toBe(0)
  expect(heal(potion, NOW, 'pocion')).toBe(null)
  const apple = heal(potion, NOW, 'manzana')!
  expect(lifeOf(apple, NOW)).toBe(100)
  expect(apple.items).toEqual({})
  expect(heal({ ...apple, potions: 3 }, NOW, 'pocion')).toBe(null) // sano no gasta
})

test('la pelea: turnos, premio, derrota y huida', async () => {
  const strong = startFight(hero(20, 3, { potions: 1, open: 0 }), NOW)!
  expect(strong.bossAt).toBe(NOW + BOSS_MS)
  expect(startFight(strong, NOW)).toBe(null)
  const guard = fightTurn(strong, 'defensa', NOW, () => 0.5)!
  expect(guard.game.fight).toMatchObject({ hp: 120, charged: true })
  const hit = fightTurn(guard.game, 'golpe', NOW, () => 0.5)!
  expect(hit.end).toBe(attackOf(strong) * 1.5 >= 120 ? 'gana' : 'sigue')
  const won = hit.end === 'gana' ? hit : fightTurn(hit.game, 'golpe', NOW, () => 0.5)!
  expect(won.end).toBe('gana')
  expect(won.game).toMatchObject({ fight: null, open: 1, beaten: { rey: 1 }, items: { gel: 3 }, bossAt: NOW + BOSS_MS })
  expect(won.game.xp).toBe(strong.xp + 60)
  const weak = startFight({ ...newGame(), hurt: 95, hurtAt: NOW, coins: 7 }, NOW)!
  const lost = fightTurn(weak, 'golpe', NOW, () => 0.5)!
  expect(lost.end).toBe('pierde')
  expect(lost.game).toMatchObject({ fight: null, coins: 7, open: 0, bossAt: NOW + RETRY_MS })
  expect(fightTurn(weak, 'huir', NOW)!.game).toMatchObject({ fight: null, bossAt: NOW + RETRY_MS })
  expect(fightTurn(weak, 'pocion', NOW)).toBe(null)
  expect(fightTurn(newGame(), 'golpe', NOW)).toBe(null)
  expect(startFight(lost.game, NOW + 1000)).toBe(null)
  // la pelea sobrevive a guardarse y volver a leerse
  expect(asGame(JSON.parse(JSON.stringify(guard.game)))).toEqual(guard.game)
})

test('el equipo se mejora aparte de las herramientas', async () => {
  const g = { ...newGame(), coins: 120, items: { hierro: 2, madera: 8, gel: 4 } }
  const armed = upgrade(g, 'espada')!
  expect(armed).toMatchObject({ coins: 0, items: {}, gear: { espada: 1, armadura: 0 }, tools: { pico: 0 } })
  expect(attackOf(armed) - attackOf(g)).toBe(12)
  expect(defenseOf({ ...g, gear: { espada: 0, armadura: 2 } })).toBe(20)
})

test('los jefes piden el nivel y el equipo que dicen', async () => {
  // juega con cabeza: se cubre cuando avisan el golpe doble, y toma poción si hace falta
  const rate = (zone: number, level: number, tier: number, potions: number) => {
    let wins = 0
    for (let i = 0; i < 400; i++) {
      let g = startFight(hero(level, tier, { zone, potions }), NOW)!
      for (;;) {
        const move = g.fight!.heavy ? 'defensa' : lifeOf(g, NOW) < maxLife(g) * 0.35 && g.potions ? 'pocion' : 'golpe'
        const turn = fightTurn(g, move, NOW)!
        g = turn.game
        if (turn.end !== 'sigue') { if (turn.end === 'gana') wins++; break }
      }
    }
    return wins / 400
  }
  const table = ZONES.map((z, i) => ({ ready: rate(i, z.boss.level, z.boss.gear, 2), early: rate(i, Math.max(1, z.boss.level - 3), Math.max(0, i - 1), 0) }))
  console.log('BALANCE ' + JSON.stringify(table))
  for (const { ready, early } of table) {
    expect(ready).toBeGreaterThan(0.7)
    expect(early).toBeLessThan(0.5)
  }
})

for (const [i, zone] of ZONES.entries())
  test(`cazar y pelear en ${zone.name}, con todos sus dibujos`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: hero(30, 3, { zone: i, potions: 1 }) })
    await boot($)
    const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
    const frames = async (name: string) => {
      await w.clock.advance(300)
      const { source } = await clip(ui)
      expect(source.length).toBeLessThan(131_072)
      // ningún cuadro salteado por tamaño
      expect([name, source.match(/<g visibility/g).length]).toEqual([name, GAME_SPRITES[name]!.deltas.length + 1])
    }
    expect(await run($, 'cazar')).toMatch(/^Clawd venció a una? .* de vida\./)
    expect(w.game().hunted).toBe(1)
    expect(await run($, 'cazar')).toMatch(/recuperando el aliento/)
    await frames(`Hunt_${zone.monsters[0]!.id}`)
    await w.clock.advance(HUNT_MS)
    expect(await run($, 'jefe')).toContain(zone.boss.name)
    const bag = await $.ui.mount({ ...BAG, surface: 'desktop' } as never) as any
    await bag.press({ key: 'pelear' })
    expect(w.game().fight!.hp).toBe(zone.boss.hp)
    expect(await run($, 'cazar')).toMatch(/está peleando/)
    await bag.press({ key: 'defensa' })
    await frames(`Guard_${zone.boss.id}`)
    expect(await bag.find({ type: 'Text', text: /Peleando/ })).toBeDefined()
    let last = ''
    for (let n = 0; n < 30 && w.game().fight; n++) {
      await w.clock.advance(4000)
      last = w.game().fight!.heavy ? 'defensa' : 'golpe'
      await bag.press({ key: last })
      if (n === 0 && last === 'golpe' && w.game().fight) await frames(`Fight_${zone.boss.id}`)
    }
    expect(w.game().beaten[zone.boss.id]).toBe(1)
    await frames(`Win_${zone.boss.id}`)
    await w.clock.advance(9000)
    expect(await bag.find({ type: 'Text', text: /Vuelve a pelear en 2 h/ })).toBeDefined()
    expect(await bag.find({ type: 'Text', text: /Vencido 1 vez/ })).toBeDefined()
    await bag.unmount()
    await ui.unmount()
  })

for (const surface of ['terminal', 'vscode', 'mobile'] as const)
  test(`la aventura desde el panel: ${surface}`, async ($, on) => {
    const w = world(on, { game: { ...newGame(), hurt: 40, hurtAt: NOW, coins: 30, items: { manzana: 2 } } })
    await boot($, surface)
    await run($, 'jefe')
    const bag = await $.ui.mount({ ...BAG, surface } as never) as any
    await bag.press({ key: 'curar-manzana' })
    expect(w.game()).toMatchObject({ hurt: 25, items: { manzana: 1 } })
    await bag.press({ key: 'ver-tienda' })
    await bag.press({ key: 'pocion' })
    expect(w.game()).toMatchObject({ coins: 5, potions: 1 })
    await bag.press({ key: 'ver-aventura' })
    await bag.press({ key: 'cazar' })
    expect(w.game().hunted).toBe(1)
    await w.clock.advance(5000)
    await bag.press({ key: 'pelear' })
    await bag.press({ key: 'huir' })
    expect(w.game().fight).toBe(null)
    await bag.unmount()
  })
