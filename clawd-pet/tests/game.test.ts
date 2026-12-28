import { expect, mock, test } from 'claude-code/testing'

import { asGame, dig, levelOf, mine, mineWait, MINE_MS, newGame } from '../hooks/game'

const NOW = 1_700_000_000_000
const props = { hasSurvey: false, isWorking: false, maxRows: 20, bodyColumns: 160, scroll: { offset: 0, bodyRows: 20 }, view: {} }
const BAND = { plugin: 'clawd-pet', component: 'AbovePrompt', props } as const
const BAG = { plugin: 'clawd-pet', component: 'Pane', requestId: 'clawd-mochila', props: { title: 'Mochila', isFocused: false, bodyColumns: 40, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const

function world(on: any, opts: { game?: unknown; full?: boolean } = {}) {
  const clock = mock.clock(on, { now: NOW })
  const store = new Map<string, unknown>(opts.game ? [['game', opts.game]] : [])
  const opened: string[] = []
  on('store.get', async (_: any, e: any) => ({ value: store.get(e.key) }))
  on('store.keys', async () => ({ value: [...store.keys()] }))
  on('store.delete', async (_: any, e: any) => ({ value: store.delete(e.key) }))
  on('store.set', async (_: any, e: any) => {
    if (opts.full && e.key === 'game') throw new Error('store full')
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
  on('process.run', async () => ({ value: { exitCode: 0, stdout: '14\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('ui.render', { component: 'AbovePrompt' }, async () => ({ type: 'Box', props: {}, children: [] }))
  on('ui.blit', async () => ({ value: {} }))
  on('ui.log', async () => ({ value: undefined }))
  on('ui.toast', async () => ({ value: undefined }))
  on('ui.open', async (_: any, e: any) => {
    opened.push(e.id)
    return { value: { isPlaced: true } }
  })
  on('prompt.submit', async () => ({ text: 'hi' }))
  on('tool.call', async () => ({ result: 'ok', text: 'ok' }))
  on('turn.complete', async () => ({ text: '' }))
  return { clock, store, opened, game: () => asGame(store.get('game')) }
}
const boot = ($: any, surface = 'desktop') => $.session.start({ surface, isInteractive: true, cwd: '/work' })
const run = async ($: any, command: string) => (await $.command.run({ command, args: '' })).text as string
const clip = async (ui: any) => (await ui.findAll({ type: 'Svg' })).map((s: any) => s.props).find((p: any) => /^Clawd: /.test(p.alt))

test('siempre sale piedra y nada fuera de rango', async () => {
  const best = new Set<string>()
  for (let i = 0; i < 4000; i++) {
    const haul = dig()
    best.add(haul.best)
    expect(haul.items.piedra! >= 2 && haul.items.piedra! <= 5).toBe(true)
    expect(haul.coins >= 10 && haul.coins <= 25 && haul.xp >= 8 && haul.xp <= 12).toBe(true)
    expect(haul.items[haul.best]).toBeGreaterThan(0)
  }
  expect([...best].sort()).toEqual(['carbon', 'gema', 'hierro', 'oro', 'piedra'])
})

test('minar suma, y la espera termina a los cinco minutos', async () => {
  const haul = dig(() => 0)
  const once = mine(newGame(), NOW, haul)
  const twice = mine(once, NOW + MINE_MS, haul)
  expect(once.items).toEqual({ piedra: 2, carbon: 1, hierro: 1, oro: 1, gema: 1 })
  expect(twice.items.piedra).toBe(4)
  expect(mineWait(once, NOW)).toBe(MINE_MS)
  expect(mineWait(once, NOW + MINE_MS)).toBe(0)
  // con el reloj atrasado un día, la espera sigue siendo de cinco minutos
  expect(mineWait(once, NOW - 86_400_000)).toBe(MINE_MS)
})

test('el nivel y una partida dañada', async () => {
  expect(levelOf(0)).toEqual({ level: 1, into: 0, need: 50 })
  expect(levelOf(50)).toEqual({ level: 2, into: 0, need: 75 })
  expect(levelOf(124).level).toBe(2)
  expect(levelOf(125).level).toBe(3)
  expect(asGame(null)).toEqual(newGame())
  expect(asGame({ coins: 7, xp: 'x', items: { oro: 2, gema: -1, otra: 9 } })).toEqual({ ...newGame(), coins: 7, items: { oro: 2 } })
})

test('/minar guarda, anima entero aunque Claude trabaje, y muestra lo encontrado', async ($, on) => {
  const w = world(on)
  await boot($)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' } as never)
  expect(await run($, 'minar')).toMatch(/^Clawd trajo .*piedra\. \+\d+ monedas/)
  expect(w.game().mined).toBe(1)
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
  await w.clock.advance(MINE_MS)
  expect(await run($, 'minar')).toMatch(/trajo/)
  expect(w.game().mined).toBe(2)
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
    expect(w.game().mined).toBe(1)
    expect(await bag.find({ type: 'Text', text: /vuelve a minar en 5:00/ })).toBeDefined()
    await w.clock.advance(61_000)
    expect(await bag.find({ type: 'Text', text: /vuelve a minar en (4:0|3:5)/ })).toBeDefined()
    await bag.unmount()
    await band.unmount()
  })
