import { bunnyChance, CHORES_OF, FOES, fairIn, foeAt, foePool, QUESTS as FAIR_QUESTS, REPLIES, spin, tameChance, tasksReady } from '../hooks/fairs.ts'
import { fairOf, foeDue, lovedBack } from '../hooks/fairground.ts'
import { bestTeam, summerIn, sunsOf, trickChance } from '../hooks/summer.ts'
import { bredKind } from '../hooks/horse.ts'
import { boostOf } from '../hooks/extras.ts'
import { cupAt } from '../hooks/cups.ts'
import { newHorse } from '../hooks/horse.ts'
import { arrive, partyReady } from '../hooks/game.ts'
import { sceneryOf, scenerySvg } from '../hooks/scenery.ts'
import { buyCool, cashBack, horseTop, payTask, supremeScore } from '../hooks/game.ts'
import { COOL_SHOP, SUPREME } from '../hooks/extras.ts'
import { pastTop, pastValue } from '../hooks/careers.ts'
import { deedOf, tasksOf } from '../hooks/guild.ts'
import { BARTERS, barterAt, newParts, partKey, partsOf, type RelicId, RELICS } from '../hooks/relics.ts'
import { dealHand, forgeCard, handPrize, HANDS, JOKER, judge, looseBy, pokerText, RANKS, rankOf, rarityOf, ROUND, shareOf, SUITS, turnHand } from '../hooks/cards.ts'
import { EXTRAS } from '../hooks/finds.ts'
import { naipe } from '../hooks/naipes.ts'
import { BACKS, BADGES, ownsBadge } from '../hooks/flair.ts'
import { ALIEN, BOARD, canStep, dragonLife, extraOf, farFrom, fitted, GALAXY, MODS, newGalaxy, newSpace, pickStep, polishCost, QUANTUM, quantumAt, rigAt, RIG_PARTS, shipChance, slotsOf, type Space, sunAt, worldAt } from '../hooks/galaxy.ts'
import { cashSpace, nextSpace } from '../hooks/game.ts'
import { eternalBoost, newEternal, setTier } from '../hooks/eternity.ts'
import { careerOfWeek, dayOf, waitTimes, wishing } from '../hooks/turns.ts'
import { epicChance } from '../hooks/horse.ts'
import { foeOfDay } from '../hooks/game.ts'
import { easter, FEAST_SHOP, PARTIES, partyNow } from '../hooks/feasts.ts'
import { drawOddity, isOddity, ODDITIES } from '../hooks/odd.ts'
import { clockText } from '../hooks/clocktext.ts'
import { GIANT, giantSides, rollGiant, rollOff, WHEEL } from '../hooks/bets.ts'
import { barterLeft, type Game, saleOf, BOON, cashCode, endSpace, PROVOKE } from '../hooks/game.ts'
import { isMeet, nextMeet } from '../hooks/events.ts'
import { leftToAscend, WAVES_AREA } from '../hooks/deep.ts'
import { DEEP, asAbyss, isFull as isJoined } from '../hooks/abyss.ts'
import { giveVoid } from '../hooks/deep.ts'
import { FOOD_NAMES, FOODS } from '../hooks/kitchen.ts'
import { BOX_LOOT } from '../hooks/world.ts'
import { answersOf, type Board, type BoardMove, movesOf, newBoard, roomAfter, SOLO, stepBoard } from '../hooks/boards.ts'
import { type Act as MechaAct, actsOf, breaks, type Rematch, stageOf, stepTo } from '../hooks/rematch.ts'
import { rematchLooks } from '../hooks/boardart.ts'
import { answerOf, lastChance, phaseOf } from '../hooks/summit.ts'
import { bankBoost, type Brew, BREW_NAMES, type BrewCost, BREWS, flasksFor, lastWave, VOID } from '../hooks/extras.ts'
import { expect, mock, test } from 'claude-code/testing'

import { addTale, asTales } from '../hooks/diary.ts'
import {
  asGame, attackOf, buyBoost, buyBox, buyKey, buyPotions, collect, cook, craft, daily, dealsOf, defenseOf, duoReady, enchant, enter, farm, fromFirst, heal, JOB_NAMES, JOBS, join, JUICE,
  enchantCost, buyRing, buyTickets, cashBoss, cashLotto, claimChores, fortify, hitBoss, meetMerchant, offerOf, timeTravel, travelDrops, travelXp, cashGuild, raid, candyReady, cashEvent, QUESTS, questDone, tierOf, learn, listItems, maxLife, needOf, newGame, num, open, quiz, sell, cashDuels, cashDuo, cashParty, profileOf, takeGifts, giveAway, split, strike, swap, train, trip, tripRange, WAITS, waitOf, weekly, work,
} from '../hooks/game.ts'
import { AREAS, areaOf, BOXES, countOf, priceOf, dungeonOf, DUNGEONS, GEAR, ITEMS, KINDS, PARTS } from '../hooks/world.ts'
import { unlocksOf } from '../hooks/unlocks.ts'
import { parseSong, songLine } from '../hooks/music.ts'

import { play, stakeGiant, winGiant } from '../hooks/play.ts'
import { bossChance, crowdOf, drawEvent, EVENT, eventPrize, EVENTS, placeIn, phraseOf, saidRight } from '../hooks/events.ts'
import { CAREER_NAMES, careerOf, careerNeed, practice } from '../hooks/careers.ts'
import { CUPS, CUPS_ALL, cupsReady, cupsWon } from '../hooks/cups.ts'
import { betCap, BETS, cardText, handOf, playBet, playTable } from '../hooks/bets.ts'
import { ARTIFACT_NAMES, CARDS_ALL, cardBoost, cardsOf, findThings, SETS, setsOf } from '../hooks/finds.ts'
import { drawWinner, LOTTERY, potOf, roundEnds, roundOf } from '../hooks/lottery.ts'
import { asPets, befriendChance, contest, fuse, fuseChance, isSpecial, keepChance, mightOf, newPet, newStray, PET, PET_KINDS, type Pet, petHaul, roomOf, scoreOf, special, SPECIALS, tripMs } from '../hooks/pets.ts'
import { goalOf, GOALS, goalsMet, weekEnds, weekOf, raidLoss, RING_SHOP, sigilGain } from '../hooks/guild.ts'
import { asHorse, BREED, HORSE, HORSES, horseBoost, levelCap, trainCost } from '../hooks/horse.ts'
import { dyeCost, HAT_LIST, ownsHat } from '../hooks/looks.ts'
import { WARDROBE } from '../hooks/wardrobe.ts'
import { asXmas, daysLeft, JOIN, PRESENTS, seasonOf, starOf, TASKS, TREE, treeArt, treeOf, XMAS_SHOP, bossHit, bossLife, CHORES, choresReady } from '../hooks/xmas.ts'
import { newDuo, pickDuo } from '../hooks/duo.ts'
import { drawWeapons, duelHit, duelPrize } from '../hooks/duel.ts'
import type { Duo, DuoMove } from '../hooks/duo.ts'
import { CANDY, leastIn, hitsFor, hitParty, leaveParty, mostIn, newParty, partyWon } from '../hooks/dragons.ts'
import type { Member, Party } from '../hooks/dragons.ts'
import { GAME_SPRITES, ICONS } from '../hooks/game-sprites.ts'

const NOW = 1_700_000_000_000
const props = { hasSurvey: false, isWorking: false, maxRows: 20, bodyColumns: 160, scroll: { offset: 0, bodyRows: 20 }, view: {} }
const BAND = { plugin: 'clawdsito', component: 'AbovePrompt', props } as const
const BAG = { plugin: 'clawdsito', component: 'Pane', requestId: 'clawd', props: { title: 'Clawd', isFocused: false, bodyColumns: 40, placement: 'dock', scroll: { offset: 0, bodyRows: 30 }, view: {} } } as const
/** The panel; a button keeps its name in the tests although its key changes once pressed. */
let clockOfWorld = () => NOW
const panel = async ($: any, target: any) => {
  const bag = await $.ui.mount(target) as any
  // en el escritorio, lo que cuenta hacia atrás lo dibuja clock.tsx: se busca por lo que dice
  const find = async (what: any) => {
    const hit = await bag.find(what)
    if (hit || what.type !== 'Text' || !what.text) return hit
    return (await bag.findAll({ type: 'Client' })).find((c: any) => {
      const told = c.props?.props?.text
      if (!String(c.key).startsWith('reloj-') || !told) return false
      const text = told.replace(/⟦(\d+)⟧/g, (_: string, at: string) => clockText(+at - clockOfWorld()))
      return typeof what.text === 'string' ? text === what.text : what.text.test(text)
    })
  }
  const press = async ({ key }: { key: string }) => {
    const drawn = (await bag.findAll({ type: 'Button' })).map((b: any) => b.key)
    return bag.press({ key: drawn.find((k: string) => k === key || k.startsWith(`${key}~`)) ?? key })
  }
  return { press, ...Object.fromEntries(['drawn', 'find', 'findAll', 'input', 'pointer', 'post', 'key', 'unmount', 'update', 'redraw'].filter(name => bag[name]).map(name => [name, (...args: unknown[]) => bag[name](...args)])), find } as any
}

function world(on: any, opts: { now?: number; game?: unknown; full?: boolean; song?: string | null } = {}) {
  const clock = mock.clock(on, { now: opts.now ?? NOW })
  clockOfWorld = () => clock.now()
  const store = new Map<string, unknown>(opts.game ? [[(opts.game as any).v === 2 ? 'aventura' : 'partida', opts.game]] : [])
  const opened: string[] = []
  const ran: string[] = []
  const sprites: string[] = [] // la animación de cada cuadro que pintó la terminal
  const player = { song: opts.song ?? '' }
  const programs = { ran: [] as string[][], code: 0 } // lo demás que corre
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
    else programs.ran.push(e.argv)
    if (e.argv[0] === 'playerctl' && opts.song === null) throw new Error('ENOENT')
    return { value: { exitCode: e.argv[1] === 'plugin' ? programs.code : 0, stdout: e.argv[0] === 'playerctl' ? player.song : '14\n', stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }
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
  return { clock, store, opened, toasts, ran, programs, player, sprites, game: () => asGame(store.get(store.has('cuenta') ? 'partida-cuenta' : 'aventura')) }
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

const unsealed: { world: Record<string, number> } = { world: Object.fromEntries([1, 2, 3, 4, 5].map(k => [`vacio${k}`, NOW + 9 * 86_400_000])) }
/** Los dibujos distintos de un clip: un cuadro que se repite se dibuja una sola vez. */
const drawings = (name: string) => 1 + GAME_SPRITES[name]!.deltas.filter(Boolean).length

test('las tablas cierran: todo objeto se consigue, tiene ícono y dibujo, y todo monstruo está dibujado', async () => {
  const listed = KINDS.flatMap(k => k.items)
  expect([...listed].sort()).toEqual([...ITEMS].sort())
  for (const item of ITEMS) expect([item, !!ICONS[item], !!GAME_SPRITES[`Loot_${item}`]]).toEqual([item, true, true])
  expect(AREAS.length).toBe(15)
  for (const area of AREAS) {
    for (const { id } of area.hunt) expect([id, !!GAME_SPRITES[`Hunt_${id}`], !!GAME_SPRITES[`Foe_${id}`]]).toEqual([id, true, true])
    for (const { id } of area.adventure) expect([id, !!GAME_SPRITES[`Win_${id}`]]).toEqual([id, true])
  }
  DUNGEONS.forEach((_, i) => { for (const kind of ['Fight', 'Guard', 'Win']) expect(!!GAME_SPRITES[`${kind}_dragon${i + 1}`]).toBe(true) })
  for (const kind of ['Guard', 'Win']) expect(!!GAME_SPRITES[`${kind}_dragon10`]).toBe(true)
  for (const n of [11, 12, 13, 14, 15]) for (const kind of ['Fight', 'Guard', 'Win']) expect([n, !!dungeonOf(n - 1), !!GAME_SPRITES[`${kind}_dragon${n}`]]).toEqual([n, true, true])
  expect(dungeonOf(9)).toBe(undefined)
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
    // lo que se ve son dibujos que existen, y dan la respuesta
    for (const name of q.show ?? []) expect(ICONS[name]).toBeDefined()
    if (q.show?.length === 5) expect(String(q.show.filter(l => l === (q.ask.includes('épicos') ? 'epico' : q.ask.includes('súper') ? 'super' : 'tronco')).length)).toBe(q.answer)
    expect(asGame({ ...at(6), quiz: q } as never).quiz).toEqual(q)
  }
})

for (const surface of ['desktop', 'terminal'] as const) test(`entrenar muestra dibujos, y en la terminal palabras: ${surface}`, async ($, on) => {
  world(on, { game: at(3, { quiz: { ask: '¿Cuántos troncos épicos hay?', show: ['epico', 'tronco', 'epico', 'super', 'tronco'], words: 'En el bosque hay: épico, común, épico, súper, común. ¿Cuántos troncos épicos hay?', options: ['0', '1', '2', '3', '4', '5'], answer: '2' } }) })
  await boot($)
  const bag = await panel($, { ...BAG, surface } as never)
  const words = await bag.find({ type: 'Text', text: /^En el bosque hay/ })
  if (surface === 'terminal') expect(words).toBeDefined()
  else {
    expect(words).toBeUndefined()
    expect(await bag.find({ type: 'Text', text: /^¿Cuántos troncos épicos hay\?$/ })).toBeDefined()
  }
  await bag.press({ key: 'opcion-2' })
  await bag.unmount()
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

for (const part of [0, 1, 2]) test(`cada calabozo se puede con lo que recomienda y cuesta sin el nivel: ${part + 1} de 3`, async () => {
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
  const table = DUNGEONS.flatMap((d, i) => (i % 3 === part ? [[rate(i, d.level), rate(i, Math.max(1, d.level - 4))]] : []))
  for (const [now] of table) expect(now!).toBeGreaterThan(0.4)
  for (const [now, early] of table) expect(now! + 0.05).toBeGreaterThan(early!)
})

test('pasa la partida de la primera versión y repara una dañada', async () => {
  const g = fromFirst({ v: 1, coins: 60, xp: 130, items: { piedra: 10, hierro: 1, madera: 4, sardina: 2, trucha: 1, gema: 1 }, potions: 2 })
  expect(g).toMatchObject({ v: 2, level: 3, xp: 0, coins: 250 + 60 + 10 + 8, potions: 2, items: { tronco: 4, pez: 3, rubi: 1 }, area: 1, life: 110 })
  expect(fromFirst(undefined)).toEqual(newGame())
  expect(asGame({ coins: -3, level: 'x', area: 99, here: 50, items: { tronco: 2.7, pez: null }, gear: { espada: 'nada' }, otra: 1 })).toMatchObject({ coins: 0, level: 1, area: 15, here: 15, items: { tronco: 2 }, gear: { espada: '' }, otra: 1 })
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
    expect(art.source.match(/<g visibility/g).length).toBe(drawings(sprite))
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
        expect([name, source.match(/<g visibility/g).length]).toEqual([name, drawings(name)])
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
    const bag = await panel($, { ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await shows(/^6\.700( monedas)?$/)
    await shows(/Ataque 9 \(tiene \d+\)/)
    // taller
    await bag.press({ key: 'ver-taller' })
    await bag.press({ key: 'juntar-epico' })
    await bag.press({ key: 'fabricar-espada-madera' })
    await bag.press({ key: 'fabricar-armadura-pez' })
    expect(w.game().gear).toMatchObject({ espada: 'madera', armadura: 'pez' })
    // cada tanto el artesano recupera algún material: de acá en más, sin eso
    expect(w.game().items.tronco - 15 <= 6).toBe(true)
    w.store.set('aventura', { ...w.game(), items: { tronco: 15, caja0: 1 } })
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
    if (w.game().fight) await shows(/Peleando/) // a veces el primer golpe ya lo vence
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
    const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
    for (let i = part; i < 9; i += 3) {
      const inside = enter({ ...ready(i), life: 5000, level: 900 }, NOW)!
      const d = DUNGEONS[i]!
      const check = async (kind: string) => {
        await w.clock.advance(300)
        const { source } = await clip(ui)
        const name = `${kind}_dragon${i + 1}`
        expect(source.length).toBeLessThan(131_072)
        expect([name, source.match(/<g visibility/g).length]).toEqual([name, drawings(name)])
        await w.clock.advance(9000)
      }
      // uno de cada cien golpes duerme al dragón y la pelea termina ahí: se pelea de nuevo
      for (let tries = 0; tries < 5; tries++) {
        w.store.set('aventura', { ...inside, fight: { ...inside.fight!, hp: 1e7, max: 1e7 } })
        await run($, 'calabozo')
        await bag.press({ key: d.moves.at(-1) === 'cura' || d.moves.at(-1) === 'esquiva' ? d.moves.at(-1)! : 'mordida' })
        if (w.game().fight) break
        await w.clock.advance(20_000)
      }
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
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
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
  expect(won.game).toMatchObject({ coins: 250_005, key: false, life: 200, duo: 7, area: 11, done: { calabozo10: 1 } })
  expect(cashDuo(won.game, 7, true, NOW)).toBe(null)
  expect(duoReady({ ...won.game, key: true }, NOW)).toBe(false)
  expect(cashDuo(g, 7, false, NOW)!.game).toMatchObject({ coins: 5, key: false, life: 1, done: {} })
  expect(asGame(JSON.parse(JSON.stringify(won.game)))).toEqual(won.game)
})

const fighter = (id: number): Member => ({ id, nick: id === 1 ? 'Vale' : 'Beto', attack: 9, defense: 14, life: 100, max: 100, gone: false })
const KEY = 'S'.repeat(40)
/** Un servidor de mentira con las reglas del verdadero, su propio reloj (una hora adelantado) y un amigo, Beto, que juega solo. */
function server(on: any, w: ReturnType<typeof world>, mine?: any) {
  const s = {
    asked: [] as any[], hold: null as Promise<void> | null, up: true, gone: false, lost: false, refuse: '', signed: false, circle: true, game: mine ? asGame(mine) : newGame(), random: () => 0.5, now: () => w.clock.now() + 3_600_000,
    asks: [] as any[], more: [] as any[], events: [] as any[], eventsOver: [] as any[], trigger: '', guild: null as any, guildAsks: [] as any[], lottery: { pot: 0, people: 0, last: null } as any, giant: 1_000_000, boss: null as any, bossOver: [] as any[],
    mates: 1, duel: null as any, duels: [] as any[], gifts: [] as any[], group: null as any, state: null as Party | null, past: [] as any[], given: new Map<string, any>(), fight: null as any, duo: newDuo() as Duo,
    beto: { id: 2, nick: 'Beto', level: 70, area: 10, attack: 400, defense: 400, ready: true, can: true, key: true, doing: 'pescando', ago: 5000, name: 'Pinza', color: '#3dbec4', hat: 'vikingo' },
  }
  if (mine) { // ya vinculada; las esperas de la partida están en el reloj de esta computadora
    w.store.set('cuenta', { secret: KEY })
    w.store.set('partida-cuenta', mine)
  }
  on('http.fetch', async (_: any, e: any) => {
    if (!s.up) throw new Error('sin red')
    const body = JSON.parse(e.init?.body ?? e.body)
    s.asked.push(body)
    const say = (status: number, value: unknown) => ({ value: { status, ok: status === 200, headers: {}, text: JSON.stringify(value) } })
    if (body.op === 'entrar' && body.nick === 'beto') return say(409, { error: 'Ya hay alguien con ese apodo. Elegí otro.' })
    if (body.op === 'acceso') return say(200, { device: 'aparato', code: 'ABCD-EFGH', every: 5, left: 1800 })
    if (body.op === 'esperar' && !s.signed) return say(200, { wait: true })
    if (body.op !== 'esperar' && (s.gone || body.secret !== KEY)) return say(409, { error: 'Esta computadora ya no está vinculada.' })
    if (body.op === 'cerrar') return say(200, { left: true })
    if (body.op === 'entrar') s.circle = true
    if (body.op === 'agregar') { if (!/^(beto|caro)$/i.test(body.nick)) return say(409, { error: 'No hay nadie con ese apodo.' }); s.asks = [{ id: 3, nick: 'Caro', mine: true }] }
    if (body.op === 'aceptarAmigo') { s.asks = s.asks.filter((a: any) => a.id !== body.other); s.more.push({ ...s.beto, id: body.other, nick: 'Dani' }) }
    if (body.op === 'quitarAmigo') { s.asks = s.asks.filter((a: any) => a.id !== body.other); s.more = s.more.filter((f: any) => f.id !== body.other) }
    if (body.op === 'salir') s.circle = false
    if (body.op === 'duelo') s.duel = { id: 31, status: 'espera', mine: true, other: 2, weapons: [], picked: '', left: 600_000 }
    if (body.op === 'batirse') s.duel = { ...s.duel, status: 'pelea', weapons: ['daga', 'regla', 'iman'] }
    if (body.op === 'rechazar') s.duel = null
    if (body.op === 'arma') { s.duel = null; s.duels = [{ id: 31, other: 2, hit: 90, back: 40, weapon: body.weapon, against: 'iman', xp: 50, coins: 700 }] }
    if (body.op === 'regalar' && !s.given.has(body.nonce)) {
      if (s.refuse) return say(409, { error: s.refuse })
      const after = giveAway(s.game, body.what, body.n)
      if (!after) return say(409, { error: 'No tenés eso para regalar.' })
      s.game = after
      s.given.set(body.nonce, body)
      if (s.lost) { s.lost = false; throw new Error('se cortó antes de la respuesta') }
    }
    if (body.op === 'invitar') { s.group ??= { id: 7, status: 'espera', host: 1, dungeon: body.dungeon ?? s.game.area - 1, in: [1], invited: [] }; if (body.other) s.group.invited.push(body.other) }
    if (body.op === 'sumarse') { s.group.in = [2, 1]; s.group.invited = [] }
    if (body.op === 'declinar') s.group = null
    if (body.op === 'dejar') s.group = null
    if (body.op === 'empezar') { s.group.status = 'pelea'; s.state = newParty(s.group.dungeon, [1, 2].map(fighter), 1_000) }
    if (body.op === 'golpe') {
      s.state = hitParty(s.state!, 1, body.step, body.move, () => 0.5) ?? s.state
      if (!s.state!.end) s.state = hitParty(s.state!, 2, s.state!.step, 'mordida', () => 0.5)!
      if (s.state!.end) { s.past = [{ id: 7, dungeon: s.group.dungeon, won: s.state!.end === 'gana', life: s.state!.members[0]!.life, text: s.state!.text, coins: 20_000 }]; s.group = null }
    }
    let extra: any = null
    if (body.op === 'gremio') {
      if (body.what === 'aceptar') { s.guild = { id: body.guild, name: 'Los pinza', owner: false, points: 90, total: 700, sigil: 0, invited: [], members: [{ id: 2, nick: 'Beto', points: 90 }, { id: 1, nick: 'Vale', points: 0 }], rivals: [] }; s.guildAsks = [] }
      if (body.what === 'asaltar') { const hit = raid(s.game, s.now(), s.random)!; s.game = hit.game; s.guild.points += hit.points; extra = { points: hit.points } }
      if (body.what === 'cobrar') { const got = cashGuild(s.game, weekOf(s.now()), goalsMet(s.guild.points, 2), 700)!; s.game = got.game; extra = { coins: got.coins, epic: got.epic, rings: got.rings } }
      if (body.what === 'reforzar') { s.game = fortify(s.game, s.now())!; s.guild.sigil += 7; extra = { gain: 7 } }
      if (body.what === 'tarea') { s.game = payTask(s.game, body.task, s.now())!; extra = { rings: 5 } }
      if (body.what === 'irse') s.guild = null
    }
    if (body.op === 'santevil') { const hit = hitBoss(s.game, s.now(), s.random); if (!hit) return say(409, { error: 'Todavía no podés pegarle de nuevo.' }); s.game = hit.game; s.boss = { ...s.boss, hp: s.boss.hp - hit.damage, mine: s.boss.mine + hit.damage }; extra = { damage: hit.damage, beaten: false } }
    if (body.op === 'gigante') { const paid = stakeGiant(s.game, body.bet, s.now()); if (!paid) return say(409, { error: 'Ahora no se puede apostar eso.' }); const roll = rollGiant(s.giant, body.bet, s.random); s.game = roll.won ? winGiant(paid, s.giant) : paid; extra = { ...roll, bet: body.bet, prize: roll.won ? s.giant : 0 }; s.giant = roll.won ? GIANT.base : s.giant + body.bet / 2 }
    if (body.op === 'mejorar') s.game = { ...s.game, epic: s.game.epic - BOON.price, world: { ...s.game.world, [body.kind]: s.now() + BOON.ms } }
    if (body.op === 'codigo') s.game = cashCode(s.game, 5, { coins: 700, epic: 3 }) ?? s.game
    if (body.op === 'dados') Object.assign(s, body.what === 'pedir' ? { dice: { id: 8, mine: true, other: body.other, bet: body.bet, own: [], theirs: [] } } : { dice: null, dices: body.what === 'tirar' ? [{ id: body.dice, mine: false, other: 2, bet: 500, own: [6, 5], theirs: [1, 2] }] : [] })
    if (body.op === 'casarse') s.beto = { ...s.beto, wed: body.what === 'separarse' ? '' : (s.beto as any).wed === 'pide' ? 'si' : 'pedido' } as any
    if (body.op === 'jugada' && body.act === 'cazarJuntos' && (s.beto as any).wed === 'si') body.args = { ...body.args, mate: s.beto }
    if (body.op === 'galaxia') s.fight = { id: 5, status: 'espera', role: 'ataca', mine: true, other: body.other, space: newSpace(1, { ataca: 0, defiende: 0 }) }
    if (body.op === 'retar') s.fight = { id: 5, status: 'espera', role: body.role, mine: true, other: 2 }
    if (body.op === 'aceptar') s.fight.status = 'pelea'
    if (body.op === 'irse') s.fight = null
    if (body.op === 'jugar' && s.fight.space) {
      s.fight.space = pickStep(pickStep(s.fight.space, 'defiende', 'esperar', () => 0.5)!, 'ataca', body.move, () => 0.5)!
    } else if (body.op === 'jugar') {
      if (s.duo.life.defiende > 0) s.duo = pickDuo(s.duo, 'defiende', DEFENDS[1]![s.duo.round - 1] ?? 'proteger')!
      s.duo = pickDuo(s.duo, 'ataca', body.move)!
      if (s.duo.end) s.fight.status = s.duo.end
    }
    const over = ['gana', 'pierde'].includes(s.fight?.status)
    if (over) s.game = cashDuo(s.game, s.fight.id, s.fight.status === 'gana', s.now(), () => 0)?.game ?? s.game
    for (const past of s.past) s.game = cashParty(s.game, past, s.now(), () => 0)?.game ?? s.game
    s.game = cashDuels(s.game, s.duels) ?? s.game
    s.game = takeGifts(s.game, s.gifts) ?? s.game
    const out = body.op === 'jugada' ? play(s.game, body.act, body.args, s.now(), s.random) : null
    if (out) s.game = out.game
    const shown = { now: s.now(), game: { ...s.game, quiz: s.game.quiz && { ...s.game.quiz, answer: '' } }, ...(body.op === 'esperar' ? { secret: KEY, note: '' } : {}) }
    if (body.op === 'jugada') return say(200, { ...shown, out: out && { ...out, game: undefined, ...(s.trigger ? { event: s.trigger } : {}) } })
    if (body.op === 'evento') s.events = s.events.map(x => (x.id === body.event ? { ...x, joined: true, people: x.people + 1 } : x))
    if (!s.circle) return say(200, shown)
    const answer = say(200, {
      ...shown, out: extra, guild: s.guild, guildAsks: s.guildAsks, giant: s.giant, lottery: s.lottery, boss: s.boss, bossOver: s.bossOver.filter(b => b.id > body.seen?.boss), me: 1, nick: 'Vale', mates: s.mates, group: { name: 'Amigos' }, players: [{ ...profileOf(s.game, s.now()), id: 1, nick: 'Vale', ago: 0 }, s.beto, ...s.more], asks: s.asks,
      party: s.group?.in.includes(1) ? { ...s.group, ...(s.group.status === 'pelea' ? { ...s.state, left: 290_000 } : { members: s.group.in.map(fighter) }) } : null,
      lobbies: s.group && !s.group.in.includes(1) ? [{ ...s.group, members: s.group.in.map(fighter) }] : [], parties: s.past.filter(p => p.id > body.seen?.party),
      duel: s.duel, duels: s.duels.filter(d => d.id > body.seen?.dueled), gifts: s.gifts.filter(g => g.id > body.seen?.gifted), events: s.events, dices: (s as any).dices?.filter((x: any) => x.id > body.seen?.dice) ?? [], dice: (s as any).dice ?? null, eventsOver: s.eventsOver.filter(x => x.id > (isMeet(x.kind) ? body.seen?.meet : body.seen?.event)),
      ended: over && s.fight.id > body.seen?.duo ? { id: s.fight.id, won: s.fight.status === 'gana', other: 2, text: s.duo.text, coins: 250_000 } : null,
      fight: s.fight && { ...s.fight, round: s.duo.round, charge: s.duo.charge, life: s.duo.life, text: s.duo.text, shielded: s.duo.shielded, picked: false, waiting: true },
    })
    if (body.op === 'ver') await s.hold // la respuesta ya está hecha, pero tarda en llegar
    return answer
  })
  return s
}
const say = async ($: any, command: string, args = '') => (await $.command.run({ command, args } as never) as any).text as string

test('una llave paga un solo dragón, aunque se gane en dos grupos a la vez', () => {
  const g = at(1, { key: true, coins: 0 })
  const past = { id: 4, dungeon: 0, won: true, life: 9, text: '' }
  const first = cashParty(g, past, NOW, () => 0)!
  expect([first.coins > 0, first.game.key, first.game.done.calabozo1]).toEqual([true, false, 1])
  const second = cashParty(first.game, { ...past, id: 5 }, NOW, () => 0)!
  expect([second.coins, second.game.party, second.game.coins, second.game.done.calabozo1]).toEqual([0, 5, first.game.coins, 1])
  const duo = cashDuo(at(10, { key: true }), 7, true, NOW, () => 0)!
  expect([duo.coins > 0, cashDuo(duo.game, 8, true, NOW, () => 0)!.coins]).toEqual([true, 0])
})

test('una consulta lenta que salió antes de la jugada no la deshace en la pantalla', async ($, on) => {
  const w = world(on, { game: at(2) })
  const s = server(on, w, at(2, { coins: 1000 }))
  await boot($)
  await w.clock.advance(1000)
  let arrive = () => {}
  s.hold = new Promise<void>(ok => { arrive = ok })
  const looks = () => s.asked.filter((b: any) => b.op === 'ver').length
  const before = looks()
  for (let i = 0; i < 1200 && looks() === before; i++) await w.clock.advance(1000)
  expect(looks()).toBe(before + 1)
  await run($, 'cazar')
  const { coins } = s.game
  expect([coins > 1000, w.game().coins]).toEqual([true, coins])
  arrive()
  await w.clock.advance(1000)
  expect([w.game().coins, w.game().next.cazar! > 0]).toEqual([coins, true])
  s.hold = null
  s.game = { ...s.game, coins: coins + 5 } // y la próxima consulta sí trae lo nuevo
  await w.clock.advance(20 * 60_000)
  expect(w.game().coins).toBe(coins + 5)
})

test('al abrir, lo que terminó antes va al historial con un solo aviso y sin actuarlo; lo que termina después, sí', async ($, on) => {
  const w = world(on, { game: at(2) })
  const s = server(on, w, at(6, { party: 0 }))
  const old = (id: number) => ({ id, dungeon: 0, won: true, life: 50, text: '', coins: 100, solo: true })
  s.past = Array.from({ length: 5 }, (_, i) => old(i + 1))
  w.store.set('visto', { dice: 0, duo: 0, party: 0, dueled: 0, gifted: 0, event: 0, meet: 0, boss: 0, lotto: 0 })
  await boot($)
  const told = () => w.toasts.map(t => t.text).filter(t => /venció a|novedades/.test(t))
  await w.clock.advance(1000)
  expect(told()).toEqual(['5 novedades desde la última vez. Están en Historial.'])
  expect((w.store.get('historial') as any[]).filter(t => /^grupo-/.test(t.id)).length).toBe(5)
  expect((w.store.get('visto') as any).party).toBe(5)
  await w.clock.advance(20 * 60_000) // las siguientes consultas no traen nada
  const acted = () => s.asked.some((b: any) => b.doing === 'peleando') // lo que hace Clawd viaja en cada consulta
  expect(acted()).toBe(false)
  s.past = [old(6)]
  await w.clock.advance(20 * 60_000)
  expect(acted()).toBe(true)
  expect(told().slice(1)).toEqual([expect.stringMatching(/venció a/)])
})

test('sin cuenta no se manda nada; entrar con Google, elegir apodo y salir', { timeoutMs: 20_000 }, async ($, on) => {
  const w = world(on, { game: at(2, { coins: 77 }) })
  const s = server(on, w)
  s.circle = false
  await boot($)
  await run($, 'talar')
  await w.clock.advance(30 * 60_000)
  expect(s.asked).toEqual([])
  expect(await say($, 'amigos')).toMatch(/google\.com\/device.*este código: ABCD-EFGH/)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  expect(await bag.find({ type: 'Text', text: /^ABCD-EFGH$/ })).toBeDefined()
  await w.clock.advance(12_000)
  expect(w.store.has('cuenta')).toBe(false)
  s.signed = true
  await w.clock.advance(6_000)
  expect(w.store.get('cuenta')).toEqual({ secret: KEY })
  expect(await bag.find({ type: 'Text', text: /^Beto$/ })).toBeUndefined()
  expect(await say($, 'cuenta')).toMatch(/Falta tu apodo/)
  await bag.input({ key: 'apodo', text: 'beto' })
  expect(await bag.find({ type: 'Text', text: /Ya hay alguien con ese apodo/ })).toBeDefined()
  await bag.input({ key: 'apodo', text: 'Vale' })
  expect(await bag.find({ type: 'Text', text: /^Beto$/ })).toBeDefined()
  expect(w.game()).toMatchObject({ coins: 250, area: 1 }) // la partida de la cuenta, no la de esta computadora
  await bag.unmount()
  expect(await say($, 'cuenta')).toMatch(/usa tu cuenta, y tus amigos te ven como Vale/)
  expect(await say($, 'amigos')).toMatch(/Amigos\n1\. Beto: área 10, nivel 70\n2\. Vale: área 1/)
  // lo que se manda es solo del juego
  expect(Object.keys(s.asked.at(-1)).sort()).toEqual(['build', 'doing', 'op', 'secret', 'seen'])
  s.up = false
  expect(await run($, 'talar')).toMatch(/No hay conexión/)
  s.up = true
  expect(await say($, 'cuenta', 'salir')).toMatch(/ya no usa tu cuenta/)
  expect(w.game()).toMatchObject({ coins: 77, area: 2 }) // vuelve la de esta computadora
  const n = s.asked.length
  await w.clock.advance(30 * 60_000)
  expect(s.asked.length).toBe(n)
})

test('el código de Google vence, y una computadora desvinculada vuelve a su partida', async ($, on) => {
  const w = world(on)
  const s = server(on, w)
  await boot($)
  await say($, 'cuenta')
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await w.clock.advance(31 * 60_000)
  expect(await bag.find({ type: 'Text', text: /código de Google venció/ })).toBeDefined()
  await bag.press({ key: 'entrar-cuenta' })
  s.signed = true
  await w.clock.advance(6_000)
  expect(w.store.has('cuenta')).toBe(true)
  s.gone = true
  expect(await run($, 'cazar')).toMatch(/ya no está vinculada/)
  expect(w.store.has('cuenta')).toBe(false)
  await bag.unmount()
})

test('con cuenta manda el servidor: ni el reloj ni la partida guardada acá cambian nada', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(1, { coins: 300 }))
  await boot($)
  await w.clock.advance(100)
  expect(await run($, 'talar')).toMatch(/trajo/)
  expect(await run($, 'talar')).toMatch(/Puede volver a trabajar en 5:00/) // la espera, pasada al reloj de acá
  // alguien edita lo guardado en su computadora
  w.store.set('partida-cuenta', { ...w.game(), coins: 9_000_000, next: {}, items: { ultra: 50 } })
  expect(await run($, 'talar')).toMatch(/Puede volver a trabajar en/)
  expect(w.game()).toMatchObject({ coins: 300, items: { tronco: s.game.items.tronco } })
  expect(w.game().items.ultra).toBeUndefined()
  // la pregunta llega sin la respuesta
  s.game = { ...s.game, area: 2 }
  await run($, 'entrenar')
  expect(w.game().quiz).toMatchObject({ answer: '' })
})

test('las jugadas rechazan lo tramposo', () => {
  const rich = at(5, { coins: 1_000_000, items: { tronco: 50, caja0: 1 } })
  const bad: [string, Record<string, unknown>][] = [
    ['constructor', {}], ['__proto__', {}], ['pociones', { n: -5 }], ['pociones', { n: 1.5 }], ['pociones', { n: '3' }], ['vender', { item: 'tronco', n: -1 }], ['vender', { item: '__proto__', n: 1 }], ['juntar', { item: 'epico', n: 1e12 }],
    ['separar', { item: 'tronco', n: 1 }], ['cambiar', { give: 'tronco', get: 'ultra', n: 1 }], ['refuerzo', { i: 'length' }], ['refuerzo', { i: 9 }], ['refuerzo', { i: -1 }], ['caja', { box: 'tronco' }], ['abrir', { box: 'caja4' }], ['fabricar', { slot: 'constructor', id: 'x' }],
    ['viajar', { area: 6 }], ['viajar', { area: 0 }], ['golpe', { move: 'poder' }], ['contestar', { option: 'x' }], ['trabajar', { job: 'toString' }], ['entrar', {}], ['color', { color: '#000000' }], ['color', { color: 'red"/><script>' }],
    ['sombrero', { hat: 'crown' }], ['sombrero', { hat: 'constructor' }], ['comprarSombrero', { hat: 'vikingo' }], ['comprarSombrero', { hat: 'crown' }], ['nombre', { name: '<>' }],
  ]
  for (const [act, args] of bad) expect([act, args, play(rich, act, args, NOW)]).toEqual([act, args, null])
  const once = play(rich, 'respuesta', {}, NOW)!.game
  expect(play(once, 'respuesta', {}, NOW + 5_000)).toBe(null)
  expect(play(once, 'respuesta', {}, NOW + 21_000)).toBeDefined()
})

test('color y sombreros: el primero gratis, el resto se paga o se gana', () => {
  const g = at(3, { coins: 10_000 })
  const red = play(g, 'color', { color: '#e0484d' }, NOW)!.game
  expect(red).toMatchObject({ coins: 10_000, color: '#e0484d', dyed: 1 })
  expect(dyeCost(red)).toBe(4_500)
  const blue = play(red, 'color', { color: '#4f9be8' }, NOW)!.game
  expect(blue.coins).toBe(5_500)
  expect(play(blue, 'color', { color: '' }, NOW)!.game).toMatchObject({ coins: 5_500, color: '' })
  expect(play({ ...blue, coins: 10 }, 'color', { color: '#e0484d' }, NOW)).toBe(null)
  const capped = play(g, 'comprarSombrero', { hat: 'gorra' }, NOW)!.game
  expect(capped).toMatchObject({ coins: 9_500, hat: 'gorra', hats: ['gorra'] })
  expect(play(capped, 'comprarSombrero', { hat: 'gorra' }, NOW)).toBe(null)
  expect(play({ ...g, done: { calabozo1: 1 } }, 'sombrero', { hat: 'vikingo' }, NOW)!.game.hat).toBe('vikingo')
  expect(ownsHat(newGame(), 'ninja')).toBe(true)
  for (const [id, { price, goal }] of Object.entries(HAT_LIST)) expect([id, !!WARDROBE[id], (price === undefined) !== (goal === undefined)]).toEqual([id, true, true])
  for (const [id, { art, more, colors }] of Object.entries(WARDROBE)) for (const frame of [art, ...(more ?? [])]) {
    expect([id, frame.length, new Set(frame.map(row => row.length)).size]).toEqual([id, art.length, 1])
    for (const c of frame.join('')) if (c !== '.' && !colors[c]) throw new Error(`${id}: falta el color ${c}`)
  }
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`personalizar desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on, { game: at(1, { coins: 600, done: { talar: 39 } }) })
    await boot($, surface)
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    const bag = await panel($, { ...BAG, surface } as never) as any
    await bag.press({ key: 'ver-look' })
    const onBand = async () => { await w.clock.advance(500); return JSON.stringify(await band.drawn()) }
    const has = async (key: string) => (await bag.findAll({ type: 'Button' })).some((b: any) => b.key === key)
    // lo que se prueba se ve arriba en el momento, sin pagar ni guardar nada
    await bag.input({ key: 'color-escrito', text: '#4F9BE8' })
    expect(/#4f9be8/.test(await onBand())).toBe(true)
    expect(w.game().color).toBe('')
    await bag.press({ key: 'no-pintar' })
    expect(/#4f9be8/.test(await onBand())).toBe(false)
    await bag.press({ key: 'muestra-7' })
    await bag.press({ key: 'ver-jugar' }) // al salir se le va
    expect(await onBand()).toMatch(/#d97757/)
    await bag.press({ key: 'ver-look' })
    await bag.press({ key: 'muestra-7' })
    if (surface === 'desktop') {
      await bag.post({ color: '#80b27f' }, { in: 'mezcla' })
      expect(await onBand()).toMatch(/#80b27f/)
      await bag.key({ in: 'mezcla', key: 'right' })
      expect(await onBand()).toMatch(/#81b27f/)
      await bag.key({ in: 'mezcla', key: 'down' })
      await bag.key({ in: 'mezcla', key: 'left' })
      expect(await onBand()).toMatch(/#81b17f/)
      await bag.pointer({ in: 'mezcla', type: 'down', x: 0, y: 0, button: 'left' })
      expect(await onBand()).not.toMatch(/#81b17f/) // apretar una barra pinta en el momento, antes de soltar
      const top = await bag.find({ type: 'Client', key: 'gemelo' })
      expect(top.props.props.film.frames.length).toBeGreaterThan(0)
      expect(top.props.props.film.colors).toContain('skin')
      expect((await bag.find({ type: 'Client', key: 'mezcla' })).props.props.art).toBeUndefined()
      await bag.pointer({ in: 'mezcla', type: 'up', x: 0, y: 0, button: 'left' })
    } else if (surface !== 'terminal') await bag.press({ key: 'Rojo-mas' })
    await w.clock.advance(181_000) // y también solo
    expect(await has('pintar')).toBe(false)
    await bag.input({ key: 'color-escrito', text: '#000000' })
    expect(await has('pintar')).toBe(false)
    await bag.input({ key: 'color-escrito', text: '#3FB27F' })
    await bag.press({ key: 'pintar' })
    expect(w.game()).toMatchObject({ color: '#3fb27f', coins: 600, dyed: 1 })
    await bag.press({ key: 'parte-sombreros' })
    await bag.press({ key: 'sombrero-crown' })
    expect(await has('comprar-crown')).toBe(false)
    expect(w.game().hat).toBeUndefined()
    await bag.press({ key: 'sombrero-gorra' })
    await bag.press({ key: 'comprar-gorra' })
    expect(w.game()).toMatchObject({ hat: 'gorra', coins: 100 })
    await bag.press({ key: 'sacar' })
    expect(w.game().hat).toBe('')
    await bag.press({ key: 'sombrero-ninja' })
    expect(w.game().hat).toBe('ninja')
    if (surface === 'desktop') {
      await w.clock.advance(3_000)
      const { source } = (await band.findAll({ type: 'Svg' })).map((x: any) => x.props).find((p: any) => /^Clawd/.test(p.alt))
      expect([/#3fb27f/.test(source), /#d97757/.test(source), /#2c4fa3/.test(source)]).toEqual([true, false, true])
    }
    await bag.press({ key: 'sombrero-lana' })
    expect(w.game().hat).toBe('ninja')
    await bag.press({ key: 'no-probar' })
    await run($, 'talar') // la número 40
    await bag.press({ key: 'sombrero-lana' })
    expect(w.game().hat).toBe('lana')
    if (surface === 'terminal') expect(w.toasts.some(t => /ganó un sombrero! Gorro de lana/.test(t.text))).toBe(true)
    await bag.unmount()
    await band.unmount()
  })

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`pelear de a dos desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on)
    const s = server(on, w, at(10, { ...EXTREME, life: 395 }))
    await boot($, surface)
    const bag = await panel($, { ...BAG, surface } as never) as any
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    expect(JSON.stringify(await bag.drawn())).toMatch(/Beto/)
    await bag.press({ key: 'amigo-2' })
    await bag.press({ key: 'volver-amigos' })
    await shows(/Estás listo/)
    await bag.press({ key: 'amigo-2' })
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
    const w = world(on)
    const s = server(on, w, at(1, { key: true, level: 5 }))
    s.beto = { ...s.beto, area: 1, ready: false }
    await boot($, surface)
    const bag = await panel($, { ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    await bag.press({ key: 'ver-jugar' })
    await bag.press({ key: 'juntar' })
    await shows(/Invitar amigos/)
    await shows(/Del área 1/)
    expect((await bag.findAll({ type: 'Button' })).some((b: any) => b.key === 'empezar' || b.key === 'entrar')).toBe(false)
    await bag.press({ key: 'amigo-2' })
    await bag.press({ key: 'invitar-2' })
    await shows(/Todavía no contestó/)
    s.group = { ...s.group, in: [1, 2], invited: [] } // Beto acepta
    await w.clock.advance(6000)
    await shows(/^Beto$/)
    await bag.press({ key: 'empezar' })
    await bag.press({ key: 'ver-jugar' })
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

test('el Clawd del menú hace lo mismo que el de arriba', async ($, on) => {
  const w = world(on, { game: at(1) })
  await boot($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const seen = new Set<string>()
  await run($, 'talar')
  for (let i = 0; i < 40; i++) {
    await w.clock.advance(1500)
    const { source } = await clip(band)
    seen.add(source)
    // paseando, el de arriba además se desliza: los pasos son los mismos
    const moves = (drawn: string) => drawn.replace(/^<svg[^>]*>/, '').replace(/^<g transform="[^"]*"><animateTransform[^>]*\/>(.*)<\/g>(?=<\/svg>$)/s, '$1')
    expect((await bag.findAll({ type: 'Svg' })).some((x: any) => moves(x.props.source) === moves(source))).toBe(true)
  }
  expect(seen.size).toBeGreaterThan(2)
  await bag.unmount()
  await band.unmount()
})

test('un botón apretado cambia de clave: el foco no le queda, aun scrolleado', async ($, on) => {
  world(on, { game: at(1, { coins: 5000 }) })
  on('ui.scroll', async () => ({}))
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  const keys = async (name: string) => (await bag.findAll({ type: 'Button' })).map((b: any) => b.key).filter((k: string) => k.split('~')[0] === name)
  await bag.press({ key: 'ver-tienda' })
  const [first] = await keys('ver-tienda')
  expect(first).not.toBe('ver-tienda')
  await ($ as any).ui.scroll({ component: 'Pane', requestId: BAG.requestId, offset: 6, by: 6, bodyRows: 30, contentRows: 80, origin: { kind: 'person' } })
  await bag.press({ key: 'ver-tienda' }) // la que ya está abierta también
  const now = await keys('ver-tienda')
  expect(now).toHaveLength(1)
  expect(now[0]).not.toBe(first)
  await bag.unmount()
})

test('después de un clic derecho, el primer scroll le saca el foco al botón', async ($, on) => {
  const w = world(on, { game: at(1, { coins: 5000 }) })
  on('ui.scroll', async () => ({}))
  on('ui.focus', { plugin: '*' }, async () => ({}))
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  const site = { component: 'Pane', requestId: BAG.requestId, origin: { kind: 'person' } }
  const keys = async () => (await bag.findAll({ type: 'Button' })).map((b: any) => b.key) as string[]
  const scroll = (offset: number) => ($ as any).ui.scroll({ ...site, offset, by: 1, bodyRows: 30, contentRows: 80 })
  const focus = (element?: string) => ($ as any).ui.focus({ ...site, ...(element ? { plugin: 'clawdsito', element } : {}) })
  const first = await keys()
  for (const start of [1, 10]) { // desde arriba de todo, y ya scrolleado
    const before = await keys()
    await focus(before[0]!)
    await w.clock.advance(400)
    expect(await keys()).toEqual(before) // sin scroll no se mueve nada: el clic izquierdo llega
    await scroll(start)
    const after = await keys()
    expect(after.filter(k => before.includes(k))).toEqual([])
    await w.clock.advance(400)
    await scroll(start + 1) // y ya suelto, no se vuelve a dibujar
    expect(await keys()).toEqual(after)
  }
  // con Tab, el scroll que trae el botón a la vista no se lo saca
  const now = await keys()
  await focus(now[1]!)
  await scroll(14)
  expect(await keys()).toEqual(now)
  expect(first.length).toBeGreaterThan(0)
  await bag.unmount()
})

test('scrolleado, el menú no cambia solo; con una jugada sí, y arriba sigue', { timeoutMs: 20_000 }, async ($, on) => {
  const w = world(on, { game: at(1, { coins: 5000 }) })
  on('ui.scroll', async () => ({ value: {} }))
  await boot($)
  await $.ui.mount({ ...BAND, surface: 'desktop' } as never) // el Clawd de arriba del menú copia al de la línea
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await run($, 'talar')
  const drawn = async () => JSON.stringify(await bag.drawn())
  const changes = async () => { let n = 0; let last = await drawn(); for (let i = 0; i < 20; i++) { await w.clock.advance(1000); const now = await drawn(); if (now !== last) n++; last = now } return n }
  // las cuentas regresivas corren solas (clock.tsx): arriba, el menú cambia nomás con lo que hace Clawd
  expect(await bag.find({ type: 'Text', text: /^Descansa \d:\d\d$/ })).toBeDefined()
  expect(await changes()).toBeGreaterThan(0)
  const scroll = (offset: number) => ($ as any).ui.scroll({ component: 'Pane', requestId: BAG.requestId, offset, by: offset || -6, bodyRows: 30, contentRows: 80, origin: { kind: 'person' } })
  await scroll(6)
  expect(await changes()).toBe(0)
  await bag.press({ key: 'ver-tienda' })
  expect(await bag.find({ type: 'Text', text: /^Cajas$/ })).toBeDefined()
  expect(await changes()).toBe(0)
  await bag.press({ key: 'ver-jugar' }) // donde hay una espera corriendo
  await scroll(0)
  expect(await changes() + await changes() + await changes()).toBeGreaterThan(0)
  await scroll(6)
  // bajado también: cuando la espera termina, el botón vuelve
  await w.clock.advance(5 * 60_000)
  expect(await bag.find({ type: 'Text', text: /^Descansa/ })).toBeUndefined()
  await bag.unmount()
})

test('scrolleado en Amigos después de un clic, las consultas no redibujan el menú; una novedad sí', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3, { coins: 500 }))
  let late = 0
  s.now = () => w.clock.now() + 3_600_000 - (late++ % 7) * 13 // la respuesta nunca tarda lo mismo
  on('ui.scroll', async () => ({ value: {} }))
  await boot($)
  await run($, 'talar') // deja una espera corriendo
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'ver-amigos' })
  await w.clock.advance(100)
  await ($ as any).ui.scroll({ component: 'Pane', requestId: BAG.requestId, offset: 6, by: 6, bodyRows: 30, contentRows: 80, origin: { kind: 'person' } })
  const drawn = async () => JSON.stringify(await bag.drawn())
  const first = await drawn()
  const asked = s.asked.length
  for (let i = 0; i < 20; i++) { s.beto.level++; await w.clock.advance(1000); expect(await drawn()).toBe(first) }
  expect(s.asked.length - asked).toBeGreaterThan(2)
  s.asks = [{ id: 5, nick: 'Dani', mine: false }]
  await w.clock.advance(6000)
  expect(await bag.find({ type: 'Text', text: /^Dani quiere ser tu amigo/ })).toBeDefined()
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

test('Haiku, el bot amigo de todos: se lo reta, se le regala y se lo invita, pero no se lo quita ni hay dados o casamiento', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(1))
  s.more = [{ ...s.beto, id: 7, nick: 'Haiku', bot: true }]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-amigos' })
  const has = async (key: string) => !!(await bag.find({ key }))
  await bag.press({ key: 'amigo-7' })
  expect([await has('duelo-7'), await has('regalar-7'), await has('dados-7'), await has('casarse-7'), await has('quitar-7')]).toEqual([true, true, false, false, false])
  await bag.press({ key: 'volver-amigos' })
  await bag.press({ key: 'amigo-2' })
  expect([await has('dados-2'), await has('quitar-2')]).toEqual([true, true])
  await bag.unmount()
})

test('amigos: se piden por apodo, se aceptan, se quitan con un sí, y el amigo de un amigo no entra en la lista', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(1))
  s.asks = [{ id: 4, nick: 'Dani', mine: false }]
  s.more = [{ ...s.beto, id: 9, nick: 'Extra', friend: false }]
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await boot($)
  await w.clock.advance(100)
  expect(await band.find({ type: 'Text', text: /^Dani quiere ser tu amigo/ })).toBeDefined()
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-amigos' })
  const list = async () => JSON.stringify(await bag.drawn())
  expect(await list()).not.toMatch(/Extra/)
  await bag.press({ key: 'aceptar-amigo-4' })
  expect(await list()).toMatch(/Dani, nivel/)
  await bag.press({ key: 'amigo-4' })
  await bag.press({ key: 'quitar-4' })
  expect(s.asked.at(-1).op).not.toBe('quitarAmigo')
  await bag.press({ key: 'quitar-no-4' })
  await bag.press({ key: 'quitar-4' })
  await bag.press({ key: 'quitar-si-4' })
  expect(await list()).not.toMatch(/Dani/)
  await bag.input({ key: 'agregar', text: 'nadie' })
  expect(await list()).toMatch(/No (hay nadie|tenés un amigo) con ese apodo/)
  await bag.input({ key: 'agregar', text: 'Caro' })
  expect(await list()).toMatch(/Falta que acepte/)
  s.asks = []
  s.more = [{ ...s.beto, id: 3, nick: 'Caro' }]
  await say($, 'amigos')
  expect(await band.find({ type: 'Text', text: /^Caro aceptó/ })).toBeDefined()
  expect(await say($, 'amigos', 'caro')).toMatch(/caro/i)
  await bag.unmount()
  await band.unmount()
})

test('una actividad no se corta: la que sigue espera, y nada queda congelado', async ($, on) => {
  const w = world(on, { game: at(1) })
  await boot($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await w.clock.advance(1000)
  const now = async () => (await clip(band)).alt as string
  await run($, 'talar')
  await w.clock.advance(100)
  const first = await clip(band)
  await run($, 'cazar')
  await $.prompt.submit({ text: 'hola' } as never)
  await $.tool.call({ tool: 'Bash', command: 'x', description: 'x' } as never)
  await w.clock.advance(500)
  expect((await clip(band)).source).toBe(first.source)
  expect(await now()).toMatch(/talando/)
  let hunted = -1
  for (let i = 0; i < 400 && hunted < 0; i++) { await w.clock.advance(50); if (/cazando/.test(await now())) hunted = i }
  expect(hunted).toBeGreaterThan(0)
  await band.unmount()
})

test('las señales dicen cuánto peligro hay', async ($, on) => {
  const w = world(on, { game: at(1, { life: 1 }) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  expect(await bag.find({ type: 'Text', text: /^(Peligro|Advertencia): / })).toBeDefined()
  expect((await bag.findAll({ type: 'Svg' })).some((x: any) => /^(Peligro|Advertencia)$/.test(x.props.alt))).toBe(true)
  await bag.unmount()
})

test('las insignias se distinguen y dicen cuál son, y la wiki se abre en la página de cada pantalla', async ($, on) => {
  const w = world(on)
  server(on, w, at(3, { cool: 600, badge: 'onda1', pins: ['onda100'] }))
  for (const kind of ['onda', 'logros']) {
    const own = Object.entries(BADGES).filter(([id]) => id.startsWith(kind)).map(([, b]) => ICONS[b.icon as keyof typeof ICONS])
    expect([own.length > 5, own.every(Boolean), new Set(own).size === own.length]).toEqual([true, true, true])
  }
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  expect(await bag.find({ type: 'Text', text: /^Onda 100: llegar a 100 de onda$/ })).toBeDefined()
  await bag.press({ key: 'ver-taller' })
  await bag.press({ key: 'ver-wiki' })
  // se abre al primer intento, sin probar los de otros sistemas ni avisar que falló
  const tries = w.programs.ran.filter((argv: string[]) => argv.at(-1)!.startsWith('https://clawdsito-wiki'))
  expect([tries.length, tries[0]!.at(-1)]).toEqual([1, 'https://clawdsito-wiki.netlify.app/taller.html'])
  expect(await bag.find({ type: 'Link' })).toBeUndefined()
  expect(((await $.command.run({ command: 'wiki' } as never)) as any).text).toMatch(/^Se abrió la wiki/)
  await bag.unmount()
})

test('los juguetes se compran una vez, con todos sus colores, y se prueban antes', async ($, on) => {
  const rich = at(3, { coins: 5_000, epic: 4 })
  const bought = play(rich, 'comprarJuguete', { id: 'voley' }, NOW)!.game
  expect([bought.coins, bought.toy, bought.toys]).toEqual([0, 'voley', ['voley']])
  expect([play(bought, 'comprarJuguete', { id: 'voley' }, NOW), play(rich, 'comprarJuguete', { id: 'boliche' }, NOW), play(rich, 'comprarJuguete', { id: 'laser' }, NOW), play(rich, 'comprarJuguete', { id: 'clasica' }, NOW)]).toEqual([null, null, null, null])
  expect([play(rich, 'comprarJuguete', { id: 'globo' }, NOW)!.game.epic, play(bought, 'juguete', { id: 'voley:3' }, NOW)!.game.toy, play(bought, 'juguete', { id: 'clasica:1' }, NOW)!.game.toy, play(bought, 'juguete', { id: 'azar' }, NOW)!.game.toy]).toEqual([1, 'voley:3', 'clasica:1', 'azar'])
  for (const id of ['voley:9', 'tenis', '', 'nada', 'toString', 3]) expect(play(bought, 'juguete', { id }, NOW)).toBe(null)
  expect([play(rich, 'juguete', { id: 'azar' }, NOW), asGame({ ...bought, toy: 'voley:2' }).toy, asGame({ ...bought, toy: 'nada', toys: ['voley', 'x'] }).toys, asGame({ ...bought, toy: 'nada' }).toy]).toEqual([null, 'voley:2', ['voley'], ''])
  const w = world(on)
  server(on, w, rich)
  await boot($)
  await w.clock.advance(100)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  const ball = async () => (await band.find({ key: 'touch' })).props.props.ball
  await bag.press({ key: 'ver-look' })
  await bag.press({ key: 'parte-juguete' })
  await bag.press({ key: 'probar-laser' })
  expect((await ball()).toy).toBe('laser')
  await bag.press({ key: 'comprar-juguete-voley' })
  await w.clock.advance(100)
  await bag.press({ key: 'color-voley-2' })
  await w.clock.advance(100)
  expect([(await ball()).toy, (await ball()).look]).toEqual(['voley', 2])
  await bag.press({ key: 'juguete-azar' })
  await w.clock.advance(100)
  expect(await bag.find({ type: 'Button', key: 'juguete-azar' })).toBeUndefined()
  await bag.unmount()
  await band.unmount()
})

test('una versión nueva avisa en el menú, y la misma no', async ($, on) => {
  const w = world(on)
  let build = 117
  const commands: string[] = []
  w.programs.code = 1
  on('command.run', { command: 'reload-plugins' }, async (_: any, e: any) => { commands.push(e.command); return new Promise(() => {}) })
  on('http.fetch', async () => ({ value: { status: 409, ok: false, headers: {}, text: JSON.stringify({ build, error: 'Tu Clawd quedó viejo.' }) } }))
  w.store.set('cuenta', { secret: KEY })
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-amigos' })
  expect(await bag.find({ type: 'Text', text: /^Hay una versión nueva/ })).toBeUndefined()
  build = 1000
  await bag.press({ key: 'ver-amigos' })
  await w.clock.advance(100)
  expect(await bag.find({ type: 'Text', text: /^Hay una versión nueva/ })).toBeDefined()
  await bag.press({ key: 'actualizar-clawd' })
  await w.clock.advance(100)
  expect(await bag.find({ type: 'Text', text: /^No se pudo actualizar solo/ })).toBeDefined()
  expect(commands).toEqual([])
  w.programs.code = 0
  await bag.press({ key: 'actualizar-clawd' })
  await w.clock.advance(100)
  expect(w.programs.ran.at(-1)).toEqual(['claude', 'plugin', 'update', 'clawdsito@clawdsito'])
  expect(commands).toEqual(['reload-plugins'])
  expect(await bag.find({ type: 'Text', text: /^Ya se instaló. Falta un paso/ })).toBeDefined()
  expect(await bag.find({ type: 'Text', text: /reload-plugins en el chat/ })).toBeDefined()
  await bag.unmount()
})

test('la tienda dice cuántas pociones hay y cuánto sale la llave', async ($, on) => {
  world(on, { game: at(1, { coins: 5000 }) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-tienda' })
  const drawn = JSON.stringify(await bag.drawn())
  expect(drawn).not.toMatch(/NaN|undefined/)
  expect(drawn).toMatch(/Poción \(\d+\)/)
  await bag.unmount()
})

test('un amigo que arma grupo avisa, y se puede sumar y salir', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(1, { key: true }))
  s.beto = { ...s.beto, area: 1, ready: false }
  s.group = { id: 7, status: 'espera', host: 2, dungeon: 0, in: [2], invited: [1] }
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  expect(await band.find({ type: 'Text', text: /^Beto te invitó a su grupo contra Dragón Abuelo/ })).toBeDefined()
  await bag.press({ key: 'ver-amigos' })
  await bag.press({ key: 'sumarse-7' })
  expect(await bag.find({ type: 'Text', text: /^(Empezando…|Empieza en .*)$/ })).toBeDefined()
  await bag.press({ key: 'dejar' })
  expect(await bag.find({ type: 'Text', text: /^(Empezando…|Empieza en .*)$/ })).toBeUndefined()
  await bag.unmount()
  await band.unmount()
})

test('una invitación avisa, y una pelea quieta deja de preguntar seguido', { timeoutMs: 20_000 }, async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(10, { ...EXTREME }))
  s.fight = { id: 9, status: 'espera', role: 'defiende', mine: false, other: 2 }
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'ver-amigos' })
  expect(await bag.find({ type: 'Text', text: /Beto te invitó a pelear/ })).toBeDefined()
  await bag.press({ key: 'aceptar' })
  expect(await bag.find({ type: 'Text', text: /Vida de Beto|Ronda 1/ })).toBeDefined()
  await bag.press({ key: 'ver-tienda' })
  const n = s.asked.length
  await w.clock.advance(60_000)
  expect(s.asked.length - n > 25 && s.asked.length - n < 35).toBe(true)
  await w.clock.advance(10 * 60_000)
  const m = s.asked.length
  await w.clock.advance(30 * 60_000)
  expect(s.asked.length - m <= 16).toBe(true) // cada 5 minutos si nadie toca nada
  await bag.unmount()
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`duelo desde el menú: ${surface}`, { timeoutMs: 20_000 }, async ($, on) => {
    const w = world(on)
    const s = server(on, w, at(3, { coins: 100 }))
    await boot($, surface)
    const bag = await panel($, { ...BAG, surface } as never) as any
    const shows = async (text: RegExp) => expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(100)
    // con la pestaña abierta, un desafío ajeno llega en segundos
    s.duel = { id: 30, status: 'espera', mine: false, other: 2, weapons: [], picked: '', left: 600_000 }
    await w.clock.advance(5_100)
    await shows(/Beto te desafía a un duelo/)
    await bag.press({ key: 'rechazar' })
    await bag.press({ key: 'amigo-2' })
    await bag.press({ key: 'duelo-2' })
    await shows(/Falta que acepte/)
    s.duel = { ...s.duel, status: 'pelea', weapons: ['daga', 'regla', 'iman'] }
    await w.clock.advance(2_100) // y lo que hace el otro, en dos
    await shows(/Está eligiendo/)
    s.duel = { ...s.duel, chosen: true }
    await w.clock.advance(2_100)
    await shows(/^Listo$/)
    await bag.press({ key: 'arma-regla' })
    expect(s.asked.find(b => b.op === 'arma')).toMatchObject({ duel: 31, weapon: 'regla' })
    expect(w.game()).toMatchObject({ coins: 800, dueled: 31, done: { duelo: 1, dueloGanado: 1 } })
    await shows(/Ganaste el duelo/)
    // terminada la pelea, el ganador baila sin parar en el mismo cuadro
    if (surface !== 'terminal') expect(JSON.stringify(await bag.drawn())).toMatch(/to=.{1,3}inline.{1,3} begin=/)
    await bag.press({ key: 'cerrar-duelo' })
    expect(JSON.stringify(await bag.drawn())).not.toMatch(/Ganaste el duelo/)
    s.duels = [{ ...s.duels[0] }] // llega de nuevo
    await w.clock.advance(60_000)
    expect(w.game().coins).toBe(800)
    // al que pierde, el otro le baila al lado
    s.duels = [{ ...s.duels[0], id: 32, hit: 20, back: 90, coins: 0, xp: 5 }]
    await w.clock.advance(60_000)
    await shows(/Perdiste el duelo/)
    if (surface !== 'terminal') expect(JSON.stringify(await bag.drawn())).toMatch(/to=.{1,3}inline.{1,3} begin=/)
    await bag.unmount()
  })

test('regalos: salen una sola vez aunque se corte, no salen si no se puede, y se reciben una vez', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3, { coins: 5000, items: { tronco: 10 } }))
  await boot($)
  await w.clock.advance(100)
  const regalar = async (args: string) => (await $.command.run({ command: 'regalar', args } as never) as any).text as string
  expect(await regalar('Beto')).toMatch(/Se escribe así/)
  expect(await regalar('Nadie 5')).toMatch(/No (hay nadie|tenés un amigo) con ese apodo/)
  expect(await regalar('beto 9.000')).toMatch(/No tenés eso/)
  expect(await regalar('beto 1.000')).toBe('Le regalaste 1.000 monedas a Beto.')
  expect(w.game()).toMatchObject({ coins: 4000, done: { regalo: 1 } })
  // llegó, pero la respuesta se perdió: se reenvía con el mismo número
  s.lost = true
  expect(await regalar('Beto 500')).toBe('Le regalaste 500 monedas a Beto.')
  expect(w.game().coins).toBe(3500)
  expect(s.given.size).toBe(2)
  // el servidor dice que no: sigue en la mochila
  s.refuse = 'Beto hoy puede recibir hasta 0 monedas más.'
  expect(await regalar('Beto 500')).toMatch(/puede recibir hasta 0/)
  expect(w.game().coins).toBe(3500)
  s.refuse = ''
  s.gifts = [{ id: 4, giver: 2, what: 'monedas', n: 250 }, { id: 5, giver: 2, what: 'tronco', n: 3 }, { id: 6, giver: 2, what: 'constructor', n: 3 }]
  await w.clock.advance(11 * 60_000)
  // llegan cerrados, una sola vez; lo que no existe no se ofrece
  expect(w.game()).toMatchObject({ coins: 3500, gifted: 6, items: { tronco: 10 }, boxes: [{ id: 4, giver: 2 }, { id: 5, giver: 2 }] })
  await w.clock.advance(30 * 60_000)
  expect(w.game().boxes.length).toBe(2)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await bag.press({ key: 'ver-amigos' })
  expect(await bag.find({ type: 'Text', text: /^Beto te mandó 2 regalos$/ })).toBeDefined()
  await bag.press({ key: 'abrir-regalo-4' })
  await w.clock.advance(100)
  expect(w.game()).toMatchObject({ coins: 3750, boxes: [{ id: 5 }] })
  expect(await bag.find({ type: 'Text', text: /^250 monedas$/ })).toBeDefined()
  await bag.press({ key: 'cerrar-regalo' })
  await bag.press({ key: 'abrir-regalo-5' })
  await w.clock.advance(100)
  expect(w.game()).toMatchObject({ items: { tronco: 13 }, boxes: [] })
  await bag.press({ key: 'cerrar-regalo' })
  // queda anotado, lo último primero
  await bag.press({ key: 'ver-historial' })
  await w.clock.advance(100)
  expect((await bag.findAll({ type: 'Text', text: /^(Beto te regaló|Le regalaste a Beto|\+3 troncos|\+250 monedas|−500 monedas)$/ })).map((t: any) => t.text)).toEqual(['Beto te regaló', '+3 troncos', 'Beto te regaló', '+250 monedas', 'Le regalaste a Beto', '−500 monedas', 'Le regalaste a Beto'])
  // un objeto, desde el menú
  await bag.press({ key: 'ver-amigos' })
  await bag.press({ key: 'amigo-2' })
  await bag.press({ key: 'regalar-2' })
  await bag.press({ key: 'dar-tronco' })
  expect(w.game().items.tronco).toBe(13) // elegir no manda nada
  await bag.press({ key: 'dar-mas' })
  await bag.press({ key: 'dar-si' })
  expect(w.game().items.tronco).toBe(11)
  await bag.press({ key: 'regalar-2' })
  await bag.press({ key: 'dar-monedas' })
  await bag.press({ key: 'dar-todo' })
  await bag.press({ key: 'dar-menos' })
  expect(JSON.stringify(await bag.drawn())).toMatch(/Regalar 2\.750 monedas/)
  // la cantidad también se escribe: nada sale hasta confirmar
  await bag.press({ key: 'dar-tronco' })
  await bag.press({ key: 'dar-elegir' })
  await bag.input({ key: 'dar-n', text: '99' })
  expect(await bag.find({ type: 'Text', text: /^Se puede hasta 11$/ })).toBeDefined()
  await bag.input({ key: 'dar-n~1', text: '7' })
  expect(await bag.find({ type: 'Input' })).toBeUndefined()
  expect(w.game().items.tronco).toBe(11)
  await bag.press({ key: 'dar-si' })
  expect(w.game().items.tronco).toBe(4)
  await bag.press({ key: 'regalar-2' })
  await bag.press({ key: 'regalar-cerrar' })
  expect(w.game().coins).toBe(3750)
  await bag.unmount()
})

for (const surface of ['terminal', 'desktop', 'vscode', 'mobile'] as const)
  test(`el nombre se cambia desde el menú y encabeza los avisos: ${surface}`, async ($, on) => {
    const w = world(on, { game: at(1, { ...EXTREME, level: 2, xp: 499, life: 100 }) })
    await boot($, surface)
    const band = await $.ui.mount({ ...BAND, surface } as never) as any
    const bag = await panel($, { ...BAG, surface } as never) as any
    await bag.press({ key: 'ver-look' })
    await bag.press({ key: 'parte-nombre' })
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
  const w = world(on)
  const s = server(on, w, at(3))
  await boot($)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  await w.clock.advance(100)
  s.gifts = [{ id: 4, giver: 2, what: 'monedas', n: 250 }]
  await w.clock.advance(60_500)
  expect(await band.find({ type: 'Text', text: /^Beto te mandó un regalo\. Abrilo en Amigos/ })).toBeDefined()
  await w.clock.advance(8000)
  expect(await band.find({ type: 'Text', text: /Beto te mandó/ })).toBeUndefined()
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

test('regalos cerrados: se abren una vez, y a una versión vieja le llegan abiertos', () => {
  const gifts = [{ id: 7, giver: 2, what: 'dorado', n: 1 }]
  const got = takeGifts(at(3), gifts)!
  expect(takeGifts(got, gifts)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(got))).boxes).toEqual([{ id: 7, giver: 2, what: 'dorado', n: 1 }])
  expect(asGame({ boxes: [{ id: 1, what: 'nada', n: 5 }, { id: 2, what: 'pez', n: -1 }, null] }).boxes).toEqual([])
  const open1 = play(got, 'abrirRegalo', { id: 7 }, NOW)!
  expect(open1.game).toMatchObject({ boxes: [], items: { dorado: 1 } })
  expect(play(open1.game, 'abrirRegalo', { id: 7 }, NOW)).toBe(null)
  expect(takeGifts(at(3), gifts, false)).toMatchObject({ boxes: [], items: { dorado: 1 } })
})
test('historial: guarda lo último, no repite lo que anotó otra sesión y descarta lo roto', () => {
  const tale = (id: string, n = 0) => ({ at: NOW + n, id, kind: 'batalla' as const, text: `t${n}`, icon: '', bits: [] })
  let all = addTale([], tale('duelo-1'))
  expect(addTale(all, tale('duelo-1', 5)).length).toBe(1)
  for (let i = 0; i < 100; i++) all = addTale(all, tale('', i))
  expect([all.length, all.at(-1)!.text]).toEqual([80, 't99'])
  expect(asTales([{ at: 1, kind: 'constructor', text: 'x' }, null, 3, { at: 1, kind: 'duelo', text: 'x', bits: [['a', 'mal'], ['b', 'vida']] }])).toEqual([{ at: 1, id: '', kind: 'duelo', text: 'x', icon: '', bits: [['b', 'vida']] }])
  expect(asTales('roto')).toEqual([])
})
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
    if (wide) expect(await line()).toBe('Clawd Lvl 1 · ♪ El Perdón · Nicky Jam')
    else expect(await line()).toBe('Clawd · ♪ El Perdón')
    await $.prompt.submit({ text: 'hi' } as never)
    const bag = await panel($, { ...BAG, surface } as never) as any
    await bag.press({ key: 'ver-mochila' })
    expect(await bag.find({ type: 'Text', text: /Nicky/ })).toBeUndefined() // la música se ve en la línea, sin botones
    w.player.song = ''
    await w.clock.advance(4000)
    expect(await line()).not.toMatch(/♪/)
    expect(await bag.find({ type: 'Text', text: /Nicky/ })).toBeUndefined()
    await bag.unmount()
    await ui.unmount()
  })

test('mientras Claude trabaja se ve la canción, y nada más', async ($, on) => {
  const w = world(on, { song: SONG })
  await boot($)
  await $.tool.call({ tool: 'Edit', file_path: '/work/a.ts' } as never)
  const ui = await $.ui.mount({ ...BAND, props: { ...props, isWorking: true }, surface: 'desktop' } as never) as any
  await w.clock.advance(1000)
  expect(await ui.find({ type: 'Text', text: /♪ El Perdón · Nicky Jam$/ })).toBeDefined()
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

const XMAS = Date.UTC(2026, 11, 28, 15)
const festiveGame = (xmas: Record<string, unknown>, more: Record<string, unknown> = {}) => at(3, { ...more, xmas: asXmas({ season: 2026, ...xmas }) })

test('la Navidad va del 1 de diciembre al 5 de enero, con la fecha de Argentina', async () => {
  expect([Date.UTC(2026, 11, 1, 2), Date.UTC(2026, 11, 1, 4), Date.UTC(2027, 0, 6, 2), Date.UTC(2027, 0, 6, 4)].map(seasonOf)).toEqual([0, 2026, 2026, 0])
  expect([daysLeft(XMAS), daysLeft(Date.UTC(2027, 0, 6, 2))]).toEqual([9, 1])
  // fuera de fecha no aparece nada, y ninguna jugada de Navidad sale
  expect(play(at(3), 'cazar', {}, NOW, () => 0.5)!.found).toBe(undefined)
  for (const act of ['calendario', 'adornar', 'premioArbol']) expect(play(festiveGame({ adornos: 9 }), act, {}, NOW)).toBe(null)
  // lo del año pasado no cuenta
  expect(play(at(3, { xmas: asXmas({ season: 2025, gifts: [9, 9, 9, 9] }) }), 'abrirNavidad', { tier: 0, n: 1 }, XMAS)).toBe(null)
})

test('en Navidad: lo que se encuentra, se abre, se junta y se adorna suma justo lo que dice', async () => {
  const hunted = play(at(3, { life: 9999 }), 'cazar', {}, XMAS, () => 0)!
  expect(hunted.found).toEqual({ copos: 1, gift: 1, baba: true })
  expect(hunted.game.xmas).toMatchObject({ copos: 1, gifts: [0, 1, 0, 0], babas: 1 })
  expect(play({ ...at(3), life: 1, gear: { espada: '', armadura: '' } }, 'cazar', {}, XMAS, () => 0.5)!.game.xmas).toBe(null) // cayó
  const rich = festiveGame({ gifts: [7, 5, 1, 1], copos: 20 })
  const joined = play(rich, 'armarNavidad', { tier: 0 }, XMAS)!.game
  expect(joined.xmas).toMatchObject({ gifts: [2, 6, 1, 1], copos: 20 - JOIN.copos[0], joined: 1 })
  expect(play(rich, 'armarNavidad', { tier: 3 }, XMAS)).toBe(null)
  for (const tier of [0, 1, 2, 3]) {
    const out = play(rich, 'abrirNavidad', { tier, n: 999 }, XMAS)!
    expect(out.game.xmas!.gifts[tier]).toBe(0)
    expect(out.game.xmas!.adornos).toBe(out.adornos)
    expect(out.game.xmas!.copos).toBe(20 + out.copos)
    expect(out.game.coins).toBe(rich.coins + out.coins)
    expect(out.game.xmas!.opened).toBe(rich.xmas!.gifts[tier]!)
  }
  for (const args of [{ tier: 4, n: 1 }, { tier: -1, n: 1 }, { tier: 0.5, n: 1 }, { tier: 0, n: -1 }, { tier: '0', n: 1 }]) expect(play(rich, 'abrirNavidad', args, XMAS)).toBe(null)
  const day = play(rich, 'calendario', {}, XMAS)!.game
  expect(day.xmas).toMatchObject({ days: 1, copos: 45, gifts: [7, 6, 1, 1] })
  expect(play(day, 'calendario', {}, XMAS + 3_600_000)).toBe(null)
  expect(play(day, 'calendario', {}, XMAS + 24 * 3_600_000)!.game.xmas!.days).toBe(2)
  const dressed = play(festiveGame({ adornos: 130 }, { items: { tronco: 50 } }), 'adornar', {}, XMAS)!.game
  expect([dressed.items.tronco, dressed.xmas!.adornos, dressed.xmas!.tree]).toEqual([10, 30, { ...TREE }])
  expect(play(dressed, 'adornar', {}, XMAS)).toBe(null)
})

test('el árbol se cobra una vez, con la estrella entera, y deja el gorro', async () => {
  const almost = { tree: TREE, opened: 30, joined: 3, babas: 3, days: 2 }
  expect(treeOf(asXmas({ season: 2026, ...almost })!)).toBe(96)
  expect(play(festiveGame(almost), 'premioArbol', {}, XMAS)).toBe(null)
  const full = festiveGame({ ...almost, days: 3 })
  expect([starOf(full.xmas!), treeOf(full.xmas!)]).toEqual([TASKS.length, 100])
  const paid = play(full, 'premioArbol', {}, XMAS)!
  expect(paid.game.coins).toBe(full.coins + paid.coins)
  expect(ownsHat(paid.game, 'navidad')).toBe(true)
  expect(play(paid.game, 'premioArbol', {}, XMAS)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(paid.game)))).toEqual(paid.game)
  for (const { id, copos } of XMAS_SHOP) {
    expect(play(festiveGame({ copos: copos - 1 }), 'comprarNavidad', { id }, XMAS)).toBe(null)
    expect(play(festiveGame({ copos }), 'comprarNavidad', { id }, XMAS)!.game.xmas!.copos).toBe(0)
  }
  const reno = play(festiveGame({ copos: 1000 }), 'comprarNavidad', { id: 'reno' }, XMAS)!.game
  expect([ownsHat(reno, 'reno'), play(reno, 'comprarNavidad', { id: 'reno' }, XMAS)]).toEqual([true, null])
  expect(treeArt(full.xmas!)).toMatch(/^<svg/)
  for (const id of ['copo', 'adorno', 'estrella', 'calendario', ...PRESENTS.map((_, i) => `regalo${i}`)]) expect([id, !!ICONS[id]]).toEqual([id, true])
})

test('la pantalla de Navidad: se entra desde Jugar, se abre el calendario y queda en el historial', async ($, on) => {
  const w = world(on, { now: XMAS, game: festiveGame({ gifts: [6, 0, 0, 0], copos: 20 }, { items: { tronco: 5 } }) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  expect(await bag.find({ type: 'Text', text: /^Calendario listo, 6 regalos para abrir$/ })).toBeDefined()
  await bag.press({ key: 'ver-navidad' })
  expect(await bag.find({ type: 'Text', text: /^Quedan 9 días$/ })).toBeDefined()
  await bag.press({ key: 'calendario' })
  await bag.press({ key: 'navidad-0' })
  await bag.press({ key: 'armar-0' })
  await bag.press({ key: 'adornar' })
  expect(w.game().xmas).toMatchObject({ days: 1, opened: 1, joined: 1, gifts: [0, 2, 0, 0] })
  expect(w.game().xmas!.tree.troncos).toBeGreaterThan(4) // el regalo pudo traer otro
  await w.clock.advance(1000)
  expect((w.store.get('historial') as any[]).filter(t => t.kind === 'navidad')).toHaveLength(4)
  await bag.unmount()
})

test('fuera de fecha, ni la tarjeta ni nada de Navidad', async ($, on) => {
  world(on, { game: at(3) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  expect(await bag.find({ type: 'Text', text: /^Navidad$/ })).toBeUndefined()
  await bag.unmount()
})

test('misiones: cada tipo se cumple con lo suyo, se cobra una vez y hace esperar', async () => {
  const cases: [string, string, number, string, Record<string, unknown>, () => number][] = [
    ['cazar', 'zombi', 3, 'cazar', {}, () => 0], ['aventura', 'bestia', 1, 'aventura', {}, () => 0], ['juntar', 'epico', 3, 'juntar', { item: 'epico', n: 2 }, () => 0],
    ['trabajar', 'talar', 4, 'trabajar', { job: 'talar' }, () => 0], ['cambiar', '', 1, 'cambiar', { give: 'pez', get: 'tronco', n: 5 }, () => 0], ['cultivar', '', 2, 'cultivar', {}, () => 0.5],
  ]
  for (const [what, id, n, act, args, random] of cases) {
    let game = at(what === 'cultivar' ? 4 : 3, { life: 99_999, items: { tronco: 500, pez: 50, semilla: 9 }, quest: { what, id, n, have: 0 } })
    let told = 0
    for (let i = 0, now = NOW; i < 8 && !questDone(game); i++, now += 3_600_000) {
      expect(play(game, 'cobrarMision', {}, now)).toBe(null)
      const out = play(game, act, args, now, random)!
      if (out.mission) told++
      game = out.game
    }
    expect([what, questDone(game), told]).toEqual([what, true, 1])
    expect(play(game, 'dejarMision', {}, NOW)).toBe(null)
    const paid = play(game, 'cobrarMision', {}, NOW)!
    expect([paid.game.quest, paid.game.coins, waitOf(paid.game, 'mision', NOW)]).toEqual([null, game.coins + paid.coins, WAITS.mision])
    expect(play(paid.game, 'cobrarMision', {}, NOW)).toBe(null)
    expect(play(paid.game, 'mision', {}, NOW)).toBe(null)
  }
  // el que no corresponde no suma, y entrenar cuenta solo si acierta
  expect(play(at(3, { life: 99_999, quest: { what: 'cazar', id: 'bebe', n: 3, have: 0 } }), 'cazar', {}, NOW, () => 0)!.game.quest!.have).toBe(0)
  const asked = play(at(3, { quest: { what: 'entrenar', id: '', n: 2, have: 0 } }), 'entrenar', {}, NOW)!.game
  expect(asked.quest!.have).toBe(0)
  expect(play(asked, 'contestar', { option: 'ninguna' }, NOW)!.game.quest!.have).toBe(0)
  expect(play(asked, 'contestar', { option: asked.quiz!.answer }, NOW)!.game.quest!.have).toBe(1)
})

test('misiones: solo se piden las que se pueden hacer en el área, y dejar una cuesta una hora', async () => {
  for (let area = 1; area <= 10; area++) for (let i = 0; i < 60; i++) {
    const { quest } = play(at(area), 'mision', {}, NOW)!.game
    expect(QUESTS[quest!.what].area <= area).toBe(true)
    if (quest!.what === 'trabajar') expect(tierOf(quest!.id as any, area) >= 0).toBe(true)
  }
  const taken = play(at(1), 'mision', {}, NOW)!.game
  expect(play(taken, 'mision', {}, NOW)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(taken)))).toEqual(taken)
  expect(waitOf(play(taken, 'dejarMision', {}, NOW)!.game, 'mision', NOW)).toBe(3_600_000)
})

test('la racha del premio diario crece, aguanta un fin de semana y al séptimo trae una caja', async () => {
  const day = 24 * 3_600_000
  let game = at(3)
  let now = NOW
  for (let i = 1; i <= 7; i++, now += i === 5 ? 3 * day : day) {
    const before = game
    game = play(game, 'diario', {}, now)!.game
    expect([game.streak, game.coins - before.coins]).toEqual([i, Math.round(175 * 27 * (1 + 0.1 * (i - 1)))])
    expect(game.items.caja1 ?? 0).toBe(i === 7 ? 1 : 0)
  }
  expect(play(game, 'diario', {}, now + 5 * day)!.game.streak).toBe(1)
})

test('la misión en el menú: pedir, ver cómo va y cobrar', async ($, on) => {
  const w = world(on, { game: at(3, { quest: { what: 'trabajar', id: 'talar', n: 1, have: 0 } }) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  expect(await bag.find({ type: 'Text', text: /^0\/1$/ })).toBeDefined()
  await run($, 'talar')
  expect(w.toasts.some(t => /Misión cumplida/.test(t.text))).toBe(true)
  await bag.press({ key: 'cobrar-mision' })
  expect([w.game().quest, w.game().done.mision]).toEqual([null, 1])
  await bag.unmount()
})

test('la misión en el menú: pedirla y dejarla', async ($, on) => {
  const w = world(on, { game: at(3) })
  await boot($)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'mision' })
  expect(w.game().quest).not.toBe(null)
  await bag.press({ key: 'dejar-mision' })
  expect(w.game().quest).toBe(null)
  await bag.unmount()
})

test('eventos: cada jugada trae los suyos, y el premio crece con la gente', () => {
  const kinds = (act: string, job = '') => new Set(Array.from({ length: 4000 }, (_, i) => drawEvent(act, job, () => i / 4000)))
  expect(kinds('cazar')).toEqual(new Set(['lluvia', 'caja', 'dios', null]))
  expect(kinds('trabajar', 'talar')).toEqual(new Set(['lluvia', 'arbol', 'dios', null]))
  expect(kinds('trabajar', 'pescar')).toEqual(new Set(['lluvia', 'megalodon', 'dios', null]))
  expect(kinds('aventura')).toEqual(new Set(['jefe', null]))
  expect(kinds('vender')).toEqual(new Set([null]))
  for (const kind of Object.keys(EVENTS) as (keyof typeof EVENTS)[]) for (let n = 1; n < EVENT.most; n++) {
    const worth = (people: number) => { const p = eventPrize(kind, people, 3, 0.2); return p.coins + 100 * (p.beach ?? 0) + Object.entries(p.items).reduce((sum, [id, many]) => sum + many! * (id.startsWith('caja') ? 10_000 * (1 + Number(id.at(-1))) : 1), 0) }
    expect(worth(n)).toBeGreaterThan(0)
    expect(worth(n + 1)).toBeGreaterThanOrEqual(worth(n))
  }
  expect(bossChance(1) < bossChance(3)).toBe(true)
  expect(eventPrize('jefe', 1, 3, 0.99).won).toBe(false)
})

test('un evento se cobra una sola vez, y el jefe sube un nivel justo', () => {
  const before = at(3, { level: 12, xp: 500 })
  const out = cashEvent(before, { id: 9, kind: 'jefe', people: 3, luck: 0 })!
  expect([out.game.level, out.game.xp, out.game.event, out.game.done.evento]).toEqual([13, 500, 9, 1])
  expect(cashEvent(out.game, { id: 9, kind: 'jefe', people: 3, luck: 0 })).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(out.game)))).toEqual(out.game)
})

test('un amigo encuentra un evento: avisa, se suma con un botón y el premio se cuenta una vez', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3))
  s.events = [{ id: 4, kind: 'lluvia', host: 2, people: 1, joined: false, left: 600_000 }]
  await boot($)
  await w.clock.advance(100)
  const told = (text: RegExp) => w.toasts.filter(t => text.test(t.text)).length
  expect(told(/Beto encontró: lluvia de monedas/)).toBe(1)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'evento-4' })
  expect(s.asked.some(a => a.op === 'evento' && a.event === 4)).toBe(true)
  expect(await bag.find({ type: 'Text', text: /Anotado: se juega solo/ })).toBeDefined()
  s.events = []
  s.eventsOver = [{ id: 4, kind: 'lluvia', people: 2, won: true, coins: 1234, levels: 0, items: {} }]
  await w.clock.advance(70_000)
  await w.clock.advance(70_000)
  expect(told(/Lluvia de monedas, entre 2: \+1\.234 monedas/)).toBe(1)
  expect(told(/Beto encontró/)).toBe(1)
  await bag.unmount()
})

test('si una jugada trae un evento, se cuenta y se vuelve a mirar a los amigos', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3))
  s.trigger = 'arbol'
  await boot($)
  await w.clock.advance(100)
  const looks = s.asked.filter(a => a.op === 'ver').length
  await run($, 'talar')
  expect(w.toasts.some(t => /encontró: árbol épico/.test(t.text))).toBe(true)
  await w.clock.advance(100)
  expect(s.asked.filter(a => a.op === 'ver').length).toBeGreaterThan(looks)
})

test('el Dragón de Caramelo: se gana seguido si todos se cuidan, y si cae uno pierden todos', () => {
  const one = (id: number, level: number): Member => ({ id, nick: `J${id}`, attack: level * 3, defense: level * 3, life: 95 + 5 * level, max: 95 + 5 * level, gone: false })
  let seed = 7
  const random = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647
  for (const team of [[one(1, 5), one(2, 5)], [one(1, 12), one(2, 14), one(3, 12)], [one(1, 40), one(2, 45)], [one(1, 40), one(2, 10)], [one(1, 5), one(2, 80)], [one(1, 60), one(2, 8), one(3, 20)]]) {
    let wins = 0
    for (let i = 0; i < 200; i++) {
      let p: Party = newParty(CANDY, team, 0)
      while (!p.end) { const me = p.members.find(m => m.id === p.turn)!; p = hitParty(p, me.id, p.step, me.life < me.max * 0.45 ? 'cura' : 'mordida', random)! }
      if (p.end === 'gana') wins++
    }
    expect(wins).toBeGreaterThan(120)
    expect(wins).toBeLessThan(200)
  }
  // a cada uno le saca la misma parte de su vida, y lo que pega de más vale para los dos
  const uneven = newParty(CANDY, [one(1, 40), one(2, 10)], 0)
  for (const m of uneven.members) expect(Math.abs((hitsFor(uneven, m.id) - m.defense) / m.max - 0.2)).toBeLessThan(0.02)
  const angry = { ...uneven, at: Math.round(uneven.at * 1.5) }
  for (const m of uneven.members) expect(Math.abs(hitsFor(angry, m.id) / hitsFor(uneven, m.id) - 1.5)).toBeLessThan(0.05)
  const frail = newParty(CANDY, [{ ...one(1, 12), life: 1, defense: 0 }, one(2, 12)], 0)
  expect(hitParty(frail, 1, 0, 'mordida', () => 0.5)!.end).toBe('pierde')
  expect(leaveParty(newParty(CANDY, [one(1, 12), one(2, 12)], 0), 2).end).toBe('pierde')
  expect(mostIn(CANDY)).toBe(3)
})

test('el Dragón de Caramelo: la llave cuesta un regalo dorado, se gasta solo al ganar y no toca la espera ni el área', () => {
  const now = Date.UTC(2026, 11, 28, 15)
  const poor = at(3, { key: true, xmas: asXmas({ season: 2026, copos: 50, gifts: [0, 0, 0, 2] }) })
  expect(candyReady(poor, now)).toBe(false)
  const ready = play(poor, 'comprarNavidad', { id: 'llaveDorada' }, now)!.game
  // las versiones viejas piden la de 40 copos: ya no hay
  expect([play(poor, 'comprarNavidad', { id: 'llave' }, now), play({ ...poor, xmas: { ...poor.xmas!, gifts: [9, 9, 9, 0] } }, 'comprarNavidad', { id: 'llaveDorada' }, now)]).toEqual([null, null])
  expect([ready.xmas!.gifts[3], ready.xmas!.key, candyReady(ready, now), candyReady(ready, now + 30 * 86_400_000)]).toEqual([1, true, true, false])
  expect(play(ready, 'comprarNavidad', { id: 'llaveDorada' }, now)).toBe(null)
  const lost = cashParty(ready, { id: 5, dungeon: CANDY, won: false, life: 0, text: '' }, now)!.game
  expect([lost.life, lost.xmas!.key, lost.key, lost.area, waitOf(lost, 'calabozo', now)]).toEqual([1, true, true, 3, 0])
  const won = cashParty(ready, { id: 5, dungeon: CANDY, won: true, life: 40, text: '' }, now, () => 0.5)!
  expect([won.coins, won.game.life, won.game.area, won.game.xmas!.key, won.game.xmas!.copos, won.game.xmas!.gifts, waitOf(won.game, 'calabozo', now)]).toEqual([27_000 + 200 * 40 * 9, 40, 3, false, 50 + 60 + 60, [0, 0, 2, 1], 0])
  expect(cashParty(won.game, { id: 5, dungeon: CANDY, won: true, life: 40, text: '' }, now)).toBe(null)
})

test('el Dragón de Caramelo en el menú: comprar la llave, armar el grupo e invitar', async ($, on) => {
  const w = world(on, { now: Date.UTC(2026, 11, 28, 15) })
  const s = server(on, w, at(3, { xmas: asXmas({ season: 2026, copos: 50, gifts: [0, 0, 5, 0] }) }))
  s.now = () => w.clock.now()
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-navidad' })
  await bag.press({ key: 'armar-llave-caramelo' })
  await bag.press({ key: 'llave-caramelo' })
  expect(w.game().xmas).toMatchObject({ key: true, copos: 40, gifts: [0, 0, 0, 0] })
  await bag.press({ key: 'grupo-caramelo' })
  expect(s.asked.findLast(a => a.op === 'invitar')).toMatchObject({ dungeon: CANDY })
  expect(await bag.find({ type: 'Text', text: /^Dragón de Caramelo$/ })).toBeDefined()
  await bag.press({ key: 'invitar-2' })
  expect(s.asked.findLast(a => a.op === 'invitar')).toMatchObject({ other: 2, dungeon: CANDY })
  expect((await bag.findAll({ type: 'Button' })).some((b: any) => b.key === 'invitar-2')).toBe(false)
  expect(await bag.find({ type: 'Text', text: /Todavía no contestó/ })).toBeDefined()
  await bag.unmount()
})

test('la llave que falta se compra desde el grupo y desde la invitación', async ($, on) => {
  const w = world(on, { now: Date.UTC(2026, 11, 28, 15) })
  const s = server(on, w, at(1, { coins: 5000, level: 5, xmas: asXmas({ season: 2026, copos: 50, gifts: [0, 0, 0, 1] }) }))
  s.now = () => w.clock.now()
  s.beto = { ...s.beto, area: 1 }
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  const has = async (key: string) => (await bag.findAll({ type: 'Button' })).some((b: any) => b.key === key)
  for (const [dungeon, bought] of [[CANDY, () => w.game().xmas.key], [0, () => w.game().key]] as const) {
    s.group = { id: 9, host: 2, dungeon, in: [2], invited: [1], status: 'espera' } as any
    await bag.press({ key: 'ver-amigos' })
    await w.clock.advance(6000)
    expect(await has('sumarse-9')).toBe(true)
    expect(bought()).toBe(false)
    await bag.press({ key: 'llave-9' })
    expect(bought()).toBe(true)
    expect(await has('llave-9')).toBe(false)
  }
  await bag.unmount()
})

test('casarse con otra persona se ofrece solo a quien puede tener más de una pareja', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(2, { coins: 300_000 }))
  s.beto = { ...s.beto, wed: 'si' } as any
  s.more = [{ ...s.beto, id: 3, nick: 'Ana', wed: '' } as any]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  const has = async (key: string) => (await bag.findAll({ type: 'Button' })).some((b: any) => b.key === key)
  await bag.press({ key: 'ver-amigos' })
  await w.clock.advance(6000)
  await bag.press({ key: 'amigo-3' })
  expect(await has('casarse-3')).toBe(false)
  s.mates = 2
  await w.clock.advance(20_000)
  expect(await has('casarse-3')).toBe(true)
  s.more = [{ ...s.more[0], wed: 'si' }]
  await w.clock.advance(20_000)
  await say($, 'jugar')
  expect(await bag.find({ type: 'Text', text: /^Con Beto y Ana$/ })).toBeDefined()
  await bag.unmount()
})

test('caballo: comprar, entrenar hasta el tope, cambiar de tipo y qué mejora cada uno', () => {
  expect(play(at(4, { coins: 499 }), 'caballo', {}, NOW)).toBe(null)
  let game = play(at(4, { coins: 500 }), 'caballo', {}, NOW, () => 0)!.game
  expect([game.coins, game.horse]).toEqual([0, { tier: 1, level: 1, kind: 'dorado', tries: 0 }])
  expect(play({ ...game, coins: 9999 }, 'caballo', {}, NOW)).toBe(null)
  game = { ...game, coins: 1e9, items: { zanahoria: 5 } }
  for (let i = 1; i < levelCap(1); i++) { const was = game.coins; const cost = trainCost(game.horse!); game = play(game, 'entrenarCaballo', {}, NOW)!.game; expect(was - game.coins).toBe(cost) }
  expect(play(game, 'entrenarCaballo', {}, NOW)).toBe(null)
  const other = play(game, 'zanahorias', {}, NOW, () => 0.5)!.game
  expect(other.horse!.kind).not.toBe(game.horse!.kind)
  expect(play(other, 'zanahorias', {}, NOW)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(other)))).toEqual(other)
  const on = (kind: string) => at(4, { level: 50, life: 99_999, horse: { tier: 3, level: 40, kind: kind as any, tries: 0 } })
  const plain = at(4, { level: 50, life: 99_999 })
  expect(attackOf(on('fuerte'))).toBeGreaterThan(attackOf(plain))
  expect(defenseOf(on('defensor'))).toBeGreaterThan(defenseOf(plain))
  expect(maxLife(on('tanque'))).toBeGreaterThan(maxLife(plain))
  expect(play(on('dorado'), 'cazar', {}, NOW, () => 0.5)!.coins).toBeGreaterThan(play(plain, 'cazar', {}, NOW, () => 0.5)!.coins)
  expect(play(on('sabio'), 'cazar', {}, NOW, () => 0.5)!.xp).toBeGreaterThan(play(plain, 'cazar', {}, NOW, () => 0.5)!.xp)
  expect(Object.keys(HORSES).length).toBe(9)
  expect(asHorse({ tier: 99, level: 9999, kind: 'dorado' })).toEqual({ tier: HORSE.top, level: levelCap(HORSE.top), kind: 'dorado', tries: 0 })
  expect(asHorse({ tier: 1, kind: 'raro' })).toBe(null)
  expect(Math.round(1000 * horseBoost({ tier: 3, level: 13, kind: 'dorado', tries: 0 }, 'dorado'))).toBe(273)
})

test('cría: hace falta uno de su rango, espera 12 horas y en el último intento sale seguro', () => {
  let game = at(3, { horse: { tier: 3, level: 9, kind: 'fuerte', tries: 0 } })
  expect(play(game, 'criar', { mate: 2 }, NOW)).toBe(null)
  expect(play(game, 'criar', {}, NOW)).toBe(null)
  let now = NOW
  let tries = 0
  while (game.horse!.tier === 3) {
    const out = play(game, 'criar', { mate: 3 }, now, () => 0.99)!
    expect(play(out.game, 'criar', { mate: 3 }, now)).toBe(null)
    game = out.game; now += WAITS.criar; tries++
  }
  expect([tries, game.horse!.level, game.horse!.tries]).toEqual([BREED[2]![1], 9, 0])
  // en el rango más alto no sube más: se cría por la epicidad
  expect(play(at(3, { horse: { tier: 10, level: 9, kind: 'fuerte', tries: 0 } }), 'criar', { mate: 10 }, NOW)!.game.horse!.tier).toBe(10)
})

test('carrera: corren cinco, paga según el puesto y gana más seguido el mejor', () => {
  const strong = at(3, { horse: { tier: 4, level: 40, kind: 'fuerte', tries: 0 } })
  const rivals = [{ name: 'Beto', tier: 1, level: 5 }]
  const out = play(strong, 'carrera', { rivals }, NOW)!
  expect([out.order.length, out.order.some((c: any) => c.name === 'Beto'), out.game.coins - strong.coins]).toEqual([5, true, out.coins])
  expect(play(out.game, 'carrera', {}, NOW)).toBe(null)
  expect(play(at(3), 'carrera', {}, NOW)).toBe(null)
  const wins = (tier: number, level: number) => Array.from({ length: 300 }, () => play({ ...strong, horse: { tier, level, kind: 'fuerte', tries: 0 } }, 'carrera', { rivals: [1, 2, 3, 4].map(n => ({ name: `R${n}`, tier: 2, level: 20 })) }, NOW)!.place).filter(p => p === 1).length
  expect(wins(4, 40)).toBeGreaterThan(wins(1, 5))
})

test('minijefe y arena: se convocan con su espera y la arena reparte puestos distintos', () => {
  const called = play(at(3), 'convocar', { kind: 'arena' }, NOW)!.game
  expect([waitOf(called, 'arena', NOW), waitOf(called, 'minijefe', NOW)]).toEqual([WAITS.arena, 0])
  expect(play(called, 'convocar', { kind: 'arena' }, NOW)).toBe(null)
  expect(play(at(3), 'convocar', { kind: 'jefe' }, NOW)).toBe(null)
  const people = [3, 5, 8]
  const places = people.map(id => placeIn(id, people, who => (who * 7919 % 997) / 997))
  expect(new Set(places).size).toBe(3)
  expect(places.every(p => p >= 1 && p <= 5)).toBe(true)
  // con menos de cinco pelea también la casa, y el cartel lo dice: si no, salir 4º entre 3 no se entiende
  expect([crowdOf(3), crowdOf(5), crowdOf(7)]).toEqual(['entre 3 y 2 de la casa', 'entre 5', 'entre 7'])
  expect(eventPrize('arena', 3, 3, 0.5, 1).coins).toBeGreaterThan(eventPrize('arena', 3, 3, 0.5, 4).coins)
  expect(eventPrize('minijefe', 1, 3, 0.9).won).toBe(false)
})

test('el caballo en el menú, y llamar a un minijefe', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(4, { coins: 50_000 }))
  ;(s.beto as any).horse = 2
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-caballo' })
  await bag.press({ key: 'comprar-caballo' })
  expect(s.game.horse!.tier).toBe(1)
  await bag.press({ key: 'entrenar-caballo' })
  expect(s.game.horse!.level).toBe(2)
  await bag.press({ key: 'criar-2' })
  expect(s.asked.findLast(a => a.act === 'criar').args).toEqual({ other: 2 })
  await bag.press({ key: 'correr' })
  expect(await bag.find({ type: 'Text', text: /º Tu caballo$/ })).toBeDefined()
  s.trigger = 'minijefe'
  expect(await say($, 'minijefe')).toMatch(/15 minutos para sumarse/)
  expect(waitOf(s.game, 'minijefe', s.now())).toBeGreaterThan(0)
  await bag.unmount()
})

/** La experiencia de oficio que hace falta para llegar a un nivel. */
const upTo = (level: number) => Array.from({ length: level }, (_, i) => careerNeed(i)).reduce((a, b) => a + b, 0)

test('oficios: cada jugada suma al suyo, los niveles 5, 25, 50 y 100 pagan, y cada uno mejora lo que dice', () => {
  expect([careerOf({ jobs: {} }, 'mercader').level, careerOf({ jobs: { mercader: upTo(7) } }, 'mercader').level, careerOf({ jobs: { mercader: upTo(130) } }, 'mercader').level, careerOf({ jobs: { mercader: 1e12 } }, 'mercader').level]).toEqual([0, 7, 130, 999])
  const jump = practice({ jobs: {}, epic: 0 }, 'cajero', upTo(26))
  expect([jump.game.epic, jump.rose!.level]).toEqual([7, 26])
  const rich = at(4, { coins: 1e9, level: 60, life: 400, items: { tronco: 5000, pez: 100, caja1: 1 }, gear: { espada: 'basica', armadura: '' } })
  const learned = (act: string, args: Record<string, unknown>) => Object.keys(play(rich, act, args, NOW, () => 0.5)!.game.jobs)
  expect([learned('trabajar', { job: 'talar' }), learned('juntar', { item: 'epico', n: 2 }), learned('vender', { item: 'tronco', n: 5000 }), learned('encantar', { slot: 'espada' }), learned('abrir', { box: 'caja1' }), learned('cazar', {})]).toEqual([['trabajador'], ['artesano'], ['mercader'], ['encantador'], ['cajero'], []])
  const top = { ...rich, jobs: Object.fromEntries(CAREER_NAMES.map(id => [id, upTo(100)])) }
  expect(play(top, 'vender', { item: 'tronco', n: 10 }, NOW)!.game.coins - top.coins).toBe(375)
  expect(play(top, 'juntar', { item: 'epico', n: 1 }, NOW, () => 0.2)!.game.items.tronco).toBe(5000 - 25 + 2)
  // desarmar y volver a juntar nunca deja ganancia, ni con el mejor artesano
  let loop = play(top, 'juntar', { item: 'epico', n: 100 }, NOW, () => 0)!.game
  loop = play(loop, 'separar', { item: 'epico', n: 100 }, NOW)!.game
  expect(loop.items.tronco!).toBeLessThan(5000)
  const twice = play(top, 'trabajar', { job: 'talar' }, NOW, () => 0.1)!
  const once = play(rich, 'trabajar', { job: 'talar' }, NOW, () => 0.1)!
  expect([twice.double, once.double]).toEqual([true, undefined])
  const horse = { tier: 1, level: 10, kind: 'fuerte' as const, tries: 0 }
  expect(top.coins - play({ ...top, horse }, 'entrenarCaballo', {}, NOW)!.game.coins).toBe(Math.round(trainCost(horse) * 0.6))
})

test('logros: se cobran una vez, el último escalón deja un título y solo ese se puede poner', () => {
  const game = at(3, { level: 10, done: { cazar: 5000, talar: 12 } })
  const n = cupsReady(game)
  const out = play(game, 'logros', {}, NOW)!
  // el logro de cobrar logros se paga en el mismo cobro
  expect([out.cups, out.epic, out.titles, cupsWon(out.game), out.game.won.logros]).toEqual([n + 1, out.game.epic, ['Cazador'], n + 1, 1])
  expect(play(out.game, 'logros', {}, NOW)).toBe(null)
  expect(play(out.game, 'titulo', { id: 'talar' }, NOW)).toBe(null)
  expect(play(out.game, 'titulo', { id: 'toString' }, NOW)).toBe(null)
  const named = play(out.game, 'titulo', { id: 'cazar' }, NOW)!.game
  expect([profileOf(named, NOW).title, asGame(JSON.parse(JSON.stringify(named))).title]).toEqual(['Cazador', 'cazar'])
  expect(CUPS_ALL).toBe(Object.keys(CUPS).length * 5)
  for (const cup of Object.values(CUPS)) expect(cup.icon in ICONS || cup.icon === 'clawd').toBe(true)
})

test('tienda épica: la galleta adelanta 15 minutos, el mega refuerzo suma y sin monedas no hay nada', () => {
  expect(play(at(3), 'comprarEpica', { id: 'galleta' }, NOW)).toBe(null)
  const game = at(3, { epic: 100, next: { aventura: NOW + 3_600_000, diario: NOW + 3_600_000 } })
  const ate = play(game, 'comprarEpica', { id: 'galleta' }, NOW)!.game
  expect([waitOf(ate, 'aventura', NOW), waitOf(ate, 'diario', NOW), ate.epic]).toEqual([2_700_000, 3_600_000, 98])
  expect(play(ate, 'comprarEpica', { id: 'galleta' }, NOW)).toBe(null)
  const mega = play({ ...game, life: 9999 }, 'comprarEpica', { id: 'mega' }, NOW)!.game
  const coins = (g: any, when: number) => play(g, 'cazar', {}, when, () => 0.5)!.coins
  expect(Math.abs(coins(mega, NOW) - coins({ ...game, life: 9999 }, NOW) * 1.25)).toBeLessThan(2)
  expect(coins(mega, NOW + 12 * 86_400_000)).toBe(coins({ ...game, life: 9999 }, NOW))
  expect(play(game, 'comprarEpica', { id: 'nada' }, NOW)).toBe(null)
})

test('apuestas: tienen tope y espera, no regalan plata y el veintiuno se juega carta por carta', () => {
  const game = at(3, { coins: 50_000 })
  expect(play(game, 'apostar', { kind: 'cara', bet: betCap(3) + 1, choice: 0 }, NOW)).toBe(null)
  expect(play(game, 'apostar', { kind: 'cara', bet: -5, choice: 0 }, NOW)).toBe(null)
  const won = play(game, 'apostar', { kind: 'cara', bet: 1000, choice: 0 }, NOW, () => 0.1)!
  expect([won.game.coins, won.game.done.apuestaGanada]).toEqual([51_000, 1])
  expect(play(won.game, 'apostar', { kind: 'cara', bet: 1000, choice: 0 }, NOW)).toBe(null)
  const N = 40_000
  for (const kind of Object.keys(BETS) as (keyof typeof BETS)[]) {
    let back = 0
    for (let i = 0; i < N; i++) back += playBet(kind, 100, 0, Math.random).back
    expect(back / N / 100).toBeLessThan(1.06)
    expect(back / N / 100).toBeGreaterThan(0.8)
  }
  expect([1, 7, 10, 11, 12, 13].map(cardText)).toEqual(['A', '7', '10', 'J', 'Q', 'K'])
  expect([handOf([1, 13]), handOf([1, 1, 9]), handOf([10, 5, 9])]).toEqual([21, 21, 24])
  const open = play(game, 'veintiuno', { bet: 1000 }, NOW, () => 0.5)!.game
  expect([open.coins, open.table!.mine.length, open.table!.house.length]).toEqual([49_000, 2, 1])
  expect(play(open, 'apostar', { kind: 'cara', bet: 100, choice: 0 }, NOW + 60_000)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(open)))).toEqual(open)
  const bust = play(play(open, 'carta', {}, NOW, () => 0.5)!.game, 'carta', {}, NOW, () => 0.99)
  expect(bust === null || bust.game.table === null || handOf(bust.game.table!.mine) <= 21).toBe(true)
  const stood = play(open, 'carta', { stand: true }, NOW, () => 0.99)!
  expect([stood.game.table, handOf(stood.table.house) >= 17]).toEqual([null, true])
  expect(playTable({ bet: 10, mine: [10, 10], house: [10] }, true, () => 0.99).back).toBe(10)
  expect(play(stood.game, 'carta', { stand: true }, NOW)).toBe(null)
})

test('el Dado gigante: el pozo es de todos, y más apuesta son menos caras', async ($, on) => {
  expect([giantSides(1_000_000, 19_600), giantSides(1_000_000, 196_000), giantSides(1_000_000, 10_000_000)]).toEqual([341, 35, 12])
  let [paid, back, pot] = [0, 0, GIANT.base as number]
  for (let i = 0; i < 200_000; i++) { paid += 100_000; back += rollGiant(pot, 100_000, Math.random).won ? pot : 0 }
  expect(back / paid).toBeGreaterThan(0.8)
  expect(back / paid).toBeLessThan(1)
  expect(stakeGiant(at(13, { coins: 500_000 }), 1_000, NOW)).toBe(null)
  expect(stakeGiant(at(14, { coins: 500_000 }), betCap(14) + 1, NOW)).toBe(null)
  const w = world(on)
  const s = server(on, w, at(14, { coins: 500_000 }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'apuestas')
  expect(await bag.find({ type: 'Text', text: /^Pozo de 1\.000\.000$/ })).toBeDefined()
  s.random = () => 0.9
  await bag.press({ key: 'gigante' })
  expect([s.game.coins, s.giant]).toEqual([480_400, 1_009_800])
  expect((await bag.find({ type: 'Client', key: 'gigante-rueda' })).props.props.text).toMatch(/^Salió 307 de 341\. Perdió 19\.600\.$/)
  await w.clock.advance(25_000)
  s.random = () => 0
  await bag.press({ key: 'gigante' })
  expect([s.game.coins, s.giant, s.game.done.apuestaGanada]).toEqual([480_400 - 19_600 + 1_009_800, GIANT.base, 1])
  await bag.unmount()
})

const day26 = (month: number, day: number) => Date.UTC(2027, month - 1, day, 15)
test('el monstruo del día y el oficio de la semana', () => {
  const now = day26(5, 10)
  const zone = AREAS[2]!
  const star = foeOfDay(3, now)
  const g = at(3, { life: 5_000 })
  const pay = (foe: string) => { for (let i = 0; i < 400; i++) { let n = 0; const got = play(g, 'cazar', {}, now, () => (n++ ? 0.5 : i / 400))!; if (got.foe.id === foe) return got.coins } }
  const other = zone.hunt.find(f => f.id !== star.id)!
  expect(pay(star.id)! / pay(other.id)!).toBeGreaterThan(1.2)
  expect(new Set(Array.from({ length: 5 }, (_, i) => careerOfWeek(now + i * 7 * 86_400_000))).size).toBe(5)
  const week = Array.from({ length: 5 }, (_, i) => now + i * 7 * 86_400_000).find(t => careerOfWeek(t) === 'encantador')!
  expect(practice(at(3), 'encantador', 25 * 1.1).game.jobs.encantador).toBe(27)
  expect(play(at(3, { gear: { espada: 'madera', armadura: '' }, coins: 1e6 }), 'encantar', { slot: 'espada' }, week, () => 0.5)!.game.jobs.encantador).toBe(27)
})

test('misiones de apostar, cocinar, asaltar y llamar', () => {
  const ask = (what: string, id = '', n = 1) => ({ what, id, n, have: 0 }) as never
  const seen = new Set<string>()
  for (let i = 0; i < 400; i++) seen.add(play(at(5, { event: 3, done: { asalto: 1 } }), 'mision', {}, NOW)!.game.quest!.what)
  expect(seen.size).toBe(11)
  seen.clear()
  for (let i = 0; i < 400; i++) seen.add(play(at(5, { juice: 5 }), 'mision', {}, NOW)!.game.quest!.what)
  for (const what of ['asalto', 'convocar']) expect(seen.has(what)).toBe(false)
  const bet = at(3, { coins: 5_000, quest: ask('ganarApuesta', '', 1) })
  expect(play(bet, 'apostar', { kind: 'cara', bet: 10, choice: 0 }, NOW, () => 0.1)!.game.quest!.have + play(bet, 'apostar', { kind: 'cara', bet: 10, choice: 0 }, NOW, () => 0.9)!.game.quest!.have).toBe(1)
  expect(raid(at(4, { quest: ask('asalto') }), NOW, () => 0.5)!.game.quest!.have).toBe(1)
  expect(play(at(5, { quest: ask('convocar') }), 'convocar', { kind: 'minijefe' }, NOW)!.game.quest!.have).toBe(1)
  expect(play(at(5, { items: { manzana: 60, banana: 5, zanahoria: 3 }, quest: ask('cocinar') }), 'cocinar', {}, NOW)!.mission).toBe(true)
})

test('la epicidad del caballo sube con bayas y mejora lo que da', () => {
  const horse = { tier: 10, level: 100, kind: 'dorado', tries: 0 } as const
  expect(epicChance(horse, 0)).toBe(0)
  expect(epicChance({ ...horse, epic: 100 }, 500)).toBe(0)
  expect(horseBoost({ ...horse, epic: 50 }, 'dorado') / horseBoost(horse, 'dorado')).toBeGreaterThan(1.4)
  const none = play(at(9, { horse }), 'criar', { mate: 10 }, NOW, () => 0.5)!
  expect([none.up, none.game.berries, none.game.horse!.tier]).toEqual([0, 3, 10])
  const up = play(at(9, { horse, berries: 100 }), 'criar', { mate: 10 }, NOW, () => 0.1)!
  expect([up.up, up.game.berries, up.game.horse!.epic]).toEqual([1, 50, 1])
  expect(asGame(JSON.parse(JSON.stringify(up.game)))).toMatchObject({ berries: 50, horse: { epic: 1 } })
})

test('ascender una mascota gasta la habilidad y después trae otras', () => {
  const pet: Pet = { id: 1, kind: 'gato', tier: 5, skills: { veloz: 1 }, back: 0 }
  expect(play(at(5, { pets: [pet] }), 'ascenderMascota', { id: 1 }, NOW)).toBe(null)
  const up = play(at(5, { travels: 1, pets: [pet] }), 'ascenderMascota', { id: 1 }, NOW)!.game
  expect(asGame(JSON.parse(JSON.stringify(up))).pets[0]).toEqual({ id: 1, kind: 'gato', tier: 5, skills: {}, back: 0, up: true })
  expect(play(up, 'ascenderMascota', { id: 1 }, NOW)).toBe(null)
  const back = play({ ...up, pets: [{ ...up.pets[0]!, back: NOW - 1 }] }, 'recibir', {}, NOW, () => 0.4)!
  expect([back.brought, !!back.game.stray]).toEqual(['gato', true])
})

test('quien vuelve tiene una semana de premios, y los deseos se piden de a uno', () => {
  const now = day26(5, 10)
  const DAY = 86_400_000
  expect(play(at(3, { last: now - 9 * DAY }), 'cazar', {}, now)!.game.comeback).toBe(null)
  let g = play(at(3, { last: now - 11 * DAY, life: 5_000 }), 'cazar', {}, now)!.game
  expect(g.comeback).toEqual({ until: now + 7 * DAY, day: 0, got: 0, coins: 1, all: 1, bought: {}, paid: false })
  expect(waitOf(play({ ...g, next: {} }, 'cazar', {}, now)!.game, 'cazar', now)).toBe(WAITS.cazar * 2 / 3)
  for (let i = 0; i < 7; i++) { const got = play(g, 'bienvenida', {}, now + i * DAY)!; expect(play(got.game, 'bienvenida', {}, now + i * DAY + 1)).toBe(null); g = got.game }
  expect([g.epic, g.items.caja4, g.items.caja3]).toEqual([9, 1, 4])
  expect(play(g, 'bienvenida', {}, now + 8 * DAY)).toBe(null)
  expect([wishing(day26(12, 28)), wishing(day26(1, 4)), wishing(day26(1, 5)), wishing(day26(3, 16))]).toEqual([true, true, false, true])
  const rich = daily(at(3), day26(1, 2))!
  expect([rich.wishes, daily(at(3), now)!.wishes]).toEqual([3, 0])
  expect(play(rich, 'desear', { id: 'epicas' }, now, () => 0)!.game).toMatchObject({ wishes: 2, epic: rich.epic + 25 })
  expect(play(rich, 'desear', { id: 'epicas' }, now, () => 0.9)!.game).toMatchObject({ wishes: 2, epic: rich.epic, potions: rich.potions + 2 })
  expect(play(at(3), 'desear', { id: 'epicas' }, now)).toBe(null)
  // la mitad de espera el primer día del aniversario, y la cría más corta en el festival
  expect([waitTimes('cazar', day26(3, 15), null), waitTimes('diario', day26(3, 15), null), waitTimes('criar', day26(8, 10), null)]).toEqual([0.5, 1, 0.65])
})

test('el banco: sacar y guardar la cantidad que uno escribe; y las tablas de amigos', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3, { coins: 1_000, bank: 5_000, wishes: 2, comeback: { until: Date.now() + 1e12, day: 0, got: 0 } } as never))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'banco')
  const write = async (key: string, value: string) => { await bag.input({ key, text: value }) }
  await write('sacar-n', '1.250')
  expect([s.game.coins, s.game.bank]).toEqual([2_250, 3_750])
  await write('sacar-n', '9999')
  expect(w.toasts.some(t => /En el banco hay 3\.750/.test(t.text))).toBe(true)
  await write('banco-n', '250')
  expect([s.game.coins, s.game.bank]).toEqual([2_000, 4_000])
  await say($, 'mejoras')
  expect(await bag.find({ type: 'Text', text: /^Monstruo del día: / })).toBeDefined()
  await bag.press({ key: 'ver-amigos' })
  await w.clock.advance(100)
  await bag.press({ key: 'tabla-logros' })
  expect(await bag.find({ type: 'Text', text: /^1º / })).toBeDefined()
  await bag.unmount()
})

test('oficios, logros y apuestas en el menú', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(4, { coins: 90_000, done: { cazar: 5000 }, epic: 5 }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-oficios' })
  expect(await bag.find({ type: 'Text', text: 'Mercader' })).toBeDefined()
  await bag.press({ key: 'menu-jugar' }).catch(() => null)
  await say($, 'logros')
  await bag.press({ key: 'cobrar-logros' })
  expect(s.game.won.cazar).toBe(5)
  await bag.press({ key: 'titulo-cazar' })
  expect(s.game.title).toBe('cazar')
  await say($, 'apuestas')
  await bag.press({ key: 'cara-0' })
  expect(s.game.done.apuesta).toBe(1)
  expect(await bag.find({ type: 'Text', text: /^(Salió (cara|cruz)|Cayó de canto)\. / })).toBeDefined()
  for (let i = 0; i < 4; i++) {
    await w.clock.advance(600_000)
    await bag.press({ key: 'dados-0' })
  }
  expect(s.game.done.apuesta).toBe(5)
  expect(w.toasts.some(t => /gratis/.test(t.text))).toBe(false)
  await say($, 'tienda')
  await bag.press({ key: 'epica-galleta' })
  expect(waitOf(s.game, 'galleta', s.now())).toBeGreaterThan(0)
  await bag.unmount()
})

test('mascotas: aparecen al entrenar, se miman, se adoptan, pasean, se fusionan y compiten', () => {
  const quizzed = at(3, { done: { acierto: 2 }, quiz: { ask: '?', options: ['a'], answer: 'a' } })
  const met = play(quizzed, 'contestar', { option: 'a' }, NOW, () => 0.9)!
  expect([met.stray, met.game.stray!.left]).toEqual(['loro', 5])
  expect(play({ ...quizzed, done: { acierto: 2, mascota: 1 } }, 'contestar', { option: 'a' }, NOW, () => 0.9)!.game.stray).toBe(null)
  let game = met.game
  for (let i = 0; i < 5; i++) game = play(game, 'mimar', { how: i % 2 ? 'acariciar' : 'alimentar' }, NOW, () => 0.9)?.game ?? game
  expect(play({ ...game, stray: { ...game.stray!, left: 0 } }, 'mimar', { how: 'acariciar' }, NOW)).toBe(null)
  expect(befriendChance(game.stray!)).toBeGreaterThan(befriendChance(met.game.stray!))
  const kept = play(game, 'adoptar', {}, NOW, () => 0.5)!
  expect([kept.won, kept.game.pets.length, kept.game.stray, kept.game.done.mascota]).toEqual([true, 1, null, 1])
  expect(play(game, 'adoptar', {}, NOW, () => 0.99)!.game.pets.length).toBe(0)
  const two = at(3, { pets: asPets([{ id: 1, kind: 'gato', tier: 2, skill: '', back: 0 }, { id: 2, kind: 'loro', tier: 2, skill: 'veloz', back: 0 }]) })
  const out = play(two, 'pasear', {}, NOW)!.game
  expect(out.pets.map(p => p.back - NOW)).toEqual([PET.trip, PET.trip - 5 * PET.step])
  expect([play(out, 'pasear', {}, NOW), play(out, 'recibir', {}, NOW), play(out, 'fusionar', { a: 1, b: 2 }, NOW)]).toEqual([null, null, null])
  const back = play(out, 'recibir', {}, NOW + PET.trip - 5 * PET.step, () => 0.3)!
  expect([back.pets, back.game.coins - out.coins > 0, back.game.pets.filter(p => p.back).length]).toEqual([1, true, 1])
  expect(play(two, 'fusionar', { a: 1, b: 2 }, NOW, () => 0)!.game.pets).toEqual([{ id: 1, kind: 'gato', tier: 3, skills: { veloz: 5 }, back: 0 }])
  expect(play(two, 'fusionar', { a: 1, b: 2 }, NOW, () => 0.99)!.game.pets.map(p => p.tier)).toEqual([2])
  expect([play(two, 'fusionar', { a: 1, b: 1 }, NOW), play(two, 'soltar', { id: 9 }, NOW)]).toEqual([null, null])
  expect([fuseChance(1), fuseChance(9)]).toEqual([1, 0.3])
  const cup = play(two, 'torneo', { rivals: [{ name: 'Beto', tier: 1 }] }, NOW)!
  expect([cup.order.length, play(cup.game, 'torneo', {}, NOW), play(at(3), 'torneo', {}, NOW)]).toEqual([5, null, null])
  expect(asGame(JSON.parse(JSON.stringify(out)))).toEqual(out)
})

test('gremio: la semana arranca el lunes, los premios se cobran una vez y el asalto espera dos horas', () => {
  const monday = Date.UTC(2026, 11, 28, 3) // las 0 en Argentina
  expect([weekOf(monday) - weekOf(monday - 1), weekEnds(monday) - monday, weekEnds(monday - 1)]).toEqual([1, 7 * 86_400_000, monday])
  expect([goalOf(0, 3), goalsMet(119, 3), goalsMet(120, 3), goalsMet(1e6, 3)]).toEqual([120, 0, 1, 3])
  const hit = raid(at(3), NOW, () => 0)!
  expect([hit.points, raid(hit.game, NOW + 1, () => 0), raid(at(3), NOW, () => 0.999)!.points]).toEqual([8, null, 20])
  const one = cashGuild(at(3), 50, 1, 0)!
  expect([one.epic, cashGuild(one.game, 50, 1, 0), cashGuild(one.game, 50, 3, 0)!.epic, cashGuild(one.game, 51, 1, 0)!.epic]).toEqual([GOALS[0].epic, null, GOALS[1].epic + GOALS[2].epic, 1])
  expect(cashGuild(at(3), 50, 1, 15_000)!.coins).toBeGreaterThan(one.coins)
})

test('habilidades de las mascotas: niveles, paseos, fusiones y puntaje', () => {
  const pet = (more: Partial<Pet> = {}): Pet => ({ id: 1, kind: 'gato', tier: 2, skills: {}, back: 0, ...more })
  // las de antes conservan la suya, y las crecidas saben más
  expect(asPets([{ id: 1, kind: 'gato', tier: 2, skill: 'olfato' }, { id: 2, kind: 'perro', tier: 15, skills: { veloz: 99, nada: 3 } }, { id: 3, kind: 'toString' }]).map(p => p.skills)).toEqual([{ olfato: 5 }, { veloz: 9, luchadora: 1, maestra: 1 }])
  expect([tripMs(pet()), tripMs(pet({ skills: { veloz: 9 } })), tripMs(pet({ kind: 'conejito', skills: { veloz: 9 } }))].map(ms => ms / 60_000)).toEqual([240, 153.6, 67.2])
  // cada paseo sale bien 7 de cada 10 veces
  const tally = (p: Pet, all = [p], n = 4_000) => {
    let seed = 7
    const random = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647
    const sum = { coins: 0, paid: 0, learned: 0, two: 0, items: {} as Record<string, number> }
    for (let i = 0; i < n; i++) {
      const out = petHaul(p, 5, all, random)
      sum.coins += out.coins; sum.paid += out.coins > 0 ? 1 : 0; sum.learned += out.learned ? 1 : 0; sum.two += out.learned && out.learned.n > p.skills[out.learned.skill]! + 1 ? 1 : 0
      for (const [item, much] of Object.entries(out.items)) sum.items[item] = (sum.items[item] ?? 0) + much!
    }
    return sum
  }
  const near = (n: number, want: number, by = 0.06) => expect([n, Math.abs(n - want) <= want * by]).toEqual([n, true])
  const dig = tally(pet({ way: 'cavar' }))
  near(dig.paid / 4_000, 0.7 + 0.075)
  near(tally(pet({ way: 'cavar', skills: { forzudo: 9 } })).coins / dig.coins, 2.08, 0.1)
  const study = pet({ way: 'aprender', skills: { alegre: 1 } })
  near(tally(study).learned / 4_000, 0.7 * 0.9)
  expect(tally(pet({ way: 'aprender' })).learned + tally(pet({ way: 'aprender', skills: { alegre: 9 } })).learned).toBe(0)
  const class2 = tally(study, [study, pet({ id: 2, kind: 'hamster' })])
  near(class2.two / class2.learned, 0.6)
  // cada especial, con lo suyo
  const seek = (kind: Pet['kind']) => tally(pet({ way: 'buscar', kind })).items
  const plain = seek('gato')
  near((seek('pezrosa').pez ?? 0) / plain.pez!, 3, 0.1)
  expect([seek('pinguino').pez, seek('pinguino').dorado, (seek('pinguino').pezepico ?? 0) > 100]).toEqual([undefined, undefined, true])
  expect([plain.semilla, (seek('poni').semilla ?? 0) > 1_000, plain.piel, (seek('murcielago').piel ?? 0) > 100, (seek('nieve').caja0 ?? 0) > 3 * plain.caja0!, (seek('muneco').caja1 ?? 0) > 1_500]).toEqual([undefined, true, undefined, true, true, true])
  const lone = pet({ way: 'buscar' })
  expect(tally(lone, [lone, pet({ id: 2, kind: 'abeja' })]).items.tronco! / plain.tronco!).toBeGreaterThan(1.2)
  expect(newStray(() => 0.5, 0, [pet({ kind: 'carpincho' })]).love - newStray(() => 0.5).love).toBe(25)
  const back = (pets: Pet[], random: () => number) => play(at(5, { pets }), 'pasear', { way: 'buscar' }, NOW, random)!.game.pets.map(p => p.back === NOW)
  expect([back([pet(), pet({ id: 2, kind: 'perrovacio' })], () => 0.05), back([pet(), pet({ id: 2, skills: { viajera: 5 } })], () => 0.15)]).toEqual([[true, true], [false, true]])
  // fusiones
  const [a, b] = [pet({ skills: { veloz: 1, olfato: 9 } }), pet({ id: 2, kind: 'nieve', skills: { veloz: 3 } })]
  expect(fuse(a, b, 0, () => 0.9)).toEqual({ won: false, lost: ['veloz'], pet: { id: 1, kind: 'nieve', tier: 2, skills: { olfato: 9 }, back: 0 } })
  expect([fuse(b, pet({ id: 3, kind: 'poni' }), 0, () => 0), fuse(a, pet({ id: 3, tier: 3 }), 0, () => 0), fuse(a, { ...b, back: 5 }, 0, () => 0), fuse(a, a, 0, () => 0)]).toEqual([null, null, null, null])
  expect(fuse(b, pet({ id: 3, kind: 'nieve' }), 0, () => 0)!.pet.tier).toBe(3)
  expect([fuseChance(5, 0.1), fuseChance(1, 0.5), keepChance(9, 5)].map(n => Math.round(100 * n))).toEqual([70, 100, 100])
  const grownUp = fuse(pet({ tier: 10, up: true }), pet({ id: 2, tier: 10, up: true }), 0, () => 0)!.pet
  expect([grownUp.best, grownUp.up, grownUp.skills.luchadora]).toEqual([true, true, 1])
  expect(asPets(JSON.parse(JSON.stringify([grownUp])))).toEqual([grownUp])
  expect([scoreOf(pet({ tier: 5 })), scoreOf(pet({ tier: 5, skills: { epica: 9 } })), mightOf(pet({ tier: 5 })), mightOf(pet({ tier: 5, kind: 'panda' }))]).toEqual([25, 655, 5, 6])
  expect(contest(3.7, [], () => 0.5).order.length).toBe(5)
  // la luchadora ayuda contra los dragones
  const duel = { ...ready(0), pets: [pet({ skills: { luchadora: 9 } })] }
  const [helped, alone] = [duel, ready(0)].map(g => { const f = play(g, 'entrar', {}, NOW)!.game; return f.fight!.hp - (play(f, 'golpe', { move: DUNGEONS[0]!.moves[0] }, NOW, () => 0.3)!.game.fight?.hp ?? 0) })
  expect(helped).toBeGreaterThan(alone!)
})

test('las mascotas especiales llegan de su fiesta, del árbol, de los regalos, del vacío y de los viajes', () => {
  const kinds = (g: Game | undefined) => (g?.pets ?? []).map(p => p.kind)
  expect([PET_KINDS.length, SPECIALS.length, special([], 'conejito').skills]).toEqual([18, 13, { veloz: 1 }])
  for (const [id, party] of Object.entries(PARTIES)) {
    if (['verano', 'amor', 'pascua', 'brujas'].includes(id)) continue // esas se ganan con su misión
    const day = party.when(2027)[0] + 1
    const g = at(3, { feast: { id, year: 2027, n: 60, got: {} } })
    const got = play(g, 'fiesta', { id: 'mascota' }, day)!.game
    expect([kinds(got), got.feast!.n, isSpecial(party.pet)]).toEqual([[party.pet], 0, true])
    expect(play({ ...got, feast: { ...got.feast!, n: 60 } }, 'fiesta', { id: 'mascota' }, day)).toBe(null)
  }
  // Navidad
  const x = { season: 2026, copos: 900, gifts: [0, 0, 0, 40], adornos: 0, opened: 30, joined: 3, babas: 3, days: 3, day: 0, tree: { adornos: 100, troncos: 40 } }
  const tree = play(at(3, { xmas: x }), 'premioArbol', {}, XMAS)!.game
  expect([kinds(tree), play(tree, 'mascotaArbol', {}, XMAS)]).toEqual([['nieve'], null])
  // quien ya había cobrado el árbol la reclama igual
  expect(kinds(play(at(3, { xmas: { ...x, prize: true } }), 'mascotaArbol', {}, XMAS)!.game)).toEqual(['nieve'])
  expect(play(at(3, { xmas: { ...x, days: 0 } }), 'mascotaArbol', {}, XMAS)).toBe(null)
  const ball = play(at(3, { xmas: x }), 'comprarNavidad', { id: 'muneco' }, XMAS)!.game
  expect([kinds(ball), ball.xmas!.copos, play(ball, 'comprarNavidad', { id: 'muneco' }, XMAS)]).toEqual([['muneco'], 500, null])
  const gifts = play(at(3, { xmas: x }), 'abrirNavidad', { tier: 3, n: 30 }, XMAS, () => 0.5)!.game
  expect([kinds(gifts), kinds(play(gifts, 'abrirNavidad', { tier: 3, n: 10 }, XMAS, () => 0.01)!.game)]).toEqual([['pinguino'], ['pinguino']])
  expect(asGame(JSON.parse(JSON.stringify(gifts)))).toEqual(gifts)
  // el vacío y los viajes
  const deep = at(15, { ...unsealed, voids: 3, here: 18, life: 1e6 })
  expect([kinds(play(deep, 'aventura', {}, NOW, () => 0.01)?.game), kinds(play(deep, 'aventura', {}, NOW, () => 0.5)?.game)]).toEqual([['perrovacio'], []])
  const ten = play(at(12, { travels: 9 }), 'viajeTiempo', {}, NOW, () => 0.99)!.game
  expect([kinds(ten), kinds(play({ ...ten, area: 12 }, 'viajeTiempo', {}, NOW, () => 0.99)!.game)]).toEqual([['panda'], ['panda']])
  // las especiales no ocupan lugar
  const full = at(3, { pets: Array.from({ length: 6 }, (_, i) => newPet(Array.from({ length: i }, (_, k) => ({ id: k + 1 }) as Pet), 'gato', 1)), stray: { kind: 'loro', tier: 1, love: 95, food: 95, left: 5 } })
  expect([play(full, 'adoptar', {}, NOW, () => 0), play({ ...full, travels: 1 }, 'adoptar', {}, NOW, () => 0)!.game.pets.length, roomOf({ travels: 99 })]).toEqual([null, 7, 20])
  expect(play({ ...full, pets: full.pets.map((p, i) => (i ? p : { ...p, kind: 'poni' as const })) }, 'adoptar', {}, NOW, () => 0)!.game.pets.at(-1)!.skills).toEqual({ veloz: 1 })
})

test('mascotas y gremio en el menú', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(4, { coins: 90_000, stray: { kind: 'gato', tier: 1, love: 90, food: 90, left: 2 }, pets: asPets([{ id: 1, kind: 'gato', tier: 1, skill: '', back: 0 }]) }))
  s.guildAsks = [{ id: 4, name: 'Los pinza' }]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-mascotas' })
  await bag.press({ key: 'acariciar' })
  await bag.press({ key: 'adoptar' })
  expect(s.game.pets.length).toBe(2)
  await bag.press({ key: 'mascota-1' })
  await bag.press({ key: 'fusionar-1-2' })
  expect(s.game.pets.map(p => p.tier)).toEqual([2])
  await bag.press({ key: 'especiales' })
  expect(await bag.find({ type: 'Text', text: 'Perro del vacío' })).toBeDefined()
  await bag.press({ key: 'pasear-buscar' })
  expect([s.game.pets[0]!.back > 0, s.game.pets[0]!.way]).toEqual([true, 'buscar'])
  await bag.press({ key: 'torneo' })
  expect(s.game.done.torneo).toBe(1)
  await say($, 'gremio')
  await bag.press({ key: 'gremio-si-4' })
  expect(await bag.find({ type: 'Text', text: 'Los pinza' })).toBeDefined()
  await bag.press({ key: 'gremio-cobrar' })
  expect(s.game.guild.met).toBe(1)
  await bag.press({ key: 'asaltar' })
  expect([s.game.done.asalto, s.guild.points]).toEqual([1, 104])
  await bag.press({ key: 'gremio-irse' })
  await bag.press({ key: 'gremio-irse-si' })
  expect(await bag.find({ key: 'fundar' })).toBeDefined()
  await bag.unmount()
})

test('cada respuesta de Claude vale por lo que escribió, con tope por día', () => {
  const g = at(3, { level: 90, xp: 0 })
  const gain = (game: Game, args: Record<string, unknown>, now = NOW) => play(game, 'respuesta', args, now)
  const worth = (args: Record<string, unknown>) => gain(g, args)!.game.xp - g.xp
  expect([worth({}), worth({ words: 0 }), worth({ words: 'mucho' }), worth({ words: -9 }), worth({ words: 1_500 })]).toEqual([45, 45, 45, 45, 45])
  expect([worth({ words: 5_000 }), worth({ words: 20_000 }), worth({ words: 30_000 }), worth({ words: 1e9 })]).toEqual([113, 450, 675, 675])
  // una grande cuenta aunque otra sesión haya terminado recién; una chica, no
  const once = gain(g, {})!.game
  expect(gain(once, { words: 20_000 }, NOW + 1_000)).toBeDefined()
  expect(gain(once, { words: 100 }, NOW + 1_000)).toBe(null)
  let day = g
  let times = 0
  for (let next = gain(day, { words: 1e6 }); next; next = gain(day, { words: 1e6 }, NOW + times)) { day = next.game; times++ }
  expect([times, day.said.n]).toEqual([27, 400])
  expect(gain(day, { words: 1e6 }, NOW + 24 * 3_600_000)).toBeDefined()
  expect(asGame(JSON.parse(JSON.stringify(day))).said).toEqual(day.said)
})

test('cada mascota puede salir sola a lo suyo', () => {
  const home = at(4, { pets: asPets([{ id: 1, kind: 'conejo', tier: 1, back: 0 }, { id: 2, kind: 'loro', tier: 1, back: 0 }, { id: 3, kind: 'gato', tier: 1, back: 0 }]) })
  const one = play(home, 'pasear', { way: 'aprender', id: 2 }, NOW)!.game
  expect(one.pets.map(p => p.back > 0)).toEqual([false, true, false])
  expect(one.pets[1]!.way).toBe('aprender')
  for (const id of [2, 9, -1, 0, 'x', 1.5, null]) expect(play(one, 'pasear', { way: 'cavar', id }, NOW)).toBe(null)
  const all = play(one, 'pasear', { way: 'buscar' }, NOW)!.game
  expect(all.pets.map(p => p.way)).toEqual(['buscar', 'aprender', 'buscar'])
  expect(all.pets[1]!.back).toBe(one.pets[1]!.back)
})

test('las mascotas especiales van aparte de las que ocupan lugar', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(4, { pets: asPets([{ id: 1, kind: 'conejo', tier: 1, back: 0 }, { id: 2, kind: 'pinguino', tier: 3, back: 0 }, { id: 3, kind: 'loro', tier: 1, back: 0 }]) }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-mascotas' })
  const seen = (await bag.findAll({ type: 'Text' })).map(t => t.text)
  const places = ['Mascotas', 'Conejo (rango 1)', 'Especiales', 'Pingüino (rango 3)', 'Torneo'].map(t => seen.lastIndexOf(t))
  expect(places.every(n => n >= 0)).toBe(true)
  expect(places).toEqual([...places].sort((a, b) => a - b))
  expect(seen.lastIndexOf('Loro (rango 1)') < places[2]!).toBe(true)
  expect(seen).toContain('2 de 6')
  await bag.press({ key: 'mascota-2' })
  await bag.press({ key: 'pasear-2-buscar' })
  expect(s.game.pets.map(p => p.way ?? '')).toEqual(['', 'buscar', ''])
  await bag.unmount()
})

test('los dragones 11 a 15 se ganan con lo que recomiendan y abren el área que sigue', () => {
  const GEARS = [['extrema', 'extrema'], ['ultra', 'extrema'], ['ultra', 'ultra'], ['divina', 'ultra'], ['divina', 'divina']] as const
  GEARS.forEach(([espada, armadura], n) => {
    const i = 10 + n
    const d = dungeonOf(i)!
    const g = at(i + 1, { level: d.level, key: true, juice: 5, gear: { espada, armadura }, enchant: { espada: 10, armadura: 10 } })
    expect([attackOf(g), defenseOf(g)]).toEqual([d.attack, d.defense])
    // jugando un turno adelante, con el equipo que recomiendan, casi siempre se gana; sin pensar, casi nunca
    const kind = SOLO[i]!
    if (kind === 'preguntas' || kind === 'mascotas') return
    const worth = (b: Board) => b.hp / b.max + (kind === 'fuego' ? -0.025 * (7 - (b.at % 8) + Math.floor(b.at / 8)) - b.n / 1000 : kind === 'orbes' ? 0.07 * Math.min(10, b.n) : -0.06 * Math.floor(b.at / 8) - 0.015 * (b.n % 10) - 0.038 * Math.floor(b.n / 10))
    const wins = [true, false].map(thinks => {
      let won = 0
      for (let k = 0; k < 60; k++) {
        const dice = dicer(k)
        let now = play({ ...g, life: maxLife(g) }, 'tablero', {}, NOW, dice)!.game
        for (;;) {
          const can = movesOf(now.board!)
          const best = [...can].sort((a, b) => rank(b) - rank(a))[0]!
          function rank(move: BoardMove) { const t = stepBoard(now.board!, move, { attack: d.attack, defense: d.defense }, d.defense, () => 0.99)!; return t.end === 'gana' || move === 'golpe' ? 99 : t.end === 'pierde' ? -99 : worth(t.board) }
          const turn = play(now, 'paso', { move: thinks ? best : can[Math.floor(dice() * can.length)]! }, NOW, dice)!
          now = turn.game
          if (turn.end === 'gana') { won++; expect([now.area, now.done[`calabozo${i + 1}`], turn.coins >= d.coins[0]]).toEqual([Math.min(15, i + 2), 1, true]) }
          if (turn.end !== 'sigue') break
        }
      }
      return won
    })
    expect([wins[0]! > (kind === 'orbes' ? 4 : 45), wins[1]! < 3]).toEqual([true, true])
  })
  for (const slot of ['espada', 'armadura'] as const) for (const p of GEAR[slot]) for (const item of Object.keys(p.items)) expect(ITEMS.includes(item as any)).toBe(true)
})

test('viaje en el tiempo: desde el área 11, borra lo del camino y conserva lo que dura', () => {
  expect(timeTravel(at(10))).toBe(null)
  const horse = { tier: 3, level: 9, kind: 'tanque' as const, tries: 0 }
  const game = at(12, { level: 80, xp: 99, coins: 777, items: { tronco: 9 }, potions: 4, key: true, juice: 5, gear: { espada: 'extrema', armadura: 'extrema' }, horse, jobs: { mercader: 500 }, cards: { lobo: 2 }, pets: asPets([{ id: 1, kind: 'gato', tier: 3, skill: '', back: 0 }]), epic: 3, duo: 9 })
  const back = play(game, 'viajeTiempo', {}, NOW)!.game
  expect(back).toMatchObject({ level: 1, xp: 0, area: 1, here: 1, items: {}, potions: 0, key: false, juice: 0, coins: 777, horse, jobs: { mercader: 500 }, cards: { lobo: 2 }, travels: 1, epic: 13, duo: 9, gear: { espada: '', armadura: '' } })
  expect([back.life, back.pets.length]).toEqual([maxLife(back), 1])
  expect([travelXp({ travels: 1 }), travelDrops({ travels: 1 }), travelXp({ travels: 0 })]).toEqual([1.5, 1.25, 1])
  expect(play(back, 'cazar', {}, NOW, () => 0.5)!.xp).toBe(Math.round(play({ ...back, travels: 0 }, 'cazar', {}, NOW, () => 0.5)!.xp * 1.5))
  expect(play(back, 'viajeTiempo', {}, NOW)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(back)))).toEqual(back)
})

const cardsFrom = (text: string) => text.split(' ').map(t => (t === '*' ? JOKER : RANKS.indexOf(t.slice(0, -1) as never) * 4 + SUITS.indexOf(t.slice(-1) as never)))
test('la mano de cartas: las quince manos y lo que pagan', () => {
  const hands: [string, string][] = [
    ['A♠ A♥ A♦ A♣ *', 'ases'], ['10♥ J♥ Q♥ K♥ A♥', 'realRoja'], ['10♠ J♠ Q♠ K♠ A♠', 'real'], ['A♠ A♥ A♦ A♣ 3♣', 'gala'], ['5♠ 6♠ 7♠ 8♠ 9♠', 'color'], ['A♠ 2♠ 3♠ 4♠ 5♠', 'color'], ['7♠ 7♥ 7♦ 7♣ *', 'poker'], ['7♠ 7♥ 7♦ Q♣ Q♠', 'full'],
    ['K♠ K♥ Q♦ Q♣ 2♠', 'reyes'], ['2♠ 6♠ 7♠ 8♠ K♠', 'palo'], ['A♠ 2♥ 3♠ 4♠ 5♠', 'fortaleza'], ['10♠ J♥ Q♠ K♠ A♠', 'escalera'], ['7♠ 7♥ 7♦ Q♣ 2♠', 'trio'], ['7♠ 7♥ Q♦ Q♣ 2♠', 'dobles'], ['A♠ A♥ 7♥ 5♠ 6♥', 'par'], ['2♠ 4♥ 7♥ 5♠ *', 'nada'], ['3♠ 5♠ 6♠ 7♠ *', 'nada'], ['J♠ Q♥ K♠ A♠ 2♠', 'nada'],
  ]
  for (const [text, id] of hands) expect([text, judge(cardsFrom(text)).id]).toEqual([text, id])
  expect(new Set(hands.map(h => h[1])).size).toBe(Object.keys(HANDS).length)
  // los dos ejemplos de la wiki: doble par y full de Q y 7, con tres propias
  expect([Math.round(1e4 * shareOf(3, judge(cardsFrom('7♠ 7♥ Q♦ Q♣ 2♠')).bonus)), Math.round(1e4 * shareOf(3, judge(cardsFrom('7♠ 7♥ 7♦ Q♣ Q♠')).bonus))]).toEqual([9735, 9460])
  const all = Array.from({ length: 52 }, (_, i) => i)
  expect(handPrize(cardsFrom('A♠ A♥ 7♥ 5♠ 6♥'), all, 2, () => 0)).toMatchObject({ id: 'par', own: 5, coins: 10_880, rings: 6, rounds: 0 })
  for (let i = 0; i < 500; i++) {
    let hand = dealHand(Math.random)
    const seen = new Set(hand.cards)
    while (hand.cards.length < 5) { hand = turnHand(hand, i % 2 ? 0 : null, Math.random)!; for (const c of hand.cards) seen.add(c) }
    if (new Set(hand.cards).size !== 5 || hand.gone.some(c => hand.cards.includes(c)) || seen.size !== (i % 2 ? 8 : 5)) throw new Error('se repitió una carta')
  }
  expect([naipe(JOKER, true).startsWith('<svg'), naipe(null).length < 4_000, pokerText(51)]).toEqual([true, true, 'A♣'])
})

test('la mano del día, la baraja y las cartas redondas', () => {
  let g = play(at(5), 'mano', {}, NOW, () => 0.5)!.game
  expect([g.hand!.cards.length, play(g, 'mano', {}, NOW), play(g, 'turnoMano', { i: 7 }, NOW)]).toEqual([2, null, null])
  expect(asGame(JSON.parse(JSON.stringify(g)))).toEqual(g)
  for (let i = 0; i < 2; i++) g = play(g, 'turnoMano', i ? { i: 0 } : {}, NOW, () => 0.5)!.game
  const last = play(g, 'turnoMano', {}, NOW, () => 0.5)!
  expect([last.cards.length, last.game.hand, last.game.done.mano, last.game.coins - g.coins, play(last.game, 'turnoMano', {}, NOW), play(last.game, 'mano', {}, NOW)]).toEqual([5, null, 1, last.prize.coins, null, null])
  expect(play(last.game, 'mano', {}, NOW + 24 * 3_600_000)).not.toBe(null)
  // una por día, también en la semana de bienvenida, y el viaje no se lleva la baraja
  expect(waitOf(play(at(5, { comeback: { until: NOW + 9e8, day: 0, got: 0 } }), 'mano', {}, NOW)!.game, 'mano', NOW)).toBe(WAITS.mano)
  expect(play(at(12, { level: 60, deck: [3, 9], spent: { lobo: 3 }, rounds: 2 }), 'viajeTiempo', {}, NOW)!.game).toMatchObject({ deck: [3, 9], spent: { lobo: 3 }, rounds: 2 })
  // tres de una rareza hacen una de la baraja, y el álbum queda igual
  const kept = at(5, { cards: { [SETS[0]![0]!]: 4, 'x-tronco': 1, marciano: 2 } })
  expect([looseBy(kept).slice(0, 4), play(kept, 'baraja', { rarity: 3 }, NOW), play(kept, 'baraja', { rarity: 99 }, NOW)]).toEqual([[5, 0, 0, 2], null, null])
  const forged = play(kept, 'baraja', { rarity: 0 }, NOW, () => 0.1)!
  expect([forged.game.deck, forged.game.cards, looseBy(forged.game)[0], play(forged.game, 'baraja', { rarity: 0 }, NOW)]).toEqual([[forged.made], kept.cards, 2, null])
  expect(asGame(JSON.parse(JSON.stringify(forged.game)))).toEqual(forged.game)
  let whole = { cards: { 'x-tronco': 999 }, spent: {}, deck: [] as number[] }
  for (let i = 0; i < 52; i++) whole = forgeCard(whole, 0, Math.random)!.game
  expect([whole.deck, forgeCard(whole, 0, Math.random)]).toEqual([Array.from({ length: 52 }, (_, i) => i), null])
  const mean = (rarity: number, id: string) => { let sum = 0; for (let i = 0; i < 400; i++) sum += rankOf(forgeCard({ cards: { [id]: 3 }, spent: {}, deck: [] }, rarity, Math.random)!.made); return sum / 400 }
  expect(mean(7, 'x-eterno') - mean(0, 'x-tronco')).toBeGreaterThan(4)
  // la redonda a mano: casi sin espera, más al trabajar, se cura, y sin caballo ni cartas
  const strong = at(5, { rounds: 13, level: 60, life: 5, next: { aventura: NOW + 60_000 } })
  const on = play(strong, 'redonda', {}, NOW)!.game
  expect([on.rounds, on.round - NOW, waitOf(on, 'aventura', NOW), play(on, 'mano', {}, NOW), play(on, 'redonda', {}, NOW), play(on, 'criar', { mate: 3 }, NOW)]).toEqual([12, ROUND.ms, 6_000, null, null, null])
  const hunt = play(on, 'cazar', {}, NOW, () => 0.5)!
  expect([hunt.died, waitOf(hunt.game, 'cazar', NOW), hunt.game.life > 100]).toEqual([false, 6_000, true])
  const wood = (game: Game) => { const out = play(game, 'trabajar', { job: 'talar' }, NOW, () => 0.99)!; return out.items[out.best] }
  expect(wood(on)).toBe(6 * wood(strong))
  const auto = play(strong, 'redonda', { how: 'aventura', n: 2 }, NOW)!
  expect([auto.runs, auto.game.rounds, auto.game.next, auto.game.coins - strong.coins, auto.game.done.aventura]).toEqual([20, 11, strong.next, auto.coins, 20])
  expect([play(strong, 'redonda', { how: 'aventura', n: 13 }, NOW), play(at(5), 'redonda', {}, NOW), play(at(15, { rounds: 1, level: 1, life: 100 }), 'redonda', { how: 'aventura' }, NOW), play(strong, 'redonda', { how: 'talar' }, NOW)!.runs]).toEqual([null, null, null, 60])
})

test('hay cartas de casi todo, cada una con su rareza', () => {
  const ids = EXTRAS.flatMap(set => set.cards.map(c => c[0]))
  expect([new Set([...ids, ...SETS.flat()]).size, rarityOf('x-eterno'), rarityOf(SETS[14]![0]!)]).toEqual([CARDS_ALL, 7, 5])
  const seq = (...ns: number[]) => { let i = 0; return () => ns[Math.min(i++, ns.length - 1)]! }
  expect(play(at(5), 'trabajar', { job: 'talar' }, NOW, seq(0.99, 0.5, 0.01, 0.9))!.finds.card).toBe('x-tronco')
  expect(play(at(5, { items: { caja0: 1 } }), 'abrir', { box: 'caja0' }, NOW, () => 0.01)!.finds.card).toBe('x-caja0')
  expect(play(at(15, { ...unsealed, here: 17, life: 1e9, voids: 3 }), 'cazar', {}, NOW, () => 0.01)!.finds.card).toBe('x-vacio2')
  // y ninguna de esas cambia lo que suma un área completa
  expect(cardBoost(at(5, { cards: Object.fromEntries(ids.map(id => [id, 1])) }))).toBe(0)
})

test('colección: cada monstruo deja su carta, un área completa paga, y tres piezas arman un artefacto', () => {
  expect(new Set(SETS.flat()).size).toBe(cardsOf({ cards: Object.fromEntries(SETS.flat().map(id => [id, 1])), parts: {}, area: 1 }))
  const almost = at(1, { cards: Object.fromEntries(SETS[0]!.slice(1).map(id => [id, 1])) })
  const full = findThings(almost, 'cazar', SETS[0]![0]!, () => 0)!
  expect([full.finds.card, full.finds.epic, setsOf(full.game), cardBoost(full.game)]).toEqual([SETS[0]![0], 2, 1, 0.02])
  expect(findThings(almost, 'cazar', 'lobo', () => 0.99)).toBe(null)
  expect(CUPS.cartas!.steps.at(-1)! <= CARDS_ALL).toBe(true)
  let game = at(2)
  for (let i = 0; i < 3; i++) { const got = findThings(game, 'mision', '', () => 0)!; expect(got.finds.built === true).toBe(i === 2); game = got.game }
  expect(game.parts).toEqual({ [ARTIFACT_NAMES[0]!]: 3 })
  expect(waitOf(play(game, 'trabajar', { job: 'talar' }, NOW, () => 0.5)!.game, 'trabajo', NOW)).toBe(WAITS.trabajo * 0.8)
  const all = at(2, { parts: Object.fromEntries(ARTIFACT_NAMES.map(id => [id, 3])), level: 20, life: 100 })
  expect(findThings(all, 'mision', '', () => 0)).toBe(null)
  expect(waitOf(play({ ...all, life: 9999 }, 'aventura', {}, NOW, () => 0.5)!.game, 'aventura', NOW)).toBe(WAITS.aventura * 0.8)
  // el colmillo no pasa la vida del máximo ni le saca el refuerzo a quien lo tiene
  const hunted = (life: number) => play({ ...all, life }, 'cazar', {}, NOW, () => 0.5)!
  expect(hunted(9999).game.life).toBe(9999 - hunted(9999).lost)
  expect(hunted(100).game.life).toBe(Math.min(maxLife(all), 100 - hunted(100).lost + Math.round(maxLife(all) * 0.05)))
})

test('alquimia: cada poción pide lo suyo, gasta frascos y hace lo que dice', () => {
  const full = (id: Brew) => { const c = BREWS[id].cost as BrewCost; return at(15, { level: 60, voids: 1, life: 5_000, flasks: 5, items: c.items ?? {}, coins: c.coins ?? 0, epic: c.epic ?? 0, potions: c.potions ?? 0, berries: c.berries ?? 0 }) }
  for (const id of BREW_NAMES) {
    const g = full(id)
    const out = play(g, 'alquimia', { id }, NOW, () => 0.99)!
    const { potions, epic, coins, berries } = out.game
    expect([id, out.game.flasks, Object.keys(out.game.items).length, potions, epic, coins, berries, out.game.brews[id]! - NOW]).toEqual([id, 5 - flasksFor(id), 0, 0, 0, 0, 0, BREWS[id].ms])
    expect([play({ ...g, flasks: flasksFor(id) - 1 }, 'alquimia', { id }, NOW), play({ ...g, area: 6 }, 'alquimia', { id }, NOW)]).toEqual([null, null])
    expect(asGame(JSON.parse(JSON.stringify(out.game)))).toEqual(out.game)
  }
  const on = (id: Brew, more = {}) => ({ ...at(12, { level: 700, life: 3_595, potions: 5, ...more }), brews: { [id]: NOW + 1e6 }, last: NOW })
  const plain = on('pFrasco')
  expect([attackOf(on('pAliento')) - attackOf(plain), maxLife(on('pPocion')) - maxLife(plain), saleOf(on('pReal'), 'rubi', 1) / 50_000]).toEqual([60, 60, 1.35])
  expect(attackOf({ ...on('pAliento'), last: NOW + 2e6 })).toBe(attackOf(plain))
  const hunt = (g: Game) => play(g, 'cazar', {}, NOW, () => 0.5)!
  expect(Math.round(100 * hunt(on('pReal')).coins / hunt(plain).coins)).toBe(350)
  // la de poción toma una sola cuando queda con menos de la mitad
  const low = hunt(on('pPocion', { life: 300 })).game
  expect([low.potions, low.life]).toEqual([4, maxLife(low)])
  expect(hunt(on('pReal', { life: 300 })).game.potions).toBe(5)
  const wood = (g: Game) => play(g, 'trabajar', { job: 'talar' }, NOW, () => 0.999)!.items.tronco
  expect([wood(plain), wood(on('pPeces'))]).toEqual([15, 20])
  // los frascos salen de los premios, y el viaje se los lleva pero deja las pociones
  expect([play(at(3), 'diario', {}, NOW)!.game.flasks, play(at(3), 'semanal', {}, NOW)!.game.flasks, play(at(3, { epic: 3 }), 'comprarEpica', { id: 'frasco' }, NOW)!.game.flasks]).toEqual([3, 4, 3])
  const gone = play({ ...on('pTiempo', { items: { tronco: 1_000 } }), brews: { pTiempo: NOW + 1e12, oro: NOW + 1e6 } }, 'viajeTiempo', {}, NOW, () => 0.99)!.game
  expect([gone.flasks, gone.items, Object.keys(gone.brews)]).toEqual([0, { tronco: 75 }, ['oro']])
})

test('artefactos por piezas: cada una sale en su lugar, y cada uno hace lo suyo', () => {
  const lucky = () => 0
  const old = { travels: 1, level: 80, life: 9_999 }
  const all = (id: RelicId) => Object.fromEntries(RELICS[id].parts.map((_, i) => [partKey(id, i), 1]))
  const got = (g: Game, act: string, args = {}, now = NOW, random: () => number = lucky) => newParts(g, play(g, act, args, now, random)?.game ?? g).map(p => partKey(p.id, p.i))
  expect([got(at(3, old), 'cazar'), got(at(3, { ...old, travels: 0 }), 'cazar'), got(at(5, old), 'aventura')]).toEqual([['galera-0'], [], ['galera-1']])
  expect([got(at(1, old), 'cazar'), got(at(9, old), 'cazar')]).toEqual([['picota-0'], ['picota-4']])
  expect(got(at(12, old), 'aventura')).toEqual(['maestra-1'])
  expect(got(at(15, { ...old, ...unsealed, voids: 1, here: 16, life: 1e6 }), 'aventura')).toEqual(['bolsillo-4'])
  expect([got(at(3, { ...old, items: { pez: 5 } }), 'cambiar', { give: 'pez', get: 'tronco', n: 1 }), got(at(3, { ...old, coins: 900 }), 'caja', { box: 'caja0' }), got(at(3, old), 'semanal')]).toEqual([['galera-2'], ['sortija-2'], ['bolsillo-3']])
  expect([got(at(3, { ...old, items: { tronco: 5 } }), 'vender', { item: 'tronco', n: 5 }), got(at(5, { ...old, items: JUICE.items }), 'cocinar')]).toEqual([['sortija-0'], ['sarten-1']])
  expect([got(at(12, old), 'viajeTiempo'), got(at(3, old), 'cazar', {}, NOW, () => 0.99)]).toEqual([['bolsillo-1'], []])
  const feast = PARTIES.amor!.when(2027)[0] + 1
  expect([got(at(1, { potions: 1 }), 'compartirAmor', {}, feast), got(at(1, { feast: { id: 'amor', year: 2027, n: 9, got: {} } }), 'maquina', {}, feast)]).toEqual([['bombones-0'], ['bombones-1']])
  // el tomo no depende de la suerte: una pieza cada cuatro calabozos
  const space = (level: number) => endSpace(at(15, { travels: 5, galaxy: { ...newGalaxy(), level: level - 1 } }), { level, solo: true } as never, true, NOW).game
  expect([4, 9, 20].map(n => partsOf(space(n), 'tomo'))).toEqual([1, 2, 5])
  // y lo que hacen
  const wait = (g: Game, act: string, what: any, args = {}) => waitOf(play(g, act, args, NOW, () => 0.5)!.game, what, NOW) / WAITS[what as 'cazar']
  expect([wait(at(2, { ...old, parts: all('bombones') }), 'cazar', 'cazar'), wait(at(2, { ...old, travels: 8, parts: all('bolsillo') }), 'cazar', 'cazar'), wait(at(2, { ...old, travels: 90, parts: all('bolsillo') }), 'trabajar', 'trabajo', { job: 'talar' })]).toEqual([0.98, 0.95, 0.95])
  const mine = (parts = {}) => play(at(5, { parts }), 'trabajar', { job: 'minar' }, NOW, () => 0.5)!.coins
  expect(mine(all('picota')) / mine()).toBe(2.5)
  expect([bankBoost(at(5, { bank: 1e9 })), bankBoost(at(5, { bank: 1e9, parts: all('sortija') }))]).toEqual([0.2, 0.3])
  const watch = at(9, { parts: all('bolsillo'), items: { tronco: 1, pez: 1 } })
  expect(play(watch, 'alquimia', { id: 'pChiquita' }, NOW)!.game.brews.pChiquita).toBe(NOW + 4 * 3_600_000)
  const pan = { ...at(9, { parts: all('sarten') }), brews: { oro: NOW + 1_000, mente: NOW - 1 } }
  const fresh = play(pan, 'renovar', {}, NOW)!.game
  expect([fresh.brews, play(fresh, 'renovar', {}, NOW), play({ ...pan, parts: {} }, 'renovar', {}, NOW)]).toEqual([{ oro: NOW + BREWS.oro.ms, mente: NOW - 1 }, null, null])
  const skip = at(12, { travels: 1, parts: all('maestra'), done: { calabozo12: 1 } })
  const over = play(skip, 'saltear', {}, NOW)!.game
  expect([over.area, play({ ...over, done: { calabozo13: 1 } }, 'saltear', {}, NOW), play({ ...skip, done: {} }, 'saltear', {}, NOW), play({ ...skip, area: 15 }, 'saltear', {}, NOW)]).toEqual([13, null, null, null])
  const deal = barterAt(dayOf(NOW))
  const hat = at(5, { travels: 1, parts: all('galera'), items: { [deal.give]: 1_000 } })
  const most = play(hat, 'truequeDia', { n: 22 }, NOW)!.game
  expect([most.items[deal.get], barterLeft(most, NOW), play(most, 'truequeDia', { n: 1 }, NOW), play(hat, 'truequeDia', { n: 23 }, NOW), barterLeft(most, NOW + 86_400_000)]).toEqual([22 * deal.m, 0, null, null, 22])
  expect(BARTERS.every(b => Math.abs(b.m * priceOf(b.get) / (b.n * priceOf(b.give)) - 2) < 0.01)).toBe(true)
  expect(asGame(JSON.parse(JSON.stringify(most)))).toEqual(most)
})

test('el taller y las áreas dicen qué se desbloquea y dónde', async ($, on) => {
  const w = world(on)
  server(on, w, at(2, { level: 6, gear: { espada: 'pez', armadura: 'lobo' }, items: { tronco: 29, super: 9 } }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'taller')
  for (const text of [/65 manzanas \(sale desde el área 3\)/, /40 troncos \(tenés 29\)/, /^Armadura épica$/]) expect([String(text), !!(await bag.find({ type: 'Text', text }))]).toEqual([String(text), true])
  await say($, 'areas')
  const has = async (...texts: string[]) => { for (const text of texts) expect([text, !!(await bag.find({ type: 'Text', text }))]).toEqual([text, true]) }
  await has('Vas por la 2 de 15', 'Área 3', 'La próxima', 'Recoger', 'Ojo de zombi', 'Espada de manzana')
  await bag.press({ key: 'area-ver-2' })
  await has('Estás acá', 'Entrenar', 'Armadura épica', 'Dragón Bisabuelo')
  await bag.press({ key: 'area-ver-15' })
  await has('Bloqueada', 'Trascender')
  await bag.unmount()
  // cada área abre algo, y cada pieza y cada material salen en una sola
  const all = AREAS.map((_, i) => unlocksOf(i + 1))
  expect(all.map(u => u.ways.length + u.things.length > 0)).toEqual(AREAS.map(() => true))
  expect(all.flatMap(u => u.gear).length).toBe([...GEAR.espada, ...GEAR.armadura].filter(p => !p.deep).length)
  expect(all.flatMap(u => u.things).length).toBe(ITEMS.filter(item => !item.startsWith('caja')).length)
})

test('colección y viaje en el menú', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(12, { level: 60, coins: 90_000, rounds: 1, cards: { lobo: 2, 'x-tronco': 3 }, parts: { lupa: 3, 'galera-0': 1 } }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-coleccion' })
  // la mano del día, cambiando una y siguiendo; después la baraja
  await bag.press({ key: 'mano-empezar' }); await w.clock.advance(100)
  await bag.press({ key: 'cambiar-0' }); await w.clock.advance(100)
  for (let i = 0; i < 2; i++) { await bag.press({ key: 'mano-seguir' }); await w.clock.advance(100) }
  expect([s.game.hand, s.game.done.mano]).toEqual([null, 1])
  await bag.press({ key: 'ver-manos' })
  await bag.press({ key: 'cartas-ver-baraja' }); await bag.press({ key: 'baraja-comun' }); await w.clock.advance(100)
  expect(s.game.deck.length).toBe(1)
  await bag.press({ key: 'cartas-ver-mano' }); await bag.press({ key: 'redonda-talar' }); await w.clock.advance(100)
  expect(s.game.done.talar).toBe(60)
  await bag.press({ key: 'cartas-ver-album' })
  await bag.press({ key: 'cartas-ver-artefactos' })
  expect(await bag.find({ type: 'Text', text: 'Armado' })).toBeDefined()
  await bag.press({ key: 'pieza-galera' })
  expect(await bag.find({ type: 'Text', text: /✓ Cazando en las áreas 3 y 5/ })).toBeDefined()
  await say($, 'jugar')
  await bag.press({ key: 'viaje' })
  await bag.press({ key: 'viaje-no' })
  expect(s.game.travels).toBe(0)
  await bag.press({ key: 'viaje' })
  await bag.press({ key: 'viaje-si' })
  expect([s.game.travels, s.game.area]).toEqual([1, 1])
  await bag.unmount()
})

test('lotería: un sorteo por día a las 15, un solo ganador, y lo de cada sorteo se cobra una vez', () => {
  const four = Date.UTC(2026, 11, 29, 18)
  expect([roundOf(four) - roundOf(four - 1), roundEnds(four - 1), roundEnds(four)]).toEqual([1, four, four + 86_400_000])
  const poor = at(3, { coins: 1_200 })
  expect(buyTickets(poor, 3, NOW)).toBe(null)
  const one = buyTickets(poor, 2, NOW)!
  expect([one.coins, one.lotto.n, one.lotto.round]).toEqual([200, 2, roundOf(NOW)])
  const rich = at(3, { coins: 1e6 })
  expect(buyTickets(buyTickets(rich, 8, NOW)!, 3, NOW)).toBe(null)
  expect(buyTickets(rich, LOTTERY.most, NOW)!.lotto.n).toBe(LOTTERY.most)
  // un sorteo sin resolver no se pisa con el de mañana
  expect(buyTickets(one, 1, NOW + 86_400_000)).toBe(null)
  const draw = { round: roundOf(NOW), winner: 1, pot: potOf(5, 2), people: 2 }
  expect(draw.pot).toBe(5 * LOTTERY.price + LOTTERY.house)
  const won = cashLotto(one, draw, 1)!
  expect([won.coins, won.epic, won.lotto.n, won.lotto.last, won.lotto.prize]).toEqual([200 + draw.pot, LOTTERY.epic, 0, draw.round, draw.pot])
  expect(cashLotto(won, draw, 1)).toBe(null)
  expect(cashLotto(one, draw, 2)!.coins).toBe(200)
  // quien juega solo recupera lo suyo, y nada más
  const alone = cashLotto(one, { ...draw, people: 1, pot: potOf(2, 1) }, 1)!
  expect([alone.coins, alone.epic]).toEqual([1_200, 0])
  const times: Record<number, number> = { 1: 0, 2: 0 }
  for (let i = 0; i < 1000; i++) times[drawWinner([{ id: 1, n: 1 }, { id: 2, n: 3 }], () => i / 1000)]!++
  expect(times).toEqual({ 1: 250, 2: 750 })
  expect(asGame(JSON.parse(JSON.stringify(won)))).toEqual(won)
})

test('el dios escucha la frase sin mirar tildes, y el primero que la dice cobra el doble', () => {
  for (let id = 1; id < 30; id++) expect([saidRight(id, phraseOf(id)), saidRight(id, `  ${phraseOf(id).toUpperCase()}! `), saidRight(id, 'hola'), saidRight(id, undefined)]).toEqual([true, true, false, false])
  expect(saidRight(2, 'hoy no se rompe produccion')).toBe(true)
  expect(eventPrize('dios', 3, 4, 0.5, 2).coins).toBe(2 * eventPrize('dios', 3, 4, 0.5, 3).coins)
})

test('el mercader ofrece algo que vale más, espera una hora y no vuelve enseguida', () => {
  let seed = 11
  const random = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647
  const value = (item: string, n: number) => priceOf(item as never) * n
  let met = 0
  for (let i = 0; i < 4000; i++) {
    const game = at(1 + (i % 15), { items: { tronco: 500, pez: 40, epico: 12, rubi: 2, caja1: 3, semilla: 9 } })
    const after = meetMerchant(game, NOW, random)
    if (!after) continue
    met++
    const o = after.offer!
    expect([o.give === o.get, o.give === 'semilla', o.give.startsWith('caja'), o.n <= game.items[o.give]!, o.m >= 1]).toEqual([false, false, false, true, true])
    expect(value(o.get, o.m) <= 1.6 * value(o.give, o.n)).toBe(true)
    expect(meetMerchant({ ...after, offer: null }, NOW + 60_000, () => 0)).toBe(null)
    const done = play(after, 'trueque', {}, NOW)!.game
    expect([done.offer, done.items[o.get]]).toEqual([null, (game.items[o.get] ?? 0) + o.m])
    expect([offerOf(after, NOW + 3_600_000), play(after, 'trueque', {}, NOW + 3_600_000)]).toEqual([null, null])
    expect(play({ ...after, items: {} }, 'trueque', {}, NOW)).toBe(null)
    expect(asGame(JSON.parse(JSON.stringify(after)))).toEqual(after)
  }
  expect(met > 60 && met < 200).toBe(true)
  expect(meetMerchant(at(3), NOW, () => 0)).toBe(null)
})

test('gremio: el sigilo cuida los puntos y los anillos compran', () => {
  let sigil = 0
  for (let i = 0; i < 300; i++) sigil += sigilGain(sigil, () => 0.5)
  expect(sigil).toBe(95)
  expect([raidLoss(20, 79, 1, 0), raidLoss(20, 79, 1, 90), raidLoss(20, 41, 1, 0), raidLoss(20, 0, 3, 0)]).toEqual([10, 1, 1, 0])
  const strong = fortify(at(3), NOW)!
  expect([strong.rings, fortify(strong, NOW), raid(strong, NOW, () => 0)]).toEqual([1, null, null])
  expect(cashGuild(at(3), weekOf(NOW), 3, 0)!.rings).toBe(12)
  const rich = at(2, { rings: 99, horse: { tier: 1, level: 1, kind: 'tanque', tries: 0 }, next: { criar: NOW + 3_600_000 }, pets: [{ id: 1, kind: 'gato', tier: 1, skills: {}, back: NOW + 9e5 }] })
  for (const { id, price } of RING_SHOP) { const got = buyRing(rich, id, NOW, () => 0)!; expect([id, got.game.rings]).toEqual([id, 99 - price]); expect(buyRing({ ...rich, rings: price - 1 }, id, NOW, () => 0)).toBe(null) }
  const all = SETS.slice(0, 2).flat()
  const got = buyRing({ ...rich, cards: Object.fromEntries(all.filter(id => id !== all[0]).map(id => [id, 1])) }, 'carta', NOW, () => 0.9)!
  expect([got.card, got.epic! >= 2]).toEqual([all[0], true])
  expect(buyRing({ ...rich, cards: Object.fromEntries(all.map(id => [id, 1])) }, 'carta', NOW, () => 0)).toBe(null)
  expect(buyRing({ ...rich, next: {} }, 'cria', NOW, () => 0)).toBe(null)
})

test('Navidad: tareas que se renuevan y Santevil, que paga una vez a cada uno', () => {
  const xmas = Date.UTC(2026, 11, 29, 15) // martes
  let game = at(3, { level: 90, life: 900 })
  for (let i = 0; i < 10; i++) game = play({ ...game, next: {}, life: 900 }, 'cazar', {}, xmas, () => 0.99)!.game
  expect(choresReady(game.xmas!, xmas)).toEqual(['cazarHoy'])
  const copos = game.xmas!.copos
  const paid = play(game, 'tareasNavidad', {}, xmas)!.game
  expect(paid.xmas!.copos).toBe(copos + CHORES.cazarHoy!.copos)
  expect(claimChores(paid, xmas)).toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(paid)))).toEqual(paid)
  // mañana las del día arrancan de cero y las de la semana siguen
  const next = play({ ...paid, next: {}, life: 900 }, 'cazar', {}, xmas + 86_400_000, () => 0.99)!.game.xmas!.chores
  expect([next.d.cazar, next.w.cazar, next.paid]).toEqual([1, 11, []])
  expect(hitBoss(at(3), Date.UTC(2026, 6, 1), () => 0)).toBe(null)
  const hit = hitBoss(paid, xmas, () => 0.5)!
  expect([hit.damage, hitBoss(hit.game, xmas, () => 0.5), hit.game.xmas!.chores.w.santevil]).toEqual([bossHit(() => 0.5), null, 1])
  const won = cashBoss(hit.game, { id: 4, share: 0.5 }, xmas)!
  expect([won.copos, won.coins, won.game.xmas!.gifts[2]! - hit.game.xmas!.gifts[2]!]).toEqual([50, 500 * 27, 1])
  expect(cashBoss(won.game, { id: 4, share: 0.5 }, xmas)).toBe(null)
  expect(bossLife(2) > bossLife(1) && bossLife(50) === bossLife(12)).toBe(true)
  expect([!!GAME_SPRITES.Win_santevil, !!ICONS.santevil, !!ICONS.boleto, !!ICONS.anillo, !!ICONS.escudo, !!ICONS.mercader, !!ICONS.dios]).toEqual([true, true, true, true, true, true, true])
})

test('lotería, frase, mercader, sigilo y Santevil desde el menú', { timeoutMs: 20_000 }, async ($, on) => {
  const now = Date.UTC(2026, 11, 29, 15)
  const w = world(on, { now })
  const s = server(on, w, at(3, { coins: 90_000, rings: 4, items: { tronco: 50 }, offer: { give: 'tronco', n: 10, get: 'pez', m: 8, until: now + 9e6 } }))
  s.lottery = { pot: 6_000, people: 2, last: { round: 5, pot: 9_000, people: 3, nick: '', mine: false } }
  s.boss = { n: 1, hp: 650, max: 650, mine: 0, people: 0, back: 0 }
  s.guild = { id: 1, name: 'Los pinza', owner: true, points: 20, total: 20, sigil: 12, invited: [], members: [{ id: 1, nick: 'Vale', points: 20 }], rivals: [] }
  s.events = [{ id: 3, kind: 'dios', host: 2, people: 1, joined: false, left: 600_000 }]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  await bag.input({ key: 'dios-3', text: 'cualquiera' })
  expect(s.asked.some(a => a.op === 'evento')).toBe(false)
  await bag.input({ key: 'dios-3', text: phraseOf(3).toLowerCase() })
  expect(s.asked.some(a => a.op === 'evento' && a.event === 3 && saidRight(3, a.phrase))).toBe(true)
  await bag.press({ key: 'trueque' })
  expect([s.game.items.tronco, s.game.items.pez, s.game.offer]).toEqual([40, 8, null])
  await bag.press({ key: 'ver-apuestas' })
  expect(await bag.find({ type: 'Text', text: /El último lo ganó otra persona: 9\.000 monedas/ })).toBeDefined()
  await bag.press({ key: 'boleto-1' })
  expect(s.game.lotto.n).toBe(1)
  expect(await say($, 'loteria', '2')).toMatch(/Tenés 3 de 10 boletos/)
  await say($, 'gremio')
  await bag.press({ key: 'reforzar' })
  expect([s.game.rings, s.guild.sigil]).toEqual([5, 19])
  await bag.press({ key: 'anillo-pociones' })
  expect([s.game.rings, s.game.potions]).toEqual([2, 5])
  await say($, 'navidad')
  await bag.press({ key: 'santevil' })
  expect(s.boss.mine).toBeGreaterThan(0)
  expect(await say($, 'santevil')).toMatch(/Todavía no/)
  s.bossOver = [{ id: 1, n: 1, copos: 40, coins: 13_500 }]
  s.guild = { ...s.guild, points: 14 }
  s.game = cashLotto(s.game, { round: s.game.lotto.round, winner: 1, pot: 7_000, people: 2 }, 1)!
  await w.clock.advance(140_000)
  const told = (text: RegExp) => w.toasts.filter(x => text.test(x.text)).length
  expect([told(/ganó la lotería! \+7\.000/), told(/vencieron a Santevil! \+13\.500/), told(/Asaltaron a Los pinza: −6/)]).toEqual([1, 1, 1])
  await w.clock.advance(140_000)
  expect([told(/ganó la lotería/), told(/vencieron a Santevil/), told(/Asaltaron/)]).toEqual([1, 1, 1])
  await bag.unmount()
})

test('Dragón de Caramelo: solo se puede, con la mitad del premio, y sin perder la llave si gana él', () => {
  const xmas = Date.UTC(2026, 11, 29, 15)
  const me = { id: 1, nick: 'Vale', attack: 80, defense: 70, life: 300, max: 300, gone: false }
  const p = newParty(CANDY, [me], 0)
  expect([p.turn, p.hp, leastIn(CANDY), leastIn(3)]).toEqual([1, Math.round(3.4 * 80), 1, 2])
  const base = { ...at(3), xmas: { ...play(at(3), 'calendario', {}, xmas)!.game.xmas!, key: true } }
  const past = { id: 9, dungeon: CANDY, won: true, life: 50, text: '' }
  const [solo, group] = [true, false].map(alone => cashParty(base, { ...past, solo: alone }, xmas, () => 0.5)!)
  expect([solo!.coins, group!.coins]).toEqual([500 * 27 + 72_000, 1000 * 27 + 72_000])
  expect([solo!.game.xmas!.copos - base.xmas!.copos, solo!.game.xmas!.gifts[2]! - base.xmas!.gifts[2]!, solo!.game.xmas!.key, solo!.game.items.caja3]).toEqual([90, 1, false, 1])
  expect(cashParty(base, { ...past, won: false, solo: true }, xmas)!.game.xmas!.key).toBe(true)
})

test('Dragón de Caramelo: siempre rinde más que abrir el dorado, y nunca se paga la llave siguiente', () => {
  const now = Date.UTC(2026, 11, 30, 15)
  let seed = 11
  const random = () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647
  const N = 700
  for (const belt of [false, true]) for (const area of [1, 10]) for (const solo of [true, false]) {
    const base = at(area, { coins: 0, parts: belt ? { 'cinturon-0': 1, 'cinturon-1': 1 } as never : {}, xmas: asXmas({ season: 2026, gifts: [0, 0, 0, 1] }), next: { cazar: now + 3_600_000 } as never })
    const keyed = play(base, 'comprarNavidad', { id: 'llaveDorada' }, now)!.game
    const sum = { gold: [0, 0], dragon: [0, 0], keys: 0, luck: 0, second: 0 }
    for (let i = 1; i <= N; i++) {
      const opened = play(base, 'abrirNavidad', { tier: 3, n: 1 }, now, random)!.game
      sum.gold[0]! += opened.coins; sum.gold[1]! += opened.xmas!.copos
      const won = cashParty(keyed, { id: i, dungeon: CANDY, won: true, life: 9, text: '', solo }, now, random)!.game
      sum.dragon[0]! += won.coins; sum.dragon[1]! += won.xmas!.copos
      expect([won.xmas!.gifts[2], won.xmas!.gifts[3], won.items.caja3]).toEqual([solo ? 1 : 2, 0, 1])
      sum.keys += Number(won.xmas!.key)
      sum.luck += Number(belt ? won.next.cazar! < now + 3_600_000 : !!won.parts['cinturon-0'])
      sum.second += Number(!!won.parts['cinturon-1'])
      expect(won.xmas!.candy!.sooner).toBe(belt && won.next.cazar! < now + 3_600_000)
    }
    expect(sum.dragon[0]! > sum.gold[0]! && sum.dragon[1]! > sum.gold[1]!).toBe(true)
    expect(Math.abs(sum.keys / N - 0.1)).toBeLessThan(0.04)
    expect(Math.abs(sum.luck / N - (solo ? 0.3 : 0.5))).toBeLessThan(0.06)
    if (!belt) expect(Math.abs(sum.second / N - 0.5)).toBeLessThan(0.06)
  }
})

test('un sombrero de logro también puede venir regalado', () => {
  expect([ownsHat(at(1), 'aureola'), ownsHat(at(1, { hats: ['aureola'] }), 'aureola'), ownsHat(at(1, { done: { caer: 3 } }), 'aureola')]).toEqual([false, true, true])
})

test('el menú: actividades antes que los eventos, saldos con las dos monedas y la raíz que no toma el foco', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(3, { coins: 900, epic: 7 }))
  s.events = [{ id: 3, kind: 'jefe', host: 1, people: 1, joined: true, left: 600_000 }]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const drawn = JSON.stringify(await bag.drawn())
  const spots = ['Pelear', 'Trabajar', 'Con amigos', 'Jefe legendario'].map(x => drawn.indexOf(`"${x}"`))
  expect(spots.every((n, i) => n > (spots[i - 1] ?? 0))).toBe(true)
  expect(drawn).toMatch(/Anotado: se juega solo y te aviso/)
  expect(drawn).toMatch(/"overflowX":"scroll"/)
  await bag.press({ key: 'ver-tienda' })
  await bag.press({ key: 'pocion' })
  expect([s.game.potions, s.game.coins]).toEqual([1, 875])
  await bag.unmount()
})

test('el banco, las pociones y la onda mejoran las peleas', () => {
  const g = at(7, { epic: 2, coins: 5_000_000, level: 60, items: BREWS.oro.cost.items })
  expect([play(g, 'banco', { n: 5 }, NOW), play(at(1), 'abrirBanco', {}, NOW)]).toEqual([null, null])
  const open = play(g, 'abrirBanco', {}, NOW)!.game
  expect([open.bank, open.epic, play(open, 'banco', { n: 5_000_001 }, NOW), play(open, 'banco', { n: -1 }, NOW), play(open, 'banco', { n: 0.5 }, NOW)]).toEqual([0, 0, null, null, null])
  const rich = play(open, 'banco', { n: 5_000_000 }, NOW)!.game
  expect([rich.bank, rich.coins, play(rich, 'banco', { n: -5_000_000 }, NOW)!.game.coins]).toEqual([5_000_000, 0, 5_000_000])
  const won = (x: any) => play({ ...x, here: 1 }, 'cazar', {}, NOW, () => 0.5)!
  expect(Math.abs(won(rich).xp / won(open).xp - 1.2)).toBeLessThan(0.03)
  const brewed = play(open, 'alquimia', { id: 'oro' }, NOW)!.game
  expect([brewed.brews.oro! - NOW, brewed.items.banana, play(brewed, 'alquimia', { id: 'oro' }, NOW), play(at(6, { items: BREWS.oro.cost.items }), 'alquimia', { id: 'oro' }, NOW)]).toEqual([6 * 3_600_000, undefined, null, null])
  expect(Math.abs(won(brewed).coins / won(open).coins - 1.2)).toBeLessThan(0.05)
  expect(won({ ...brewed, brews: { oro: NOW - 1 } }).coins).toBe(won(open).coins)
  const cool = play(at(12, { level: 70 }), 'ultra', { move: 'lucido' }, NOW, () => 0.1)!
  expect([cool.won, cool.game.cool, play(cool.game, 'ultra', { move: 'firme' }, NOW), play(at(11), 'ultra', { move: 'firme' }, NOW), play(at(12), 'ultra', { move: 'toString' }, NOW)]).toEqual([true, 4, null, null, null])
  expect(asGame(JSON.parse(JSON.stringify(brewed)))).toEqual(brewed)
})

test('el modo difícil se abre en el área 13', () => {
  const strong = { level: 95, gear: { espada: 'divina', armadura: 'divina' }, enchant: { espada: 9, armadura: 9 }, life: 570 }
  expect([play(at(12, strong), 'cazar', { hard: true }, NOW), play(at(13, strong), 'aventura', { hard: true }, NOW)]).toEqual([null, null])
  const [easy, hard] = [{}, { hard: true }].map(args => play(at(13, strong), 'cazar', args, NOW, () => 0.5)!)
  expect(hard!.coins).toBe(2 * easy!.coins)
  const again = play(at(15, { juice: 4, potions: 3 }), 'viajeTiempo', { gift: 'jugos' }, NOW)!.game
  expect([again.juice, again.potions, play(at(15), 'viajeTiempo', { gift: 'cajas' }, NOW)!.game.items, play(at(11, { juice: 4 }), 'viajeTiempo', { gift: 'jugos' }, NOW)!.game.juice]).toEqual([4, 0, { caja4: 3 }, 0])
})

test('la ETERNIDAD: se abre con llamas, se pelea por turnos y el equipo se mejora', () => {
  const HOURS = 3_600_000
  expect([play(at(15, { done: { calabozo16: 1 } }), 'abrirEterno', {}, NOW), play(at(15, { done: { calabozo16: 2 } }), 'abrirEterno', {}, NOW)]).toEqual([null, null])
  // los monstruos sueltan llamas, también después de viajar en el tiempo
  const hero = at(3, { level: 90, life: 5_000, travels: 1, done: { calabozo16: 2 } })
  expect([play(hero, 'cazar', {}, NOW, () => 0.1)!.flames, play(hero, 'aventura', {}, NOW, () => 0.5)!.game.eternal!.flames, play(at(3, { life: 5_000 }), 'cazar', {}, NOW, () => 0.1)!.game.eternal]).toEqual([1, 3, null])
  const rich = { ...hero, eternal: { ...newEternal(), flames: 60 } }
  expect(play(rich, 'pelearEterno', {}, NOW)).toBe(null)
  let g = play(rich, 'abrirEterno', {}, NOW)!.game
  expect([g.eternal!.flames, g.eternal!.until, play(g, 'abrirEterno', {}, NOW)]).toEqual([50, NOW + 72 * HOURS, null])
  expect(play(g, 'aventura', {}, NOW, () => 0.5)!.flames).toBe(6)
  g = play(g, 'pelearEterno', {}, NOW)!.game
  expect([g.eternal!.fight, play(g, 'pelearEterno', {}, NOW), play(g, 'golpeEterno', { move: 'constructor' }, NOW), play(g, 'forjar', { slot: 'espada', n: 1 }, NOW)]).toEqual([{ hp: 100, life: 100, text: '' }, null, null, null])
  expect(asGame(JSON.parse(JSON.stringify(g))).eternal).toEqual(g.eternal)
  let out = play(g, 'golpeEterno', { move: 'morder' }, NOW, () => 0.5)!
  expect([out.end, out.game.eternal!.fight!.hp, out.game.eternal!.fight!.life]).toEqual(['sigue', 76, 82])
  while (out.end === 'sigue') out = play(out.game, 'golpeEterno', { move: 'morder' }, NOW, () => 0.5)!
  expect([out.end, out.flames, out.game.eternal!.n, out.game.done.eterno, play(out.game, 'pelearEterno', {}, NOW + HOURS)]).toEqual(['gana', 4, 1, 1, null])
  // el décimo paga monedas épicas, y caer no quita nada
  const tenth = { ...g, eternal: { ...g.eternal!, n: 9, fight: { hp: 1, life: 5, text: '' } } }
  expect(play(tenth, 'golpeEterno', { move: 'morder' }, NOW)!.game.epic).toBe(g.epic + 25)
  const fallen = play(tenth, 'golpeEterno', { move: 'potencia' }, NOW, () => 0.9)!
  expect([fallen.end, fallen.game]).toEqual(['pierde', { ...tenth, eternal: { ...tenth.eternal, fight: null } }])
  // mejorar: gasta tantas llamas como el rango y para al cambiar de rango
  const last = { ...rich, eternal: { ...newEternal(), espada: 18, armadura: 20, flames: 60 } }
  const up = play(last, 'forjar', { slot: 'espada', n: 99 }, NOW, () => 0)!
  expect([up.tries, up.game.eternal!.espada, up.game.eternal!.flames]).toEqual([2, 20, 58])
  expect(play({ ...last, eternal: { ...last.eternal, espada: 199 } }, 'forjar', { slot: 'espada', n: 1 }, NOW)).toBe(null)
  expect([setTier(last.eternal), setTier(up.game.eternal), eternalBoost({ eternal: null })]).toEqual([1, 2, 0])
  expect(timeTravel({ ...up.game, area: 15 })!.eternal).toEqual(up.game.eternal)
})

test('la ETERNIDAD en el menú', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(15, { life: 500, done: { calabozo15: 1, calabozo16: 2 }, eternal: { ...newEternal(), flames: 60 } } as never))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'eternidad')
  for (const key of ['forjar10-espada', 'abrir-eterno', 'pelear-eterno', 'eterno-morder']) { await bag.press({ key }); await w.clock.advance(100) }
  expect([s.game.eternal!.until > 0, s.game.eternal!.fight !== null]).toEqual([true, true])
  await bag.unmount()
})

const placeOf = (want: string, now: number) => Array.from({ length: 81 }, (_, i) => [i % 9, Math.floor(i / 9)] as [number, number]).find(p => worldAt(p, now) === want)!
test('la GALAXIA: la nave sale de la cría, y el mapa se recorre con combustible', () => {
  const horse = { tier: 3, level: 9, kind: 'fuerte', tries: 0 } as const
  expect([shipChance(4), shipChance(5), shipChance(50)]).toEqual([0, 0.2, 1])
  expect(play(at(3, { horse, travels: 4 }), 'criar', { mate: 3 }, NOW, () => 0)!.game.galaxy).toBe(null)
  const got = play(at(3, { horse, travels: 5 }), 'criar', { mate: 3 }, NOW, () => 0.1)!
  expect([got.ship, got.game.galaxy]).toEqual([true, newGalaxy()])
  // todos los meses hay de todo, y el Sol siempre está en un solo lugar
  for (let month = 0; month < 12; month++) {
    const now = Date.UTC(2027, month, 9, month)
    for (const world of ['asteroide', 'planetoide', 'epico', 'sol', 'verde']) expect(placeOf(world, now)).toBeDefined()
    expect(placeOf('sol', now)).toEqual(sunAt(now))
  }
  const g = at(3, { travels: 5, galaxy: newGalaxy(), life: 5_000 })
  const to = placeOf('planetoide', NOW)
  const far = farFrom([4, 4], to)
  expect([play(g, 'volar', { x: 4, y: 4 }, NOW), play(g, 'volar', { x: 9, y: 0 }, NOW), play(g, 'volar', { x: 0.5, y: 0 }, NOW), play(at(3, { galaxy: { ...newGalaxy(), fuel: far - 1 } }), 'volar', { x: to[0], y: to[1] }, NOW)]).toEqual([null, null, null, null])
  const there = play(g, 'volar', { x: to[0], y: to[1] }, NOW)!.game
  expect([there.galaxy!.at, there.galaxy!.fuel]).toEqual([to, 20 - far])
  const loot = play(there, 'juntarGalaxia', {}, NOW, () => 0.5)!
  expect([loot.capsules, loot.gold, loot.game.galaxy!.points, play(loot.game, 'juntarGalaxia', {}, NOW), play(loot.game, 'modulo', {}, NOW)]).toEqual([11, 1, 14, null, null])
  expect(play(loot.game, 'juntarGalaxia', {}, NOW + 86_400_000)).not.toBe(null)
  expect(asGame(JSON.parse(JSON.stringify(loot.game))).galaxy).toEqual(loot.game.galaxy)
  // pelear da combustible, y el premio diario, visitas
  expect([play(g, 'aventura', {}, NOW, () => 0.5)!.fuel, daily(loot.game, NOW)!.galaxy!.points, play(at(3, { life: 5_000 }), 'aventura', {}, NOW, () => 0.5)!.fuel]).toEqual([4, 15, undefined])
  const rich = at(3, { travels: 5, galaxy: { ...newGalaxy(), capsules: 130, gold: 30, points: 3 } })
  expect(play(rich, 'capsulas', {}, NOW)!.game).toMatchObject({ travels: 6, area: 3, galaxy: { capsules: 30 } })
  expect([play(g, 'capsulas', {}, NOW), play(g, 'comprarOro', { id: 'caja' }, NOW), play(rich, 'comprarOro', { id: 'constructor' }, NOW)]).toEqual([null, null, null])
  expect(play(rich, 'comprarOro', { id: 'visita' }, NOW)!.game.galaxy).toMatchObject({ gold: 20, points: 4 })
  expect(play(rich, 'comprarOro', { id: 'caja' }, NOW)!.game.items.caja4).toBe(1)
  expect(timeTravel({ ...rich, area: 15 })!.galaxy).toEqual(rich.galaxy)
})

test('los módulos: se arman en los planetas, se ponen cinco y los épicos mejoran a los otros', () => {
  const now = NOW
  const on = at(3, { galaxy: { ...newGalaxy(), at: placeOf('epico', now) } })
  const one = play(on, 'modulo', {}, now, () => 0.5)!
  expect([one.made.kind, one.made.fit, play(one.game, 'modulo', {}, now)]).toEqual(['epico', false, null])
  const mods = Array.from({ length: 6 }, (_, i) => ({ id: i + 1, kind: i ? 'vida' : 'epico', n: i ? 10 : 20, fit: false }) as const)
  let g = at(3, { galaxy: { ...newGalaxy(), mods: [...mods], last: 6 } })
  for (let id = 1; id < 6; id++) g = play(g, 'ponerModulo', { id }, now)!.game
  expect([play(g, 'ponerModulo', { id: 6 }, now), play(g, 'ponerModulo', { id: 1, romper: true }, now), play(g, 'ponerModulo', { id: 99 }, now), fitted(g.galaxy!).life]).toEqual([null, null, null, 48])
  const less = play(g, 'ponerModulo', { id: 6, romper: true }, now)!.game.galaxy!
  expect([less.mods.length, less.gold]).toEqual([5, 1])
  expect(fitted({ mods: Array.from({ length: 5 }, (_, i) => ({ id: i + 1, kind: 'suerte', n: 99, fit: true }) as const) }).luck).toBe(0.3)
})

test('los calabozos de la GALAXIA: el tablero, solo y de a dos', () => {
  const now = NOW
  const planet = placeOf('verde', now)
  expect(play(at(3, { galaxy: newGalaxy() }), 'entrarGalaxia', {}, now)).toBe(null)
  let g = play(at(3, { galaxy: { ...newGalaxy(), at: planet } }), 'entrarGalaxia', {}, now)!.game
  expect(g.galaxy!.run).toMatchObject({ level: 1, solo: true, foe: 100, life: { ataca: 52, defiende: 0 }, pos: { ataca: [1, 4] } })
  expect([play(g, 'pasoGalaxia', { step: 'atacar' }, now), play(g, 'pasoGalaxia', { step: 'abajo' }, now), play(g, 'pasoGalaxia', { step: 'x' }, now), play(g, 'volar', { x: 0, y: 0 }, now), play(g, 'entrarGalaxia', {}, now)]).toEqual([null, null, null, null, null])
  // sin que caiga nada, son tres pasos y un golpe, dos veces
  for (let i = 0; i < 40 && g.galaxy!.run; i++) {
    const run = g.galaxy!.run!
    g = asGame(JSON.parse(JSON.stringify(play(g, 'pasoGalaxia', { step: canStep(run, 'ataca', 'atacar') ? 'atacar' : 'arriba' }, now, () => 0.6)!.game)))
  }
  expect(g).toMatchObject({ epic: 2, done: { galaxia: 1 }, galaxy: { run: null, level: 1, capsules: 8, gold: 2 } })
  expect(play(g, 'entrarGalaxia', {}, now + 1)).toBe(null)
  const again = play(g, 'entrarGalaxia', {}, now + 4 * 3_600_000)!.game
  expect(play(again, 'pasoGalaxia', { step: 'salir' }, now)).toMatchObject({ end: 'pierde', game: { galaxy: { level: 1, run: null, capsules: 8 } } })
  // el veinte, solo en el Sol
  const last = { ...newGalaxy(), level: 19 }
  expect([play(at(3, { galaxy: { ...last, at: planet } }), 'entrarGalaxia', {}, now), play(at(3, { galaxy: { ...last, at: [...sunAt(now)] } }), 'entrarGalaxia', {}, now)!.game.galaxy!.run!.level]).toEqual([null, 20])
  // de a dos: la ronda espera a los dos, no entran en el mismo lugar y el fuego le saca la mitad al que defiende
  let s: Space = newSpace(2, { ataca: 0, defiende: 10 })
  expect(s.life).toEqual({ ataca: 54, defiende: 64 })
  s = pickStep(s, 'ataca', 'derecha', () => 0.99)!
  expect([s.round, pickStep(s, 'ataca', 'arriba', () => 0.99)]).toEqual([1, null])
  s = pickStep(s, 'defiende', 'izquierda', () => 0.99)!
  expect([s.round, s.pos]).toEqual([2, { ataca: [2, 4], defiende: [3, 4] }])
  const hot = { ...s, fires: [[2, 3], [3, 3]] as [number, number][] }
  const burnt = pickStep(pickStep(hot, 'ataca', 'esperar', () => 0.99)!, 'defiende', 'esperar', () => 0.99)!
  expect(burnt.life).toEqual({ ataca: 43, defiende: 58 })
  const low = pickStep(pickStep({ ...s, rocks: [[2, 3]] as [number, number][], life: { ataca: 1, defiende: 9 } }, 'ataca', 'esperar', () => 0.99)!, 'defiende', 'esperar', () => 0.99)!
  expect([low.life.ataca, low.end, pickStep(low, 'defiende', 'esperar', () => 0.99)!.round]).toEqual([0, '', 4])
  for (let i = 0; i < 300; i++) { // nadie sale del tablero
    let run: Space = newSpace(20, { ataca: 500, defiende: 500 })
    for (let k = 0; k < 6 && !run.end; k++) for (const r of ['ataca', 'defiende'] as const) if (!run.end && run.life[r] > 0) { const can = (['arriba', 'izquierda', 'derecha', 'atacar', 'esperar'] as const).filter(x => canStep(run, r, x)); run = pickStep(run, r, can[Math.floor(Math.random() * can.length)]!, Math.random)! }
    expect([...run.fires, ...run.rocks, run.pos.ataca, run.pos.defiende].every(([x, y]) => x >= 0 && x < BOARD && y >= 0 && y < BOARD)).toBe(true)
  }
  const mine = at(3, { galaxy: { ...newGalaxy(), level: 1 } })
  const paid = cashSpace(mine, 7, { ...s, end: 'gana' }, true, now)!
  expect([paid.game.galaxy!.level, paid.game.galaxy!.capsules, paid.game.duo, cashSpace(paid.game, 7, s, true, now), nextSpace([3, 1]), nextSpace([20, 20])]).toEqual([2, 18, 7, null, 2, GALAXY.most])
})

test('los planetas mejoran lo que se hace ahí, y tienen extraterrestres', () => {
  const in_ = (world: string, more = {}) => at(5, { life: 50_000, travels: 5, galaxy: { ...newGalaxy(), at: placeOf(world, NOW), ...more } })
  const seq = (...ns: number[]) => { let i = 0; return () => ns[Math.min(i++, ns.length - 1)]! }
  // el primer número decide si es de otro mundo
  const far = play(in_('verde'), 'cazar', {}, NOW, seq(0.1, 0.5))!
  expect([ALIEN.cazar.some(f => f.id === far.foe.id), far.stuff.goo, far.game.galaxy!.goo]).toEqual([true, 2, 2])
  const trip2 = play(in_('verde'), 'aventura', {}, NOW, seq(0.1, 0.05))!
  expect([ALIEN.aventura.some(f => f.id === trip2.foe.id), trip2.game.galaxy!.dung, trip2.game.galaxy!.boxes]).toEqual([true, 1, 1])
  expect(play(in_('verde'), 'cazar', {}, NOW, seq(0.9, 0.5))!.stuff).toBe(undefined)
  expect(play(at(5, { life: 50_000, galaxy: newGalaxy() }), 'cazar', {}, NOW, () => 0.1)!.stuff).toBe(undefined)
  const pay = (world: string) => play(in_(world), 'cazar', {}, NOW, seq(0.9, 0.5))!
  expect(pay('volcanico').coins / pay('verde').coins).toBeGreaterThan(1.14)
  expect(pay('helado').xp / pay('verde').xp).toBeGreaterThan(1.14)
  const crop = (world: string) => { const out = play({ ...in_(world), items: { semilla: 1 } }, 'cultivar', {}, NOW, () => 0.5)!; return out.items[out.best] }
  expect(crop('verde') - crop('helado')).toBe(1)
  expect([play(in_('acuatico'), 'trabajar', { job: 'talar' }, NOW, () => 0.15)!.double, play(in_('verde'), 'trabajar', { job: 'talar' }, NOW, () => 0.15)!.double]).toEqual([true, undefined])
  const busy = in_('verde', { mods: [{ id: 1, kind: 'trabajo', n: 5, fit: true }] })
  const [lots, plain] = [play(busy, 'trabajar', { job: 'talar' }, NOW, seq(0.5, 0.5, 0.01, 0.9))!, play(in_('verde'), 'trabajar', { job: 'talar' }, NOW, seq(0.5, 0.5, 0.9))!]
  expect([lots.lots, lots.items[lots.best]]).toEqual([true, 5 * plain.items[plain.best]])
})

test('los módulos se mejoran con perlas, y la recolectora se arma de a un valor', () => {
  const mod = (id: number, kind: string, n: number, more = {}) => ({ id, kind, n, fit: false, ...more })
  const g = at(5, { galaxy: { ...newGalaxy(), pearls: 60, last: 3, mods: [mod(1, 'tamano', 18), mod(2, 'tamano', 17), mod(3, 'vida', 3)] } } as never)
  const fine = play(g, 'mejorarModulo', { id: 1, how: 'afinar' }, NOW, () => 0.5)!
  expect([fine.module.n > 20 && fine.module.n <= 22, fine.game.galaxy!.pearls, fine.game.galaxy!.mods.map(m => m.id)]).toEqual([true, 58, [1, 3]])
  expect([play(fine.game, 'mejorarModulo', { id: 1, how: 'afinar' }, NOW), play(g, 'mejorarModulo', { id: 3, how: 'afinar' }, NOW), play(g, 'mejorarModulo', { id: 1, how: 'ampliar' }, NOW), play(g, 'mejorarModulo', { id: 1, how: 'x' }, NOW)]).toEqual([null, null, null, null])
  let next = play(g, 'mejorarModulo', { id: 1, how: 'rehacer' }, NOW, () => 0.5)!
  expect([next.game.galaxy!.pearls, next.game.galaxy!.mods.length, next.module.extra.kind === 'tamano', next.module.extra.up]).toEqual([55, 2, false, 0])
  const first = extraOf(next.module.extra)
  for (let i = 0; i < 8; i++) next = play(next.game, 'mejorarModulo', { id: 1, how: 'ampliar' }, NOW)!
  expect([next.game.galaxy!.pearls, Math.round(extraOf(next.module.extra) / first), play(next.game, 'mejorarModulo', { id: 1, how: 'ampliar' }, NOW)]).toEqual([19, 3, null])
  expect(asGame(JSON.parse(JSON.stringify(next.game))).galaxy).toEqual(next.game.galaxy)
  // el segundo dato también suma, y el de ahorro abarata
  expect(fitted({ mods: [{ id: 1, kind: 'suerte', n: 2, fit: true, extra: { kind: 'vida', n: 2, up: 8 } }] }).life).toBe(6)
  const thrifty = { ...newGalaxy(), mods: [{ id: 1, kind: 'ahorro', n: 20, fit: true }, { id: 2, kind: 'vida', n: 5, fit: false }] } as never
  expect(polishCost(thrifty, (thrifty as { mods: never[] }).mods[1]!, 'rehacer')).toBe(4)
  // dos de una vez, con el módulo doble
  const twin = play(at(5, { galaxy: { ...newGalaxy(), at: placeOf('verde', NOW), mods: [mod(1, 'copia', 8, { fit: true })], last: 1 } } as never), 'modulo', {}, NOW, () => 0.01)!
  expect([twin.game.galaxy!.mods.map(m => m.id), twin.game.galaxy!.last]).toEqual([[1, 2, 3], 3])
  expect([slotsOf({ level: 0 }), slotsOf({ level: 20 }), Object.keys(MODS).length]).toEqual([5, 7, 8])
  const spot = placeOf('verde', NOW)
  const there = rigAt(spot, NOW)!
  let r = at(5, { galaxy: { ...newGalaxy(), at: spot } })
  for (const part of RIG_PARTS) r = play(r, 'recolectora', { part }, NOW)!.game
  expect([r.galaxy!.rig, r.galaxy!.points, r.galaxy!.swaps]).toEqual([there, 14, 0])
  expect([play(r, 'recolectora', { part: 'carga' }, NOW), play(at(5, { galaxy: newGalaxy() }), 'recolectora', { part: 'carga' }, NOW), play(r, 'recolectora', { part: 'x' }, NOW)]).toEqual([null, null, null])
  const engine = at(5, { galaxy: { ...newGalaxy(), rig: { carga: 0, suerte: 0, escudo: 0, motor: 25 } } })
  expect([play(engine, 'volar', { x: 3, y: 4 }, NOW, () => 0.1)!.game.galaxy!.fuel, play(engine, 'volar', { x: 3, y: 4 }, NOW, () => 0.9)!.game.galaxy!.fuel]).toEqual([20, 19])
})

test('el planeta cuántico y sus calabozos, del 21 al 30', () => {
  const { from, to, at: spot } = quantumAt(NOW)
  expect([to - from, worldAt(spot, from), worldAt(spot, to - 1), worldAt(spot, to) === 'cuantico', quantumAt(to).from]).toEqual([QUANTUM.last, 'cuantico', 'cuantico', false, from + QUANTUM.each])
  for (let i = 0; i < 300; i++) { const q = quantumAt(NOW + i * QUANTUM.each); if (worldAt(q.at, q.from) !== 'cuantico') throw new Error(`falta el ${i}`) }
  const g = (level: number, place: readonly [number, number]) => at(5, { galaxy: { ...newGalaxy(), level, at: [...place] as [number, number] } })
  expect(play(g(20, spot), 'entrarGalaxia', {}, from)!.game.galaxy!.run).toMatchObject({ level: 21, solo: true, foe: 200 })
  expect([play(g(20, spot), 'entrarGalaxia', {}, to), play(g(20, sunAt(from)), 'entrarGalaxia', {}, from)!.game.galaxy!.run!.level, dragonLife(30)]).toEqual([null, 20, 200])
  const run = { ...newSpace(30, { ataca: 0, defiende: 0 }, true), foe: 50, pos: { ataca: [2, 1] as [number, number], defiende: [3, 4] as [number, number] } }
  const top = at(5, { galaxy: { ...newGalaxy(), level: 29, at: [...spot] as [number, number], run } })
  const won = play(top, 'pasoGalaxia', { step: 'atacar' }, from)!
  expect([won.end, won.epic, won.pearls, won.game.galaxy!.level, won.game.galaxy!.quanta]).toEqual(['gana', 15, 3, 30, 0])
  const again = play({ ...won.game, galaxy: { ...won.game.galaxy!, run } }, 'pasoGalaxia', { step: 'atacar' }, from)!
  expect([again.epic, again.game.galaxy!.quanta, fitted(again.game.galaxy!).haul, asGame(JSON.parse(JSON.stringify(again.game))).galaxy!.level]).toEqual([2, 1, 0.02, 30])
  // de a dos no se pasa del 20
  expect(nextSpace([25, 22])).toBe(20)
})

test('las recetas de la GALAXIA duran para siempre', () => {
  const rich = at(10, { travels: 5, items: { hiper: 9, manzana: 5_000, banana: 5_000, pan: 90, rubi: 30, chip: 20 }, galaxy: { ...newGalaxy(), goo: 500, dung: 200, boxes: 1 } } as never)
  let g = rich
  for (let i = 0; i < 7; i++) g = play(g, 'comprimir', {}, NOW)!.game
  expect([g.galaxy!.press, g.items.hiper]).toEqual([7, 2])
  const [attack, defense, life] = [attackOf(g), defenseOf(g), maxLife(g)]
  for (const id of ['jugo', 'ladrillo', 'espada', 'armadura', 'banana']) g = play(g, 'recetaGalaxia', { id }, NOW)!.game
  expect([attackOf(g) - attack, defenseOf(g) - defense, maxLife(g) - life, g.galaxy!.press]).toEqual([30, 30, 25, 0])
  expect([play(g, 'recetaGalaxia', { id: 'espada' }, NOW), play(g, 'recetaGalaxia', { id: 'x' }, NOW), play(at(10, { galaxy: newGalaxy() }), 'recetaGalaxia', { id: 'jugo' }, NOW)]).toEqual([null, null, null])
  // las dos armas valen para el Dragón Extremo
  expect([duoReady({ ...g, key: true }, NOW), duoReady({ ...rich, key: true }, NOW)]).toEqual([true, false])
  const cookie = play(g, 'recetaGalaxia', { id: 'galleta' }, NOW)!
  expect(cookie.game.jobs[cookie.career]).toBe((g.jobs[cookie.career] ?? 0) + 200)
  expect(maxLife(timeTravel({ ...g, area: 15 })!)).toBe(125)
  const box = play(g, 'cajaGalaxia', {}, NOW, () => 0.1)!
  expect([box.got, box.game.galaxy!.boxes, play(box.game, 'cajaGalaxia', {}, NOW)]).toEqual([{ goo: 2, capsules: 11, pearls: 1, press: 1 }, 0, null])
  expect(asGame(JSON.parse(JSON.stringify(g))).galaxy).toEqual(g.galaxy)
})

test('la GALAXIA en el menú: volar, juntar, un módulo y un calabozo con un amigo', async ($, on) => {
  const w = world(on)
  const now = w.clock.now() + 3_600_000
  const near = placeOf('verde', now)
  const s = server(on, w, at(3, { travels: 5, galaxy: newGalaxy() } as never))
  Object.assign(s.beto, { space: 0, spaceCan: true, friend: true })
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'galaxia')
  for (const key of [`lugar-${near[0]}-${near[1]}`, 'volar', 'juntar-galaxia', 'armar-modulo']) { await bag.press({ key }); await w.clock.advance(100) }
  expect([s.game.galaxy!.at, s.game.galaxy!.points, s.game.galaxy!.mods.length]).toEqual([near, 14, 1])
  // las otras dos vistas
  s.game.galaxy = { ...s.game.galaxy!, pearls: 30, goo: 90, dung: 30, mods: [...s.game.galaxy!.mods, { id: 9, kind: 'vida', n: 3, fit: false }] }
  s.game.items = { manzana: 500 }
  await bag.press({ key: 'galaxia-ver-modulos' })
  await bag.press({ key: `modulo-${s.game.galaxy!.mods[0]!.id}` }); await w.clock.advance(100)
  await bag.press({ key: `mejorar-${s.game.galaxy!.mods[0]!.id}` }); await bag.press({ key: 'mejorar-rehacer' }); await w.clock.advance(100)
  expect([s.game.galaxy!.pearls, s.game.galaxy!.mods.length, !!s.game.galaxy!.mods[0]!.extra]).toEqual([25, 1, true])
  await bag.press({ key: 'galaxia-ver-recetas' }); await bag.press({ key: 'receta-jugo' }); await w.clock.advance(100)
  expect(s.game.galaxy!.made.jugo).toBe(1)
  await bag.press({ key: 'galaxia-ver-mapa' })
  await bag.press({ key: 'galaxia-2' })
  await w.clock.advance(100)
  expect(await bag.find({ type: 'Text', text: /^GALAXIA: calabozo 1$/ })).toBeDefined()
  s.fight.status = 'pelea' // Beto acepta
  await w.clock.advance(20_000)
  await bag.press({ key: 'paso-arriba' })
  await w.clock.advance(100)
  expect(s.fight.space.round).toBe(2)
  await bag.unmount()
})

test('la misión épica: se sigue o se retira, sin pociones, y caer paga la mitad', () => {
  const horse = { tier: 1, level: 10, kind: 'dorado', tries: 0 }
  expect([play(at(WAVES_AREA), 'oleada', {}, NOW), play(at(4, { horse }), 'oleada', {}, NOW), play(at(5), 'retirarse', {}, NOW), lastWave(8), lastWave(9)]).toEqual([null, null, null, 15, 100])
  const base = at(5, { horse, level: 25, life: 220, potions: 3, gear: { espada: 'zombi', armadura: 'epica' }, enchant: { espada: 5, armadura: 5 } })
  let out = play(base, 'oleada', {}, NOW, () => 0.5)!
  expect([out.end, out.game.waves!.n, play({ ...out.game, life: 5 }, 'curar', {}, NOW), play(out.game, 'cazar', {}, NOW)]).toEqual(['sigue', 1, null, null])
  out = play(out.game, 'oleada', {}, NOW, () => 0.5)!
  const { waves } = out.game
  const paid = play(out.game, 'retirarse', {}, NOW)!
  expect([paid.coins, paid.game.waves, paid.game.done.oleada, play(paid.game, 'oleada', {}, NOW)]).toEqual([waves!.coins, null, 2, null])
  const fell = play({ ...out.game, life: 1 }, 'oleada', {}, NOW, () => 0.5)!
  expect([fell.end, fell.coins, fell.game.life, fell.game.waves]).toEqual(['pierde', Math.round(waves!.coins / 2), 1, null])
  let far = play({ ...base, life: 99_999 }, 'oleada', {}, NOW, () => 0.5)!
  for (let i = 0; i < 20 && far.end === 'sigue'; i++) far = play(far.game, 'oleada', {}, NOW, () => 0.5)!
  expect([far.end, far.n]).toEqual(['gana', 15])
})

test('transmutar, trascender y ascender', () => {
  const armed = at(13, { coins: 2_000_000, gear: { espada: 'extrema', armadura: '' } })
  expect([enchantCost(armed, 2), play(armed, 'encantar', { slot: 'espada', way: 2 }, NOW, () => 0.99)!.game.enchant.espada > 0, play(armed, 'encantar', { slot: 'espada', way: 3 }, NOW), play(armed, 'encantar', { slot: 'espada', way: 9 }, NOW)]).toEqual([1_300_000, true, null, null])
  const all = Object.fromEntries(['trabajador', 'artesano', 'mercader', 'encantador', 'cajero'].map(id => [id, upTo(100)]))
  expect([leftToAscend(at(1)).length, play(at(1, { jobs: all }), 'ascender', {}, NOW), play(at(1, { travels: 1 }), 'ascender', {}, NOW)]).toEqual([5, null, null])
  const up = play(at(1, { jobs: all, travels: 1 }), 'ascender', {}, NOW)!.game
  expect([up.ascended, up.epic, play(up, 'ascender', {}, NOW)]).toEqual([true, 50, null])
  expect([play(at(1), 'trabajar', { job: 'minar' }, NOW), play(up, 'trabajar', { job: 'minar' }, NOW, () => 0.5)!.game.coins > 5_000]).toEqual([null, true])
})

test('arena y jefe con horario: de lunes a viernes, y se cobran aparte de los demás eventos', () => {
  const kinds = Array.from({ length: 7 }, (_, i) => nextMeet(Date.UTC(2026, 11, 28 + i, 12)))
  expect(kinds.map(m => `${new Date(m.at).getUTCDate()} ${m.kind}`)).toEqual(['28 granJefe', '29 granArena', '30 granJefe', '31 granArena', '1 granJefe', '4 granJefe', '4 granJefe'])
  expect(nextMeet(Date.UTC(2026, 11, 28, 17)).at).toBe(Date.UTC(2026, 11, 29, 17))
  const g = at(10, { event: 50 })
  const past = { id: 40, kind: 'granArena' as const, people: 6, luck: 0.1, place: 1 }
  const cashed = cashEvent(g, past)!
  expect([cashed.coins, cashed.game.epic, cashed.game.event, cashed.game.meet, cashEvent(cashed.game, past)]).toEqual([3_000_000, 10, 50, 40, null])
  expect(cashEvent(g, { ...past, kind: 'granJefe', luck: 0.99 })!.won).toBe(false)
})

test('casarse, cazar en pareja y las pantallas nuevas', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(13, { coins: 9_000_000, epic: 5, level: 90, life: 545, gear: { espada: 'ultra', armadura: 'ultra' }, enchant: { espada: 6, armadura: 6 }, horse: { tier: 2, level: 10, kind: 'dorado', tries: 0 }, items: { dorado: 40, banana: 20 } }))
  s.events = [{ id: 9, kind: 'granArena', host: 0, people: 2, joined: false, left: 7_200_000 }]
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const saw = async (text: RegExp) => expect(await bag.find({ type: 'Text', text })).toBeDefined()
  await saw(/El primero gana 6\.591\.000 monedas y 10 épicas/)
  expect(w.toasts.some(t => /Arena grande|arena grande/.test(t.text))).toBe(false)
  await bag.press({ key: 'evento-9' })
  expect(s.events[0].joined).toBe(true)
  await bag.press({ key: 'modo-dificil' })
  await bag.press({ key: 'cazar' })
  expect(s.asked.at(-1).args).toEqual({ hard: true })
  await w.clock.advance(120_000)
  await say($, 'amigos')
  await bag.press({ key: 'amigo-2' })
  await bag.press({ key: 'casarse-2' })
  await saw(/El anillo sale 100\.000 monedas/)
  await bag.press({ key: 'boda' })
  expect([s.asked.at(-1).op, s.asked.at(-1).what]).toEqual(['casarse', 'pedir'])
  s.beto = { ...s.beto, wed: 'si' } as any
  await w.clock.advance(140_000)
  expect(w.toasts.some(t => /Beto dijo que sí/.test(t.text))).toBe(true)
  await say($, 'jugar')
  // arriba del texto se ven los dos, cada uno con lo suyo, sin salirse del carril; en el menú, en el mismo lugar de siempre
  s.beto = { ...s.beto, color: '#3fc655', hat: 'cowboy' } as any
  await w.clock.advance(140_000)
  const above = await panel($, { ...BAND, surface: 'desktop' } as never) as any
  await bag.press({ key: 'cazar-juntos' })
  expect(s.asked.some(b => b.act === 'cazarJuntos')).toBe(true)
  await w.clock.advance(300)
  const drawn = async (where: any) => (await where.findAll({ type: 'Svg' })).map((n: any) => n.props.source as string).filter((t: string) => /viewBox="0 -?\d+ 80 \d+"/.test(t))
  const [[over], [inside]] = [await drawn(above), await drawn(bag)]
  for (const scene of [over, inside]) expect([/#3fc655/.test(scene), /begin="83ms"|begin="167ms"/.test(scene), scene.length < 125_000]).toEqual([true, true, true])
  expect(/viewBox="0 -40 80 80"/.test(inside)).toBe(true)
  await above.unmount()
  await say($, 'banco')
  await bag.press({ key: 'abrir-banco' })
  await bag.press({ key: 'guardar-mitad' })
  expect(s.game.bank).toBeGreaterThan(4_000_000)
  await say($, 'alquimia')
  await bag.press({ key: 'ver-oro' })
  await bag.press({ key: 'preparar-oro' })
  await saw(/^En uso$/)
  expect(s.game.flasks).toBe(1)
  for (const i of [1, 2, 3]) await bag.press({ key: `estante-${i}` })
  await saw(/^Poción del rey$/)
  await say($, 'retos')
  await saw(/^Más adelante$/)
  await bag.press({ key: 'oleada' })
  expect(s.game.waves!.n).toBe(1)
  await w.clock.advance(30_000)
  await bag.press({ key: 'retirarse' })
  expect(s.game.waves).toBe(null)
  await saw(/Se retiró en la oleada 1/)
  await bag.press({ key: 'ultra-firme' })
  expect(s.game.cool).toBe(1)
  await say($, 'taller')
  await bag.press({ key: 'transmutar-espada' })
  await bag.unmount()
})

test('el taller compara el total de verdad, y convierte y cambia la cantidad que se escriba', async ($, on) => {
  const w = world(on)
  on('ui.scroll', async () => ({}))
  const s = server(on, w, at(3, { level: 10, gear: { espada: 'pez', armadura: 'lobo' }, enchant: { espada: 8, armadura: 0 }, items: { epico: 101, tronco: 152, manzana: 7 } }))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const saw = async (text: RegExp) => expect([text, !!(await bag.find({ type: 'Text', text }))]).toEqual([text, true])
  await say($, 'taller')
  await saw(/^23 de ataque base, 44 con encantamiento$/)
  await saw(/^Base: pasa de 23 a 42 de ataque$/)
  await saw(/^Con encantamiento: ahora 44, la nueva arranca en 42$/)
  await saw(/^Con encantamiento: ahora 44, la nueva arranca en 53$/)
  await saw(/^30 de defensa$/)
  await saw(/^Pasa de 30 a 36 de defensa$/)
  const some = async (key: string, text: string) => { await bag.press({ key: `${key}-elegir` }); const field = (await bag.findAll({ type: 'Input' })).find((i: any) => i.key.split('~')[0] === `${key}-n`); expect(field.props.autoFocus).toBeUndefined(); await bag.input({ key: field.key, text }) }
  await some('desarmar-epico', '11')
  expect([s.game.items.epico, s.game.items.tronco]).toEqual([90, 372])
  await some('cambiar-tronco-manzana', '43')
  expect([s.game.items.tronco, s.game.items.manzana]).toEqual([243, 50])
  // de más no hace nada, y el campo sigue abierto
  await some('desarmar-epico', '500')
  expect(s.game.items.epico).toBe(90)
  await saw(/^Alcanza para 90$/)
  // scrolleado y escribiendo, nada redibuja el menú
  await ($ as any).ui.scroll({ component: 'Pane', requestId: BAG.requestId, offset: 6, by: 6, bodyRows: 30, contentRows: 80, origin: { kind: 'person' } })
  await bag.press({ key: 'ver-taller' })
  const before = JSON.stringify(await bag.drawn())
  for (let i = 0; i < 10; i++) await w.clock.advance(30_000)
  expect(JSON.stringify(await bag.drawn()) === before).toBe(true)
  // y al volver a dibujarse, ningún botón conserva la clave: el foco del clic derecho no vuelve
  const keys = async () => (await bag.findAll({ type: 'Button' })).map((b: any) => b.key)
  const old = await keys()
  await bag.press({ key: 'desarmar-epico-elegir' })
  const fresh = await keys()
  expect(fresh.filter((k: string) => old.includes(k))).toEqual([])
  await bag.unmount()
})

test('las rarezas: aparecen, se eligen y nunca dejan sin vida', () => {
  expect(drawOddity('cazar', 2, () => 0)).toBe(null)
  expect([drawOddity('cazar', 3, () => 0), drawOddity('trabajar', 5, () => 0), drawOddity('nada', 9, () => 0), drawOddity('cazar', 3, () => 0.5), isOddity('toString')]).toEqual(['horda', 'cofre', null, null, false])
  for (const it of Object.values(ODDITIES)) expect(it.choices.length >= 2 && it.choices.length <= 3).toBe(true)
  const met = { ...at(5), life: 20, odd: { kind: 'horda' as const, until: NOW + 1000 } }
  const [won, lost] = [play(met, 'elegir', { i: 0 }, NOW, () => 0)!, play(met, 'elegir', { i: 0 }, NOW, () => 0.99)!]
  expect([won.won, won.levels, won.game.level - met.level, won.game.odd, won.game.done.raro, lost.game.life]).toEqual([true, 1, 1, null, 1, 1])
  const eyes = [0, 0.5, 0.999].map(n => play(met, 'elegir', { i: 1 }, NOW, () => n)!.game.items.ojo)
  expect(eyes).toEqual([3, 5, 7])
  const meet = (kind: string, i: number, luck: number, more = {}) => play({ ...at(9, { level: 30, life: 100, meals: { life: 3, force: 0 }, gear: { espada: 'rubi', armadura: 'rubi' }, enchant: { espada: 4, armadura: 2 }, ...more } as never), odd: { kind, until: NOW + 1000 } } as Game, 'elegir', { i }, NOW, () => luck)!
  expect([meet('pocima', 0, 0.99).game.level, meet('pocima', 0, 0.99, { level: 1 }).game.level, meet('pocima', 0, 0).game.level]).toEqual([29, 1, 31])
  expect([meet('brillo', 0, 0).hearts, meet('brillo', 0, 0.99).hearts, meet('brillo', 0, 0.99).game.meals.life, meet('brillo', 1, 0.99).game.life]).toEqual([5, -3, 0, 1])
  expect([meet('brillo', 1, 0).game.enchant, meet('brillo', 1, 0, { enchant: { espada: 12, armadura: 11 } }).game.enchant]).toEqual([{ espada: 4, armadura: 10 }, { espada: 12, armadura: 11 }])
  expect([meet('cofre', 0, 0).items, meet('cofre', 0, 0, { travels: 3 }).items, meet('trabada', 1, 0).items, meet('trabada', 1, 0.9).items]).toEqual([{ rubi: 10 }, { rubi: 30 }, { caja5: 1 }, {}])
  expect(meet('trabada', 0, 0).career).toEqual(['cajero', 400])
  expect([play(met, 'elegir', { i: 7 }, NOW), play(met, 'elegir', { i: 0 }, NOW + 2000), play(at(5), 'elegir', { i: 0 }, NOW)]).toEqual([null, null, null])
  expect(asGame(JSON.parse(JSON.stringify(met))).odd).toEqual(met.odd)
})

test('insignias, fondos, eventos pagados, cepillo y códigos', () => {
  expect([play(at(3), 'insignia', { id: 'viajero' }, NOW), play(at(3, { travels: 1 }), 'insignia', { id: 'viajero' }, NOW)!.game.badge, play(at(3), 'insignia', { id: 'constructor' }, NOW)]).toEqual([null, 'viajero', null])
  expect(Object.keys(BADGES).filter(id => ownsBadge(at(1), id))).toEqual([])
  const rich = at(3, { epic: 20, rings: 40 })
  const night = play(rich, 'comprarFondo', { id: 'noche' }, NOW)!.game
  expect([night.back, night.epic, play(night, 'comprarFondo', { id: 'noche' }, NOW), play(night, 'fondo', { id: 'mar' }, NOW), play(night, 'fondo', { id: '' }, NOW)!.game.back]).toEqual(['noche', 20 - BACKS.noche!.price, null, null, ''])
  expect([play(rich, 'provocar', { kind: 'lluvia' }, NOW)!.game.epic, play(rich, 'provocar', { kind: 'dios' }, NOW), play(at(3), 'provocar', { kind: 'arbol' }, NOW)]).toEqual([20 - PROVOKE.lluvia, null, null])
  const brushed = play(rich, 'comprarAnillo', { id: 'cepillo' }, NOW)!.game
  expect([brushed.brush, brushed.rings, play({ ...brushed, rings: 99 }, 'comprarAnillo', { id: 'cepillo' }, NOW)]).toEqual([true, 0, null])
  const code = cashCode(rich, 3, { coins: 100, epic: -5 })!
  expect([code.coins - rich.coins, code.epic, cashCode(code, 3, { coins: 100 })]).toEqual([100, 20, null])
  const base = at(5, { level: 40, life: 295 })
  const [plain, helped] = [{}, { monedas: NOW + 1 }].map(world => play({ ...base, world }, 'cazar', {}, NOW, () => 0.5)!.coins)
  expect(Math.abs(helped! / plain! - 1.25)).toBeLessThan(0.02)
})

test('la rueda, los dados y las fiestas del año', () => {
  // como en Epic RPG: 4 azules, 4 marrones, 4 naranjas y uno de cada uno de los otros
  expect(Math.round((100 * WHEEL.reduce((a, { wins }) => a + wins, 0)) / WHEEL.length)).toBe(-10)
  const spin = (spot: number) => play(at(8, { coins: 10_000, potions: 2 }), 'apostar', { kind: 'suerte', bet: 100, choice: 0 }, NOW, () => (spot + 0.5) / 16)!
  const won = (color: string) => { const out = spin(WHEEL.findIndex(w => w.name.startsWith(color))); return [out.back - out.bet, out.game.coins, out.game.potions, out.game.lotto.n] }
  expect(['verde', 'violeta', 'marrón', 'naranja', 'rojo', 'amarillo'].map(won)).toEqual([[100, 10_100, 2, 0], [1_000, 11_000, 2, 0], [-90, 9_910, 2, 0], [-75, 9_925, 2, 0], [-100, 9_900, 3, 0], [-100, 9_900, 2, 1]])
  // lo que se cuenta es lo ganado, sin la apuesta que vuelve
  const gain = (kind: 'cara' | 'vasos' | 'dados' | 'rueda', luck: number) => playBet(kind, 100, 0, () => luck).back - 100
  expect([gain('cara', 0.1), gain('cara', 0.6), gain('cara', 0.995), gain('vasos', 0.1), gain('dados', 0.1), gain('dados', 0.6), gain('dados', 0.999), gain('rueda', 0.1)]).toEqual([100, -100, 500, 175, -100, 25, 1_000, 2_000])
  expect(playTable({ bet: 10, mine: [1, 1, 2, 2, 3, 3], house: [10] }, false, () => 0).back).toBe(20)
  for (let i = 0; i < 50; i++) { const [a, b] = rollOff(Math.random); expect(a[0]! + a[1]!).not.toBe(b[0]! + b[1]!) }
  expect([2025, 2026, 2027].map(y => new Date(easter(y)).toISOString().slice(0, 10))).toEqual(['2025-04-20', '2026-04-05', '2027-03-28'])
  const day = (m: number, d: number) => Date.UTC(2027, m - 1, d, 15)
  expect([[2, 14], [3, 28], [7, 20], [9, 21], [10, 31], [12, 25], [5, 1]].map(([m, d]) => partyNow(day(m!, d!))?.id ?? '')).toEqual(['amor', 'pascua', 'amistad', 'primavera', 'brujas', '', ''])
  const now = day(10, 31)
  let g = play(at(3, { level: 30, life: 245 }), 'cazar', {}, now, () => 0.2)!.game
  expect([g.feast, play(at(3), 'fiesta', { id: 'epicas' }, now)]).toEqual([{ id: 'brujas', year: 2027, n: 1, got: {} }, null])
  g = play({ ...g, feast: { ...g.feast!, n: 80 } }, 'fiesta', { id: 'insignia' }, now)!.game
  expect([g.badge, g.parties, g.feast!.n, play(g, 'fiesta', { id: 'insignia' }, now), play(g, 'fiesta', { id: 'caja' }, day(12, 1))]).toEqual(['brujas', ['brujas'], 55, null, null])
  expect(play(g, 'fiesta', { id: 'epicas' }, now)!.game.epic - g.epic).toBe(5)
  expect(asGame(JSON.parse(JSON.stringify(g)))).toEqual(g)
  expect(FEAST_SHOP.length).toBe(5)
})

test('las pantallas de rarezas, dados, mejoras, códigos, fondos e insignias', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(9, { coins: 900_000, epic: 60, level: 70, life: 445, travels: 1 }))
  s.game = { ...s.game, odd: { kind: 'cofre', until: s.now() + 1_500_000 } }
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const saw = async (text: RegExp) => expect(await bag.find({ type: 'Text', text })).toBeDefined()
  await saw(/^Un dragón de rubí$/)
  await bag.press({ key: 'rareza-0' })
  expect(s.game.odd).toBe(null)
  await bag.press({ key: 'cerrar-rareza' })
  await say($, 'mejoras')
  await bag.press({ key: 'mejora-monedas' })
  await saw(/25% más monedas al pelear\. Quedan/)
  await say($, 'tienda')
  expect(await bag.find({ type: 'Input', key: 'codigo' })).toBeUndefined()
  expect((await bag.findAll({ type: 'Button' })).some((b: any) => b.key === 'comida')).toBe(false)
  await bag.press({ key: 'provocar-arbol' })
  expect(s.asked.some(b => b.act === 'provocar' && b.args.kind === 'arbol')).toBe(true)
  await $.command.run({ command: 'codigo', args: 'CLAWD' })
  expect(s.game.codes).toEqual([5])
  await say($, 'personalizar')
  await bag.press({ key: 'parte-fondo' })
  await bag.press({ key: 'comprar-fondo-noche' })
  expect(s.game.back).toBe('noche')
  await bag.press({ key: 'parte-insignia' })
  await bag.press({ key: 'insignia-viajero' })
  expect(s.game.badge).toBe('viajero')
  await say($, 'amigos')
  await bag.press({ key: 'amigo-2' })
  await bag.press({ key: 'dados-2' })
  await bag.press({ key: 'dados-por-8100' })
  expect(s.asked.at(-1)).toMatchObject({ op: 'dados', what: 'pedir', other: 2, bet: 8_100 })
  Object.assign(s, { dice: { id: 9, mine: false, other: 2, bet: 500, own: [], theirs: [] } })
  await w.clock.advance(140_000)
  await say($, 'amigos')
  await saw(/te desafía a los dados/)
  await bag.press({ key: 'dados-tirar' })
  await saw(/^Ganaste 500 monedas$/)
  await bag.unmount()
})

// --- 0.77 ---
const jobsAt = (level: number) => Object.fromEntries(CAREER_NAMES.map(id => [id, Array.from({ length: level }, (_, i) => careerNeed(i)).reduce((a, b) => a + b, 0)]))
test('oficios pasado el 100: algo más al trabajar, escamas al vender, encantar gratis y un caballo más alto', () => {
  const old = at(15, { jobs: jobsAt(100), coins: 1e9, items: { chip: 1_000 }, gear: { espada: 'divina', armadura: '' } } as never)
  const wise = { ...old, jobs: jobsAt(110) }
  expect([pastTop(old, 'mercader'), pastTop(wise, 'mercader'), pastValue(wise, 'mercader')]).toEqual([0, 10, 0.3])
  const luck = () => 0.35
  expect([play(old, 'trabajar', { job: 'recoger' }, NOW, luck)!.game.items.rubi, play(wise, 'trabajar', { job: 'recoger' }, NOW, luck)!.game.items.rubi]).toEqual([undefined, 2]) // además le salió el doble
  expect(play(old, 'vender', { item: 'chip', n: 1_000 }, NOW, luck)!.scales).toBe(undefined)
  const sold = play(wise, 'vender', { item: 'chip', n: 1_000 }, NOW, luck)!
  expect([sold.scales, sold.game.items.escama]).toEqual([Math.floor((0.3 * 1_000 * priceOf('chip')) / priceOf('escama') + 0.35), sold.scales])
  expect(play(wise, 'vender', { item: 'chip', n: 1 }, NOW, () => 0)!.scales).toBe(undefined)
  const free = play(wise, 'encantar', { slot: 'espada', way: 0 }, NOW, () => 0)!
  expect([free.back, free.game.coins - wise.coins]).toEqual([15_000, 15_000])
  expect(play(old, 'encantar', { slot: 'espada', way: 0 }, NOW, () => 0)!.game.coins).toBe(old.coins - 15_000)
  const horse = { tier: 1, level: 20, kind: 'tanque', tries: 0 } as const
  expect([play({ ...old, horse }, 'entrenarCaballo', {}, NOW), play({ ...wise, horse }, 'entrenarCaballo', {}, NOW)!.game.horse!.level, horseTop({ ...wise, horse })]).toEqual([null, 21, 30])
  expect(asGame(JSON.parse(JSON.stringify({ ...wise, horse: { ...horse, level: 28 } }))).horse!.level).toBe(28)
})
test('viaje supremo: el puntaje sale de lo que deja, y lo que elige dura hasta el próximo', () => {
  const rich = at(15, { level: 90, done: { calabozo15: 1 }, items: { escama: 400, rubi: 50, chip: 3 } } as never)
  expect(supremeScore(rich)).toBe(292)
  expect([play(rich, 'viajeTiempo', { supreme: 'mascota3' }, NOW), play(rich, 'viajeTiempo', { supreme: 'toString' }, NOW), play({ ...rich, done: {} }, 'viajeTiempo', { supreme: 'vida60' }, NOW)]).toEqual([null, null, null])
  const go = (supreme: string, more = {}) => play({ ...rich, ...more }, 'viajeTiempo', { supreme }, NOW, () => 0.5)!.game
  const strong = go('ataque120')
  expect([attackOf(strong) - attackOf({ ...strong, start: null }), strong.travels, strong.done.supremo, strong.items]).toEqual([120, 1, 1, {}])
  const hardy = go('vida60')
  expect([hardy.life, maxLife(hardy)]).toEqual([160, 160])
  expect(asGame(JSON.parse(JSON.stringify(hardy))).start).toEqual({ life: 60, attack: 0, defense: 0 })
  expect(play({ ...hardy, area: 11 }, 'viajeTiempo', {}, NOW, () => 0.5)!.game.start).toBe(null)
  const loaded = { items: { escama: 5_000 } }
  expect([go('area5', loaded).area, go('area5', loaded).here, go('mascotaLista', loaded).pets.length, Object.keys(go('mascotaLista', loaded).pets[0]!.skills).length, go('trofeos', loaded).items, go('cajas10', loaded).items]).toEqual([5, 5, 1, 1, { piel: 35, ojo: 35, cuerno: 35, pelo: 35, chip: 35 }, { caja4: 10 }])
  for (const supreme of Object.keys(SUPREME)) expect([supreme, !!go(supreme, loaded)]).toEqual([supreme, true])
})
test('equipo de viajero: aparece con los viajes, y ordenado por fuerza', () => {
  for (const slot of ['espada', 'armadura'] as const) expect(GEAR[slot].map(p => p.stat)).toEqual([...GEAR[slot].map(p => p.stat)].sort((a, b) => a - b))
  const items = { epico: 1, banana: 1 }
  expect([play(at(1, { items }), 'fabricar', { slot: 'espada', id: 'banana' }, NOW), play(at(1, { items, travels: 1 }), 'fabricar', { slot: 'espada', id: 'banana' }, NOW)!.game.gear.espada]).toEqual([null, 'banana'])
  expect([unlocksOf(3, 0).gear.some(g => g.piece.travels), unlocksOf(3, 1).gear.some(g => g.piece.travels)]).toEqual([false, true])
})
test('tienda de estilo: la onda paga una vez por mes, y agranda la casa', () => {
  const one = play(at(12, { cool: 200 }), 'cazar', {}, NOW, () => 0.99)!.game
  expect([one.swag!.n, play({ ...one, next: {} }, 'cazar', {}, NOW + 1, () => 0.99)!.game.swag!.n, play({ ...one, next: {} }, 'cazar', {}, NOW + 32 * 86_400_000, () => 0.99)!.game.swag!.n]).toEqual([200, 200, 400])
  expect(play(at(3), 'cazar', {}, NOW)!.game.swag).toBe(null)
  const month = one.swag!.month
  const rich = at(12, { cool: 10, swag: { month, n: 5_000 }, horse: { tier: 1, level: 1, kind: 'tanque', tries: 0 }, next: { criar: NOW + 9e6, entrenar: NOW + 9e5 }, pets: [{ id: 1, kind: 'gato', tier: 1, skills: {}, back: NOW + 9e5 }] } as never)
  for (const { id, price } of COOL_SHOP) expect([id, buyCool(rich, id, NOW, () => 0)?.swag?.n, buyCool({ ...rich, swag: { month, n: price - 1 } }, id, NOW, () => 0)]).toEqual([id, 5_000 - price, null])
  expect([buyCool(rich, 'capsula', NOW, () => 0)!.travels, buyCool(rich, 'mascota10', NOW, () => 0)!.pets[1]!.skills, buyCool({ ...rich, next: {} }, 'cria', NOW, () => 0)]).toEqual([1, { luchadora: 1 }, null])
  expect([roomOf({ travels: 0 }), roomOf({ travels: 14, cool: 100 }), roomOf({ travels: 14, cool: 4_000 })]).toEqual([6, 26, 44])
})
test('la semana de quien vuelve: moneditas, tienda, misión y dragones sin llave', () => {
  const back = { until: NOW + 5 * 86_400_000, day: 0, got: 3, coins: 500, all: 60, bought: {}, paid: false }
  const game = at(3, { life: 5_000, comeback: back } as never)
  expect([play(game, 'trabajar', { job: 'talar' }, NOW, () => 0.5)!.smol, play(game, 'aventura', {}, NOW, () => 0.99)!.game.comeback!.coins, play(at(3), 'trabajar', { job: 'talar' }, NOW, () => 0.5)!.smol]).toEqual([2, 505, undefined])
  expect([!!enter(game, NOW), enter({ ...game, comeback: null }, NOW), enter({ ...game, key: true }, NOW)!.key, enter({ ...game, comeback: null, key: true }, NOW)!.key]).toEqual([true, null, true, false])
  expect(cashBack(game, NOW)).toBe(null)
  let g = game
  for (let i = 0; i < 10; i++) g = play(g, 'comprarVuelta', { id: 'monedas' }, NOW)!.game
  expect(g.coins - game.coins).toBe(9_000)
  const paid = play(g, 'misionVuelta', {}, NOW)!.game
  expect([paid.items.caja4, paid.epic - g.epic, paid.rings, play(paid, 'misionVuelta', {}, NOW)]).toEqual([2, 25, 10, null])
  for (let i = 0; i < 3; i++) g = play(g, 'comprarVuelta', { id: 'sorpresa' }, NOW, () => 0)!.game
  expect([g.epic - game.epic, play(g, 'comprarVuelta', { id: 'sorpresa' }, NOW), play(g, 'comprarVuelta', { id: 'monedas' }, NOW + 6 * 86_400_000)]).toEqual([75, null, null])
})
test('tareas del gremio: tres distintas por semana, cuenta lo de la semana y se cobran una vez', () => {
  for (let week = 0; week < 40; week++) for (const guild of [1, 2, 9]) expect(new Set(tasksOf(guild, week)).size).toBe(3)
  const g = play(at(3, { done: { cazar: 50 }, life: 5_000 } as never), 'cazar', {}, NOW, () => 0.99)!.game
  expect([g.deeds!.week, deedOf(g, 'cazar', NOW), deedOf(g, 'cazar', NOW + 8 * 86_400_000)]).toEqual([weekOf(NOW), 1, 0])
  const later = play({ ...g, next: {} }, 'cazar', {}, NOW + 8 * 86_400_000, () => 0.99)!.game
  expect(deedOf(later, 'cazar', NOW + 8 * 86_400_000)).toBe(1)
  const paid = payTask(g, 'cazar', NOW)!
  expect([paid.rings - g.rings, payTask(paid, 'cazar', NOW), payTask(paid, 'abrir', NOW)!.rings - g.rings]).toEqual([5, null, 10])
})
test('las pantallas de la 0.77', async ($, on) => {
  const w = world(on)
  const now = Date.now()
  const s = server(on, w, at(15, { level: 95, travels: 3, cool: 150, life: 400, coins: 5_000_000, done: { calabozo15: 1, cazar: 9 }, deeds: { week: weekOf(w.clock.now() + 3_600_000), from: {}, paid: [] }, jobs: jobsAt(105), items: { escama: 300 }, swag: { month: 1, n: 0 }, last: now, comeback: { until: now + 1e12, day: 0, got: 0, coins: 80, all: 80, bought: {}, paid: false } } as never))
  s.guild = { id: 4, name: 'Los pinza', owner: true, points: 10, total: 5_000, sigil: 0, invited: [], rivals: [], members: [{ id: 1, nick: 'Ana', points: 10 }], tasks: [{ id: 'cazar', n: 120, goal: 100 }, { id: 'abrir', n: 1, goal: 8 }] }
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await bag.press({ key: 'ver-vuelta' })
  await bag.press({ key: 'vuelta-caja3' })
  expect([s.game.items.caja3, s.game.comeback!.bought.caja3]).toEqual([1, 1])
  await say($, 'estilo')
  expect(s.game.swag!.n).toBe(150)
  await bag.press({ key: 'estilo-mascota1' })
  expect([s.game.pets.length, s.game.swag!.n]).toEqual([1, 120])
  await say($, 'oficios')
  expect(await bag.find({ type: 'Text', text: /5 niveles más arriba/ })).toBeDefined()
  await say($, 'gremio')
  await bag.press({ key: 'tarea-cazar' })
  expect([s.game.rings, await bag.find({ key: 'tarea-cazar' }), await bag.find({ key: 'tarea-abrir' })]).toEqual([5, undefined, undefined])
  await say($, 'jugar')
  await bag.press({ key: 'viaje' })
  await bag.press({ key: 'viaje-supremo' })
  await bag.press({ key: 'supremo-ataque120' })
  await bag.press({ key: 'viaje-si' })
  expect([s.game.travels, s.game.start]).toEqual([4, { life: 0, attack: 120, defense: 0 }])
  await bag.unmount()
})

// --- 0.78 ---
test('cada regalo se anima aunque sea igual al anterior, y la misión dice fabricar', async ($, on) => {
  const boxes = [1, 2, 3].map(id => ({ id, giver: 2, what: 'dorado', n: 1 }))
  const w = world(on, at(3, { boxes: boxes as never, quest: { what: 'juntar', id: 'epico', n: 3, have: 0 } }))
  server(on, w, at(3, { boxes: boxes as never, quest: { what: 'juntar', id: 'epico', n: 3, have: 0 } }))
  await boot($)
  await w.clock.advance(100)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  expect(await bag.find({ type: 'Text', text: /^Fabricar 3 troncos épicos$/ })).toBeDefined()
  await bag.press({ key: 'ver-amigos' })
  const [menu, above] = [new Set<string>(), new Set<string>()]
  for (const { id } of boxes) {
    await bag.press({ key: `abrir-regalo-${id}` })
    await w.clock.advance(100)
    menu.add((await bag.findAll({ type: 'Svg' })).map((x: any) => x.props.source).find((s: string) => s.includes(`data-n="regalo-${id}"`)))
    above.add((await clip(band)).source)
    await w.clock.advance(15_000)
  }
  // una imagen repetida quedaría en su último cuadro
  expect([menu.size, menu.has(undefined as never), above.size]).toEqual([3, false, 3])
})

// --- 0.80 ---
test('la animación que ven los amigos se compra con épicas y se cambia sin pagar de nuevo', () => {
  const poor = at(3, { epic: 2 })
  expect(play(poor, 'comprarAnimacion', { id: 'saludo' }, NOW)).toBe(null)
  const one = play(at(3, { epic: 20 }), 'comprarAnimacion', { id: 'breakdance' }, NOW)!.game
  expect([one.dance, one.dances, one.epic]).toEqual(['breakdance', ['breakdance'], 10])
  expect([play(one, 'comprarAnimacion', { id: 'breakdance' }, NOW), play(one, 'animacion', { id: 'confeti' }, NOW), play(one, 'comprarAnimacion', { id: '__proto__' }, NOW)]).toEqual([null, null, null])
  const still = play(one, 'animacion', { id: '' }, NOW)!.game
  expect([still.dance, play(still, 'animacion', { id: 'breakdance' }, NOW)!.game.dance, still.epic]).toEqual(['', 'breakdance', 10])
  expect([asGame({ dance: 'nada', dances: ['hula', 'nada'] }).dance, asGame({ dances: ['hula', 'nada'] }).dances, profileOf(one, NOW).dance]).toEqual(['', ['hula'], 'breakdance'])
})
test('animaciones en Personalizar y en la lista de amigos, y el fondo arriba del chat', async ($, on) => {
  const mine = at(3, { epic: 30, back: 'noche', backs: ['noche'] })
  const w = world(on, mine)
  const s = server(on, w, mine)
  s.beto = { ...s.beto, dance: 'confeti' } as never
  await boot($)
  await w.clock.advance(100)
  const band = await $.ui.mount({ ...BAND, surface: 'desktop' } as never) as any
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never) as any
  const arts = async (of: any): Promise<string[]> => (await of.findAll({ type: 'Svg' })).map((x: any) => x.props.source)
  expect((await arts(band)).some(x => x.includes('#cfd6f5') && x.includes('mask'))).toBe(true)
  await bag.press({ key: 'ver-look' })
  await bag.press({ key: 'parte-animacion' })
  // todas en la misma pantalla: ninguna pesa tanto como para dejarla vacía
  const all = (await arts(bag)).filter(x => x.includes('keyTimes') && x.includes('viewBox="3 6 34 34"'))
  expect(all.length).toBe(9)
  for (const art of all) expect(art.length).toBeLessThan(40_000)
  await bag.press({ key: 'comprar-animacion-hula' })
  expect([s.game.dance, s.game.epic]).toEqual(['hula', 27])
  await bag.press({ key: 'animacion-nada' })
  expect(s.game.dance).toBe('')
  await bag.press({ key: 'ver-amigos' })
  await w.clock.advance(100)
  expect((await arts(bag)).filter(x => x.includes('keyTimes') && x.includes('viewBox="3 6 34 34"')).length).toBe(1)
})
test('cada fondo es un paisaje con detalle, del tamaño pedido y liviano', () => {
  for (const id of ['noche', 'bosque', 'mar', 'desierto', 'rosa', 'volcan', 'vacio']) for (const [w, h] of [[30, 30], [342, 31]] as const) {
    const grid = sceneryOf(id, w, h)
    expect([grid.length, grid.every(r => r.length === w && r.every(c => /^#[0-9a-f]{6}$/.test(c)))]).toEqual([h, true])
    expect(new Set(grid.flat()).size).toBeGreaterThan(4)
    expect(scenerySvg(id, w, h).length).toBeLessThan(12_000)
  }
})

// --- 0.81 ---
const dicer = (i: number) => { let seed = 7_919 * (i + 1); return () => (seed = (seed * 16_807) % 2_147_483_647) / 2_147_483_647 }
test('el vacío: se junta entre todos, se sube de a uno con saltos y al cerrarse devuelve a la 15', () => {
  const king = at(15, { ...unsealed, done: { calabozo15: 1 }, abyss: asAbyss({ jumps: 2 }), life: 1e6 })
  // sin haber vencido al del Tiempo no se aporta; abierto, tampoco; y solo lo que se pide
  const shut = { ...king, world: {}, abyss: asAbyss({ essence: 5, energy: 9 }) }
  expect([giveVoid({ ...shut, done: {} }, 1, 'esencia', 1, NOW), giveVoid({ ...king, abyss: shut.abyss }, 1, 'esencia', 1, NOW), giveVoid(shut, 2, 'esencia', 1, NOW), giveVoid(shut, 1, 'energia', 1, NOW), giveVoid(shut, 1, 'esencia', 6, NOW)]).toEqual([null, null, null, null, null])
  expect(giveVoid(shut, 1, 'esencia', 4, NOW)!.abyss.essence).toBe(1)
  // la caja del vacío entra donde piden extremas, y no la pide ninguno
  const lucky = { ...shut, items: { caja4: 2, caja7: 1 } }
  expect([giveVoid(lucky, 1, 'caja7', 1, NOW)!.items.caja7 ?? 0, giveVoid(lucky, 1, 'caja7', 1, NOW)!.items.caja4, giveVoid(lucky, 1, 'caja7', 2, NOW), DEEP.some(d => 'caja7' in d.needs)]).toEqual([0, 2, null, false])
  expect([isJoined(1, { esencia: 4, caja4: 9 }), isJoined(1, { esencia: 4, caja4: 10 }), isJoined(1, { esencia: 3, caja4: 6, veces: 1 })]).toEqual([false, true, true])
  const go = (g: Game, area: number, now = NOW) => play(g, 'viajar', { area }, now)?.game ?? null
  expect([go(king, 17), go({ ...king, world: {} }, 16), go({ ...king, abyss: asAbyss(null) }, 16)]).toEqual([null, null, null])
  const one = go(king, 16)!
  const two = go(one, 17)!
  expect([one.abyss.jumps, one.voids, two.abyss.jumps, two.voids, go(two, 18), go(two, 16)!.abyss.jumps, go(two, 3)!.here, asGame(two).here]).toEqual([1, 1, 0, 2, null, 0, 3, 17])
  // cerrado, cualquier jugada lo encuentra de vuelta en la 15, y conserva hasta dónde llegó
  const back = play({ ...two, coins: 1e6 }, 'llave', {}, NOW + 40 * 86_400_000)
  expect(arrive(two, NOW + 40 * 86_400_000)).toMatchObject({ here: 15, voids: 2 })
  expect(back?.game.here ?? 15).toBe(15)
})

test('las contras de cada vacío, y lo que no se puede hacer ahí', () => {
  const inside = (k: number, more: Partial<Game> = {}) => at(15, { ...unsealed, here: 15 + k, voids: k, life: 400, level: 90, ...more })
  const cut = (k: number, more: Partial<Game>, act: string, args = {}, dice = 0.5) => play(inside(k, more), act, args, NOW, () => dice)
  const sold = { items: { tronco: 5 } }
  expect(cut(1, sold, 'vender', { item: 'tronco', n: 1 })!.game.life).toBe(400 - Math.round(maxLife(inside(1)) / 100))
  expect(cut(1, { life: 1, ...sold }, 'vender', { item: 'tronco', n: 1 })!.game.life).toBe(1)
  expect(cut(1, { items: { caja1: 1 } }, 'abrir', { box: 'caja1' })).toBe(null)
  const healed = cut(1, { life: 100, potions: 1 }, 'curar')!.game
  expect(healed.life < maxLife(healed) && healed.life > 100).toBe(true)
  expect(cut(2, { xp: 0, ...sold }, 'vender', { item: 'tronco', n: 1 })!.game.level).toBe(89)
  // fabricar puede fallar: se pierde lo que llevaba, y no la que usaba
  const made = { gear: { espada: 'divina', armadura: 'divina' }, abyss: asAbyss({ energy: 500 }), items: { ultra: 5 } }
  const failed = cut(2, made, 'fabricar', { slot: 'espada', id: 'vacio' }, 0.01)!
  expect([failed.failed, failed.game.gear.espada, failed.game.items.ultra ?? 0, failed.game.abyss.energy]).toEqual([true, 'divina', 0, 440])
  expect(cut(2, made, 'fabricar', { slot: 'espada', id: 'vacio' }, 0.9)!.game.gear.espada).toBe('vacio')
  expect([cut(4, {}, 'trabajar', { job: 'talar' }), cut(5, { done: { calabozo15: 1 } }, 'viajeTiempo')]).toEqual([null, null])
  expect(cut(4, { items: { tronco: 200 } }, 'vender', { item: 'tronco', n: 1 }, 0)!.floated).toEqual(['tronco', 4])
  expect(cut(5, { jobs: { talador: 80 }, ...sold }, 'vender', { item: 'tronco', n: 1 }, 0)!.game.items.tronco).toBe(4)
  // el nivel suma fuerza hasta un techo, y afuera vuelve entero
  expect(attackOf(inside(1)) < attackOf({ ...inside(1), here: 15 })).toBe(true)
  // cazar deja energía, y en el tercero los monstruos roban lo que haya y nada más
  expect(cut(2, { life: 1e6 }, 'aventura')!.energy > 0).toBe(true)
  for (let i = 0; i < 300; i++) {
    const hunt = play(inside(3, { life: 1e6, items: { escama: 1 } }), 'cazar', {}, NOW, dicer(i))!
    expect(Object.values(hunt.game.items).every(n => n! >= 0)).toBe(true)
  }
})

test('los dragones del vacío y lo que dejan', () => {
  const inside = at(15, { ...unsealed, here: 16, voids: 1, travels: 4, abyss: asAbyss(null) })
  expect(play({ ...inside, here: 15 }, 'entrar', { deep: true }, NOW)).toBe(null)
  const g = play(inside, 'entrar', { deep: true }, NOW)!.game
  expect([g.fight!.dungeon, g.key]).toEqual([21, inside.key])
  const won = play({ ...g, fight: { ...g.fight!, hp: 1 } }, 'golpe', { move: 'mordida' }, NOW, () => 0.5)!.game
  expect([won.abyss, won.area, won.here, won.epic - g.epic]).toEqual([{ energy: 20, essence: 1, jumps: 1, won: 1 }, 15, 16, 5])
  // la primera victoria regala un viaje cada cinco, y nada de esto se pierde al viajar
  const next = play({ ...won, here: 15 }, 'viajeTiempo', {}, NOW)!.game
  expect([next.travels, next.abyss, next.here]).toEqual([6, won.abyss, 1])
  // el Dragón del Tiempo deja una esencia
  const time = play({ ...at(15, { key: true }), abyss: asAbyss(null) }, 'tablero', {}, NOW, () => 0.5)!.game
  expect(play({ ...time, board: rounded(time.board!) }, 'paso', { move: 'golpe' }, NOW, () => 0.5)!.game.abyss.essence).toBe(1)
  // a quien ya lo había vencido antes de que las dejara se le reconocen hasta tres
  const { abyss: _, ...old } = at(15, { done: { calabozo15: 7 } })
  expect(asGame(old).abyss.essence).toBe(3)
})

test('la cima: seis fases, cada una con su regla', () => {
  const horse = { ...newHorse(() => 0), tier: 5 }
  const king = at(15, { done: { calabozo15: 1 }, abyss: asAbyss({ essence: 3 }), cool: 400, horse, life: 400, pets: Array.from({ length: 4 }, (_, i) => newPet(Array.from({ length: i }, (_, k) => ({ id: k + 1 }) as Pet), 'gato', 1)) })
  expect([play({ ...king, done: {} }, 'subir', {}, NOW), play({ ...king, cool: 100 }, 'subir', {}, NOW), play({ ...king, abyss: asAbyss({ essence: 2 }) }, 'subir', {}, NOW), play({ ...king, pets: [] }, 'subir', {}, NOW)]).toEqual([null, null, null, null])
  const start = play(king, 'subir', {}, NOW)!.game
  expect([start.abyss.essence, start.summit!.hp, waitOf(start, 'calabozo', NOW) > 0, asGame(start).summit]).toEqual([0, 100, true, start.summit])
  // mientras tanto no se hace otra cosa, y si se acaba el tiempo pierde
  expect(play(start, 'cazar', {}, NOW)).toBe(null)
  expect(arrive(start, start.summit!.until)).toMatchObject({ summit: null, life: 1 })
  // el turno 1 no es primo: golpear es perder
  expect(play(start, 'cumbre', { move: 'golpe', out: 0 }, NOW)).toMatchObject({ end: 'pierde', game: { life: 1, summit: null } })
  expect(play(start, 'cumbre', { move: 'devolver', out: 0 }, NOW)).toBe(null)
  for (let i = 0; i < 20; i++) {
    const dice = dicer(i)
    let g = start
    let end = 'sigue'
    let turns = 0
    const seen = new Set<number>()
    while (end === 'sigue' && turns++ < 200) {
      const { move, out } = answerOf(g.summit!)
      seen.add(phaseOf(g.summit!.hp))
      const at = phaseOf(g.summit!.hp)
      const turn = play({ ...g, life: 400 }, 'cumbre', { move, out: out ?? 0 }, NOW, at === 5 ? () => 0.1 : dice)!
      g = turn.game
      end = turn.end
    }
    expect([end, seen.size, g.abyss.jumps, g.done.calabozo16, g.epic - start.epic, g.summit]).toEqual(['gana', 6, 1, 1, 50, null])
  }
  expect([lastChance(100), Math.round(100 * lastChance(150)), Math.round(100 * lastChance(300))]).toEqual([0, 56, 89])
  expect([play({ ...king, abyss: asAbyss({ essence: 2 }) }, 'salto', {}, NOW), play({ ...king, done: { calabozo16: 1 }, abyss: asAbyss({ essence: 2 }) }, 'salto', {}, NOW)!.game.abyss]).toEqual([null, { energy: 0, essence: 0, jumps: 1, won: 0 }])
})

/** El tablero de las mascotas, ya con el dragón rodeado. */
const rounded = (b: Board): Board => ({ ...b, at: 27 + 8, cells: [27 - 1, 27 - 8, 27 + 1, 27] })

test('la cocina: cada comida pide lo suyo, suma hasta viajar y no se puede de más', () => {
  for (const id of FOOD_NAMES) {
    const food = FOODS[id]
    const g = at(5, { coins: 10, items: { ...food.items } })
    const fed = play(g, 'cocinar', { id }, NOW, () => 0.5)!.game
    expect(Object.keys(fed.items).filter(item => (fed.items as any)[item] && item !== 'sarten')).toEqual([])
    expect([play({ ...g, area: 4 } as Game, 'cocinar', { id }, NOW), play({ ...g, items: {} }, 'cocinar', { id }, NOW)]).toEqual([null, null])
    expect(maxLife(fed) - maxLife({ ...g, level: fed.level })).toBe(food.life ?? 0)
    expect(attackOf(fed) - attackOf({ ...g, level: fed.level })).toBe(id === 'casa' ? 5 : food.force ?? 0)
    expect([fed.level - g.level, g.coins - fed.coins]).toEqual([food.levels ?? 0, food.coins ?? 0])
    if (food.career && food.career !== 'azar') expect(fed.jobs[food.career]! >= food.xp!).toBe(true)
  }
  expect(play(at(5), 'cocinar', { id: 'toString' }, NOW)).toBe(null)
  const full = at(15, { meals: { life: 6, force: 4 }, juice: 2 })
  expect([play(full, 'viajeTiempo', {}, NOW)!.game.meals, play(full, 'viajeTiempo', { gift: 'jugos' }, NOW)!.game.meals]).toEqual([{ life: 0, force: 0 }, { life: 6, force: 4 }])
  expect(asGame({ v: 2 }).meals).toEqual({ life: 0, force: 0 })
})

test('el caballo de rango 4 salva de caer, sin premio y sin perder el nivel', () => {
  for (const act of ['cazar', 'aventura']) for (const tier of [3, 4]) {
    const out = play(at(9, { level: 20, xp: 5, life: 1, horse: { tier, level: 1, kind: 'dorado', tries: 0 } } as never), act, {}, NOW, () => 0.5)!
    expect([out.died, !!out.saved, out.coins, out.game.level, out.game.xp, out.game.life > 1]).toEqual([true, tier > 3, 0, tier > 3 ? 20 : 19, tier > 3 ? 5 : 0, tier < 4])
  }
})

test('semillas propias, cajas que no se venden y encantamientos de viajero', { timeoutMs: 20_000 }, () => {
  const crop = play(at(4, { items: { sempan: 2 } }), 'cultivar', { seed: 'sempan' }, NOW, () => 0.5)!
  expect([crop.best, crop.items]).toEqual(['pan', { pan: 6, sempan: 2 }])
  expect(crop.game.items).toEqual({ pan: 6, sempan: 3 })
  expect([play(at(4, { items: { sempan: 1 } }), 'cultivar', {}, NOW), play(at(4, { items: { semilla: 1 } }), 'cultivar', { seed: 'sempan' }, NOW)]).toEqual([null, null])
  for (const box of ['caja5', 'caja6'] as const) {
    expect(play(at(15, { coins: 1e12, level: 99 }), 'caja', { box }, NOW)).toBe(null)
    const { items } = open(at(15, { items: { [box]: 1 } }), box, dicer(3))!
    const n = Object.values(items).reduce((a, b) => a + b!, 0)
    expect(n >= BOX_LOOT[box].units[0] && n <= BOX_LOOT[box].units[1]).toBe(true)
  }
  const best = (travels: number) => { let top = 0; for (let i = 0; i < 300; i++) top = Math.max(top, enchant(at(15, { travels, coins: 1e12, gear: { espada: 'extrema', armadura: '' } }), 'espada', dicer(i), 3)!.enchant.espada); return top }
  expect([best(0), best(1), best(15) > 11]).toEqual([10, 11, true])
})

test('los dragones 11 a 15 son tableros en solitario', () => {
  const strong = { key: true, life: 400, start: { life: 300, attack: 2000, defense: 2000 } }
  for (const area of [11, 12, 13, 14, 15]) {
    const g = at(area, strong as never)
    expect([play(g, 'entrar', {}, NOW), partyReady(g, NOW)]).toEqual([null, false])
    const real = play(g, 'tablero', {}, NOW, dicer(area))!.game
    expect([real.key, waitOf(real, 'calabozo', NOW) > 0, real.board!.dungeon, asGame(real).board]).toEqual([false, true, area - 1, real.board])
    // en el medio no se hace otra cosa, ni se cura; irse o que venza el tiempo es perder
    expect([play({ ...real, potions: 3 }, 'curar', {}, NOW), play(real, 'cazar', {}, NOW), play(real, 'tablero', {}, NOW)]).toEqual([null, null, null])
    expect([play(real, 'dejarTablero', {}, NOW)!.game.life, arrive(real, real.board!.until).life, arrive(real, real.board!.until).board]).toEqual([1, 1, null])
    // la práctica no toca nada
    const { board, ...trial } = play({ ...g, key: false }, 'tablero', { trial: true }, NOW, dicer(area))!.game
    expect([board!.trial, trial.life, trial.next]).toEqual([true, g.life, g.next])
    expect(play({ ...trial, board } as Game, 'dejarTablero', {}, NOW)!.game).toMatchObject({ life: g.life, board: null })
  }
  expect(play(at(9, { key: true }), 'tablero', {}, NOW)).toBe(null)
  expect(asGame({ ...at(12), board: { dungeon: 11, hp: 5, max: 9, until: 7, cells: [1] } }).board).toBe(null)
})

test('cada tablero se gana con sus reglas', () => {
  const base = newBoard(10, 100, 100, NOW, false, () => 0.99)!
  const might = { attack: 600, defense: 600 }
  const next = (b: Board, move: BoardMove, random = () => 0.99) => stepBoard(b, move, might, 600, random)!
  // fuego: baja una fila por turno, y hacen falta dos golpes
  const lit = { ...base, at: 56, cells: base.cells.map((_, i) => (i === 48 ? 1 : 0)) }
  expect([next(lit, 'quedarse').board.hp, next(lit, 'derecha').board.hp]).toEqual([100 - 1 - 14, 100])
  const hit = next({ ...lit, at: 6 }, 'golpe')
  expect([hit.end, hit.board.n, hit.board.at >= 48, next({ ...hit.board, at: 15 }, 'golpe').end]).toEqual(['sigue', 580, true, 'gana'])
  expect(movesOf(lit)).toEqual(['arriba', 'derecha', 'quedarse'])
  // orbes: la de uno queda quieta, las demás giran
  const orbs = { ...newBoard(11, 100, 100, NOW, false, () => 0)!, cells: [0, 2, 0, 1, 3, 0, 0, 0, 0] }
  const one = next(orbs, 'arriba')
  expect([one.board.n, one.board.hp, one.board.cells]).toEqual([1, 100 - 3 - 3, [1, 2, 1, 2, 0, 1, 1, 1, 1]])
  expect([movesOf({ ...orbs, n: 10 }).includes('golpe'), movesOf(orbs).includes('golpe'), stepBoard(orbs, 'golpe', might, 600, () => 0)]).toEqual([true, false, null])
  // preguntas: la sala y la distancia
  expect([roomAfter(3, 5, 0), roomAfter(4, 5, 0), roomAfter(8, 5, 1), roomAfter(9, 5, 1), roomAfter(1, 8, 2), roomAfter(5, 5, 2), roomAfter(5, 3, 2)]).toEqual([[5, 7], [2, 4], [15, 9], [8, 4], [1, 6], [5, 5], [9, 7]])
  const ask = newBoard(12, 100, 100, NOW, false, () => 0)!
  expect([movesOf(ask), movesOf({ ...ask, n: 0 }), new Set(answersOf(ask).map(a => a.kind)).size]).toEqual([['a', 'b', 'c'], ['golpe'], 3])
  // colores: el azul baja dos filas, el verde cura
  const paint = (c: number) => ({ ...newBoard(13, 100, 100, NOW, false, () => 0)!, at: 24, n: 33, cells: Array(56).fill(c) as number[] })
  expect([next(paint(4), 'arriba').board.at, next(paint(1), 'arriba').board.at, next(paint(0), 'arriba').board.n, next(paint(3), 'arriba').board.hp < next(paint(0), 'arriba').board.hp]).toEqual([32, 48, 0, true])
  expect(movesOf({ ...paint(0), at: 3 })[0]).toBe('golpe')
  // mascotas: se ataca con el dragón rodeado, y nunca quedan dos en el mismo lugar
  const pets = newBoard(14, 100, 100, NOW, false, () => 0.5)!
  expect([movesOf(pets).includes('golpe'), next(rounded(pets), 'golpe').end]).toEqual([false, 'gana'])
  for (let seed = 0; seed < 60; seed++) {
    const dice = dicer(seed)
    let b = newBoard(14, 100, 100, NOW, false, dice)!
    for (let i = 0; i < 80; i++) {
      const can = movesOf(b)
      const turn = stepBoard(b, can[Math.floor(dice() * can.length)]!, might, 600, dice)!
      b = turn.board
      expect(new Set([b.at, ...b.cells]).size).toBe(5)
      if (turn.end !== 'sigue') break
    }
  }
})

test('un tablero en el menú: practicar, dar un paso y rendirse', async ($, on) => {
  const w = world(on)
  const s = server(on, w, at(14, { life: 500, key: true } as never))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'menu')
  await bag.press({ key: 'practicar' })
  await w.clock.advance(100)
  expect([s.game.board?.trial, s.game.key, !!(await bag.find({ type: 'Text', text: /Dragón de Lava \(práctica\)/ }))]).toEqual([true, true, true])
  await bag.press({ key: 'paso-arriba' })
  await w.clock.advance(100)
  expect(s.game.board?.turn).toBe(2)
  await bag.press({ key: 'dejar-tablero' })
  await w.clock.advance(100)
  expect([s.game.board, s.game.life]).toEqual([null, 500])
  await bag.press({ key: 'entrar' })
  await w.clock.advance(100)
  expect([s.game.board?.trial, s.game.key]).toEqual([false, false])
  await bag.press({ key: 'salir-tablero' })
  expect(s.game.board).not.toBe(null)
  await bag.press({ key: 'dejar-tablero' })
  await w.clock.advance(100)
  expect([s.game.board, s.game.life]).toEqual([null, 1])
  await bag.unmount()
})

test('el vacío y la cima en el menú', async ($, on) => {
  const w = world(on)
  const pets = Array.from({ length: 4 }, (_, i) => newPet(Array.from({ length: i }, (_, k) => ({ id: k + 1 }) as Pet), 'gato', 1))
  const s = server(on, w, at(15, { life: 500, done: { calabozo15: 1 }, ...unsealed, cool: 400, pets, horse: { ...newHorse(() => 0), tier: 5 }, abyss: asAbyss({ essence: 3, jumps: 1 }) } as never))
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'vacio')
  for (const key of ['vacio-ver-1', 'entrar-vacio']) { await bag.press({ key }); await w.clock.advance(100) }
  expect([s.game.here, s.game.abyss.jumps]).toEqual([16, 0])
  expect(!!(await bag.find({ type: 'Text', text: /Las cajas no se abren acá/ }))).toBe(true)
  await bag.press({ key: 'salir-vacio' })
  await w.clock.advance(100)
  await say($, 'retos')
  await bag.press({ key: 'cima' })
  await w.clock.advance(100)
  expect([s.game.here, s.game.summit?.turn]).toEqual([15, 1])
  await bag.press({ key: 'cumbre-esquivar' })
  await w.clock.advance(100)
  expect(s.game.summit?.turn).toBe(2)
  await bag.unmount()
})

// --- el verano ---
const JAN = Date.UTC(2027, 0, 12, 15) // un martes de enero, al mediodía de Argentina
const sunny = (more: Partial<Game> = {}, summer: Record<string, unknown> = {}, cocos = 100) => {
  const g = at(5, { life: 300, level: 30, feast: { id: 'verano', year: 2027, n: cocos, got: {} } as never, ...more })
  return { ...g, summer: { ...summerIn(g, 2027), ...summer } } as Game
}
test('el verano va del 6 al 26 de enero, hora argentina, después de Navidad', () => {
  const on = (m: number, d: number, h = 12) => partyNow(Date.UTC(2027, m - 1, d, h + 3))?.id
  expect([on(1, 5, 23), on(1, 6, 0), on(1, 26, 23), on(1, 27, 0)]).toEqual([undefined, 'verano', 'verano', undefined])
  expect(partyNow(Date.UTC(2027, 0, 12))!.year).toBe(2027)
  expect([waitTimes('trabajo', JAN, null), waitTimes('trabajo', NOW, null)]).toEqual([0.5, 1])
  expect(play(sunny(), 'surfear', {}, NOW)).toBe(null)
})
test('surf: tres olas, lo ganado queda al caer, y la espera se gasta al empezar', () => {
  const start = play(sunny(), 'surfear', {}, JAN, () => 0)!.game
  expect(start.summer!.surf!.ways).toEqual(['logica', 'defensiva'])
  expect([play(start, 'surfear', {}, JAN), play(start, 'ola', { trick: 'creativa' }, JAN)]).toEqual([null, null])
  let game = start
  for (let i = 0; i < 3; i++) { const out = play(game, 'ola', { trick: game.summer!.surf!.ways[0] }, JAN, () => 0)!; expect([out.wave, out.over]).toEqual([true, i === 2]); game = out.game }
  expect([game.summer!.megas, game.summer!.palmas, game.summer!.made.olas, game.done.surf, game.summer!.surf]).toEqual([1, 3, 3, 1, null])
  expect(game.feast!.n).toBeGreaterThan(100)
  expect(waitOf(game, 'surf', JAN)).toBeGreaterThan(0)
  const one = play(start, 'ola', { trick: 'logica' }, JAN, () => 0)!.game
  const fell = play(one, 'ola', { trick: one.summer!.surf!.ways[0] }, JAN, () => 0.99)!
  expect([fell.wave, fell.game.summer!.surf, fell.game.feast!.n, fell.game.coins]).toEqual([false, null, one.feast!.n, one.coins])
  expect(asGame(JSON.parse(JSON.stringify(one)))).toEqual(one)
  const s = sunny({}, { tables: ['verde', 'mega'] }).summer!
  expect([trickChance(s, 'logica'), Math.round(100 * trickChance(s, 'creativa'))]).toEqual([0.95, 55])
})
test('tragos: cuestan, suman tiempo, eligen el equipo una vez por semana', () => {
  const rich = sunny({ items: { pez: 9, caja1: 2 } })
  const blue = play(rich, 'trago', { id: 'azul' }, JAN, () => 0.99)!
  expect([blue.joined, blue.game.feast!.n, blue.game.items.pez, blue.game.brews['sol-azul']! - JAN]).toEqual(['azul', 97, 7, 4 * 3_600_000])
  const pink = play(blue.game, 'trago', { id: 'rosa' }, JAN, () => 0.99)!
  expect([pink.joined, pink.game.summer!.made.tragos, boostOf(pink.game, 'boxes', JAN), boostOf(blue.game, 'sun', JAN)]).toEqual([undefined, 2, 0.2, 0.3])
  expect([play(sunny(), 'trago', { id: 'azul' }, JAN), play(rich, 'trago', { id: 'nada' }, JAN)]).toEqual([null, null])
  const eaten = play({ ...rich, life: 100 }, 'trago', { id: 'coco' }, JAN, () => 0.99)!.game
  expect([eaten.life, eaten.summer!.teams]).toEqual([105, {}])
  expect(asGame(JSON.parse(JSON.stringify(pink.game)))).toEqual(pink.game)
})
test('tablas, caja, tareas, tortuga y torneo de colores', () => {
  expect(play(sunny({}, { palmas: 11 }), 'tabla', { id: 'verde' }, JAN)).toBe(null)
  const made = play(sunny({}, { palmas: 12 }), 'tabla', { id: 'verde' }, JAN)!.game
  expect([made.summer!.palmas, made.summer!.tables, play(made, 'tabla', { id: 'verde' }, JAN)]).toEqual([0, ['verde'], null])
  expect(play(sunny({}, { megas: 2 }), 'cajaVerano', {}, JAN)!.game.items.caja4).toBe(1)
  let game = sunny()
  expect(play(game, 'tareasVerano', {}, JAN)).toBe(null)
  for (let i = 0; i < 10; i++) game = { ...play(game, 'cazar', {}, JAN + i * 60_000, () => 0.5)!.game, life: 300, next: {} }
  const paid = play(game, 'tareasVerano', {}, JAN + 3_600_000)!
  expect([paid.cocos, play(paid.game, 'tareasVerano', {}, JAN + 3_600_000)]).toEqual([6, null])
  expect(sunsOf(paid.game.summer!, JAN + 86_400_000).paid).toEqual([])
  const full = { olas: 15, tragos: 6, palmas: 40, cocos: 150 }
  expect(play(sunny({}, { made: { ...full, olas: 14 } }), 'tortuga', {}, JAN)).toBe(null)
  const pet = play(sunny({}, { made: full }), 'tortuga', {}, JAN)!.game
  expect([pet.pets.at(-1)!.kind, play(pet, 'tortuga', {}, JAN)]).toEqual(['tortuga', null])
  expect(play(sunny({}, {}, 9_999), 'fiesta', { id: 'mascota' }, JAN)).toBe(null)
  const week = weekOf(JAN)
  const team = sunny({ epic: 0 }, { teams: { [week]: 'azul' } })
  const later = JAN + 7 * 86_400_000
  expect(play(team, 'colores', { winner: 'azul' }, JAN)).toBe(null)
  const won = play(team, 'colores', { winner: 'azul' }, later)!
  expect([won.won, won.game.summer!.megas, won.game.epic, won.game.done.colores, play(won.game, 'colores', { winner: 'azul' }, later)]).toEqual([true, 3, 10, 1, null])
  expect(play(team, 'colores', { winner: 'verde' }, later)!.megas).toBe(1)
  expect([bestTeam({ azul: { olas: 9, caidas: 1 } }), bestTeam({ azul: { olas: 9, caidas: 1 }, rosa: { olas: 3, caidas: 0 } })]).toEqual(['', 'rosa'])
})
test('fiesta de playa y pelota: lo que dejan', () => {
  expect(play(sunny({}, { palmas: 9 }), 'provocar', { kind: 'playa' }, JAN)).toBe(null)
  const host = play(sunny({}, { palmas: 10 }), 'provocar', { kind: 'playa' }, JAN)!.game
  expect([host.summer!.palmas, host.feast!.n]).toEqual([0, 97])
  const g = sunny()
  const first = cashEvent({ ...g, next: { surf: JAN + 9e6 } }, { id: 9, kind: 'pelota', people: 3, luck: 0.5, place: 1 }, JAN)!
  expect([first.game.feast!.n, first.game.items.caja3, waitOf(first.game, 'surf', JAN)]).toEqual([140, 1, 0])
  expect(cashEvent(g, { id: 9, kind: 'pelota', people: 3, luck: 0.5, place: 2 }, JAN)!.game.feast!.n).toBe(120)
  const went = cashEvent(g, { id: 9, kind: 'playa', people: 4, luck: 0.5 }, JAN)!.game
  expect([went.brews['sol-playa']! - JAN, boostOf(went, 'work', JAN)]).toEqual([24 * 3_600_000, 0.1])
})

// --- los caballos especiales ---
test('caballos: los especiales salen solo criando, la ficha conserva el tipo y cada uno mejora lo suyo', () => {
  const horse = { tier: 3, level: 40, kind: 'dorado', tries: 0 } as const
  const seen = new Set(Array.from({ length: 200 }, (_, i) => newHorse(() => i / 200).kind))
  expect([seen.has('magico'), seen.has('festivo'), seen.has('especial'), seen.has('superespecial')]).toEqual([true, true, false, false])
  expect([bredKind(() => 0.97), bredKind(() => 0.9), bredKind(() => 0)]).toEqual(['superespecial', 'especial', 'dorado'])
  expect([play(at(4, { horse, epic: 3 }), 'fichaCaballo', {}, NOW), play(at(4, { epic: 9 }), 'fichaCaballo', {}, NOW)]).toEqual([null, null])
  const with1 = play(at(4, { horse, epic: 5 }), 'fichaCaballo', {}, NOW)!.game
  expect([with1.epic, with1.passes, asGame(JSON.parse(JSON.stringify(with1))).passes]).toEqual([1, 1, 1])
  const kept = play(with1, 'criar', { mate: 5 }, NOW, () => 0.9)!
  expect([kept.kept, kept.game.passes, kept.game.horse!.kind]).toEqual([true, 0, 'dorado'])
  const bred = play(at(4, { horse }), 'criar', { mate: 5 }, NOW, () => 0.9)!
  expect([bred.kept, bred.game.horse!.kind]).toEqual([false, 'especial'])
  const geared = (kind: string) => at(4, { level: 50, gear: { espada: 'zombi', armadura: '' }, enchant: { espada: 9, armadura: 0 }, horse: { ...horse, kind: kind as never } })
  expect(attackOf(geared('magico'))).toBeGreaterThan(attackOf(geared('dorado')))
  expect([lastWave(3, 'superespecial'), lastWave(3, 'especial')]).toEqual([100, 15])
  const waves = { n: 3, coins: 1000, xp: 0, text: '' }
  expect(play(at(5, { horse: { ...horse, kind: 'especial' }, waves }), 'retirarse', {}, NOW)!.coins as number).toBeGreaterThan(1000)
  expect(play(at(5, { horse, waves }), 'retirarse', {}, NOW)!.coins).toBe(1000)
})
test('logros nuevos: cuentan cocinar, encantar, quedar ileso y salvarse por poco', () => {
  const chef = play(at(15, { coins: 1e9, items: { papa: 99, zanahoria: 99, manzana: 99, pan: 99, banana: 99, pez: 99 } }), 'cocinar', {}, NOW, () => 0.5)
  if (chef) expect(chef.game.done.cocinar).toBe(1)
  const magic = play(at(7, { coins: 1e9, gear: { espada: 'zombi', armadura: '' } }), 'encantar', { slot: 'espada' }, NOW, () => 0.5)!.game
  expect([magic.done.encantar, magic.done.encanto! > 0]).toEqual([1, true])
  expect(play(at(1, { level: 90, life: 500 }), 'cazar', {}, NOW, () => 0.5)!.game.done.ileso).toBe(1)
  expect(cupAt({ ...newGame(), won: { cazar: 3, logros: 2, area: 1 } }, 'logros')).toBe(4)
})

// --- Los enamorados, Pascua y la Noche de brujas ---
const FAIR_DAY = { amor: PARTIES.amor!.when(2027)[0] + 40 * 3_600_000, pascua: PARTIES.pascua!.when(2027)[0] + 40 * 3_600_000, brujas: PARTIES.brujas!.when(2027)[0] + 40 * 3_600_000 }
const inFair = (id: 'amor' | 'pascua' | 'brujas', fair: Record<string, unknown> = {}, more: Partial<Game> = {}, tokens = 100) => {
  const g = at(5, { life: 300, level: 30, potions: 5, feast: { id, year: 2027, n: tokens, got: {} } as never, ...more })
  return { ...g, fair: { ...fairIn(g, id, 2027), ...fair } } as Game
}
test('compartir amor: solo, con un amigo y con la pareja, y lo que se lleva la otra persona', () => {
  const now = FAIR_DAY.amor
  const got = (args: Record<string, unknown>) => play(inFair('amor'), 'compartirAmor', args, now, () => 0.99)!
  expect([got({}).hearts, got({ friend: true }).hearts, got({ friend: true, wed: true }).hearts]).toEqual([2, 5, 8])
  const one = got({ friend: true }).game
  expect([one.potions, one.feast!.n, one.fair!.made.compartir, one.fair!.made.fichas, one.done.compartir, play(one, 'compartirAmor', {}, now)]).toEqual([4, 105, 1, 5, 1, null])
  expect([play(inFair('amor', {}, { potions: 0 }), 'compartirAmor', {}, now), play(inFair('amor'), 'compartirAmor', {}, FAIR_DAY.brujas)]).toEqual([null, null])
  expect(lovedBack(at(1), false, now).feast!.n).toBe(3)
})
test('la ficha de amor viene con la misión y se abre con un amigo', () => {
  const now = FAIR_DAY.amor
  expect(play(inFair('amor'), 'mascotaFiesta', {}, now)).toBe(null)
  const made = Object.fromEntries(Object.entries(FAIR_QUESTS.amor).map(([id, it]) => [id, it.n]))
  const won = play(inFair('amor', { made }), 'mascotaFiesta', {}, now)!.game
  expect([won.pets.at(-1)!.kind, won.fair!.n.ficha, play(won, 'mascotaFiesta', {}, now), play(won, 'fichaAmor', {}, now)]).toEqual(['pezrosa', 1, null, null])
  const open = play({ ...won, next: { arena: now + 9e6, calabozo: now + 9e6 } }, 'fichaAmor', { friend: true }, now)!.game
  expect([open.epic - won.epic, open.items.caja4, waitOf(open, 'calabozo', now), waitOf(open, 'arena', now), play(open, 'fichaAmor', { friend: true }, now)]).toEqual([15, 3, 0, 0, null])
})
test('coquetear: lo deja pasar sin gastar la espera, o cae', () => {
  const now = FAIR_DAY.amor
  const fight = { dungeon: 4, hp: 9e6, max: 9e6, at: 1, second: false, text: '' }
  const g = inFair('amor', {}, { fight, next: { calabozo: now + 9e6 } })
  const won = play(g, 'coquetear', {}, now, () => 0.5)!
  expect([won.end, won.game.area, won.game.fight, waitOf(won.game, 'calabozo', now), won.game.feast!.n]).toEqual(['gana', 6, null, 0, 90])
  const lost = play(g, 'coquetear', {}, now, () => 0.9)!
  expect([lost.end, lost.game.life, lost.game.area, waitOf(lost.game, 'calabozo', now) > 0]).toEqual(['pierde', 1, 5, true])
  expect([play({ ...g, area: 10, fight: { ...fight, dungeon: 9 } }, 'coquetear', {}, now), play({ ...g, fight: null }, 'coquetear', {}, now)]).toEqual([null, null])
})
test('la máquina de las fiestas: paga menos de lo que parece, pero no arruina', () => {
  const now = FAIR_DAY.amor
  expect([0.01, 0.1, 0.3, 0.9].map(n => spin(() => n).pay)).toEqual([60, 15, 6, 0])
  const best = play(inFair('amor'), 'maquina', {}, now, () => 0.01)!
  expect([best.best, best.game.feast!.n, best.game.items.caja3, waitOf(best.game, 'maquina', now) > 0]).toEqual([true, 155, 1, true])
  expect([play(inFair('brujas'), 'maquina', {}, FAIR_DAY.brujas), play(inFair('amor', {}, {}, 4), 'maquina', {}, now)]).toEqual([null, null])
})
test('el conejo de Pascua: se lo mima seis veces y se prueba', () => {
  const now = FAIR_DAY.pascua
  const bunny = { hunger: 40, joy: 40, left: 6 }
  expect([tameChance(bunny), tameChance({ hunger: 0, joy: 85, left: 0 }), tameChance({ hunger: 90, joy: 0, left: 0 })]).toEqual([0.15, 1, 0.05])
  let g = inFair('pascua', { bunny })
  for (let i = 0; i < 6; i++) g = play(g, 'conejo', { how: i < 2 ? 'alimentar' : 'acariciar' }, now, () => 0.5)!.game
  expect([g.fair!.bunny, play(g, 'conejo', { how: 'alimentar' }, now)]).toEqual([{ hunger: 0, joy: 80, left: 0 }, null])
  const got = play(g, 'conejo', { how: 'domar' }, now, () => 0.2)!
  expect([got.tamed, got.horn, got.tokens, got.game.fair!.n, got.game.fair!.made.domar, got.game.fair!.bunny]).toEqual([true, true, 6, { dorados: 1, rosas: 2, invocadores: 1 }, 1, null])
  const again = play({ ...got.game, fair: { ...got.game.fair!, bunny } }, 'conejo', { how: 'domar' }, now, () => 0.1)!
  expect([again.tamed, again.horn, again.tokens]).toEqual([true, false, 18]) // el invocador, uno por día
  expect(play(inFair('pascua', { bunny }), 'conejo', { how: 'domar' }, now, () => 0.9)!.game.fair!.bunny).toBe(null)
  expect(Math.round(100 * bunnyChance(inFair('pascua', { n: { zanahorias: 30 } }).fair!))).toBe(11)
})
test('el dios conejo, el huevo cuadrado y el jefe conejo', () => {
  const now = FAIR_DAY.pascua
  const g = inFair('pascua', { n: { redondos: 7, cuadrados: 1, invocadores: 1 } })
  const god = play(g, 'dios', { i: 0 }, now, () => 0.99)!.game
  expect([god.epic - g.epic, god.fair!.n.redondos, boostOf(god, 'xp', now), god.brews['feria-bendicion']! - now, play(god, 'dios', { i: 0 }, now)]).toEqual([25, 0, 0.6, 7 * 86_400_000, null])
  const ate = play(g, 'huevoCuadrado', { id: 'cajas' }, now)!.game
  expect([boostOf(ate, 'boxes', now), play(ate, 'huevoCuadrado', { id: 'cajas' }, now), play(g, 'huevoCuadrado', { id: 'bendicion' }, now)]).toEqual([1, null, null])
  const called = play(g, 'provocar', { kind: 'conejo' }, now)!.game
  expect([called.fair!.n.invocadores, play(called, 'provocar', { kind: 'conejo' }, now)]).toEqual([0, null])
  const won = cashEvent(g, { id: 9, kind: 'conejo', people: 3, luck: 0.1 }, now)!
  expect([won.won, won.game.fair!.n.dorados, won.game.fair!.made.dorados, won.game.feast!.n, won.game.items.caja4]).toEqual([true, 2, 2, 130, 1])
  expect(cashEvent(g, { id: 9, kind: 'conejo', people: 1, luck: 0.9 }, now)!.game.feast!.n).toBe(108)
  // cobrado después de la fiesta no rompe nada
  expect(cashEvent(g, { id: 9, kind: 'conejo', people: 3, luck: 0.1 }, FAIR_DAY.brujas)!.game.fair).toEqual(g.fair)
})
test('¡bú!, la poción dormilona, la escoba y el caballo fantasma', () => {
  const now = FAIR_DAY.brujas
  const g = inFair('brujas')
  const boo = play(g, 'bu', {}, now, () => 0)!
  expect([boo.scared, boo.tokens, boo.game.fair!.n, play(boo.game, 'bu', {}, now)]).toEqual([true, 8, { dormilonas: 1, escobas: 1 }, null])
  expect(play(g, 'bu', {}, now, () => 0.9)!.scared).toBe(false)
  const slept = play({ ...boo.game, next: { ...boo.game.next, diario: now + 9e6 } }, 'dormilona', {}, now)!.game
  expect([waitOf(slept, 'bu', now), waitOf(slept, 'diario', now)]).toEqual([3_600_000, 9e6])
  const fly = (roll: number, area = 5) => play({ ...boo.game, area, here: area }, 'escoba', {}, now, () => roll)
  expect([fly(0.5)!.game.area, fly(0.8)!.game.area, fly(0.95)!.game.area, fly(0.8, 9)!.game.area, fly(0.1, 10)]).toEqual([6, 7, 5, 10, null])
  const horse = { kind: 'dorado', tier: 1, level: 1, fails: 0 } as never
  const ghost = play(inFair('brujas', {}, { horse }), 'disfrazCaballo', {}, now)!.game
  expect([ghost.feast!.n, play(ghost, 'disfrazCaballo', {}, now), play(ghost, 'bu', {}, now, () => 0)!.tokens]).toEqual([70, null, 10])
})
test('el murciélago calabaza: a cada lado se le contesta distinto', () => {
  const now = FAIR_DAY.brujas
  expect(play(inFair('brujas', { n: { orbes: 3 } }), 'pergamino', {}, now)).toBe(null)
  let g = play(inFair('brujas', { n: { orbes: 5 } }), 'pergamino', {}, now, () => 0.3)!.game
  expect([g.fair!.n.orbes, g.fair!.bat, play(g, 'pergamino', {}, now)]).toEqual([1, { step: 0, hits: 0, side: 'izquierda' }, null])
  let out: any
  for (let i = 0; i < 3; i++) { out = play(g, 'frenar', { side: g.fair!.bat!.side }, now, () => 0.6)!; g = out.game }
  expect([out.over, out.hits, out.tokens, g.items.caja3, g.fair!.bat, g.done.murcielago, Object.keys(REPLIES).length]).toEqual([true, 3, 50, 1, null, 1, 4])
  const missed = play(inFair('brujas', { bat: { step: 2, hits: 0, side: 'derecha' } }), 'frenar', { side: 'atras' }, now, () => 0.9)!
  expect([missed.hit, missed.tokens, missed.box]).toEqual([false, 5, false])
})
test('lo que aparece jugando en cada fiesta, y las tareas', () => {
  const kinds = (g: Game, act: string, args: Record<string, unknown>, now: number, roll = 0) => (play({ ...g, life: 9000, start: { life: 9000, attack: 0, defense: 0 } }, act, args, now, () => roll)?.luck ?? []).map((l: any) => l.kind)
  expect([kinds(inFair('amor'), 'cazar', {}, FAIR_DAY.amor), kinds(inFair('pascua'), 'cazar', {}, FAIR_DAY.pascua), kinds(inFair('brujas'), 'cazar', {}, FAIR_DAY.brujas), kinds(inFair('brujas'), 'trabajar', { job: 'pescar' }, FAIR_DAY.brujas), kinds(inFair('amor'), 'cazar', {}, FAIR_DAY.amor, 0.99)])
    .toEqual([['loba'], ['conejo', 'redondo'], ['despierta', 'alma'], ['alma', 'campana'], []])
  const now = FAIR_DAY.pascua
  let g = inFair('pascua', {}, { life: 9000, start: { life: 9000, attack: 0, defense: 0 } as never })
  for (let i = 0; i < 10; i++) g = play({ ...g, next: {}, life: 9000 }, 'cazar', {}, now, () => 0.99)!.game
  expect(tasksReady(g.fair!, now)).toEqual(['cazarHoy'])
  const paid = play(g, 'tareasFiesta', {}, now, () => 0)!
  expect([paid.tokens, paid.square, paid.game.fair!.n.cuadrados, play(paid.game, 'tareasFiesta', {}, now)]).toEqual([CHORES_OF.pascua.cazarHoy!.pay, true, 1, null])
  expect(asGame(JSON.parse(JSON.stringify(paid.game))).fair).toEqual(paid.game.fair)
})
test('el jefe de todos: se le tira lo juntado y cada vuelta que cae se cobra una vez', () => {
  const now = FAIR_DAY.brujas
  const life = FOES.brujas!.life
  const g = inFair('brujas', { n: { almas: 12 } })
  expect(play(g, 'tirar', {}, now)).toBe(null) // sin servidor no hay cuenta
  const shot = play(g, 'tirar', { total: life * 2 + 75 }, now)!
  expect([shot.hit, shot.game.fair!.foe, shot.game.fair!.n.almas, foeDue(shot.game.fair!, life * 2 + 75), play(shot.game, 'tirar', { total: 0 }, now)]).toEqual([12, 2, 0, 0, null])
  const paid = play(shot.game, 'cobrarJefe', { total: life * 4 }, now)!
  expect([paid.tokens, paid.epic, paid.boxes, play(paid.game, 'cobrarJefe', { total: life * 4 }, now), play(g, 'cobrarJefe', { total: life * 9 }, now)]).toEqual([40, 6, 2, null, null])
  expect([foeAt(80, 170), new Set([foePool('amor', 2027), foePool('pascua', 2027), foePool('brujas', 2027), foePool('amor', 2028)]).size]).toEqual([{ round: 2, hp: 70 }, 4])
})
test('el refuerzo de cada fiesta y lo que acorta', () => {
  const up = play(inFair('brujas'), 'refuerzoFiesta', {}, FAIR_DAY.brujas)!.game
  expect([up.feast!.n, boostOf(up, 'drops', FAIR_DAY.brujas), boostOf(up, 'drops', FAIR_DAY.brujas + 5 * 3_600_000)]).toEqual([80, 0.35, 0])
  expect([play(inFair('brujas', {}, {}, 19), 'refuerzoFiesta', {}, FAIR_DAY.brujas), fairOf(up, FAIR_DAY.amor)!.f.n]).toEqual([null, {}])
})
test('la caja del vacío, y varias insignias a la vez', () => {
  const box = play(at(3, { items: { caja7: 1 } }), 'abrir', { box: 'caja7' }, 1e12, () => 0)!
  expect([box.capsule, box.game.travels, box.game.items.caja7, box.game.done.cajaAlta]).toEqual([true, 1, undefined, 1])
  let g = at(3, { cool: 600, travels: 1 })
  for (const id of ['onda1', 'onda100', 'onda200']) g = play(g, 'insignia', { id }, 1e12)!.game
  expect([g.badge, g.pins, play(g, 'insignia', { id: 'onda500' }, 1e12), play(g, 'insignia', { id: 'onda1000' }, 1e12)]).toEqual(['onda1', ['onda100', 'onda200'], null, null])
  expect([play(g, 'insignia', { id: 'onda1' }, 1e12)!.game.badge, asGame(g).pins]).toEqual(['onda100', ['onda100', 'onda200']])
})

// --- la revancha ---
/** Juega bien: mira lo mismo que ve la persona. */
const pilot = (r: Rematch): MechaAct => {
  const at = stageOf(r.hp)
  const can = actsOf(r)
  if (at === 0) return r.foe === r.me ? 'sable' : r.foe > r.me ? 'arriba' : 'abajo'
  if (at === 1) return can.length === 1 ? can[0]! : (['arriba', 'abajo', 'izquierda', 'derecha'] as const).find(way => { const to = stepTo(r.me, way); return to >= 0 && !r.marks.includes(to) && !r.burn.includes(to) && (['arriba', 'abajo', 'izquierda', 'derecha'] as const).some(next => { const b = stepTo(to, next); return b >= 0 && !r.marks.includes(b) }) })!
  if (at === 2) return breaks(r)
  if (at === 3) return r.shown ? 'listo' : r.order[r.n]!
  if (at === 4) return r.aims ? 'cubrirse' : r.n > 6 ? 'canon' : 'cargar'
  return 'sable'
}
const pilotable = () => at(15, { done: { calabozo15: 1, calabozo16: 1 }, voids: 5, abyss: asAbyss({ energy: 3_100, essence: 1 }), items: { ultra: 16, chip: 60 }, life: 300 })
test('la revancha: se arma el mecha, y bien jugada pasa por las seis fases', () => {
  const king = pilotable()
  expect([play(king, 'revancha', {}, NOW), play({ ...king, voids: 4 }, 'armarMecha', {}, NOW), play({ ...king, items: {} }, 'armarMecha', {}, NOW)]).toEqual([null, null, null])
  const ready = play(king, 'armarMecha', {}, NOW)!.game
  expect([ready.mecha, ready.abyss.energy, ready.items.ultra, play(ready, 'armarMecha', {}, NOW)]).toEqual([true, 100, 1, null])
  expect(play({ ...ready, area: 15, travels: 1 }, 'viajeTiempo', {}, NOW)!.game.mecha).toBe(true)
  const start = play(ready, 'revancha', {}, NOW, dicer(3))!.game
  expect([waitOf(start, 'calabozo', NOW) > 0, asGame(start).rematch, play(start, 'cazar', {}, NOW), play(start, 'curar', {}, NOW), play(start, 'mecha', { move: 'canon' }, NOW), play(start, 'mecha', { move: 'x' }, NOW)]).toEqual([true, start.rematch, null, null, null, null])
  expect(arrive(start, start.rematch!.until)).toMatchObject({ rematch: null, life: 1 })
  expect(play(start, 'dejarMecha', {}, NOW)!.game).toMatchObject({ rematch: null, life: 1 })
  let wins = 0
  for (let i = 0; i < 60; i++) {
    const dice = dicer(i)
    let g = play(ready, 'revancha', {}, NOW, dice)!.game
    let end = 'sigue'
    let armor = 3
    for (let n = 0; end === 'sigue' && n < 400; n++) {
      const phase = stageOf(g.rematch!.hp)
      const turn = play(g, 'mecha', { move: pilot(g.rematch!) }, NOW, dice)!
      g = turn.game
      end = turn.end
      // hasta el cañón, jugando bien no se pierde nada
      if (g.rematch && phase < 4) { expect(g.rematch.armor).toBe(3); armor = g.rematch.armor }
    }
    expect([armor, end === 'sigue']).toEqual([3, false])
    if (end !== 'gana') { expect([g.life, g.rematch]).toEqual([1, null]); continue }
    wins++
    expect([g.abyss.jumps, g.epic - ready.epic, g.items.caja7, g.done.revancha, g.coins > ready.coins]).toEqual([1, 100, 1, 1, true])
  }
  expect(wins).toBeGreaterThan(45)
})
test('la revancha: cada error gasta blindaje, y la práctica no cuesta ni paga', () => {
  const king = pilotable()
  let g = play(king, 'revancha', { trial: true }, NOW, dicer(1))!.game
  expect([waitOf(g, 'calabozo', NOW), g.rematch!.trial, play({ ...king, done: {} }, 'revancha', { trial: true }, NOW)]).toEqual([0, true, null])
  g = play(g, 'mecha', { move: 'sable' }, NOW)!.game
  g = play(g, 'mecha', { move: 'sable' }, NOW)!.game
  expect(g.rematch!.armor).toBe(1)
  const lost = play(g, 'mecha', { move: 'sable' }, NOW)!
  expect([lost.end, lost.trial, lost.game.life, lost.game.rematch, lost.game.coins]).toEqual(['pierde', true, 300, null, king.coins])
  // el campo se dibuja en las tres primeras fases, y siempre se ve al propio
  for (const hp of [100, 90, 80]) expect(rematchLooks({ ...g.rematch!, hp, me: 4, foe: 2 })!.cells.filter(c => c.mine).length).toBe(1)
  expect(rematchLooks({ ...g.rematch!, hp: 60 })).toBe(null)
})
test('la revancha en el menú', async ($, on) => {
  const w = world(on)
  const s = server(on, w, pilotable())
  await boot($)
  await w.clock.advance(100)
  const bag = await panel($, { ...BAG, surface: 'desktop' } as never)
  await say($, 'retos')
  await bag.press({ key: 'practicar-mecha' })
  await w.clock.advance(100)
  expect(s.game.rematch?.trial).toBe(true)
  expect(!!(await bag.find({ type: 'Text', text: /La revancha \(práctica\)/ }))).toBe(true)
  await bag.press({ key: `mecha-${pilot(s.game.rematch!)}` })
  await w.clock.advance(100)
  expect([s.game.rematch?.turn, s.game.rematch?.armor]).toEqual([2, 3])
  await bag.press({ key: 'dejar-mecha' })
  await w.clock.advance(100)
  expect(s.game.rematch).toBe(null)
  await bag.press({ key: 'armar-mecha' })
  await w.clock.advance(100)
  expect(s.game.mecha).toBe(true)
  await bag.unmount()
})
