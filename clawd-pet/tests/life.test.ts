import { expect, mock, test } from 'claude-code/testing'
import { BALL_STEP, pursue, flight } from '../hooks/ball.ts'
import { FIRST_TOY, TOYS } from '../hooks/toys.ts'
import { GAME_SPRITES } from '../hooks/game-sprites.ts'
import { TRACKS } from '../hooks/toy-tracks.ts'
import { TUMBLES, tumbled, type Turned } from '../hooks/tumble.ts'
import { WARDROBE } from '../hooks/wardrobe.ts'
import type { Register } from 'claude-code'

type Engine = import('claude-code/testing').Engine
type On = Parameters<Parameters<typeof test>[1] & ((...a: any[]) => any)>[1]

const props = (bodyColumns: number, isWorking = false) => ({
  hasSurvey: false,
  isWorking,
  maxRows: 20,
  bodyColumns,
  scroll: { offset: 0, bodyRows: 20 },
  view: {},
})
const band = (bodyColumns: number, surface: 'terminal' | 'desktop' = 'terminal', isWorking = false) =>
  ({ plugin: 'clawdsito', surface, component: 'AbovePrompt', props: props(bodyColumns, isWorking) }) as const

type Blit = { source?: { file?: string }; cells?: string }

/**
 * The world beneath Clawd on a mock clock: a store, the frames on disk, a terminal that takes
 * pictures (or refuses them as `refuse` says), the hour `date` answers. Returns what was blitted.
 */
function world(on: On, opts: { refuse?: (n: number) => string | undefined; hour?: string; tokens?: number; hats?: string[]; toy?: string } = {}) {
  const clock = mock.clock(on, { now: 1_700_000_000_000 })
  const saved = { food: 80, love: 60, xp: 0, hidden: false, savedAt: 1_700_000_000_000, size: 9, name: 'Clawd', merged: true }
  mock.store(on, { ...(opts.tokens === undefined ? {} : { pet: saved }), ...(opts.hats ? { aventura: { v: 2, hats: opts.hats } } : {}), ...(opts.toy ? { aventura: { v: 2, toys: [opts.toy], toy: `${opts.toy}:1` } } : {}) })
  // the level is lifetime tokens: stats-cache.json counts them, one level per 一亿
  const stats = { lastComputedDate: '2023-11-13', dailyModelTokens: [{ date: '2023-11-13', tokensByModel: { 'claude-opus-5': opts.tokens ?? 0 } }] }
  on('env.get', async (_$: any, e: any) => ({ value: e.name === 'HOME' ? '/home/me' : undefined }) as never)
  on('fs.read', async (_$: any, e: any) => ({ value: JSON.stringify(stats), path: e.path }) as never)
  // no shared save yet: the pet comes from the plugin's store, and saves go nowhere
  on('fs.exists', async (_$: any, e: any) => ({ value: !String(e.path).endsWith('clawd-pet.json') }) as never)
  on('fs.write', async () => ({ value: undefined }) as never)
  const blits: Blit[] = []
  const toasts: string[] = []
  on('ui.toast', async (_$: any, e: any) => {
    toasts.push(typeof e === 'string' ? e : JSON.stringify(e))
    return { value: undefined } as never
  })
  on('session.start', async (_$: any, e: any) => ({ cwd: e.cwd }) as never)
  on('command.register', async (_$, e) => ({ value: { command: e.name } }) as never)
  on('command.list', async () => ({ value: [] }) as never)
  on('fs.list', async () => ({ value: [] }) as never)
  on('process.run', async () => ({ value: { exitCode: 0, stdout: `${opts.hour ?? '14'}\n`, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }) as never)
  on('ui.render', { component: 'AbovePrompt' }, async () => ({ type: 'Box', props: {}, children: [] }) as never)
  on('ui.blit', async (_$: any, e: any) => {
    blits.push(e)
    const deny = opts.refuse?.(blits.length)
    return (deny ? { deny } : { value: {} }) as never
  })
  on('ui.log', async () => ({ value: undefined }) as never)
  on('prompt.submit', async () => ({ text: 'hi' }) as never)
  on('turn.complete', async () => ({ text: '' }) as never)
  on('tool.call', async () => ({ result: 'ok', text: 'ok' }) as never)
  on('classic.Notification', async () => ({}) as never)
  return { clock, blits, toasts }
}

const boot = ($: Engine) => $.session.start({ surface: 'terminal', isInteractive: true, cwd: '/work' } as never)
const pet = ($: Engine, args: string) => $.command.run({ command: 'pet', args } as never)
const spriteOf = (b: Blit) => b.source?.file?.match(/frames\/([^/]+)\//)?.[1]
const caption = async (ui: { find: (q: object) => Promise<{ text?: string } | undefined> }) =>
  (await ui.find({ type: 'Text', text: /Lvl \d+ · / }))?.text ?? ''
/** The left edge of Clawd's picture box on the terminal. */
const pictureLeft = async (ui: { findAll: (q: object) => Promise<any[]> }) => {
  const box = (await ui.findAll({ type: 'Box' })).find(b => b.props.position === 'absolute' && b.children?.[0]?.type === 'Image')
  return Number(box?.props.left)
}

test('idle, Clawd keeps changing what it does', async ($, on) => {
  const { clock, blits } = world(on)
  await boot($)
  const ui = await $.ui.mount(band(160))
  await clock.advance(4 * 60_000)
  const seen = new Set(blits.map(spriteOf).filter(Boolean))
  expect(seen.size).toBeGreaterThanOrEqual(6)
  await ui.unmount()
})

test('the range follows the width, and a walk cut short by a resize does not get stuck', async ($, on) => {
  const { clock, blits } = world(on)
  await boot($)
  let ui = await $.ui.mount(band(160))
  await pet($, 'run') // a dash to the far side
  await clock.advance(400)
  await pet($, 'run')
  await clock.advance(400)
  await ui.unmount()
  // the terminal narrows mid-dash
  ui = await $.ui.mount(band(90))
  const from = blits.length
  await clock.advance(30_000)
  expect(await pictureLeft(ui)).toBeLessThanOrEqual(90 - 18)
  // past the dash: Clawd went on to other things
  const after = blits.slice(from).map(spriteOf)
  expect(after.some(s => s && s !== 'Running' && s !== 'Walking' && s !== 'CrabWalking')).toBe(true)
  await ui.unmount()
})

test('on the desktop a stroll is one drawing that slides by itself, and what comes next stands where it ended', async ($, on) => {
  const { clock } = world(on)
  await boot($)
  const ui = await $.ui.mount(band(200, 'desktop'))
  const seen: { left: number; width: number; source: string }[] = []
  const look = async () => {
    const boxes = await ui.findAll({ type: 'Box' })
    const left = Number(boxes.find(b => b.props.position === 'absolute' && b.props.overflow === 'visible')?.props.left)
    const pic = (await ui.findAll({ type: 'Svg' })).find(s => String(s.props.alt).includes(':'))!
    const now = { left, width: Number(pic.props.width), source: String(pic.props.source) }
    if (now.source !== seen.at(-1)?.source) seen.push(now)
    else expect(now.left).toBe(seen.at(-1)!.left)
  }
  await pet($, 'run')
  for (let i = 0; i < 400; i++) { await clock.advance(100); await look() }
  const still = Math.min(...seen.map(s => s.width))
  const slides = seen.flatMap((s, i) => (s.source.includes('animateTransform') ? [{ ...s, next: seen[i + 1], before: seen[i - 1] }] : []))
  expect(slides.length).toBeGreaterThan(0)
  for (const { left, width, source, next, before } of slides) {
    expect(source.length).toBeLessThan(131_072)
    const spots = source.match(/calcMode="discrete" values="([-\d.;]+)" dur/)!.pop()!.split(';').map(Number)
    const steps = spots.slice(1).map((v, i) => Math.abs(v - spots[i]!))
    expect(Math.max(...steps)).toBeLessThan(1.3) // a pixel at a time
    const unit = Number(source.match(/height="(\d+)"/)![1]) / 48
    const end = left + (spots.at(-1)! * unit) / 8.4
    if (next) expect(Math.abs(next.left + (next.source.includes('animateTransform') && !/values="0;/.test(next.source.split('animateTransform')[1]!) ? (next.width - still) / 8.4 : 0) - end)).toBeLessThan(0.2)
    if (before && !before.source.includes('animateTransform')) expect(Math.abs(before.left - left - (spots[0]! * unit) / 8.4)).toBeLessThan(0.2)
    expect(width).toBeGreaterThan(still)
  }
  await ui.unmount()
})

test('on the desktop Clawd strolls a lane beside the menu: at most LANE_RANGE cells, less when the window is narrow', async ($, on) => {
  const { clock } = world(on)
  await boot($)
  // Clawd's spot: the left of the absolute Box it floats in, inside its lane
  const spot = async (cols: number) => {
    const ui = await $.ui.mount(band(cols, 'desktop'))
    await pet($, 'run') // a lap of the lane: out to its far end and back
    let left = 0
    let fixed = 0
    for (let i = 0; i < 40; i++) {
      await clock.advance(500)
      const boxes = await ui.findAll({ type: 'Box' })
      left = Math.max(left, Number(boxes.find(b => b.props.position === 'absolute')?.props.left ?? 0))
      fixed = boxes.filter(b => b.props.flexShrink === 0).length // the text never gives way
    }
    await ui.unmount()
    return { left, fixed }
  }
  const wide = await spot(220)
  // narrow enough that the window, not LANE_RANGE, ends the lane
  const narrow = await spot(60)
  expect(wide.left).toBeGreaterThan(20)
  expect(wide.left).toBeLessThanOrEqual(110)
  expect(narrow.left).toBeLessThan(wide.left)
  expect(wide.fixed).toBeGreaterThanOrEqual(1)
})

test('a terminal not asked about pictures yet never gets blocks', async ($, on) => {
  const { clock, blits } = world(on, { refuse: n => (n <= 3 ? 'the Image draws its alt here: the terminal draws no placeholder images (env: terminal=ghostty, not asked yet)' : undefined) })
  await boot($)
  const ui = await $.ui.mount(band(120))
  let rasters = 0
  for (let i = 0; i < 20; i++) {
    await clock.advance(1000)
    rasters += (await ui.findAll({ type: 'Raster' })).length
  }
  expect(rasters).toBe(0)
  expect(blits.length).toBeGreaterThan(3) // pictures went on past the refusals
  await ui.unmount()
})

test('a terminal without pictures draws blocks and tries pictures again later', { timeoutMs: 20_000 }, async ($, on) => {
  const { clock, blits } = world(on, { refuse: () => 'the Image draws its alt here: the terminal draws no placeholder images' })
  await boot($)
  const ui = await $.ui.mount(band(120))
  let rasters = 0
  for (let i = 0; i < 30; i++) {
    await clock.advance(1_000)
    rasters += (await ui.findAll({ type: 'Raster' })).length
  }
  expect(rasters).toBeGreaterThan(0)
  expect(blits.filter(b => b.cells).length).toBeGreaterThan(0)
  expect(await ui.find({ type: 'Image' })).toBeFalsy() // the fallback draws meanwhile
  const pictures = () => blits.filter(b => b.source).length
  const before = pictures()
  await clock.advance(65_000)
  expect(pictures()).toBeGreaterThan(before)
  await ui.unmount()
})

test('pictures that keep failing at start come back by themselves, no /pet hd needed', { timeoutMs: 20_000 }, async ($, on) => {
  // the terminal refuses pictures for ten minutes (past the quick retries), then takes them
  let refusing = true
  const { clock } = world(on, { refuse: () => (refusing ? 'the Image draws its alt here: the terminal draws no placeholder images' : undefined) })
  await boot($)
  const ui = await $.ui.mount(band(120))
  for (let i = 0; i < 20; i++) await clock.advance(30_000)
  expect(await ui.find({ type: 'Image' })).toBeFalsy()
  expect(await ui.find({ type: 'Raster' })).toBeTruthy()
  refusing = false
  for (let i = 0; i < 24; i++) await clock.advance(30_000)
  expect(await ui.find({ type: 'Image' })).toBeTruthy() // a picture again
  await ui.unmount()
})

test('a resumed session whose terminal was only just asked stays a picture, never blocks', async ($, on) => {
  const { clock } = world(on, { refuse: n => (n <= 3 ? 'the terminal has not yet said whether it reads files on this machine; asked now, blit again' : undefined) })
  await boot($)
  const ui = await $.ui.mount(band(120))
  let rasters = 0
  for (let i = 0; i < 20; i++) {
    await clock.advance(500)
    rasters += (await ui.findAll({ type: 'Raster' })).length
  }
  expect(rasters).toBe(0)
  await ui.unmount()
})

// the other mods, as far as Clawd follows them: their state writes
// the other mods as far as Clawd follows them: each writes its own value, named where it writes
const tokenWeather: Register = on => {
  on('command.run', { command: 'fake-tw' }, async ($, e: any) => {
    await ($.state.set as any)({ plugin: 'token-weather', key: 'readings' }, JSON.parse(e.args))
    return { text: 'ok' }
  })
}
const blastRadius: Register = on => {
  on('command.run', { command: 'fake-blast' }, async ($, e: any) => {
    await ($.state.set as any)({ plugin: 'blast-radius', key: 'held' }, JSON.parse(e.args))
    return { text: 'ok' }
  })
}
const replayTheater: Register = on => {
  on('command.run', { command: 'fake-replay' }, async ($, e: any) => {
    await ($.state.set as any)({ plugin: 'replay-theater', key: 'state' }, JSON.parse(e.args))
    return { text: 'ok' }
  })
}
const write = ($: Engine, command: string, value: unknown) =>
  $.command.run({ command, args: JSON.stringify(value) } as never)
const fakes = [
  { name: 'token-weather', register: tokenWeather },
  { name: 'blast-radius', register: blastRadius },
  { name: 'replay-theater', register: replayTheater },
]

test('Clawd follows the other mods', { plugins: fakes }, async ($, on) => {
  const { clock } = world(on)
  await boot($)
  const ui = await $.ui.mount(band(160))

  await write($, 'fake-tw', [{ tokens: 950_000, window: 1_000_000, percent: 95 }])
  await clock.advance(300)
  expect(await caption(ui)).toMatch(/compact/)

  await write($, 'fake-blast', { command: 'rm -rf build', decision: null })
  await clock.advance(300)
  expect(await caption(ui)).toMatch(/cuidado|revisá ese comando/)
  await write($, 'fake-blast', null)
  await clock.advance(5_000)
  expect(await caption(ui)).not.toMatch(/revisá ese comando/)

  await write($, 'fake-tw', [{ tokens: 100_000, window: 1_000_000, percent: 10 }])
  await write($, 'fake-replay', { isOpen: true, index: 0 })
  await clock.advance(300)
  expect(await caption(ui)).toMatch(/repetición/)
  await ui.unmount()
})

test('Clawd waves when Claude waits on a permission prompt', async ($, on) => {
  const { clock } = world(on)
  await boot($)
  const ui = await $.ui.mount(band(160, 'terminal', true))
  await ($ as any).classic.Notification({ message: 'Claude needs your permission to use Bash', notification_type: 'permission_prompt' })
  await clock.advance(300)
  expect(await caption(ui)).toMatch(/necesito tu ok|te está esperando/)
  await $.tool.call({ tool: 'Bash', command: 'ls' } as never)
  await clock.advance(4_000)
  expect(await caption(ui)).not.toMatch(/te está esperando/)
  await ui.unmount()
})

test('a long turn keeps a short caption: no clock, no file names', async ($, on) => {
  const { clock } = world(on)
  await boot($)
  await $.prompt.submit({ text: 'hi' } as never)
  const ui = await $.ui.mount(band(160, 'terminal', true))
  await clock.advance(150_000)
  expect(await caption(ui)).toMatch(/^Clawd Lvl 1 · [^·]{1,20}$/)
  await ui.unmount()
})

test('late at night Clawd nods off sooner', async ($, on) => {
  const { clock } = world(on, { hour: '02' })
  await boot($)
  const ui = await $.ui.mount(band(160))
  await clock.advance(60_000)
  expect(await caption(ui)).toMatch(/tarde/)
  await ui.unmount()
})

// the sprites of the moves Clawd knows from Lv.1: standing, looking, turning, pointing, waving, hops, walks
const LV1 = new Set(['Swaying', 'LookingAround', 'LookingAroundEyesOnly', 'Turning', 'Pointing', 'Waving', 'JumpingHappy', 'Walking'])
const BIG = new Set(['DancingHappy', 'BreakDancing', 'Hula', 'Jumping', 'Confetti', 'Spark'])

test('at Lv.1 Clawd only does what it has learned', async ($, on) => {
  const { clock, blits } = world(on, { tokens: 0 })
  await boot($)
  const ui = await $.ui.mount(band(160))
  await clock.advance(150_000)
  const seen = new Set(blits.map(spriteOf).filter(Boolean) as string[])
  expect([...seen].filter(s => !LV1.has(s))).toEqual([])
  expect(seen.size).toBeGreaterThanOrEqual(3)
  await ui.unmount()
})

test('at Lv.10 the big moves come up', { timeoutMs: 20_000 }, async ($, on) => {
  const { clock, blits } = world(on, { tokens: 1_000_000_000 })
  await boot($)
  const ui = await $.ui.mount(band(160))
  // three stretches of idling, each woken first so Clawd does not doze off
  for (let i = 0; i < 3; i++) {
    await pet($, 'stats')
    await clock.advance(150_000)
  }
  const big = blits.map(spriteOf).filter(s => s && BIG.has(s))
  expect(new Set(big).size).toBeGreaterThanOrEqual(2)
  await ui.unmount()
})

test('a trick waits for its level, and stats say what comes next', async ($, on) => {
  world(on, { tokens: 520_000_000 })
  await boot($)
  const locked = await pet($, 'spark')
  expect(locked.text).toContain('aprende spark a los 800 M de tokens (van 520 M)')
  const open = await pet($, 'breakdance')
  expect(open.text).toContain('mirá estos pasos')
  const stats = (await pet($, 'stats')).text ?? ''
  expect(stats).toContain('tokens usados con Claude: 520 M')
  expect(stats).toContain('a los 600 M de tokens: a girar hasta marearse, a tirar confeti')
})

test('a level up says what Clawd learned', async ($, on) => {
  const { toasts } = world(on, { tokens: 599_000_000 })
  await boot($)
  await $.turn.complete({ reason: 'answer', answer: 'ok', durationMs: 1, isAborted: false, turnId: 't1', usage: { model: 'claude-opus-5', input_tokens: 10, output_tokens: 990, cache_read_input_tokens: 1_500_000, cache_creation_input_tokens: 0 } } as never)
  expect(toasts.join(' ')).toContain('aprendió a girar hasta marearse, a tirar confeti!')
})

test('the title rides beside the name, all the time', async ($, on) => {
  const { clock } = world(on, { tokens: 520_000_000 })
  await boot($)
  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount(band(160, surface))
    await clock.advance(300)
    expect(await caption(ui)).toMatch(/^Clawd Lvl 1 · /)
    await ui.unmount()
  }
})

test('at work Clawd stays lively: many moves across a busy turn', { timeoutMs: 20_000 }, async ($, on) => {
  const { clock, blits } = world(on, { tokens: 520_000_000 })
  await boot($)
  await $.prompt.submit({ text: 'hi' } as never)
  const ui = await $.ui.mount(band(160, 'terminal', true))
  const calls = [
    { tool: 'Read', file_path: '/repo/a.ts' },
    { tool: 'Edit', file_path: '/repo/a.ts', old_string: 'a', new_string: 'b' },
    { tool: 'Bash', command: 'npm run build', description: 'Build' },
    { tool: 'Grep', pattern: 'foo' },
  ]
  for (let i = 0; i < 24; i++) {
    await $.tool.call(calls[i % calls.length] as never)
    await clock.advance(5_000)
  }
  const seen = new Set(blits.map(spriteOf).filter(Boolean))
  // two minutes of a busy turn: before this, about 8 moves, a change every 7 s, 9 tenths at the desk
  const seq = blits.map(spriteOf).filter(Boolean) as string[]
  const switches = seq.filter((s, i) => i > 0 && s !== seq[i - 1]).length
  const desk = seq.filter(s => s === 'Laptop' || s === 'Desktop').length / Math.max(1, seq.length)
  expect(seen.size).toBeGreaterThanOrEqual(11)
  expect(switches).toBeGreaterThanOrEqual(35)
  expect(desk).toBeLessThan(0.6)
  expect(seen.has('Laptop') || seen.has('Desktop')).toBe(true) // still gets work done at the desk
  await ui.unmount()
})

test('the level has no cap: one per 一亿 tokens, every move past Lv.10', async ($, on) => {
  world(on, { tokens: 20_586_000_000 })
  await boot($)
  const stats = (await pet($, 'stats')).text ?? ''
  expect(stats).toContain('tokens usados con Claude: 20586 M')
  expect(stats).toContain('movimientos: aprendió 31 de 31 · ¡todos!')
})

test('from Lv.10 Clawd shows off at work too: big moves between bouts at the desk', { timeoutMs: 20_000 }, async ($, on) => {
  const { clock, blits } = world(on, { tokens: 20_586_000_000 })
  await boot($)
  await $.prompt.submit({ text: 'hi' } as never)
  const ui = await $.ui.mount(band(160, 'terminal', true))
  const calls = [
    { tool: 'Edit', file_path: '/repo/a.ts', old_string: 'a', new_string: 'b' },
    { tool: 'Bash', command: 'npm run build', description: 'Build' },
  ]
  for (let i = 0; i < 72; i++) {
    await $.tool.call(calls[i % calls.length] as never)
    await clock.advance(5_000)
  }
  const big = new Set(blits.map(spriteOf).filter(s => s && BIG.has(s)))
  expect(big.size).toBeGreaterThanOrEqual(2)
  await ui.unmount()
})

test('/pet hat puts a hat on: the pictures come from frames-hat, and off takes it off', async ($, on) => {
  const { clock, blits } = world(on, { tokens: 0, hats: ['wizard', 'tophat'] })
  await boot($)
  const ui = await $.ui.mount(band(160))
  expect((await pet($, 'hat wizard')).text).toContain('se puso: sombrero de mago')
  await clock.advance(5_000)
  const worn = blits.map(b => b.source?.file ?? '').filter(Boolean)
  expect(worn.at(-1)).toMatch(/\/frames-hat\/wizard\/\w+\/\d+m?\.png$/)
  expect((await pet($, 'hat')).text).toContain('tiene puesto: sombrero de mago')
  expect((await pet($, 'hat galera')).text).toContain('se puso: galera')
  expect((await pet($, 'hat bombin')).text).toContain('No hay ningún sombrero bombin')
  expect((await pet($, 'hat corona')).text).toContain('Corona: sale 3.000.000 monedas')
  expect((await pet($, 'hat off')).text).toContain('se sacó el sombrero')
  const before = blits.length
  await clock.advance(5_000)
  expect(blits.slice(before).map(b => b.source?.file ?? '').filter(Boolean).at(-1)).toMatch(/\/frames\/\w+\/\d+m?\.png$/)
  await ui.unmount()
})

test('with a hat on, a terminal without pictures draws the hat in blocks', { timeoutMs: 20_000 }, async ($, on) => {
  const { clock, blits } = world(on, { tokens: 0, refuse: () => 'no pictures here', hats: ['crown'] })
  await boot($)
  const ui = await $.ui.mount(band(160))
  await pet($, 'hat crown')
  await clock.advance(6_000)
  expect(blits.filter(b => b.cells).length).toBeGreaterThan(0)
  expect(await ui.find({ type: 'Raster' })).toBeTruthy()
  await ui.unmount()
})

test('back from the background (the agents view), Clawd is a picture again within seconds', { timeoutMs: 20_000 }, async ($, on) => {
  let away = true
  const { clock, blits } = world(on, { refuse: () => (away ? 'the Image draws its alt here: the terminal draws no placeholder images (bg worker)' : undefined) })
  await boot($)
  const ui = await $.ui.mount(band(120))
  await clock.advance(10_000)
  // An automatic retry can be in flight at this instant; a background session never draws blocks.
  expect(blits.length).toBeGreaterThan(0)
  expect(await ui.find({ type: 'Raster' })).toBeUndefined()
  away = false
  await clock.advance(5_000)
  expect(await ui.find({ type: 'Image' })).toBeTruthy()
  expect(blits.filter(b => b.cells).length).toBe(0)
  await ui.unmount()
})

test('la pelota: cae donde se toca, Clawd la corre, la patea y al final se va', async ($, on) => {
  const { clock } = world(on)
  on('ui.message', async () => ({}) as never)
  await boot($)
  const ui = await $.ui.mount(band(120, 'desktop'))
  const layer = async () => (await ui.find({ key: 'touch' } as never))!.props.props as { ball?: { n: number; x: number }; from: number; to: number }
  expect((await layer()).ball).toBe(undefined)
  await ui.pointer({ type: 'down', x: 30, y: 0, button: 'left' } as never)
  const seen = new Set<number>()
  let gone = false
  let left = false
  for (let i = 0; i < 900 && !gone; i++) {
    await clock.advance(100)
    const { ball, from, to } = await layer()
    left ||= !!(ball as { out?: string } | undefined)?.out
    if (ball) { seen.add(ball.n); expect(ball.x >= from && ball.x <= to).toBe(true) } else gone = true
  }
  // cuatro caídas dentro del carril y la última patada, que la saca
  expect([seen.size, gone, left]).toEqual([5, true, true])
})

test('la última patada, lejos del borde: vuela entera, se detiene y recién ahí se desinfla y sale por arriba', () => {
  for (const [x, vx] of [[50, 16], [4, -16], [110, 16], [50, 1]] as const) {
    const kick = { n: 1, x, h: 0, vx, vy: 3 }
    const whole = flight(kick, 1, 113)
    const path = flight({ ...kick, out: 'air' }, 1, 113)
    expect(path.slice(0, whole.length)).toEqual(whole)
    const loose = path.slice(whole.length)
    expect([loose[0]!.x, loose[0]!.h, loose[0]!.size]).toEqual([whole.at(-1)!.x, 0, undefined])
    expect([path.at(-1)!.h > 1.5, path.at(-1)!.size! < 0.4]).toEqual([true, true])
    expect(path.every(p => p.x >= 0.7 && p.x <= 113.3)).toBe(true)
  }
})
test('el vuelo de la pelota no se sale del carril y termina quieta', () => {
  for (const vx of [24, -24, 10, -10]) {
    const path = flight({ n: 1, x: 50, h: 0, vx, vy: 3.6, out: 'side' }, 1, 113)
    expect([path.at(-1)!.x < 0 || path.at(-1)!.x > 114, path.every(p => p.h >= 0 && p.h <= 1)]).toEqual([true, true])
  }
  for (let i = 0; i < 200; i++) {
    const path = flight({ n: 1, x: 3 + (i % 30), h: i % 2, vx: (i % 41) - 20, vy: (i % 5) }, 2, 36)
    expect(path.every(p => p.x >= 2 && p.x <= 36 && p.h >= 0 && p.h <= 1)).toBe(true)
    expect([path.length < 150, path.at(-1)!.h]).toEqual([true, 0])
  }
})
test('la zona de Clawd no cambia de ancho diga lo que diga', async ($, on) => {
  const { clock } = world(on)
  on('ui.message', async () => ({}) as never)
  await boot($)
  for (const columns of [80, 100, 160]) {
    const ui = await $.ui.mount(band(columns, 'desktop'))
    const wide = async () => (await ui.find({ key: 'touch' } as never))!.props.width as number
    const seen = new Set([await wide()])
    for (const args of ['jump', 'spin', 'think', 'party']) {
      await $.command.run({ command: 'pet', args } as never)
      await clock.advance(300)
      seen.add(await wide())
    }
    expect(seen.size).toBe(1)
    await ui.unmount()
  }
})

test('cada juguete: cae, se queda en el carril y al final se va', () => {
  for (const [toy, { kind, looks, arts, moves }] of Object.entries(TOYS)) {
    for (const art of arts) expect([toy, art.every(row => row.length === art.length)]).toEqual([toy, true])
    for (const { tones } of looks) expect([toy, [...new Set(arts.flat().join('').replaceAll('.', ''))].every(c => tones[c])]).toEqual([toy, true])
    for (const [x, vx] of [[5, -12], [60, 12], [110, 16], [60, 0.5]] as const) {
      const alone = kind === 'burbujas' || kind === 'fuegos'
      const path = flight({ n: 1, x, h: 1, vx, vy: 0, toy, ...(alone ? { out: 'air' as const } : {}) }, 1, 113)
      const all = path.flatMap((p): { x: number; h: number }[] => p.bits ?? [p])
      expect([toy, path.length > 10 && path.length <= 160, all.every(p => p.x >= -4 && p.x <= 118 && Number.isFinite(p.h))]).toEqual([toy, true, true])
      if (!alone) expect([toy, path.at(-1)!.h, path.every(p => p.x >= 1 && p.x <= 113)]).toEqual([toy, 0, true])
      if (alone) continue
      const kicked = flight({ n: 1, x, h: 0, vx: vx * moves.power, vy: 3 * moves.lift, toy }, 1, 113)
      expect([toy, kicked.at(-1)!.h, kicked.every(p => p.x >= 1 && p.x <= 113 && p.h <= 1)]).toEqual([toy, 0, true])
      const side = flight({ n: 1, x, h: 0, vx: vx < 0 ? -24 : 24, vy: 3, out: 'side', toy }, 1, 113)
      if (kind === 'pelota' || kind === 'avion') expect([toy, side.at(-1)!.x < 0 || side.at(-1)!.x > 114]).toEqual([toy, true])
    }
  }
})

test('Clawd corre detrás del juguete, hacia donde lo ve: nunca va antes al lugar donde va a caer', () => {
  const beside = (toy: number, x: number) => [toy - 5, toy - 1].filter(to => to >= 0 && to <= 80).sort((a, b) => Math.abs(a - x) - Math.abs(b - x))[0] ?? Math.max(0, Math.min(80, toy - 5))
  const me = { x: 15, facing: 1, walk: 0.3 / 83, run: 0.9 / 83, turn: 430 }
  for (const [toy, { kind }] of Object.entries(TOYS)) for (const how of [{ x: 60, h: 1, vx: 1.5, vy: 0 }, { x: 20, h: 0, vx: 14, vy: 3.4 }, { x: 75, h: 0, vx: 14, vy: 3.4 }, { x: 70, h: 0, vx: -20, vy: 3 }]) {
    const path = flight({ n: 1, toy, look: 0, ...how }, 0, 86)
    const legs = pursue(path, 0, me, beside)
    let [x, t, facing] = [me.x, 0, me.facing]
    for (const leg of legs) {
      if ('until' in leg) { t = Math.max(t, leg.until); continue }
      const way = Math.sign(leg.to - x)
      if (way && way !== facing) { t += me.turn; facing = way }
      const from = x
      while (Math.abs(leg.to - x) > 0.01) {
        x += way * Math.min(Math.abs(leg.to - x), (leg.fast ? me.run : me.walk) * BALL_STEP)
        t += BALL_STEP
        // a donde llegó, el juguete ya había estado (o al lado, que es donde se para)
        const seen = path.slice(0, Math.max(1, Math.ceil(t / BALL_STEP) + 1)).map(s => s.x)
        expect([toy, kind, way > 0 ? x <= Math.max(from, ...seen) + 0.5 : x >= Math.min(from, ...seen) - 6]).toEqual([toy, kind, true])
      }
    }
    expect(Math.abs(x - beside(path.at(-1)!.x, x))).toBeLessThan(0.02)
    expect(t).toBeLessThan(path.length * BALL_STEP + 6000)
    expect(legs.length).toBeLessThan(12)
  }
  // recién suelto, primero lo ve; si el juguete vuelve, sigue de largo y después se da vuelta
  const back = [...Array.from({ length: 30 }, (_, i) => ({ x: 20 + i, h: 0 })), ...Array.from({ length: 60 }, (_, i) => ({ x: 49 - i * 0.7, h: 0 }))]
  const legs = pursue(back, 0, me, beside)
  expect('until' in legs[0]! && legs[0].until).toBeGreaterThanOrEqual(200)
  const stops = legs.flatMap(l => ('to' in l ? [l.to] : []))
  expect(Math.max(...stops)).toBeGreaterThan(stops.at(-1)! + 5)
})

test('con cada juguete Clawd hace un movimiento propio, con el juguete en la mano, y después lo suelta', () => {
  const moves = Object.values(TOYS).map(t => t.move)
  expect(new Set(moves).size).toBe(moves.length)
  for (const [toy, { kind, move, arts }] of Object.entries(TOYS)) {
    expect([toy, !!GAME_SPRITES[`Toy_${move}`], TRACKS[move]!.length < GAME_SPRITES[`Toy_${move}`]!.deltas.length + 1]).toEqual([toy, true, true])
    for (const way of [1, -1]) {
      const held = { x: 50, k: way * 0.1625, px: 1.3, tall: 60 }
      const rest = 50 + (TRACKS[move]![0]![0]! - 20) * held.k
      const one = ['galletita', 'burbujas', 'fuegos'].includes(kind)
      const path = flight({ n: 1, x: rest, h: 0, vx: way * 10, vy: 3, toy, held, ...(one ? { out: 'air' as const } : {}) }, 1, 113)
      const inHand = path.slice(0, Math.floor((TRACKS[move]!.length / 12) * 1000 / 40))
      expect([toy, way, Math.abs(path[0]!.x - rest) < 0.01, inHand.every(p => p.bits || (p.back === way < 0 && Math.abs(p.x - 50) < 5))]).toEqual([toy, way, true, true])
      expect([toy, path.every(p => arts[p.art ?? 0])]).toEqual([toy, true])
      // no jump when it lets go
      if (!one) expect([toy, way, path.every((p, i) => !i || Math.abs(p.x - path[i - 1]!.x) < 3 && Math.abs(p.h - path[i - 1]!.h) < 0.6)]).toEqual([toy, way, true])
    }
  }
  // nothing Clawd holds is cut by the edges of its canvas
  for (const [name, s] of Object.entries(GAME_SPRITES).filter(([name]) => name.startsWith('Toy_'))) {
    const painted = [...s.base].flatMap((c, i) => (c === '.' ? [] : [i])).concat(s.deltas.flatMap(d => (d ? d.split(',') : []).flatMap(tok => {
      const [one, run] = tok.split('*') as [string, string?]
      const at = parseInt(one.slice(0, -1), 36)
      return one.endsWith('.') ? [] : Array.from({ length: run ? parseInt(run, 36) : 1 }, (_, k) => at + k)
    })))
    expect([name, painted.some(i => i < s.w || i % s.w === 0 || i % s.w === s.w - 1)]).toEqual([name, false])
  }
  // the cookie ends in its mouth, bite by bite
  const eaten = flight({ n: 1, x: 52.6, h: 0, vx: 1, vy: 0, toy: 'galletita', out: 'air', held: { x: 50, k: 0.1625, px: 1.3, tall: 60 } }, 1, 113)
  expect([[...new Set(eaten.filter(p => !p.bits).map(p => p.art ?? 0))], eaten.at(-1)!.bits]).toEqual([[0, 1, 2], []])
})

for (const id of Object.keys(TOYS).filter(id => id !== FIRST_TOY)) {
  test(`el juguete elegido sale al hacer clic, Clawd juega y termina: ${id}`, async ($, on) => {
    const { clock } = world(on, { toy: id })
    on('ui.message', async () => ({}) as never)
    await boot($)
    const ui = await $.ui.mount(band(120, 'desktop'))
    const layer = async () => (await ui.find({ key: 'touch' } as never))!.props.props as { ball?: { n: number; toy?: string; look?: number } }
    await ui.pointer({ type: 'down', x: 30, y: 0, button: 'left' } as never)
    const seen = new Set<number>()
    let gone = false
    for (let i = 0; i < 900 && !gone; i++) {
      await clock.advance(100)
      const { ball } = await layer()
      if (ball) { seen.add(ball.n); expect([ball.toy, ball.look]).toEqual([id, 1]) } else gone = seen.size > 0
    }
    expect([gone, seen.size]).toEqual([true, TOYS[id]!.kicks + 1])
    await ui.unmount()
  })
}

test('en el breakdance el sombrero va con la cabeza: de costado en la parada de manos y abajo cuando gira patas arriba', () => {
  const [W, H] = [48, 40]
  const body = new Uint8Array(W * H).fill(255)
  for (let y = 24; y < H; y++) for (let x = 12; x < 28; x++) body[y * W + x] = 0
  const turns = Object.values(TUMBLES.BreakDancing!).filter((at): at is Turned => at.length === 3)
  expect([turns.some(at => at[2] === 1), turns.some(at => at[2] === 2)]).toEqual([true, true])
  for (const [id, hat] of Object.entries(WARDROBE)) for (const art of [hat.art, ...(hat.more ?? [])]) {
    const where = (at: Turned) => [...tumbled(body, W, H, hat, art, at, () => 9)].flatMap((v, i) => (v === 9 ? [[i % W, Math.floor(i / W)]] : []) as number[][])
    const count = (frame: Uint8Array) => frame.filter(v => v === 0).length
    const side = where([64, 27, 1])
    expect([id, side.length > 0, !hat.over || side.every(([x]) => x! >= 20)]).toEqual([id, true, true])
    const under = tumbled(body, W, H, hat, art, [40, 39, 2], () => 9)
    const low = [...under].flatMap((v, i) => (v === 9 ? [Math.floor(i / W)] : []))
    // under it, on the floor, and all of Clawd still shows
    expect([id, Math.min(...low) > 24, !hat.over || Math.max(...low) >= H - 2, !hat.over || count(under) === count(body)]).toEqual([id, true, true, true])
  }
})
