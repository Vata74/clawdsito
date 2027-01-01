import { scenerySvg, sceneryOf } from './scenery.ts'
import { BACKS, BADGES, DANCES as NUMBERS, isBack, isDance, ownsBadge, pinRoom } from './flair.ts'
import { FEAST_SHOP, feastOf, partyNow } from './feasts.ts'
import { canFlirt, canRide, fairOf, foeDue, type Luck } from './fairground.ts'
import { BAT, BLESSINGS, BROOM, BUNNY, CHORES_OF, FOE_PAY, foeAt, FOES, FROM_SIDE, GHOST, isFair, LOVE, ORBS, QUESTS, questReady, REEL, REPLIES, ROUND_EGGS, SIDES, tameChance, taskAt, tasksOf, tasksReady, UP_PRICE, type UpId, upKey, UPS, YOLKS } from './fairs.ts'
import { canSip, inCocos, MEGA_BOX, type Sun, summerOf } from './beach.ts'
import { BEACH, type Color, COLORS, GOAL_NAMES, TURTLE, isSummer, PERKS, SIP_NAMES, type SipId, sipKey, SIPS, sunAt, SUNS, sunsOf, sunsReady, SURF, SURFBOARDS, teamDue, TEAM_PRIZE, teamOf, type Trick, trickChance, STUNTS, turtleReady, wavePay } from './summer.ts'
import { isOddity, ODDITIES } from './odd.ts'
import { BOON, buyFeast, feastPrice, PROVOKE, WORLD, type Boon, type Provoked } from './game.ts'
import type { Hook, Register, RenderElement, Timer } from 'claude-code'

import { ABYSS, CANDY, isAbyssal, leastIn, dungeonOf, mostIn } from './dragons.ts'
import { bonusEvery, canGive, DEEP, depthOf, type Gift, GIFTS, isUnsealed, JUMP, needsOf, VOID_WORTH, VOIDS } from './abyss.ts'
import { answersOf, type BoardMove, catWay, dogWay, isSolo, movesOf, PET_RULES, petPhase, RIDDLES, RULES as SOLO_RULES, SOLO, STEPS } from './boards.ts'
import { boardSvg, boardText, goalOfBoard } from './boardart.ts'
import { pursue, BALL_STEP, flight, type Throw, type Spot } from './ball.ts'
import { FOOD_NAMES, type FoodId, FOODS } from './kitchen.ts'
import { ALL_BOXES, type BoxId } from './world.ts'
import { canCook } from './game.ts'
import { type Act as MechaAct, ACT_NAMES, actsOf, ARROWS, DUEL, MECHA, REMATCH_PAY, STAGES, stageOf, winChance } from './rematch.ts'
import { cellsSvg, rematchLooks, rematchText } from './boardart.ts'
import { mechaNeeds } from './deep.ts'
import { type Feat, FEATS, lastChance, PHASES, phaseOf, SUMMIT } from './summit.ts'
import { abyssReady, summitNeeds } from './game.ts'
import { bossChance, type Called, crowdOf, EVENT, EVENTS, isCalled, isEvent, isMeet, meetChance, phraseOf, saidRight } from './events.ts'
import { FORGE, HANDS, type HandId, HAND, judge, pokerText, RARITIES, looseBy, rarityOf, ROUND, type Won } from './cards.ts'
import { type Auto, canAuto, FLASKED } from './hands.ts'
import { naipe } from './naipes.ts'
import { canCookSpace, leftToAscend, PRESS, WAVES_AREA } from './deep.ts'
import { BOARD, canStep, dragonLife, extraOf, farFrom, type Fitting, fireHit, fitted, fodder, GALAXY, GOLD_SHOP, type GoldId, isPlanet, MODS, nearTop, type Place, pointsTop, type Polish, polishCost, quantumAt, type Recipe, RECIPE_NAMES, RECIPES, RIG, RIG_PARTS, rigAt, shipChance, slotsOf, type Space, type Step as SpaceStep, type Stuff, tookToday, WIDE, WORLDS, worldAt } from './galaxy.ts'
import { nextSpace, soloSpace, spaceHere, spaceReady } from './game.ts'
import { beast, type Blow, BLOWS, canForge, ETERNAL, ETERNAL_WINS, eternalBoost, eternalHit, eternalLife, eternalOf, forgeCost, forgeOdds, MILESTONE, openCost, setTier, tierOfStep } from './eternity.ts'
import { ALCHEMY, BANK, bankBoost, bankGoal, bankTop, type Brew, BREW_NAMES, BREW_TIERS, type BrewCost, BREWS, brewOn, COOL_SHOP, coolBoost, flasksFor, HARD, lastWave, monthOf, SUPREME, type Supreme, TRAVEL_GIFTS, type TravelGift, ULTRA, type UltraMove, WAVES, WAYS, WED } from './extras.ts'
import { LOTTERY, roundEnds, ticketsOf } from './lottery.ts'
import { barterAt, feastRelic, hasRelic, newParts, partKey, partsOf, RELIC_NAMES, type RelicId, RELICS } from './relics.ts'
import { brewTime, canBrew, canRenew, ownGift } from './deep.ts'
import { barterLeft, canSkip } from './game.ts'
import { type Artifact, ARTIFACT_NAMES, ARTIFACTS, cardBoost, cardName, CARDS_ALL, cardsOf, EXTRAS, type Found as Finds, PIECES, SETS } from './finds.ts'
import { ASCEND, befriendChance, canFuse, fuseBonus, fuseChance, infoOf, isFull, isSpecial, MARKS, type PetKind, PETS, type Pet as Critter, roomOf, scoreOf, type Skill, SKILL_NAMES, skillChance, SKILLS, SPECIALS, TRIPS, tripMs, type Way } from './pets.ts'
import { GOALS, goalOf, goalsMet, GUILD, guildLevel, weekEnds, weekOf, RING_SHOP, SIGIL_TOP, TASK, TASKS as ERRANDS, type Task, deedOf } from './guild.ts'
import { BREED, epicChance, EPICNESS, HORSE, HORSES, horseText } from './horse.ts'
import { BACK_QUEST, BACK_SHOP, buysOf, careerOfWeek, dayOf as dayNo, WISH, WISHES, wishing } from './turns.ts'
import { buyCool, buySmol, canAscendPet, cashBack, comebackGift, foeOfDay, hasKey, horseTop, smolWorth, supremeScore } from './game.ts'
import { CAREER_MOST, CAREER_NAMES, CAREER_TOP, careerOf, CAREERS, nextMark, PAST, pastTop, pastValue, perkOf } from './careers.ts'
import { CUP_KINDS, CUP_PAY, cupAt, CUPS, CUPS_ALL, cupsReady, cupsWon, ownsTitle, stepsDone, titleText } from './cups.ts'
import { type Bet, BETS, betSizes, cardText, GIANT, giantSides, handOf, WHEEL } from './bets.ts'
import {
  nextStreak, questDone, questPay, treePrize,
  asGame, attackOf, canCraft, clockText, dailyOf, dealsOf, defenseOf, candyReady, duoReady, enchantCost, fromFirst, has, isGift, JOB_NAMES, JOBS, JUICE, keyOf, listItems, maxLife, needOf, newGame,
  buyRing, buyTickets, canHard, canTop, reachOf, TOP, offerOf, TRAVEL_AREA, travelDrops, travelXp, buyEpic, EPIC_SHOP, saleOf, trainPrice, num, partyReady, pieceOf, POTION, profileOf, SEED, tierOf, tripRange, waitOf, weeklyOf, worthOf,
} from './game.ts'
import type { Game, GiftKind, Job, Wait } from './game.ts'
import { gearArea, type Unlock, unlocksOf } from './unlocks.ts'
import { AREAS, areaOf, BOOSTS, BOX_LOOT, BOXES, countOf, ENCHANTS, GEAR, KINDS, MOVES, nameOfItem, PARTS, priceOf } from './world.ts'
import type { Item, Move, Slot } from './world.ts'
import { DUO_FOE, DUO_IDLE, GAME_HEADS, GAME_SPRITES, ICONS, PICTURED, RIVAL_HEADS } from './game-sprites.ts'
import { HEADS } from './hats.ts'
import { WARDROBE as HATS } from './wardrobe.ts'
import { TUMBLES, tumbled, type Turned } from './tumble.ts'
import type { Hat } from './wardrobe.ts'
import { dyeCost, HAT_LIST, isColor, isHat, mixed, ownsHat, progressOf, shadeOf, SKIN, SWATCHES } from './looks.ts'
import { addTale, asTales, dayLabel, hourOf, TALES } from './diary.ts'
import type { Bit, Tale } from './diary.ts'
import { play } from './play.ts'
import type { Done } from './play.ts'
import { BUILD } from './version.ts'
import { TRACKS } from './toy-tracks.ts'
import { ANY_TOY, FIRST_TOY, ownsToy, toyOf, TOYS, toySvg } from './toys.ts'
import { BOSS, CANDY_KEY, CANDY_PRIZE, calendarReady, choreAt, CHORES, choresOf, choresReady, daysLeft, JOIN, PRESENTS, seasonOf, starOf, TASKS, taskDone, TREE, treeArt, treeOf, XMAS_SHOP, xmasOf } from './xmas.ts'
import type { Found } from './xmas.ts'
import { agoText, asCrew, CREW_URL, ranking, seenIn, type Seen, type TableName, tableOf, TABLES } from './crew.ts'
import type { Crew, PartyView } from './crew.ts'
import { hasMoment, type Look, moment } from './clock.tsx'
import { type Film, pair } from './mixer.tsx'
import { ROLL } from './roll.tsx'
import { SPIN } from './wheel.tsx'
import { duelHit, giftCap, WEAPONS } from './duel.ts'
import type { Weapon } from './duel.ts'
import { DUO, DUO_MOVES } from './duo.ts'
import { PARTY } from './dragons.ts'
import type { DuoMove, Role } from './duo.ts'
import { parseSong, READ_SONG, songLine } from './music.ts'
import type { Song } from './music.ts'
import { CLIPS, SPRITES } from './sprites.ts'
import { mergeSaved } from './storage.ts'
import type { DayTokens, Pet, Saved, Journal } from './storage.ts'
import { terminalRows } from './layout.ts'

/**
 * clawdsito: Clawd strolling along the band above the prompt, drawn from the official
 * clawd-quest sprites and played by the app's own clips, scheduled the way clawd-quest does.
 * Where the terminal shows pictures (Ghostty, kitty, iTerm2) Clawd is an Image, pixel for
 * pixel; elsewhere it is the block rendering below. A Client over the band takes clicks.
 *
 * Each animation is decoded once onto a shared canvas anchored at Clawd's feet, then resampled
 * for the terminal into quarter-block sub-pixels (two by two per cell, the way the Claude Code
 * logo is drawn) at any size: `size` is how many columns Clawd's body spans. The band is one
 * Raster in its own lane; Clawd wanders across it, mirrored when walking left, and the
 * frames are repainted in place with $.ui.blit. Commands use /clawdsito or the free /pet alias.
 */

type Mood = 'think' | 'search' | 'edit' | 'shell' | 'agent' | 'work' | 'idle' | 'sleep' | 'alarm' | 'ask' | 'watch' | 'crowded'
type Dollar = Parameters<Hook<'turn.complete'>>[0]

const SLEEP_AFTER_MS = 3 * 60_000
const TICK_MS = 83
const RASTER_KEY = 'clawdsito'
// the picture's key carries its size: a keyed Image keeps the box it was mounted with, so a new
// size has to be a new Image (a blit only swaps the source inside the old box)
const picKey = (size: number) => `${RASTER_KEY}-${size}`
const SIZE_MIN = 4
const SIZE_MAX = 40
const SIZE_DEFAULT = 9
const HOLD_MS = 20_000 // a taller band stays this long after a turn before it shrinks back
const SLEEP_FRAME_MS = 250 // asleep, Clawd breathes at 4 fps
const DEEP_SLEEP_MS = 10 * 60_000 // after this long with nothing happening, Clawd holds still
const SAVE_EVERY_MS = 60_000
const NIGHT_SLEEP_AFTER_MS = 45_000 // late at night Clawd nods off much sooner
const NIGHT_CHECK_MS = 15 * 60_000
const TIRED_MS = 3 * 60_000 // and past this Clawd starts to flag
const ASK_MS = 60_000 // how long Clawd keeps waving for an answer nobody gave
const CROWDED = 90 // context window percent where Clawd gets nervous (token-weather's "Compact soon")
const DESKTOP_CELL_PX = 8 // a desktop cell is about this wide, to size Clawd's picture in cells
const DESKTOP_COLUMN = 8.4 // and this is what one takes on screen, for what moves by the pixel
const DESKTOP_RANGE = 40 // in the terminal Clawd strolls this many cells past its caption, no further
const LANE_RANGE = 110 // and this many on the desktop, where the lane takes all the free room
// --- the canvas every frame is placed on: Clawd's 24x16 body with its feet at (AX, AY) ---
const CW = 48
const CH = 40
const AX = 20
const AY = 40
const BODY_LEFT = AX - 12

// `same[i]`: the first frame of the run of identical frames frame i belongs to (41% repeat)
// `w`: how wide its canvas is, CW but for a hunt with the spouse
type Anim = { name: string; w: number; fps: number; colors: number[]; dark: Set<number>; frames: Uint8Array[]; same: number[] }
const decoded: Record<string, Anim> = {}

/** Base frame plus deltas to full frames on the shared canvas; 255 is transparent. */
function anim(name: string): Anim {
  return dressed(name, hatOn(), colorOn())
}
/** The friend of the last duel, as they look: their colour and hat go on the rival. */
let foeLook: { hat: string; color: string } | null = null
/** And the spouse who goes on the hunt. */
let mateLook: { hat: string; color: string } | null = null
const isDuet = (name: string) => name.startsWith('Duet_')
const foeOf = (name: string) => (isDuet(name) ? mateLook : RIVAL_HEADS[name] ? foeLook : null)
const foeKey = (name: string) => { const foe = foeOf(name); return foe ? `|${foe.hat}${foe.color}` : '' }
const RIVAL_TONES: Record<string, 'skin' | 'shade'> = { '#699acb': 'skin', '#4a76a3': 'shade' }
function dressed(name: string, hat: string | undefined, color: string): Anim {
  const foe = foeOf(name)
  const key = `${name}|${hat ?? ''}${color}${foeKey(name)}`
  const hit = decoded[key]
  if (hit) return hit
  if (isDuet(name)) return (decoded[key] = duet(name, { hat: hat ?? '', color }, foe ?? { hat: '', color: '' }))
  const t = (GAME_SPRITES[name] ?? SPRITES[name])!
  const a = t.a0[2]! > 0 ? t.a0 : [0, 0, t.w, t.h]
  const ox = Math.round(AX - (a[0]! + a[2]! / 2))
  const oy = AY - (a[1]! + a[3]!)
  const raw = Uint8Array.from([...t.base].map(c => (c === '.' ? 255 : parseInt(c, 36))))
  const place = (src: Uint8Array) => {
    const out = new Uint8Array(CW * CH).fill(255)
    for (let i = 0; i < src.length; i++) {
      if (src[i] === 255) continue
      const x = (i % t.w) + ox
      const y = Math.floor(i / t.w) + oy
      if (x >= 0 && x < CW && y >= 0 && y < CH) out[y * CW + x] = src[i]!
    }
    return out
  }
  const frames = [place(raw)]
  const same = [0]
  for (const d of t.deltas) {
    same.push(d ? frames.length : same[same.length - 1]!)
    if (d)
      for (const tok of d.split(',')) {
        // "1a2" paints one pixel, "1a2*9" nine in a row
        const [one, run] = tok.split('*') as [string, string?]
        const k = one.length - 1
        const at = parseInt(one.slice(0, k), 36)
        raw.fill(one[k] === '.' ? 255 : parseInt(one[k]!, 36), at, at + (run ? parseInt(run, 36) : 1))
      }
    frames.push(place(raw))
  }
  const theirs = foe && (foe.color || SKIN)
  const colors = t.palette.map(c => parseInt((theirs && RIVAL_TONES[c] ? (RIVAL_TONES[c] === 'skin' ? theirs : shadeOf(theirs)) : color && SKIN_TONES[c] ? (SKIN_TONES[c] === 'skin' ? color : shadeOf(color)) : c).slice(1), 16))
  const dark = new Set(colors.map((c, i) => (((c >> 16) & 255) + ((c >> 8) & 255) + (c & 255) < 120 ? i : -1)).filter(i => i >= 0))
  if (hat) wear(frames, colors, HATS[hat]!, GAME_HEADS[name] ?? HEADS[name] ?? [], TUMBLES[name])
  if (foe && HATS[foe.hat]) wear(frames, colors, HATS[foe.hat]!, RIVAL_HEADS[name]!)
  if ((hat && HATS[hat]!.more) || (foe && HATS[foe.hat]?.more)) same.forEach((_, i) => { same[i] = i }) // a hat that moves leaves no two frames alike
  const made = { name, w: CW, fps: t.fps, colors, dark, frames, same }
  decoded[key] = made
  return made
}

const DUET_W = 80
const DUET_HOLD = 6 // still frames at the end
const HEART = ['.r.r.', 'rprrr', 'rrrrr', '.rrr.', '..r..']
/**
 * A hunt with the spouse: `Duet_<foe>_<what Clawd does at the end>`. One at each side of the monster, so its canvas
 * is wider; it is put together here from the layers of tools/gen_game.mjs, each one in its own look.
 */
function duet(name: string, own: Garb, mate: Garb): Anim {
  const [, foe, ...rest] = name.split('_') as [string, string, ...string[]]
  const last = rest.join('_')
  const lost = last === 'Dizzy'
  const end = lost ? 'lose' : 'win'
  const beast = dressed(`Foe_${foe}`, undefined, '')
  const [me, they] = [dressed(`Duo_me_${end}`, own.hat || undefined, own.color), dressed(`Duo_mate_${end}`, mate.hat || undefined, mate.color)]
  const cheer = lost ? 'Dizzy' : 'JumpingHappy'
  const [mine, theirs] = [dressed(last, own.hat || undefined, own.color), dressed(cheer, mate.hat || undefined, mate.color)]
  const colors: number[] = [0xfaf7e5, 0xe8557a, 0xffd0d8] // the blow's flash, and the hearts
  const base = new Map([beast, me, they, mine, theirs].map(a => { const at = colors.length; colors.push(...a.colors); return [a, at] as const }))
  const beats = DUO_FOE[end]
  const late = lost ? 2 : 4 // the spouse, a moment after
  const ending = Math.max(mine.frames.length, theirs.frames.length + late)
  const frames = Array.from({ length: beats.length + ending + DUET_HOLD }, (_, t) => {
    const out = new Uint8Array(DUET_W * CH).fill(255)
    const put = (a: Anim, n: number, at: (x: number) => number, dy = 0, flash = false) => a.frames[Math.max(0, Math.min(a.frames.length - 1, n))]!.forEach((v, i) => {
      if (v === 255) return
      const x = at(i % CW)
      const y = Math.floor(i / CW) + dy
      if (x >= 0 && x < DUET_W && y >= 0 && y < CH) out[y * DUET_W + x] = flash ? 0 : base.get(a)! + v
    })
    const since = Math.min(t - beats.length, ending - 1)
    const n = lost && since > 0 ? since - (since % 2) : since // dizzy, half the frames are enough, and it weighs half
    const [dx, dy, state] = beats[t] ?? [0, -[0, 1, 2, 2, 1, 0][Math.max(0, n) % 6]!, 0]
    if (n < 0 || lost) put(beast, state > 1 ? DUO_IDLE + state - 2 : (n < 0 ? t : beats.length + n) % DUO_IDLE, x => x + 16 + dx, dy, state === 1)
    if (n < 0) { put(they, t, x => DUET_W - x); put(me, t, x => x); return out }
    put(theirs, n - late, x => DUET_W - x)
    put(mine, n, x => x)
    if (!lost) for (const [from, left] of [[2, 35], [8, 42]] as const) {
      const up = n - from
      if (up >= 0 && up < 13) HEART.forEach((line, j) => [...line].forEach((c, i) => { if (c !== '.') out[(20 - up + j) * DUET_W + left + i + Math.round(Math.sin(up / 2))] = c === 'r' ? 1 : 2 }))
    }
    return out
  })
  const dark = new Set([...base].flatMap(([a, at]) => [...a.dark].map(i => at + i)))
  const same: number[] = []
  frames.forEach((f, i) => same.push(i && f.every((v, k) => v === frames[i - 1]![k]) ? same[i - 1]! : i))
  return { name, w: DUET_W, fps: 12, colors, dark, frames, same }
}

// --- hats: art and head positions from tools/gen_hats.py, which also draws frames-hat/ ---
const SKIN_TONES: Record<string, 'skin' | 'shade'> = { [SKIN]: 'skin', '#d87656': 'skin', '#be684d': 'shade', '#bf694d': 'shade' }
const worn = () => game.hat ?? pet.hat // the pet's own is from before the game kept it
/** What is being tried on in the menu shows on Clawd at once, before it is paid for. */
let draft = ''
let trying = ''
const hatOn = () => (HATS[trying || worn() || ''] ? trying || worn() : undefined)
const colorOn = () => (isColor(draft) ? (draft === SKIN ? '' : draft) : game.color)
/** Clawd's colour for its name and its captions. */
const tint = () => colorOn() || SKIN
/** Three thin lines, in Clawd's colour. */
const menuIcon = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12">${[2, 5.5, 9].map(y => `<rect x="1" y="${y}" width="10" height="1" rx=".5" fill="${tint()}"/>`).join('')}</svg>`

/** Puts the hat on every frame where Clawd's head was found; its colours join the palette. */
function wear(frames: Uint8Array[], colors: number[], hat: Hat, heads: ([number, number] | null)[], turns: (typeof TUMBLES)[string] = {}) {
  const keys = Object.keys(hat.colors)
  const base = colors.length
  for (const k of keys) colors.push(parseInt(hat.colors[k]!.slice(1), 16))
  const w = hat.art[0]!.length
  frames.forEach((f, n) => {
    const at = turns[n] ?? heads[n]
    if (!at) return
    const left = Math.floor((at[0] - w) / 2)
    const top = hat.over ? at[1] - hat.art.length + (hat.drop ?? 0) : at[1]
    const art = hat.more ? [hat.art, ...hat.more][Math.floor(n / 2) % (hat.more.length + 1)]! : hat.art
    if (at.length === 3) {
      frames[n] = tumbled(f, CW, CH, hat, art, at as Turned, letter => base + keys.indexOf(letter))
      return
    }
    art.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const c = row[i]!
        if (c === '.') continue
        const x = left + i
        const y = top + j
        if (x < 0 || x >= CW || y < 0 || y >= CH) continue
        // a hat on top stays behind what is already there (a raised arm, a lightbulb); a headband is worn over the head
        if (f[y * CW + x] === 255 || !hat.over) f[y * CW + x] = base + keys.indexOf(c)
      }
    })
  })
}

const portraits: Record<string, string> = {}
/** Clawd standing, with that hat and colour, for the menu; a hat that moves plays on its own. */
function portrait(hat: string, color: string): string {
  const key = `${hat}${color}`
  if (portraits[key]) return portraits[key]!
  const bare = dressed('Swaying', undefined, color)
  const art = HATS[hat]
  const moves = (art?.more?.length ?? 0) + 1
  const colors = [...bare.colors]
  const frames = Array.from({ length: 2 * moves }, () => bare.frames[0]!.slice())
  if (art) wear(frames, colors, art, frames.map(() => HEADS.Swaying![0]!))
  const groups = Array.from({ length: moves }, (_, i) => {
    let body = ''
    frames[2 * i]!.forEach((v, at) => { if (v !== 255) body += `<path fill="#${colors[v]!.toString(16).padStart(6, '0')}" d="M${at % CW} ${Math.floor(at / CW)}h1v1h-1z"/>` })
    const values = Array.from({ length: moves }, (_, j) => (j === i ? 'visible' : 'hidden')).join(';')
    return moves > 1 ? `<g visibility="${i ? 'hidden' : 'visible'}"><animate attributeName="visibility" values="${values}" dur="${moves * 130}ms" calcMode="discrete" repeatCount="indefinite"/>${body}</g>` : body
  }).join('')
  return (portraits[key] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="5 11 30 30" shape-rendering="crispEdges">${groups}</svg>`)
}

/** That drawing with its landscape behind. */
function backed(source: string, back: string): string {
  const box = /viewBox="([\d.-]+) ([\d.-]+) ([\d.-]+) ([\d.-]+)"[^>]*>/.exec(source)
  if (!isBack(back) || !box) return source
  const [x, y, w, h] = box.slice(1, 5).map(Number) as [number, number, number, number]
  const at = box.index + box[0].length
  return `${source.slice(0, at)}<g transform="translate(${x} ${y})">${scenerySvg(back, w, h)}</g>${source.slice(at)}`
}

// --- terminal sub-pixels: a cell is 2x2 of them, each half a column wide and half a row tall ---
type Sub = { anim: Anim; size: number; w: number; rows: number; margin: number; top: number; frames: Uint8Array[] }
const subs: Record<string, Sub> = {}

/**
 * The animation resampled so Clawd's body spans `size` columns: area-weighted, eyes kept when
 * they cover a third of a sub-pixel, transparent when half of it is empty. The grid is aligned
 * so the body's left edge and the feet fall on cell boundaries.
 */
function sub(name: string, size: number): Sub {
  const key = `${name}|${hatOn() ?? ''}${colorOn()}${foeKey(name)}@${size}`
  const hit = subs[key]
  if (hit) return hit
  const a = anim(name)
  const sx = 12 / size // canvas pixels per sub-pixel across (24 px over 2*size sub-pixels)
  const sy = sx * 2 // a sub-pixel is twice as tall as it is wide
  const margin = Math.ceil(BODY_LEFT / (2 * sx)) // whole cells left of the body
  const left0 = BODY_LEFT - margin * 2 * sx
  const w = Math.ceil((a.w - left0) / sx / 2) * 2
  const height = Math.ceil(AY / sy / 2) * 2
  const area = sx * sy
  const frames = a.frames.map(f => {
    const out = new Uint8Array(w * height).fill(255)
    for (let j = 0; j < height; j++) {
      const y0 = AY - (height - j) * sy
      const y1 = y0 + sy
      for (let i = 0; i < w; i++) {
        const x0 = left0 + i * sx
        const x1 = x0 + sx
        const cover = new Map<number, number>()
        for (let y = Math.max(0, Math.floor(y0)); y < Math.min(CH, Math.ceil(y1)); y++) {
          const dy = Math.min(y + 1, y1) - Math.max(y, y0)
          for (let x = Math.max(0, Math.floor(x0)); x < Math.min(a.w, Math.ceil(x1)); x++) {
            const part = (Math.min(x + 1, x1) - Math.max(x, x0)) * dy
            if (part <= 0) continue
            const v = f[y * a.w + x]!
            cover.set(v, (cover.get(v) ?? 0) + part)
          }
        }
        let empty = area
        let darkest = -1
        let darkArea = 0
        let best = -1
        let bestArea = 0
        for (const [v, part] of cover) {
          if (v === 255) continue
          empty -= part
          if (a.dark.has(v)) {
            darkArea += part
            if (darkest < 0 || part > (cover.get(darkest) ?? 0)) darkest = v
          } else if (part > bestArea) {
            best = v
            bestArea = part
          }
        }
        if (darkArea >= area / 3) out[j * w + i] = darkest
        else if (empty < area / 2 && best >= 0) out[j * w + i] = best
      }
    }
    keepEyes(a, f, out, w, height, left0, sx, sy)
    tuckEyes(a, out, w, height)
    return out
  })
  let top = height
  for (const f of frames) for (let i = 0; i < f.length && i < top * w; i++) if (f[i] !== 255) top = Math.floor(i / w)
  const made = { anim: a, size, w, rows: height / 2, margin, top: Math.floor(top / 2), frames }
  subs[key] = made
  return made
}

/**
 * Every eye survives the shrink: each cluster of dark canvas pixels that ended up with no dark
 * sub-pixel gets one, at its centre, as long as that spot is on Clawd's body.
 */
function keepEyes(a: Anim, f: Uint8Array, out: Uint8Array, w: number, height: number, left0: number, sx: number, sy: number) {
  const top0 = AY - height * sy
  const subAt = (px: number, py: number) => {
    const i = Math.floor((px + 0.5 - left0) / sx)
    const j = Math.floor((py + 0.5 - top0) / sy)
    return i >= 0 && i < w && j >= 0 && j < height ? j * w + i : -1
  }
  const seen = new Uint8Array(a.w * CH)
  for (let start = 0; start < f.length; start++) {
    if (seen[start] || !a.dark.has(f[start]!)) continue
    const stack = [start]
    const cluster: number[] = []
    seen[start] = 1
    while (stack.length) {
      const p = stack.pop()!
      cluster.push(p)
      const px = p % a.w
      const py = Math.floor(p / a.w)
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = px + dx!
        const ny = py + dy!
        if (nx < 0 || nx >= a.w || ny < 0 || ny >= CH) continue
        const n = ny * a.w + nx
        if (!seen[n] && a.dark.has(f[n]!)) {
          seen[n] = 1
          stack.push(n)
        }
      }
    }
    if (cluster.length > 12) continue // a big dark shape (a prop), not an eye
    if (cluster.some(p => {
      const k = subAt(p % a.w, Math.floor(p / a.w))
      return k >= 0 && a.dark.has(out[k]!)
    })) continue
    const cx = cluster.reduce((t, p) => t + (p % a.w), 0) / cluster.length
    const cy = cluster.reduce((t, p) => t + Math.floor(p / a.w), 0) / cluster.length
    // the centre if it is on the body, else the cluster's spot nearest the centre that is
    const spots = cluster
      .map(p => ({ k: subAt(p % a.w, Math.floor(p / a.w)), d: Math.hypot((p % a.w) - cx, Math.floor(p / a.w) - cy) }))
      .concat([{ k: subAt(Math.round(cx), Math.round(cy)), d: -1 }])
      .filter(c => c.k >= 0 && out[c.k] !== 255)
      .sort((p, q) => p.d - q.d)
    // none on the body: the body sub-pixel beside the centre, toward the inside of the head
    const c = subAt(Math.round(cx), Math.round(cy))
    const near = spots[0]?.k ?? [c - 1, c + 1, c + w, c - w].find(k => c >= 0 && k >= 0 && k < out.length && out[k] !== 255 && !a.dark.has(out[k]!))
    if (near !== undefined) out[near] = f[cluster[0]!]!
  }
}

/**
 * An eye on the top edge of the head reads as a notch on a dark terminal: move it one row down
 * into the body, the spot it leaves taking the colour of the body under it.
 */
function tuckEyes(a: Anim, out: Uint8Array, w: number, height: number) {
  for (let j = 0; j < height - 1; j++)
    for (let i = 0; i < w; i++) {
      const k = j * w + i
      if (out[k] === 255 || !a.dark.has(out[k]!)) continue
      const above = j > 0 ? out[k - w] : 255
      const below = out[k + w]
      if (above !== 255 || below === 255 || a.dark.has(below!)) continue
      out[k + w] = out[k]!
      out[k] = below!
    }
}

const DEFAULT = 0x01000000
const SPACE = 0x20
// quadrant glyphs by bits: upper-left 1, upper-right 2, lower-left 4, lower-right 8
const QUAD = [0x20, 0x2598, 0x259d, 0x2580, 0x2596, 0x258c, 0x259e, 0x259b, 0x2597, 0x259a, 0x2590, 0x259c, 0x2584, 0x2599, 0x259f, 0x2588]

/**
 * The band: `cols` wide, Clawd's body starting at column `x`, mirrored when facing left.
 * A cell takes its main colour as foreground over the quadrants it fills; an eye or a second
 * colour fills the rest as background when the cell has no empty quadrant.
 */
function scene(s: Sub, f: number, cols: number, rows: number, x: number, flip: boolean, lift = 0): string {
  const frame = s.frames[f] ?? s.frames[0]! // the clip may have just changed for a shorter one
  const out = new Uint32Array(cols * rows * 3)
  for (let i = 0; i < cols * rows; i++) out.set([SPACE, DEFAULT, DEFAULT], i * 3)
  const firstRow = s.rows - rows
  // mirrored about the body's centre, so the body keeps its cells
  const mirror = s.margin * 4 + 2 * s.size - 1
  const at = (sxp: number, syp: number): number => {
    if (syp < 0 || syp >= 2 * s.rows) return 255
    const xx = flip ? mirror - sxp : sxp
    return xx < 0 || xx >= s.w ? 255 : frame[syp * s.w + xx]!
  }
  const left = x - s.margin
  for (let r = 0; r < rows; r++) {
    const sr = (firstRow + r) * 2 + lift
    for (let c = 0; c < s.w / 2; c++) {
      const col = left + c
      if (col < 0 || col >= cols) continue
      const q = [at(2 * c, sr), at(2 * c + 1, sr), at(2 * c, sr + 1), at(2 * c + 1, sr + 1)]
      if (q.every(v => v === 255)) continue
      const count = new Map<number, number>()
      let holes = 0
      let eye = -1
      for (const v of q) {
        if (v === 255) holes++
        else if (s.anim.dark.has(v)) eye = v
        else count.set(v, (count.get(v) ?? 0) + 1)
      }
      const ranked = [...count.entries()].sort((p, k) => k[1] - p[1])
      const i = (r * cols + col) * 3
      if (ranked.length === 0) {
        out.set([0x2588, s.anim.colors[eye]!, DEFAULT], i)
        continue
      }
      const fg = ranked[0]![0]
      let bits = 0
      q.forEach((v, n) => {
        if (v !== 255 && !s.anim.dark.has(v)) bits |= 1 << n
      })
      let bg = DEFAULT
      if (eye >= 0) {
        // two colours to a cell: the eye wins over a hole, which takes the body's colour
        bits = 0
        q.forEach((v, n) => {
          if (v !== eye) bits |= 1 << n
        })
        out.set([QUAD[bits]!, s.anim.colors[fg]!, s.anim.colors[eye]!], i)
        continue
      }
      else if (holes === 0 && ranked.length > 1) {
        bits = 0
        q.forEach((v, n) => {
          if (v === fg) bits |= 1 << n
        })
        bg = s.anim.colors[ranked[1]![0]]!
      }
      out.set([QUAD[bits]!, s.anim.colors[fg]!, bg], i)
    }
  }
  return (new Uint8Array(out.buffer) as unknown as { toBase64: () => string }).toBase64()
}

// --- pixel for pixel: Clawd as a picture, where the terminal shows images (Ghostty, kitty, …) ---
/**
 * One frame as a picture: frames/<sprite>/<n>[m].png, made ahead from the same art (the canvas's
 * bottom PIC_PX rows, each pixel 4x4, `m` mirrored). The terminal reads the file itself, so a
 * frame costs a path, not its pixels. A picture blanks every cell of its box, clear pixels too,
 * so the box must stay inside the band and off the caption: `2 * size` columns by picRows.
 */
const PIC_PX = 32
// rounded up: a box shorter than the picture's shape scales it to fill and clips its bottom (the feet at small sizes)
const picRows = (size: number) => Math.max(1, Math.ceil((PIC_PX * size) / 48))
const picLeft = (size: number) => -Math.round((BODY_LEFT * size) / 24)

function picture(root: string, sp: string, f: number, size: number, flip: boolean) {
  return {
    source: { file: `${root}/${hatOn() ? `frames-hat/${hatOn()}` : 'frames'}/${sp}/${f}${flip ? 'm' : ''}.png`, format: 'png' as const },
    columns: 2 * size,
    rows: picRows(size),
    left: picLeft(size),
  }
}

// --- desktop: one SVG per animation ---
const PX = 2
// the rows each SVG shows: everything above Clawd's feet (row 39 is the frame's last), tall enough
// for its highest reach (a raised arm at row 8, a hat in mid-jump at row 3). With the feet on the
// frame's bottom edge, the frame centred on the lane puts them on the card's bottom border.
const SVG_ROWS = 48
// FEET_LIFT empty rows under the feet (none: the feet stand on the lane's bottom, inside the card)
const FEET_LIFT = 0
const svgTop = () => CH + FEET_LIFT - SVG_ROWS
// on the desktop: Clawd drawn 1.3x, centred on a lane only as tall as it was (LANE_PX), so the band
// keeps its height; the frame's empty sky and floor reach into the band's own padding
const DESKTOP_SCALE = 1.1
// beside hud-pane's two rows the card is three rows tall; Clawd is drawn a little larger than beside one row
const DESKTOP_HUD_SCALE = 1.3
const LANE_PX = 34
const LANE_SPACER = `<svg xmlns="http://www.w3.org/2000/svg" width="1" height="${LANE_PX}"/>`
const svgCache: Record<string, string> = {}

/** One clip as an SVG that plays itself: its frames `start..end`, mirrored when `flip`. */
function svgOf(name: string, flip: boolean, step: number, c = clipOf(name), a = anim(c.sp)): string {
  const all = a.frames.slice(c.start, c.end + 1).filter((_, i) => i % step === 0)
  const n = all.length
  const dur = Math.round((n * step * 1000) / c.fps)
  const repeat = c.loop ? 'indefinite' : '1'
  // a frame held for a while is drawn once: `from` is the first of its run
  const shots = all.map((frame, from) => ({ frame, from })).filter(({ frame, from }) => !from || frame.some((v, k) => v !== all[from - 1]![k]))
  const groups = shots
    .map(({ frame, from }, i) => {
      const lines: Record<number, string> = {}
      for (let y = 0; y < CH; y++) for (let x = 0, end = 0; x < CW; x = end) {
        const v = frame[y * CW + x]!
        while (end < CW && frame[y * CW + end] === v) end++
        if (v !== 255) lines[v] = `${lines[v] ?? ''}M${x} ${y}h${end - x}`
      }
      const body = Object.entries(lines).map(([v, d]) => `<path stroke="#${a.colors[+v]!.toString(16).padStart(6, '0')}" d="${d}"/>`).join('')
      // each says only when it shows
      const [start, until] = [from, shots[i + 1]?.from ?? n].map(k => +(k / n).toFixed(5))
      const last = i === shots.length - 1
      const [values, times] = i === 0 ? ['visible;hidden', `0;${until}`] : last ? ['hidden;visible', `0;${start}`] : ['hidden;visible;hidden', `0;${start};${until}`]
      // a clip played once holds its last frame; the others must hold too, or the first one shows again over it
      const held = c.loop ? '' : ' fill="freeze"'
      const flipper = shots.length > 1 ? `<animate attributeName="visibility" values="${values}" keyTimes="${times}" dur="${dur}ms" calcMode="discrete" repeatCount="${repeat}"${held}/>` : ''
      return `<g visibility="${i === 0 ? 'visible' : 'hidden'}">${flipper}${body}</g>`
    })
    .join('')
  const mirror = flip ? ` transform="translate(${2 * BODY_LEFT + 24} 0) scale(-1 1)"` : ''
  // framed on what shows (the hat's tip to the feet), so a box centred on the text line centres Clawd
  const top = svgTop()
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${CW * PX}" height="${SVG_ROWS * PX}" viewBox="0 ${top} ${CW} ${SVG_ROWS}" shape-rendering="crispEdges"><g${mirror}><g transform="translate(0 .5)" stroke-width="1">${groups}</g></g></svg>`
}

/**
 * A scene wider than a clip, played once: it holds two Clawds and a foe, and drawn as `svgOf` does it would weigh too much
 * to go at its full speed. Here each strip changes by itself, for one side is often still, and a run of colour that
 * repeats on the rows below is one block.
 */
function wideSvg(a: Anim, step: number): string {
  const all = a.frames.filter((_, i) => i % step === 0)
  const each = (step * 1000) / a.fps
  const strip = ([left, right]: readonly [number, number]) => {
    const shots = all.map((frame, from) => ({ frame, from })).filter(({ frame, from }) => !from || frame.some((v, k) => k % a.w >= left && k % a.w < right && v !== all[from - 1]![k]))
    return shots.map(({ frame, from }, i) => {
      const at = (x: number, y: number) => (y < CH && x < right ? frame[y * a.w + x]! : 255)
      const paths: Record<number, string> = {}
      for (let y = 0; y < CH; y++) for (let x = left, end = left; x < right; x = end) {
        const v = at(x, y)
        end = x + 1
        while (end < right && at(end, y) === v) end++
        if (v === 255) continue
        const same = (row: number) => {
          if (at(end, row) === v || (x > left && at(x - 1, row) === v)) return false
          for (let k = x; k < end; k++) if (at(k, row) !== v) return false
          return true
        }
        if (y > 0 && same(y - 1)) continue // it went with the block above
        let tall = 1
        while (same(y + tall)) tall++
        paths[v] = `${paths[v] ?? ''}M${x} ${y}h${end - x}v${tall}H${x}`
      }
      const until = shots[i + 1]?.from
      const when = i ? `<set attributeName="visibility" to="visible" begin="${Math.round(from * each)}ms" ${until ? `dur="${Math.round((until - from) * each)}ms"` : 'fill="freeze"'}/>` : until ? `<set attributeName="visibility" to="hidden" begin="${Math.round(until * each)}ms" fill="freeze"/>` : ''
      return `<g${i ? ' visibility="hidden"' : ''}>${when}${Object.entries(paths).map(([v, d]) => `<path fill="#${a.colors[+v]!.toString(16).padStart(6, '0')}" d="${d}"/>`).join('')}</g>`
    }).join('')
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${a.w * PX}" height="${SVG_ROWS * PX}" viewBox="0 ${svgTop()} ${a.w} ${SVG_ROWS}" shape-rendering="crispEdges">${([[0, 25], [25, 50], [50, a.w]] as const).map(strip).join('')}</svg>`
}

function svg(name: string, flip: boolean): string {
  const key = `${name}|${hatOn() ?? ''}${colorOn()}${foeKey(name)}:${flip}`
  const hit = svgCache[key]
  if (hit) return hit
  let step = 1
  const draw = (by: number) => (isDuet(name) ? wideSvg(anim(name), by) : svgOf(name, flip, by))
  let out = draw(step)
  while (out.length > 125_000 && step < 8) out = draw(++step)
  if (!draft) svgCache[key] = out // a colour being tried passes by the dozen
  return out
}

/** A drawing wider than it is tall with sky added on top, so the menu's Clawd keeps its place in a hunt of two. */
const squared = (source: string) => source.replace(/viewBox="0 (\S+) (\d+) (\d+)"/, (_, top, w, h) => `viewBox="0 ${+top + +h - Math.max(+w, +h)} ${w} ${Math.max(+w, +h)}"`)

/** The same drawing as a picture of its own: the app reuses a picture it already showed, and one played once would stay on its last frame. */
const anew = (source: string, id: number | string) => source.replace('<svg ', `<svg data-n="${id}" `)

type Garb = { hat: string; color: string }
/**
 * Some clips one after the other, on and on, as the inside of an SVG. Each frame says only when it shows, and each
 * run of colour is one line: it weighs a third of what `svgOf` makes, for the drawings that hold many.
 */
function reel(clips: string[], look: Garb, step: number, begin = 0): string {
  const shots = clips.flatMap(name => {
    const c = clipOf(name)
    const a = dressed(c.sp, look.hat, look.color)
    return a.frames.slice(c.start, c.end + 1).filter((_, i) => i % step === 0).map(frame => ({ frame, colors: a.colors, ms: (step * 1000) / c.fps }))
  })
  const all = shots.reduce((ms, s) => ms + s.ms, 0)
  let at = 0
  return `<g transform="translate(0 .5)" stroke-width="1">${shots.map(({ frame, colors, ms }, i) => {
    const [from, to] = [at / all, (at + ms) / all].map(t => +t.toFixed(4)) as [number, number]
    at += ms
    const lines: Record<number, string> = {}
    for (let y = 0; y < CH; y++) for (let x = 0, end = 0; x < CW; x = end) {
      const v = frame[y * CW + x]!
      while (end < CW && frame[y * CW + end] === v) end++
      if (v !== 255) lines[v] = `${lines[v] ?? ''}M${x} ${y}h${end - x}`
    }
    const body = Object.entries(lines).map(([v, d]) => `<path stroke="#${colors[+v]!.toString(16).padStart(6, '0')}" d="${d}"/>`).join('')
    const last = i === shots.length - 1
    const [values, times] = i === 0 ? ['visible;hidden', `0;${to}`] : last ? ['hidden;visible', `0;${from}`] : ['hidden;visible;hidden', `0;${from};${to}`]
    return `<g visibility="${i ? 'hidden' : 'visible'}">${shots.length > 1 ? `<animate attributeName="visibility" values="${values}" keyTimes="${times}" dur="${Math.round(all)}ms" begin="${begin}ms" calcMode="discrete" repeatCount="indefinite"/>` : ''}${body}</g>`
  }).join('')}</g>`
}
const reels: Record<string, string> = {}
/** What a Clawd does in the friends' list, in its own colour and hat. */
function dancing(dance: string, look: Garb): string {
  const key = `${dance}|${look.hat}|${look.color}`
  if (reels[key]) return reels[key]!
  let step = 1
  let out = reel([NUMBERS[dance]!.clip], look, step)
  while (out.length > 24_000 && step < 4) out = reel([NUMBERS[dance]!.clip], look, ++step)
  return (reels[key] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3 6 34 34" shape-rendering="crispEdges">${out}</svg>`)
}

/**
 * A fight, and then its end, on and on: who wins breakdances; to who loses, dizzy, the other jumps and throws confetti.
 * It turns by itself, for a menu scrolled down is not drawn again.
 */
function encore(name: string, winner?: Garb): string {
  const own = { hat: hatOn() ?? '', color: colorOn() }
  const key = `${name}|${own.hat}${own.color}${foeKey(name)}|${winner?.hat}${winner?.color}`
  if (svgCache[key]) return svgCache[key]!
  const ms = Math.round(clipMs(name) + 700)
  const at = `begin="${ms}ms" fill="freeze"`
  const fight = svg(name, false)
  const both = (step: number) => {
    const act = (clips: string[], look: Garb, x: number, flip = false) => `<g transform="translate(${flip ? x + AX : x - AX} 0)${flip ? ' scale(-1 1)' : ''}">${reel(clips, look, step, ms)}</g>`
    const end = winner ? act(['Lost'], own, 11) + act(['startHop', 'confettiCine'], winner, 32, true) : act(['breakSpin'], own, CW / 2)
    return fight.replace(/(<svg[^>]*>)(.*)<\/svg>$/s, (_, open, first) =>
      `${open}<g>${first}<set attributeName="display" to="none" ${at}/></g><g display="none">${end}<set attributeName="display" to="inline" ${at}/></g></svg>`)
  }
  let step = 1
  let out = both(step)
  while (out.length > 125_000 && step < 8) out = both(++step)
  return (svgCache[key] = out.length > 125_000 ? fight : out)
}

/** A back, faint, along the lane where Clawd strolls, its pixels as big as Clawd's: it fades at the top and at both ends, so it has no edges. */
function laneBack(back: string, width: number, height: number): string {
  const [w, h] = [Math.ceil(width / DESKTOP_SCALE), Math.ceil(height / DESKTOP_SCALE)]
  const fade = (id: string, along: string, list: [number, number][]) =>
    `<linearGradient id="${id}" ${along}>${list.map(([at, alpha]) => `<stop offset="${at}" stop-color="#fff" stop-opacity="${alpha}"/>`).join('')}</linearGradient><mask id="${id}m"><rect width="${w}" height="${h}" fill="url(#${id})"/></mask>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges"><defs>${fade('u', 'x2="0" y2="1"', [[0, 0], [0.35, 0.5], [1, 0.6]])}${fade('e', '', [[0, 0], [0.15, 1], [0.85, 1], [1, 0]])}</defs><g mask="url(#em)"><g mask="url(#um)">${scenerySvg(back, w, h)}</g></g></svg>`
}

/** One clip for the menu to play itself while its colour is being mixed: the skin is left for it to paint. */
let film: Film | null = null
function filmOf(name: string, flip: boolean, back: string): Film {
  const key = `${name}|${hatOn() ?? ''}${foeKey(name)}|${flip}|${back}|${playingAt}`
  if (film?.key === key) return film
  const c = clipOf(name)
  const a = dressed(c.sp, hatOn(), '')
  // the landscape goes into the frames themselves, its colours after Clawd's
  const behind = isBack(back) ? sceneryOf(back, a.w, SVG_ROWS, true) : null
  const tones = [...new Set(behind?.flat() ?? [])]
  const draw = (frame: Uint8Array) => {
    let out = ''
    for (let y = svgTop(); y < CH; y++) {
      const at = (x: number) => {
        const from = flip ? 2 * BODY_LEFT + 23 - x : x
        const own = y < 0 || from < 0 || from >= a.w ? 255 : frame[y * a.w + from]!
        return own !== 255 ? own : behind ? a.colors.length + tones.indexOf(behind[y - svgTop()]![x]!) : -1
      }
      for (let x = 0, end = 0; x < a.w; x = end) {
        while (end < a.w && at(end) === at(x)) end++
        out += pair(at(x), end - x)
      }
    }
    return out
  }
  let step = 1
  const shoot = () => a.frames.slice(c.start, c.end + 1).filter((_, i) => i % step === 0).map(draw)
  let frames = shoot()
  while (frames.join('').length > 80_000 && step < 8) { step++; frames = shoot() }
  const colors = a.colors.map(n => { const hex = `#${n.toString(16).padStart(6, '0')}`; return SKIN_TONES[hex] ?? hex }).concat(tones)
  return (film = { key, fps: c.fps / step, loop: c.loop, wide: a.w, colors, frames })
}

// --- what Clawd does when: the app's own clips, scheduled the way clawd-quest does ---
type Clip = { sp: string; start: number; end: number; fps: number; loop: boolean }

/**
 * A clip by name: one of the app's (CLIPS), a loop of a whole sprite by its name, or `stand`,
 * the still pose Clawd holds between moves. The desk loops stop where getting up begins.
 */
function clipOf(name: string): Clip {
  if (name === 'stand') return { sp: 'Swaying', start: 0, end: 0, fps: 1, loop: true }
  const last = (sp: string) => anim(sp).frames.length - 1
  if (name === 'walk') return { sp: 'Walking', start: 5, end: 24, fps: 19, loop: true } // whole strides alone: the sprite starts and ends standing
  if (name === 'glance') return { sp: 'Turning', start: 5, end: 10, fps: 14, loop: false } // eyes to the way it is facing
  if (name === 'breakSpin') return { sp: 'BreakDancing', start: 14, end: 80, fps: 14, loop: false } // the steps, the handstand, the spin and the jump
  if (name === 'laptop') return { sp: 'Laptop', start: 2, end: 33, fps: 12, loop: true }
  if (name === 'desktop') return { sp: 'Desktop', start: 2, end: 75, fps: 12, loop: true }
  if (GAME_SPRITES[name] || isDuet(name)) return { sp: name, start: 0, end: last(name), fps: anim(name).fps, loop: false }
  const c = CLIPS[name]
  if (c) return { sp: c.sp, start: c.start, end: c.end ?? last(c.sp), fps: c.fps, loop: c.end === undefined }
  return { sp: name, start: 0, end: last(name), fps: anim(name).fps, loop: true }
}
const spriteOf = (name: string) => clipOf(name).sp
const wideOf = (name: string) => (isDuet(name) ? DUET_W : CW)
/** The furthest right Clawd can stand for a hunt with the spouse to fit beside it; under minX, there is no room. */
function duetX(): number {
  if (desktop) return (rangeRight ?? 0) - Math.ceil(((DUET_W - CW) * (hudRows.length > 0 ? DESKTOP_HUD_SCALE : DESKTOP_SCALE)) / DESKTOP_CELL_PX)
  return band ? band.cols - Math.ceil(((DUET_W - BODY_LEFT) * drawingSize()) / 24) : maxX()
}
const clipMs = (name: string) => {
  const c = clipOf(name)
  return ((c.end - c.start + 1) * 1000) / c.fps
}

const MOVING = new Set(['Walking', 'Running', 'CrabWalking'])
// idle flourishes: every clip of the app's that is not work, weighted by how often each comes up,
// the big numbers (dances, magic, confetti) rarer; `fresh` keeps the last few from coming back
const FLOURISH: [string, number][] = [
  ['sway', 3], ['lookAround', 3], ['LookingAroundEyesOnly', 2], ['turning', 3], ['point', 3], ['wave', 3],
  ['danceOnce', 3], ['excitedPick', 2], ['hula', 2], ['startHop', 2], ['Jumping', 2], ['breakOnce', 2],
  ['thinking', 1], ['lightbulb', 1], ['meditate', 1], ['danceCine', 1], ['confettiCine', 1], ['sparkCine', 1],
  ['facepalm', 1], ['Dizzy', 1], ['breakCine', 1],
]
const CHEER = ['danceOnce', 'startHop', 'excitedPick', 'wave', 'Jumping', 'hula', 'breakOnce', 'turning']
// how Clawd gets somewhere: mostly a walk, sometimes sideways like a crab, sometimes a dash
const GAITS: [string, number][] = [['walk', 6], ['crabRun', 2], ['run', 2]]
const GAIT_SPEED: Record<string, number> = { walk: 0.3, crabRun: 0.35, run: 0.9 }
const OUCH = ['facepalm', 'Dizzy', 'disappointed']
const WORK_MOODS = new Set<Mood>(['think', 'search', 'edit', 'shell', 'agent', 'work'])
// at work, between bouts at the desk: a glance, a thought, a point at the screen
const WORK_BEATS: [string, number][] = [
  ['lookAround', 2], ['LookingAroundEyesOnly', 2], ['point', 2], ['thinking', 2], ['turning', 2],
  ['lightbulb', 1], ['excitedPick', 1], ['sway', 1], ['startHop', 1], ['wave', 1],
]
// a quick beat as a tool call comes back, by what it was; at most one every BEAT_GAP_MS
const TOOL_BEATS: Partial<Record<Mood, [string, number][]>> = {
  edit: [['excitedPick', 2], ['startHop', 2], ['point', 1], ['lightbulb', 1]],
  shell: [['point', 2], ['LookingAroundEyesOnly', 2], ['startHop', 1], ['turning', 1]],
  search: [['LookingAroundEyesOnly', 2], ['lookAround', 2], ['point', 1], ['lightbulb', 1]],
  agent: [['wave', 2], ['point', 1], ['Jumping', 1]],
  work: [['turning', 1], ['point', 1], ['sway', 1]],
}
const BEAT_GAP_MS = 3000

// What Clawd learns as it levels up: [level, the move, what it is called]. Everything not listed
// it knows from the start; the showiest moves come last. Every pick of a move goes through
// `knows`, so a move Clawd has not learned never plays, idle, at work or as a reaction.
const LEARNED: [number, string, string][] = [
  [2, 'danceOnce', 'un baile feliz'],
  [2, 'excitedPick', 'a entusiasmarse'],
  [2, 'run', 'a correr'],
  [3, 'hula', 'el hula'],
  [3, 'Jumping', 'a saltar'],
  [3, 'crabRun', 'a caminar de costado'],
  [4, 'thinking', 'a pensar'],
  [4, 'lightbulb', 'a tener ideas'],
  [4, 'meditate', 'a meditar'],
  [5, 'breakOnce', 'un paso de breakdance'],
  [5, 'facepalm', 'a agarrarse la cara'],
  [6, 'Dizzy', 'a girar hasta marearse'],
  [6, 'confettiCine', 'a tirar confeti'],
  [7, 'danceCine', 'un baile largo'],
  [8, 'sparkCine', 'magia'],
  [10, 'breakCine', 'un breakdance completo'],
]
const levelFor = (move: string) => LEARNED.find(([, m]) => m === move)?.[0] ?? 1
const knows = (move: string) => levelFor(move) <= levelNow()
/** The move if Clawd knows it, else the plainer one it falls back on. */
const or = (move: string, plain: string) => (knows(move) ? move : plain)

/** The /pet tricks by the level each is learned at (a trick plays a move, often a learned one). */
const TRICK_LEVEL: Record<string, number> = {
  dance: 2, excited: 2, hula: 3, jump: 3, crab: 3, idea: 4, think: 4, meditate: 4,
  breakdance: 5, facepalm: 5, spin: 6, party: 6, spark: 8,
}

const CAPTION: Record<Mood, string> = {
  think: 'pensando…',
  search: 'buscando…',
  edit: 'programando…',
  shell: 'probando cosas…',
  agent: 'pidiendo ayuda…',
  work: 'trabajando…',
  idle: 'paseando',
  sleep: 'meditando…',
  alarm: '⚠ ¡mirá ese comando!',
  ask: 'te está esperando…',
  watch: 'viendo la repetición',
  crowded: '¡hacé un /compact!',
}
const CAPTION_COLOR: Record<Mood, string> = {
  think: '#699acb',
  search: '#699acb',
  edit: '#efb154',
  shell: '#77c3ab',
  agent: '#d97757',
  work: '#d97757',
  idle: '#d97757',
  sleep: '#8fb8d8',
  alarm: '#e06c5a',
  ask: '#efb154',
  watch: '#699acb',
  crowded: '#e06c5a',
}
const TOOL_MOOD: Record<string, Mood> = {
  Read: 'search',
  Grep: 'search',
  Glob: 'search',
  WebFetch: 'search',
  WebSearch: 'search',
  Edit: 'edit',
  MultiEdit: 'edit',
  Write: 'edit',
  NotebookEdit: 'edit',
  Bash: 'shell',
  Agent: 'agent',
  Task: 'agent',
}

/** /pet tricks: the clip, how many times, the line Clawd says. */
const TRICKS: Record<string, [string, number, string]> = {
  dance: ['danceOnce', 2, '¡a bailar!'],
  breakdance: ['BreakDancing', 1, '¡mirá estos pasos!'],
  hula: ['hula', 2, 'aloha~'],
  jump: ['Jumping', 2, '¡boing boing!'],
  hop: ['startHop', 2, '¡hop hop!'],
  wave: ['wave', 2, '¡hola!'],
  party: ['confettiCine', 1, '¡fiesta!'],
  spark: ['sparkCine', 1, '✦ magia ✦'],
  idea: ['lightbulb', 1, '¡tengo una idea!'],
  think: ['thinking', 1, 'mmm, dejame pensar…'],
  meditate: ['meditate', 1, 'ommm…'],
  spin: ['Dizzy', 1, 'qué mareo…'],
  turn: ['turning', 1, '¡tarán!'],
  point: ['point', 1, '¡mirá allá!'],
  facepalm: ['facepalm', 1, 'ay, no…'],
  sad: ['disappointed', 1, 'un poco triste'],
  excited: ['excitedPick', 2, '¡qué emoción!'],
  look: ['lookAround', 1, '¿qué fue eso?'],
  crab: ['crabRun', 3, '¡de costado!'],
  laptop: ['laptop', 2, 'haciendo que trabaja'],
  desk: ['desktop', 1, 'en el escritorio'],
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)]!
const weighted = (list: [string, number][]) => {
  let r = Math.random() * list.reduce((t, [, w]) => t + w, 0)
  for (const [name, w] of list) if ((r -= w) < 0) return name
  return list[0]![0]
}

// --- time: the engine's clock, so a test's mock clock drives Clawd as the real one does ---
// Date.now() plus the engine clock's offset from it, measured at start. When the two disagree (a
// test's mock clock) each tick and hook asks the engine again; otherwise that costs nothing.
let skew = 0
const clockNow = () => Date.now() + skew
const isMocked = () => Math.abs(skew) > 1000
async function syncClock($: Dollar, force = false) {
  if (!force && !isMocked()) return
  skew = (await $.clock.now().catch(() => Date.now())) - Date.now()
}

// --- what the other mods are up to, kept from their state writes as they happen (no reads
// while drawing): token-weather's line and fill, Blast Radius holding a command, Replay Theater
let sideCache: SideLine | null = null
let hudRows: Segment[][] = [] // hud-pane's two rows (weather, model, usage; project, git), drawn just above the readout
let context = 0 // percent of the context window, token-weather's latest reading
let blastHeld = false
let replayOpen = false
let replayIndex = -1
let asking = 0 // when Claude started waiting on the person (a permission prompt), 0 if not
let turnStartedAt = 0
let night = false
let nightCheckedAt = 0

// --- the pet's mind, at module scope: the engine only lets $ reach top-level functions ---
let pet: Pet = { food: 80, love: 60, xp: 0, hidden: false, savedAt: 0 }
let working = false
let workMood: Mood = 'think'
let lastActive = clockNow()
let note = ''
let noteUntil = 0
let noteColor = '#d97757'
const noteNow = () => (note && clockNow() < noteUntil ? note : '')
let lastTap = { at: 0, count: 0 }
let lastBeat = 0 // when Clawd last reacted to a tool call coming back
let shownMood: Mood = 'idle'
/** One thing Clawd does: a clip, held `until`, played once, or walked to `to`. */
type Step = { clip: string; until?: number; to?: number; speed?: number; hits?: true }
let step: Step = { clip: 'stand', until: 0 }
let stepAt = 0
let plan: Step[] = []
/** The clip on stage. A `job` is something Clawd was sent to do: nothing cuts it short. */
let shot: { clip: string; until: number; next?: string; job?: true } | null = null
// a job of the game (mining) runs to its end: what Claude does meanwhile does not cut it
/** The fights have no pictures made ahead (they would be thousands): blocks draw them everywhere. */
/** The pictures made ahead have Clawd's own colour and the first six hats; anything else is drawn in blocks. */
const PICTURE_HATS = ['wizard', 'ninja', 'tophat', 'cowboy', 'astronaut', 'crown']
const hasPicture = (name: string) => !colorOn() && (!hatOn() || PICTURE_HATS.includes(hatOn()!)) && !isDuet(name) && (!GAME_SPRITES[spriteOf(name)] || PICTURED.has(spriteOf(name)))
const onJob = () => !!shot?.job && (clockNow() < shot.until || !!shot.next)
let desk = 'laptop'
let playing = 'stand'
let playingAt = 0
let lastPaint = ''
// the phone and VS Code: Clawd stands still in the line, redrawn when its clip or caption changes
let compact: { clip: string; caption: string } | null = null
let desktop: { at: string; caption: string } | null = null
let band: { requestId: string; cols: number; rows: number; maxRows: number; x: number; hop: number; laneLeft: number; image: boolean } | null = null
let renderSize: number | null = null
const drawingSize = () => renderSize ?? sizeOf()
// a picture hops whole rows: up one while it is over the caption
const hopRows = (lift: number) => (lift >= 2 ? 1 : 0)
let held = { size: 0, rows: 0, until: 0 }
// the status line, centred on the band's bottom row; Clawd hops over it
let cap = { left: 0, width: 0, text: '' }
let lastDecay = clockNow()
let ticker: Timer | undefined
let lastMove = 0
let lastSave = clockNow()
let x = 4
let facing = 1
// Clawd drawn as a picture, pixel for pixel, unless turned off or the terminal cannot show one
let hd = true
const hdOn = () => hd
let background = false
let petAlias = false
let hosting = true
let loveGains = 0
function addLove(amount: number) {
  const before = pet.love
  pet.love = clamp(pet.love + amount)
  loveGains += pet.love - before
}
// A refused picture is not always a terminal without pictures: right after start the engine has
// not asked the terminal yet, and between drawings nothing is mounted. Pictures come back when
// that passes; only a terminal that keeps refusing keeps the blocks.
let hdRetryAt = 0
let hdRefusals = 0
const HD_TRIES = 3 // quick retries, a minute apart; slower ones after that
const HD_RETRY_LATER_MS = 5 * 60_000
function retryPictures(now: number): boolean {
  if (pet.hd === false || hd || hdRetryAt === 0 || now < hdRetryAt) return false
  hd = true
  background = false
  hdRetryAt = 0
  return true
}

const clamp = (n: number) => Math.max(0, Math.min(100, n))
// What Clawd has learned goes by how many tokens Claude Code has used, all told: a step per 100
// million, no cap. The level on screen is another, won by playing (learn in game.ts). The days /stats has counted come from stats-cache.json; the turns since, this mod counts
// per local day in its store (every session adds to the same days) until stats-cache catches up.
const TOKENS_PER_LEVEL = 100_000_000
let game: Game = newGame()
let song: Song | null = null
const STATS_REFRESH_MS = 5 * 60_000
let statsBase = 0
let statsThrough = '' // the last day stats-cache.json has counted, YYYY-MM-DD
let statsReadAt = 0
let liveDays: DayTokens = {}
const tokensTotal = () => statsBase + Object.entries(liveDays).reduce((sum, [day, n]) => (day > statsThrough ? sum + n : sum), 0)
const levelNow = () => Math.max(1, Math.floor(tokensTotal() / TOKENS_PER_LEVEL))
const millions = (tokens: number) => `${Math.round(tokens / 1_000_000)} M`
const pad2 = (n: number) => String(n).padStart(2, '0')
const dayOf = (ms: number) => {
  const d = new Date(ms)
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`
}
const turnTokens = (u?: { input_tokens?: number; output_tokens?: number; cache_read_input_tokens?: number; cache_creation_input_tokens?: number } | null) =>
  u ? (u.input_tokens ?? 0) + (u.output_tokens ?? 0) + (u.cache_read_input_tokens ?? 0) + (u.cache_creation_input_tokens ?? 0) : 0
const bar = (n: number) => '▰'.repeat(Math.round(n / 20)) + '▱'.repeat(5 - Math.round(n / 20))
const sizeOf = () => Math.max(SIZE_MIN, Math.min(SIZE_MAX, Math.round(pet.size ?? SIZE_DEFAULT)))
const nameOf = () => (game.name || pet.name || 'Clawd').replace(/[<>]/g, '').trim() || 'Clawd'
// Clawd's range: from minX (just right of a readout's line, 0 without one) to rangeRight, set by
// each drawing from the width it is drawn at, on the terminal and the desktop alike
let minX = 0
let rangeRight: number | null = null
const maxX = () => Math.max(minX, rangeRight ?? 80 - sizeOf() - 1)
const walkSpeed = (k: number) => k * Math.max(1, sizeOf() / 9)

/**
 * Keeps Clawd and every walk it has planned inside its range, after the range moved (the terminal
 * resized, the readout's line grew): a walk aimed past an edge would otherwise never arrive.
 */
function keepInRange() {
  const into = (n: number) => Math.max(minX, Math.min(maxX(), n))
  if (into(x) !== x) glide = null
  x = into(x)
  if (step.to !== undefined) step = { ...step, to: into(step.to) }
  plan = plan.map(p => (p.to === undefined ? p : { ...p, to: into(p.to) }))
}

function moodNow(now: number): Mood {
  if (blastHeld) return 'alarm'
  if (asking && now - asking < ASK_MS) return 'ask'
  if (working) return workMood
  if (replayOpen) return 'watch'
  if (context >= CROWDED) return 'crowded'
  if (song?.playing) return 'idle' // nobody sleeps with music on
  if (now - lastActive > (night ? NIGHT_SLEEP_AFTER_MS : SLEEP_AFTER_MS)) return 'sleep'
  return 'idle'
}

/** What Clawd does as it enters a mood: a start, a line. */
function enterMood(mood: Mood, from: Mood, now: number) {
  const line = (text: string, color: string, ms = 3500) => {
    note = text
    noteColor = color
    noteUntil = now + ms
  }
  const start = (clip: string) => {
    if (onJob()) return
    shot = { clip, until: now + clipMs(clip) }
    playing = ''
  }
  if (mood === 'alarm') {
    start(or('Jumping', 'startHop'))
    line('¡epa, cuidado!', '#e06c5a')
  } else if (from === 'alarm') {
    line('uf', '#77c3ab', 2000)
  } else if (mood === 'ask') {
    start('wave')
    line('¡necesito tu ok!', '#efb154')
  } else if (mood === 'crowded') {
    start(or('facepalm', 'disappointed'))
    line('¡hora de /compact!', '#e06c5a')
  } else if (mood === 'watch') {
    line('uh, una repetición', '#699acb', 2000)
  }
}

/** Columns between Clawd's body and the caption; negative while they overlap. */
/** The columns Clawd takes at `at`: its body, or a picture's whole box. */
function span(at: number): [number, number] {
  return hdOn() ? [at + picLeft(drawingSize()), 2 * drawingSize()] : [at, drawingSize()]
}

function capGap(at: number): number {
  if (cap.width === 0) return Infinity
  const [left, width] = span(at)
  return Math.max(cap.left - (left + width), left - (cap.left + cap.width))
}

/** A resting spot clear of the caption, on the side of it nearer to `at`. */
function offCaption(at: number): number {
  if (capGap(at) >= 1) return at
  const [left, width] = span(at)
  const before = cap.left - 1 - width - (left - at)
  const after = cap.left + cap.width + 1 - (left - at)
  if (before < minX) return Math.min(after, maxX())
  if (after > maxX()) return before
  return at + sizeOf() / 2 < cap.left + cap.width / 2 ? before : after
}

/**
 * How many sub-pixel rows Clawd is lifted: a hop up as it nears the caption, over it with its
 * feet a row above the text, a little higher at the top of the arc.
 */
function liftAt(at: number): number {
  const gap = capGap(at)
  if (gap >= 2) return 0
  if (gap >= 0) return 2 - gap
  const [left, width] = span(at)
  const p = (left + width - cap.left) / (cap.width + width)
  return p > 0.3 && p < 0.7 ? 3 : 2
}

/** A walk to somewhere within `reach` columns, clear of the caption; null when it is too short. */
function walk(reach: number, clip = 'walk', speed = 0.3): Step | null {
  if (pet.still) return null
  const span = Math.min(reach, maxX() - minX)
  const from = Math.max(minX, Math.min(maxX() - span, Math.round(x) - span / 2))
  const to = offCaption(Math.round(from + Math.random() * span))
  return Math.abs(to - x) < 3 ? null : { clip, to, speed: walkSpeed(speed) }
}

// with music on and Claude quiet, Clawd dances: whatever its level, one dance after another
const DANCES = ['hula', 'danceCine', 'breakCine', 'danceOnce', 'breakOnce']
function dance(now: number): Step[] {
  // never the same twice running: a clip that follows itself would stay on its last frame
  const clip = pick(DANCES.filter(c => c !== step.clip))
  const moves = clipOf(clip).loop ? hold(clip, 10_000 + Math.random() * 8000, now) : once(clip)
  // now and then a few steps to another spot first
  const w = Math.random() < 0.25 ? wander(Math.max(8, sizeOf() * 3)) : null
  return w ? [w, clipOf(clip).loop ? { clip } : moves] : [moves]
}

/** The music began or stopped: an idle Clawd changes what it does right away. */
function musicChanged() {
  if (shownMood !== 'idle') return
  plan = []
  step = { clip: 'stand', until: 0 }
}

const hold = (clip: string, ms: number, now: number): Step => ({ clip, until: now + ms })
const once = (clip: string): Step => ({ clip })

/**
 * What Clawd does next in this mood. Idle is clawd-quest's title screen: a still pose, then
 * every few seconds a stroll somewhere or a flourish. At work it settles to the job (the desk,
 * thinking, looking around), and between bouts gets up and paces a few steps.
 */
function nextSteps(mood: Mood, now: number): Step[] {
  const near = Math.max(8, sizeOf() * 3)
  // a turn running long: now and then Clawd flags, then gets back to it
  if (working && turnStartedAt && now - turnStartedAt > TIRED_MS && Math.random() < 0.3)
    return [once(fresh([['disappointed', 2], ['meditate', 1], ['sway', 2], ['Dizzy', 1]]))]
  const stepOff = (): Step[] => {
    const w = Math.random() < 0.7 ? walk(near) : null
    return w ? [w] : []
  }
  switch (mood) {
    case 'idle': {
      if (song?.playing) return dance(now)
      if (step.clip !== 'stand') return [hold('stand', 1200 + Math.random() * 2300, now)]
      const r = Math.random()
      if (r < routineChance()) {
        const steps = pick(routines())().filter((s): s is Step => s !== null)
        if (steps.length) return steps
      }
      const w = r < 0.5 ? wander() : null
      return [w ?? once(fresh(flourishes()))]
    }
    case 'sleep':
      return [hold('Meditating', 8000, now)]
    case 'alarm': {
      // to the right edge, where Blast Radius asks, and point at it until it is answered
      const go = Math.abs(maxX() - x) >= 3 && !pet.still ? [{ clip: or('run', 'walk'), to: maxX(), speed: walkSpeed(knows('run') ? 0.9 : 0.6) }] : []
      return [...go, once(fresh([['point', 3], ['wave', 2], ['Jumping', 1]]))]
    }
    case 'ask':
      return [once(fresh([['wave', 3], ['point', 2], ['Jumping', 1]])), hold('stand', 1200, now)]
    case 'watch':
      return [hold(fresh([['LookingAroundEyesOnly', 3], ['thinking', 2], ['sway', 2]]), 2500 + Math.random() * 2000, now)]
    case 'crowded':
      return [once(fresh([['facepalm', 2], ['disappointed', 2], ['Dizzy', 1], ['lookAround', 1]])), hold('stand', 2500 + Math.random() * 2000, now)]
    case 'think':
      return [
        once(fresh([['thinking', 4], ['lightbulb', 2], ['LookingAroundEyesOnly', 2], ['turning', 1], ['meditate', 1], ['sway', 1]])),
        once(fresh(WORK_BEATS)),
        ...workShow(),
        ...(Math.random() < 0.5 ? stepOff() : []),
      ]
    case 'search': {
      const roam = Math.random() < 0.4 ? wander(near * 2) : null
      return [...(roam ? [roam] : []), once(fresh([['lookAround', 4], ['LookingAroundEyesOnly', 3], ['point', 2], ['turning', 1]])), once(fresh(WORK_BEATS)), ...workShow()]
    }
    case 'edit':
    case 'shell': {
      // short bouts at the desk, a beat between them; side-on at the desktop, Clawd's head is
      // lost below size 9 on the terminal's blocks
      desk = sizeOf() >= 9 || hd ? pick(['laptop', 'desktop']) : 'laptop'
      return [hold(desk, 2500 + Math.random() * 2000, now), once(`${desk}Out`), once(fresh(WORK_BEATS)), ...workShow(), ...(Math.random() < 0.5 ? stepOff() : [])]
    }
    case 'agent': {
      const w = walk(maxX(), or(Math.random() < 0.7 ? 'run' : 'crabRun', 'walk'), knows('run') ? 0.9 : 0.4)
      return [w ?? once('wave'), once(fresh([['wave', 3], ['point', 3], ['Jumping', 1], ['excitedPick', 1]]))]
    }
    case 'work':
      return [...stepOff(), once(fresh([['sway', 3], ['thinking', 3], ['lookAround', 2], ['turning', 1]])), once(fresh(WORK_BEATS)), ...workShow()]
  }
}

function stepDone(now: number): boolean {
  if (step.to !== undefined) return Math.abs(step.to - x) < (glide ? 0.01 : 0.5)
  if (step.until !== undefined) return now >= step.until
  return now - stepAt >= clipMs(step.clip)
}

// --- the ball: a click on the lane drops one, and Clawd runs after it and kicks it a few times ---
/** `path`, all of its way, since `since`: Clawd is told of it only as it goes. */
type Ball = Throw & { path: Spot[]; since: number; from: number; to: number; rest: number; still: number; kicks: number; over: number }
let ball: Ball | null = null
let ballDrawn = 0
let laneRows = 3 // of the layer the ball is drawn in
let throws = 0
/** What a click drops now, as `voley:2`. */
function toyNow(): string {
  const { toys, toy } = game
  if (toy !== ANY_TOY) return toy || FIRST_TOY
  const id = pick([FIRST_TOY, ...toys])
  return `${id}:${Math.floor(Math.random() * TOYS[id]!.looks.length)}`
}
const toyInPlay = () => TOYS[ball?.toy ?? FIRST_TOY]!
const BALL_LEFT_MS = 4_000 // how long it lies there when Clawd is not to move, before it rolls away
const AWAY = 24 // cells per second of the last kick, when it sends it off the stage
const NEAR_END = 30 // an end further than this many cells is too far: after the last kick it bursts where it stops
/** Where the ball can go: the lane Clawd strolls in. Nowhere, where Clawd stands still. */
function ballLane(): [number, number] | null {
  if (desktop) return [1, (rangeRight ?? 0) + Math.ceil((CW * (hudRows.length > 0 ? DESKTOP_HUD_SCALE : DESKTOP_SCALE)) / DESKTOP_CELL_PX) - 1]
  return band ? [band.laneLeft, band.cols - 1] : null
}
/** Clawd's own columns, from the left of its frame. */
function bodySpan(): [number, number] {
  if (!desktop) return hdOn() ? [picLeft(drawingSize()), picLeft(drawingSize()) + 2 * drawingSize()] : [0, drawingSize()]
  const k = (hudRows.length > 0 ? DESKTOP_HUD_SCALE : DESKTOP_SCALE) / DESKTOP_CELL_PX
  return [BODY_LEFT * k, (BODY_LEFT + 24) * k]
}
function launch(now: number, how: Omit<Throw, 'n'>, kicks: number) {
  const lane = ballLane()
  if (!lane || lane[1] - lane[0] < 4) return
  const thrown = { ...how, n: ++throws }
  const path = flight(thrown, ...lane)
  ball = { ...thrown, path, since: now, from: lane[0], to: lane[1], rest: path.at(-1)!.x, still: now + path.length * BALL_STEP, kicks, over: how.out ? now + (path.length + 3) * BALL_STEP : 0 }
}
/** After the ball as it goes, to its side once it lies still, and kick it. */
function chase(now: number): Step[] {
  const { path, since, still, rest } = ball!
  const [left, right] = bodySpan()
  // where its hands get to it: every move begins with the toy at the same place
  const { move } = toyInPlay()
  const [mid, reach] = [(left + right) / 2, ((TRACKS[move]![0]![0]! - 20) * (right - left)) / 24]
  const beside = (toy: number, at: number) =>
    [toy - mid - reach, toy - mid + reach].filter(to => to >= minX && to <= maxX()).sort((a, b) => Math.abs(a - at) - Math.abs(b - at))[0] ?? Math.max(minX, Math.min(maxX(), toy - right))
  const [slow, quick] = [walkSpeed(0.3), walkSpeed(knows('run') ? 0.9 : 0.6)]
  // the ones that are many pieces have no place of their own: there it goes where they were let go
  const seen = path.map(s => (s.bits ? { ...s, x: rest } : s))
  const legs = pursue(seen, Math.floor((now - since) / BALL_STEP), { x, facing, walk: slow / TICK_MS, run: quick / TICK_MS, turn: clipMs('glance') }, beside)
  const after = legs.map((leg): Step => ('until' in leg ? hold('stand', leg.until, now) : { clip: leg.fast ? or('run', 'walk') : 'walk', to: leg.to, speed: leg.fast ? quick : slow }))
  return [...after, hold('stand', Math.max(0, still - now), now), { clip: `Toy_${move}`, hits: true }]
}
function kickBall(now: number) {
  if (!ball || ball.over) return
  const [left, right] = bodySpan()
  const way = ball.rest >= x + (left + right) / 2 ? 1 : -1
  facing = way
  const { kind, kicks, moves } = toyInPlay()
  const held = { x: (desktop ? x : Math.round(x)) + (left + right) / 2, k: (way * (right - left)) / 24, px: hudRows.length > 0 || !desktop ? DESKTOP_HUD_SCALE : DESKTOP_SCALE, tall: laneRows * 20 }
  const it = { x: ball.rest, h: 0, toy: ball.toy, look: ball.look, held }
  const last = ball.kicks + 1 >= kicks
  const near = (way > 0 ? ball.to - ball.rest : ball.rest - ball.from) <= NEAR_END
  if (kind === 'laser') launch(now, { ...it, vx: way * (14 + 14 * Math.random()), vy: 0, ...(last ? { out: 'air' as const } : {}) }, ball.kicks + 1)
  else if (last && (kind === 'pelota' || kind === 'avion') && (near || !moves.air)) launch(now, { ...it, vx: way * AWAY, vy: 3.6 * moves.lift, out: 'side' }, kicks)
  else launch(now, { ...it, vx: way * (7 + 9 * Math.random()) * moves.power, vy: (2.6 + 1.2 * Math.random()) * moves.lift, ...(last ? { out: 'air' as const } : {}) }, ball.kicks + 1)
  if (ball.out) plan = [once(fresh([['excitedPick', 2], ['danceOnce', 2], ['Jumping', 1]]))]
}
/** What the layer that draws the ball is told. */
function ballProps(pixels: boolean) {
  ballDrawn = ball?.n ?? 0
  return { pixels, ...(ball ? { ball: { n: ball.n, x: ball.x, h: ball.h, vx: ball.vx, vy: ball.vy, ...(ball.toy ? { toy: ball.toy, look: ball.look } : {}), ...(ball.held ? { held: ball.held } : {}), ...(ball.out ? { out: ball.out } : {}) }, from: ball.from, to: ball.to } : {}) }
}
/** Drops the ball, or the toy picked, at a column of the lane; false where there is no room for one. */
function throwBall($: Dollar, at: number, what = toyNow()): boolean {
  const now = clockNow()
  const lane = ballLane()
  if (!lane || at < lane[0] - 1 || lane[1] - lane[0] < 4) return false
  lastActive = now
  settle(now) // awake first: a change of mood starts Clawd's plans over
  const { id, look } = toyOf(what) ?? toyOf(FIRST_TOY)!
  launch(now, { x: Math.max(lane[0], Math.min(lane[1], at)), h: 1, vx: 4 * (Math.random() - 0.5), vy: 0, ...(id === FIRST_TOY && !look ? {} : { toy: id, look }) }, 0)
  if (!ball) return false
  if (pet.still) ball.over = ball.still + BALL_LEFT_MS
  else { plan = []; step = { clip: 'stand', until: 0 } }
  addLove(1)
  $.ui.invalidate('ui.render')
  kick($)
  return true
}

/** On the desktop a stroll is one drawing that slides by itself: this is the one under way, `per` its cells each millisecond. */
let glide: { n: number; clip: string; from: number; to: number; per: number; at: number } | null = null
let glides = 0
const glideMs = ({ from, to, per }: NonNullable<typeof glide>) => Math.abs(to - from) / per
/** Where Clawd stands on screen, for the desktop to know when to draw again: a stroll under way needs no redraw. */
const spotNow = () => (glide && glide.clip === playing ? `glide-${glide.n}` : x.toFixed(2))
/** A clip that slides from one column to another, a pixel at a time so its own pixels never shimmer. `scale` is the lane's. */
function sliding(source: string, g: NonNullable<typeof glide>, scale: number): { source: string; width: number } {
  const [wide, tall] = [Math.round(CW * scale), Math.round(SVG_ROWS * scale)]
  const unit = tall / SVG_ROWS
  const far = Math.round(Math.abs(g.to - g.from) * DESKTOP_COLUMN)
  const spots = Array.from({ length: far + 1 }, (_, i) => +((g.to > g.from ? i : far - i) / unit).toFixed(1))
  const move = `<animateTransform attributeName="transform" type="translate" calcMode="discrete" values="${spots.join(';')}" dur="${Math.round(glideMs(g))}ms" fill="freeze"/>`
  const width = wide + far
  return { width, source: source.replace(/width="\d+" height="\d+" viewBox="0 (\S+) \d+ (\d+)"([^>]*)>/, (_, top, rows, rest) => `width="${width}" height="${tall}" viewBox="0 ${top} ${+(width / unit).toFixed(2)} ${rows}"${rest}><g transform="translate(${spots[0]})">${move}`).replace(/<\/svg>$/, '</g></svg>') }
}

/** Advances Clawd by one tick; true when the clip on screen changed. */
function settle(now: number): boolean {
  if (glide) x = glide.from + Math.sign(glide.to - glide.from) * Math.min(glide.per * Math.max(0, now - glide.at), Math.abs(glide.to - glide.from))
  if (shot && now >= shot.until) shot = shot.next ? { clip: shot.next, until: now + clipMs(shot.next), job: shot.job } : null
  if (ball?.over && now >= ball.over) {
    // it never just vanishes: one nobody kicked loses its air by itself
    if (ball.out) ball = null
    else {
      const { kind, kicks, moves } = toyInPlay()
      const rolls = kind === 'avion' || (kind === 'pelota' && !moves.air) // these have no air to lose: they leave by the nearer end
      const way = (ball.rest - ball.from < ball.to - ball.rest ? 1 : -1) * (rolls ? -1 : 1)
      launch(now, { x: ball.rest, h: 0, vx: rolls ? way * AWAY : way, vy: 0, out: rolls ? 'side' : 'air', toy: ball.toy, look: ball.look }, kicks)
    }
  }
  const mood = moodNow(now)
  if (mood !== shownMood && WORK_MOODS.has(mood) && WORK_MOODS.has(shownMood)) {
    // one tool to the next: Clawd carries on with what it is doing, the next move fits the new job
    shownMood = mood
  } else if (mood !== shownMood && !(step.hits && !stepDone(now))) { // with a toy in its hands, it finishes first
    // leaving the desk, Clawd gets up first
    const atDesk = step.clip === 'laptop' || step.clip === 'desktop'
    plan = atDesk ? [once(`${step.clip}Out`)] : []
    if (!atDesk) step = { clip: 'stand', until: 0 }
    const from = shownMood
    shownMood = mood
    enterMood(mood, from, now)
  }
  if (!shot && stepDone(now)) {
    if (plan.length === 0) plan = ball && !ball.over ? chase(now) : nextSteps(mood, now)
    step = plan.shift()!
    stepAt = now
    // about to walk the other way: face it, and glance that way first
    const dir = step.to === undefined ? 0 : Math.sign(step.to - x)
    if (dir && dir !== facing) {
      facing = dir
      plan.unshift(step)
      step = once('glance')
    }
    if (step.hits) kickBall(now)
  }
  if (!shot && step.to !== undefined) {
    const dir = Math.sign(step.to - x)
    if (dir) facing = dir
    // speeds are columns per TICK_MS; the time since the last step decides how far
    const per = (step.speed ?? walkSpeed(0.3)) / TICK_MS
    if (desktop) {
      if (!glide || glide.to !== step.to || glide.clip !== step.clip || glide.per !== per) glide = dir ? { n: ++glides, clip: step.clip, from: x, to: step.to, per, at: now } : null
    } else {
      glide = null
      const dt = lastMove ? Math.min(250, now - lastMove) : TICK_MS
      x += dir * Math.min(per * dt, Math.abs(step.to - x))
    }
    lastMove = now
  } else {
    lastMove = 0
    glide = null
  }
  const want = shot?.clip ?? step.clip
  if (want === playing) return false
  playing = want
  playingAt = now
  return true
}

function frameNow(now: number): number {
  const c = clipOf(playing)
  const n = Math.floor(((now - playingAt) * c.fps) / 1000)
  const len = c.end - c.start + 1
  return c.start + (c.loop || shot ? n % len : Math.min(n, len - 1))
}

// the sound each reaction makes, when /pet sound is on: little chiptune blips of the mod's own
const SOUND: Record<string, string> = {
  startHop: 'hop', wave: 'wave', danceOnce: 'cheer', excitedPick: 'cheer', confettiCine: 'cheer',
  sparkCine: 'levelup', facepalm: 'ouch', Dizzy: 'ouch', disappointed: 'ouch', hula: 'wave',
}
function react($: Dollar, clip: string, times = 1) {
  if (onJob()) return
  shot = { clip, until: clockNow() + times * clipMs(clip) }
  playing = ''
  const sound = SOUND[clip]
  if (sound && pet.sound) void $.audio.play({ asset: `sounds/${sound}.wav` }, { gain: 0.5 }).catch(() => {})
}

// the big numbers: past Lv.5 each level makes them a quarter more likely, routines and confetti too
const BIG = new Set(['danceOnce', 'breakOnce', 'hula', 'Jumping', 'danceCine', 'confettiCine', 'sparkCine', 'breakCine'])
const flair = () => Math.min(5, Math.max(0, levelNow() - 5)) // held at Lv.10's, so the big moves never crowd out the rest
// From Lv.10 (Legend) on, Clawd shows off: the full-length numbers three times as likely idle,
// big moves between bouts at work, and a show to close a turn.
const CINE = new Set(['danceCine', 'confettiCine', 'sparkCine', 'breakCine'])
const showy = () => levelNow() >= 10
const flourishes = (): [string, number][] =>
  FLOURISH.map(([m, w]): [string, number] => [m, (BIG.has(m) ? w * (1 + 0.25 * flair()) : w) * (showy() && CINE.has(m) ? 3 : 1)])
const routineChance = () => (showy() ? 0.35 : Math.min(0.3, 0.18 + 0.02 * flair()))
const confettiChance = () => (showy() ? 0.35 : Math.min(0.25, 0.1 + 0.02 * flair()))
// at work the long numbers stay out (a full breakdance runs 25 s); these keep the desk lively
const WORK_SHOW: [string, number][] = [['danceOnce', 3], ['Jumping', 3], ['hula', 2], ['breakOnce', 2], ['excitedPick', 2], ['danceCine', 1], ['confettiCine', 1]]
const workShow = (): Step[] => (Math.random() < (showy() ? 0.3 : 0.08) ? [once(fresh(WORK_SHOW))] : [])
// how a turn ends: confetti, else a big number, else a cheer
const FINALE: [string, number][] = [['danceCine', 2], ['sparkCine', 1], ['breakOnce', 2], ['danceOnce', 2], ['hula', 1]]
const finale = () =>
  Math.random() < confettiChance() && knows('confettiCine')
    ? 'confettiCine'
    : showy() && Math.random() < 0.4
      ? fresh(FINALE)
      : fresh(CHEER.map((c): [string, number] => [c, 1]))

// the clips played lately, so a pick skips them and Clawd keeps changing
let recent: string[] = []
function fresh(list: [string, number][]): string {
  const known = list.filter(([c]) => knows(c))
  const pool = known.length ? known : ([['sway', 1]] as [string, number][])
  const left = pool.filter(([c]) => !recent.includes(c))
  const clip = weighted(left.length ? left : pool)
  recent = [...recent, clip].slice(-5)
  return clip
}

/** A walk in some gait, to anywhere in Clawd's range. */
function wander(reach = maxX()): Step | null {
  const gait = weighted(GAITS.filter(([g]) => knows(g)))
  return walk(reach, gait, GAIT_SPEED[gait])
}

// little routines: a few moves strung together, now and then, so Clawd seems to have a plan
const ROUTINES: [number, () => (Step | null)[]][] = [
  [1, () => [wander(), once('lookAround'), once('point')]],
  [2, () => [walk(maxX(), 'run', 0.9), once('startHop'), once('wave')]],
  [3, () => [walk(maxX(), 'crabRun', 0.35), once('Jumping')]],
  [3, () => [once('turning'), once('hula'), once('wave')]],
  [4, () => [once('thinking'), once('lightbulb'), once('excitedPick')]],
  [4, () => [wander(), once('meditate')]],
  [5, () => [once('LookingAroundEyesOnly'), once('facepalm')]],
  [6, () => [once('Jumping'), once('Dizzy'), once('sway')]],
  [7, () => [once('danceOnce'), once('breakOnce'), once('confettiCine')]],
  [8, () => [once('sparkCine'), once('excitedPick')]],
]
const routines = () => ROUTINES.filter(([lv]) => lv <= levelNow()).map(([, r]) => r)

// A one-line readout another mod hands over to draw beside Clawd, on the caption's row, so the
// two never share a cell: Clawd strolls only to the right of it. Each entry is that mod's
// published line ({ full, compact } runs of Text props) and the name it publishes under.
type Segment = { children: string; color?: string; bold?: boolean; dimColor?: boolean }
type SideLine = { full: Segment[]; compact: Segment[] }
const SIDE = { plugin: 'token-weather', key: 'line' } as const
const HOSTS = { plugin: 'clawdsito', key: 'hosts' } as const
const SIDE_GAP = 3 // a column of margin on the left, two between the line and Clawd's range
const SIDE_SEP = ' │ ' // between the readout and Clawd's own caption on that line
const PET_ROOM = 12 // columns Clawd keeps to stroll in, beyond its own width
const CAP_ROOM = 18 // columns kept for what Clawd is doing when deciding if the line fits (it is cut past that)

/** Tells token-weather whether Clawd draws its line (and so it should not draw its own). */
async function syncHosts($: Dollar) {
  await $.state.set(HOSTS, pet.hidden || !hosting || !sideCache ? [] : ['token-weather']).catch(() => {})
}

function hostingRoom($: Dollar, available: boolean) {
  if (hosting === available) return
  hosting = available
  // state writes are prohibited during ui.render; publish after this render finishes.
  $.clock.after(0, () => void syncHosts($))
}

// the other mods' values Clawd follows, each named where it is read (the engine lists them)
const TW_READINGS = { plugin: 'token-weather', key: 'readings' } as const
const BLAST_HELD = { plugin: 'blast-radius', key: 'held' } as const
const HUD_ROWS = { plugin: 'hud-pane', key: 'rows' } as const
const REPLAY_STATE = { plugin: 'replay-theater', key: 'state' } as const
const ACHIEVEMENT = { plugin: 'achievements', key: 'latest' } as const
type OtherGet = (ref: { plugin: string; key: string }) => Promise<{ value?: unknown }>
/** A read of another plugin's value: undefined when that plugin is not here. */
const valueOf = (read: Promise<{ value?: unknown }>) => read.then(r => r.value).catch(() => undefined)

const isSegments = (v: unknown): v is Segment[] => Array.isArray(v) && v.every(seg => seg && typeof seg.children === 'string')
const asLine = (v: unknown): SideLine | null =>
  v && typeof v === 'object' && isSegments((v as SideLine).full) && isSegments((v as SideLine).compact) ? (v as SideLine) : null
type Reading = { percent?: number }
const lastPercent = (v: unknown) => (Array.isArray(v) && v.length ? Number((v[v.length - 1] as Reading).percent) || 0 : 0)
type ReplayState = { isOpen?: boolean; index?: number }
type Held = { decision?: string | null } | null

/** Takes in one state write of the mods Clawd follows; true when something Clawd shows changed. */
let cheeredAt = 0 // the achievement Clawd last celebrated, by when it was unlocked
function follow(plugin: string, key: string, value: unknown): boolean {
  if (plugin === 'token-weather' && key === 'line') {
    sideCache = asLine(value)
    return true
  }
  if (plugin === 'hud-pane' && key === 'rows') {
    hudRows = Array.isArray(value) ? value.filter(isSegments) : []
    return true
  }
  if (plugin === 'token-weather' && key === 'readings') {
    const was = context
    context = lastPercent(value)
    return (was >= CROWDED) !== (context >= CROWDED)
  }
  if (plugin === 'blast-radius' && key === 'held') {
    const was = blastHeld
    blastHeld = !!value && (value as Held)?.decision == null
    return was !== blastHeld
  }
  if (plugin === 'achievements' && key === 'latest') {
    // an achievement unlocked (only a new one: the value seen at start is no news)
    const got = value as { name?: string; at?: number } | null
    if (!got?.at || got.at <= cheeredAt) return false
    const fresh = cheeredAt > 0
    cheeredAt = got.at
    if (!fresh || onJob()) return false
    shot = { clip: or('danceCine', 'danceOnce'), until: clockNow() + clipMs(or('danceCine', 'danceOnce')) }
    playing = ''
    note = `🏆 ${got.name ?? ''}!`
    noteUntil = clockNow() + 6000
    noteColor = '#efb154'
    return true
  }
  if (plugin === 'replay-theater' && key === 'state') {
    const r = (value ?? {}) as ReplayState
    const was = replayOpen
    replayOpen = !!r.isOpen
    const moved = replayOpen && was && typeof r.index === 'number' && r.index !== replayIndex
    replayIndex = typeof r.index === 'number' ? r.index : -1
    if (moved && !onJob()) {
      shot = { clip: 'point', until: clockNow() + clipMs('point') } // a new step: Clawd points at it
      playing = ''
    }
    return was !== replayOpen || moved
  }
  return false
}

/** What Clawd follows, as it stands at start (a mod that wrote before Clawd loaded). */
async function catchUp($: Dollar) {
  follow('token-weather', 'line', await valueOf(($.state.get as unknown as OtherGet)(SIDE)))
  follow('token-weather', 'readings', await valueOf(($.state.get as unknown as OtherGet)(TW_READINGS)))
  follow('blast-radius', 'held', await valueOf(($.state.get as unknown as OtherGet)(BLAST_HELD)))
  follow('hud-pane', 'rows', await valueOf(($.state.get as unknown as OtherGet)(HUD_ROWS)))
  follow('replay-theater', 'state', await valueOf(($.state.get as unknown as OtherGet)(REPLAY_STATE)))
  // what was unlocked before Clawd loaded is no news: remember it without dancing
  if (!cheeredAt) cheeredAt = ((await valueOf(($.state.get as unknown as OtherGet)(ACHIEVEMENT))) as { at?: number } | undefined)?.at || 1
}

/** Reread the accepted value: a later hook may have rewritten the attempted write. */
async function readFollowed($: Dollar, plugin: string, key: string) {
  if (plugin === 'token-weather' && key === 'line') return valueOf(($.state.get as unknown as OtherGet)(SIDE))
  if (plugin === 'token-weather' && key === 'readings') return valueOf(($.state.get as unknown as OtherGet)(TW_READINGS))
  if (plugin === 'blast-radius' && key === 'held') return valueOf(($.state.get as unknown as OtherGet)(BLAST_HELD))
  if (plugin === 'hud-pane' && key === 'rows') return valueOf(($.state.get as unknown as OtherGet)(HUD_ROWS))
  if (plugin === 'replay-theater' && key === 'state') return valueOf(($.state.get as unknown as OtherGet)(REPLAY_STATE))
  if (plugin === 'achievements' && key === 'latest') return valueOf(($.state.get as unknown as OtherGet)(ACHIEVEMENT))
  return undefined
}

/** Asks the machine its hour now and then: late at night Clawd gets sleepy sooner. */
async function checkNight($: Dollar, now: number) {
  if (now - nightCheckedAt < NIGHT_CHECK_MS) return
  nightCheckedAt = now
  try {
    const { stdout } = await $.process.run(['date', '+%H'], { timeoutMs: 2000 })
    const hour = Number(stdout.trim())
    if (Number.isFinite(hour)) night = hour >= 23 || hour < 6
  } catch {
    // no processes here (the desktop's own host): Clawd keeps day hours
  }
}

/**
 * The one line of text the band shows beside Clawd: the readout, whole or without its chart,
 * then Clawd's caption in a fixed room. Its width is what Clawd's range gives up; none when
 * even the short form leaves Clawd too little room.
 */
function fitSide(line: SideLine | null, total: number): { segments: Segment[]; width: number } {
  if (!line) return { segments: [], width: 0 }
  const caption = widthOf(`${nameOf()} ${badge()} · `) + Math.max(widthOf(songNow()), CAP_ROOM)
  const room = total - sizeOf() - PET_ROOM - SIDE_GAP - widthOf(SIDE_SEP) - caption
  for (const segments of [line.full, line.compact]) {
    const width = segments.reduce((w, seg) => w + widthOf(seg.children), 0)
    if (width <= room) return { segments, width: SIDE_GAP + width + widthOf(SIDE_SEP) + caption }
  }
  return { segments: [], width: 0 }
}

const SAVED_SETTINGS = ['size', 'name', 'still', 'hd', 'sound', 'hat'] as const
let directory = ''
let journalKey = ''
let journal: Journal | undefined
let dirty = false
let previous: Pet | undefined
let pending: Promise<void> = Promise.resolve()

function serialized<T>(task: () => Promise<T>): Promise<T> {
  const result = pending.then(task)
  pending = result.then(() => {}, () => {})
  return result
}

async function claudeDir($: Dollar) {
  if (directory) return directory
  const configured = await $.env.get('CLAUDE_CONFIG_DIR')
  const home = (await $.env.get('HOME')) || (await $.env.get('USERPROFILE'))
  if (!configured && !home) throw new Error('Clawd cannot locate the Claude configuration directory: set CLAUDE_CONFIG_DIR.')
  directory = configured || `${home}/.claude`
  return directory
}
async function legacySave($: Dollar, dir: string): Promise<Saved | undefined> {
  const file = `${dir}/clawd-pet.json`
  if (!(await $.fs.exists(file).catch(() => false))) return undefined
  try { return JSON.parse(await $.fs.read(file)) as Saved } catch {
    throw new Error('Clawd could not read clawd-pet.json; the existing save was left untouched.')
  }
}

function readSaved($: Dollar): Promise<Saved> {
  // Keep a read from straddling this runtime's archive rotation. Other runtimes
  // write independent keys; their latest completed records appear on refresh.
  return serialized(() => loadSaved($))
}

async function loadSaved($: Dollar): Promise<Saved> {
  const dir = await claudeDir($)
  const records = new Map<string, Journal>()
  for (const key of await $.store.keys()) {
    if (!key.startsWith('journal:') || key === journalKey) continue
    const part = await $.store.get(key) as Journal | undefined
    if (part?.base?.pet && Array.isArray(part.changes) && part.tokens && typeof part.tokens === 'object') records.set(key, part)
  }
  for (const entry of await $.fs.list(`${dir}/clawd-pet-history`).catch(() => [])) {
    if (entry.kind !== 'file' || !entry.name.endsWith('.json')) continue
    try {
      const part = JSON.parse(await $.fs.read(`${dir}/clawd-pet-history/${entry.name}`)) as Journal
      if (part.base?.pet && Array.isArray(part.changes) && part.tokens && typeof part.tokens === 'object') records.set(`journal:${entry.name.slice(0, -5)}`, part)
    } catch { /* a new immutable archive may still be being written; retry on the next refresh */ }
  }
  if (journal) records.set(journalKey, journal)
  // Consistent tie ordering for changes made in the same millisecond, on both surfaces.
  const parts = [...records].sort(([a], [b]) => a.localeCompare(b)).map(([, part]) => part)
  let base = await legacySave($, dir)
  if (!base) {
    base = parts.map(part => part.base).sort((a, b) => (a.pet?.savedAt ?? 0) - (b.pet?.savedAt ?? 0))[0]
    if (!base) base = {
      pet: (await $.store.get('pet').catch(() => undefined)) as Pet | undefined,
      tokens: (await $.store.get('tokens').catch(() => undefined)) as DayTokens | undefined,
    }
  }
  base.pet ??= { food: 80, love: 60, xp: 0, hidden: false, savedAt: await $.clock.now() }
  if (!journal) {
    journal = { base: JSON.parse(JSON.stringify(base)) as Saved, changes: [], tokens: {} }
    journalKey = `journal:${crypto.randomUUID()}`
    dirty = true
    parts.push(journal)
  }
  return mergeSaved(base, parts)
}

function loadedPet(pet: Pet) { previous = { ...pet } }

async function writeJournal($: Dollar) {
  if (!journal || !dirty) return
  const text = JSON.stringify(journal)
  // The plugin store has a 4 MiB total limit. Small active records use it; completed
  // chunks go to unique files that no other session rewrites. Never delete before writing.
  if (text.length < 64_000) {
    try { await $.store.set(journalKey, journal); dirty = false; return } catch (err) {
      $.ui.log(`clawdsito: plugin store unavailable (${err}); archiving this save instead`)
    }
  }
  const dir = await claudeDir($)
  await $.fs.write(`${dir}/clawd-pet-history/${journalKey.slice(8)}.json`, text)
  // A leftover store copy is harmless: readSaved deduplicates by the archive id.
  await $.store.delete(journalKey).catch(() => {})
  journal = { base: journal.base, changes: [], tokens: {} }
  journalKey = `journal:${crypto.randomUUID()}`
  dirty = false
}

function persist($: Dollar, apply: () => void): Promise<void> {
  // Serialize mutations as well as writes, so rotating a chunk cannot strand new gains.
  return serialized(async () => { apply(); await writeJournal($) }).catch(err => { $.ui.log(`clawdsito: save failed: ${err}`) })
}

/** Only changed settings and actual care gains are recorded; stale snapshots never overwrite them. */
async function savePet($: Dollar, pet: Pet, love: number) {
  if (!journal) await readSaved($)
  const settings: Record<string, unknown> = {}
  for (const key of SAVED_SETTINGS) if (pet[key] !== previous?.[key]) settings[key] = pet[key] ?? null
  previous = { ...pet }
  const at = pet.savedAt
  await persist($, () => {
    if (love || Object.keys(settings).length) {
      journal!.changes.push({ at, food: 0, love, settings })
      dirty = true
    }
  })
}

async function addTokens($: Dollar, day: string, tokens: number): Promise<DayTokens> {
  if (!journal) await readSaved($)
  await persist($, () => {
    if (tokens > 0) {
      journal!.tokens[day] = (journal!.tokens[day] ?? 0) + tokens
      dirty = true
    }
  })
  return (await readSaved($)).tokens ?? {}
}

/** Care and changed settings go to this session's journal; hidden remains session-local. */
async function save($: Dollar) {
  pet.savedAt = clockNow()
  const love = loveGains
  loveGains = 0
  await savePet($, pet, love)
}

/** Rereads the lifetime token count: stats-cache.json's days, then this mod's own days since. */
async function readTokens($: Dollar) {
  statsReadAt = clockNow()
  const dir = await claudeDir($)
  try {
    const stats = JSON.parse(await $.fs.read(`${dir}/stats-cache.json`)) as {
      lastComputedDate?: string
      dailyModelTokens?: { date: string; tokensByModel?: Record<string, number> }[]
    }
    statsBase = (stats.dailyModelTokens ?? []).reduce((sum, d) => sum + Object.values(d.tokensByModel ?? {}).reduce((a, b) => a + b, 0), 0)
    statsThrough = stats.lastComputedDate ?? ''
  } catch {
    // no stats yet: the turns this mod counted are all there is
  }
  liveDays = (await readSaved($)).tokens ?? {}
}

/** Adds a finished turn's tokens to today, and drops the days stats-cache.json now counts itself. */
async function countTokens($: Dollar, tokens: number) {
  liveDays = await addTokens($, dayOf(clockNow()), tokens)
}

// what Clawd plays between turns; the band is never shorter than the tallest of them
const RESTING = [...FLOURISH.map(([c]) => spriteOf(c)), 'Swaying', 'Meditating', 'Disappointed', ...MOVING]
const floors: Record<number, number> = {}
const rowsOf = (name: string, size: number) => {
  const s = sub(name, size)
  return s.rows - s.top
}

/**
 * The band's height, steady so the prompt does not jump with every animation: at least the
 * tallest resting animation, grown at once for a taller one, and kept grown through the turn
 * and HOLD_MS after it.
 */
function bandRows(now: number): number {
  const size = drawingSize()
  // a picture: its box, and a row above for the hop
  if (hdOn()) return picRows(size) + 1
  // resting animations, and walking with the two rows a hop over the caption takes
  const floor = (floors[size] ??= Math.max(...RESTING.map(n => rowsOf(n, size) + (MOVING.has(n) ? 2 : 0))))
  const need = Math.max(floor, rowsOf(spriteOf(playing || 'stand'), size) + Math.ceil(liftAt(Math.round(x)) / 2))
  if (held.size !== size || need >= held.rows) held = { size, rows: need, until: now + HOLD_MS }
  else if (working) held.until = now + HOLD_MS
  else if (now >= held.until) held = { size, rows: need, until: now + HOLD_MS }
  return held.rows
}

/** Its mood fades at one rate whether or not a session is open. */
function decay(now: number) {
  const minutes = (now - lastDecay) / 60_000
  lastDecay = now
  pet.love = clamp(pet.love - minutes / 12)
}

/**
 * How long until Clawd next has something to show: the next frame of a moving clip (at most
 * 1000 / TICK_MS a second), the end of a still pose, slower asleep, and nothing at all hidden.
 */
const stepLeft = (now: number) =>
  step.until !== undefined ? step.until - now : step.to !== undefined ? TICK_MS : stepAt + clipMs(step.clip) - now

function waitMs(now: number): number | null {
  if (pet.hidden) return null
  if (band === null && desktop === null && compact === null) return 500
  if (shownMood === 'sleep' && !shot) return now - lastActive > DEEP_SLEEP_MS ? 5000 : SLEEP_FRAME_MS
  const c = clipOf(playing)
  if (step.to !== undefined && !shot) return glide ? Math.max(1, Math.min(TICK_MS, Math.ceil(glide.at + glideMs(glide) - now))) : TICK_MS
  if (c.end === c.start && !shot) {
    const left = step.until !== undefined ? step.until - now : 500
    return Math.max(TICK_MS, Math.min(1000, left))
  }
  // the next frame that looks different; a run of identical frames needs no wake-up
  const frameMs = 1000 / c.fps
  const same = anim(c.sp).same
  const len = c.end - c.start + 1
  const n = Math.floor((now - playingAt) / frameMs)
  const at = (k: number) => same[c.start + (c.loop || shot ? k % len : Math.min(k, len - 1))]
  let k = n + 1
  while (k < n + len && at(k) === at(n)) k++
  if (!c.loop && !shot && k >= len) return Math.max(TICK_MS, Math.min(1000, stepLeft(now)))
  // a clip played once must not stay frozen on its last frame: wake the moment it ends
  return Math.max(shot ? 1 : TICK_MS, Math.min(1000, playingAt + k * frameMs - now, shot ? shot.until - now : 1000))
}

/** Runs one tick, then waits until the next is due; an event that wakes Clawd calls kick. */
async function loop($: Dollar) {
  await syncClock($)
  const now = clockNow()
  void checkNight($, now)
  if (now - lastSave >= SAVE_EVERY_MS) {
    lastSave = now
    decay(now)
    void save($)
  }
  tick($)
  const ms = waitMs(clockNow())
  ticker = ms === null ? undefined : $.clock.after(ms, () => void loop($))
}

function kick($: Dollar) {
  ticker?.cancel()
  ticker = $.clock.after(0, () => void loop($))
}

/** A picture the terminal would not take: why decides whether that is for now or for good. */
function refused($: Dollar, why: string) {
  if (/no Image of its own is mounted|not mounted/i.test(why)) return // between drawings
  if (/not asked yet|has not yet said|blit again/i.test(why)) {
    // the terminal (Ghostty) has not been asked about pictures yet, or has just been asked (a new or
    // resumed session): stay a picture, which shows once it answers, never blocks in between
    $.clock.after(/blit again/i.test(why) ? 500 : 3_000, () => $.ui.invalidate('ui.render'))
    return
  }
  hd = false
  if (/bg worker/i.test(why)) {
    background = true
    // the session is in the background (the agents view): pictures come back the moment it returns,
    // so look again every couple of seconds, without counting this against the terminal
    hdRetryAt = clockNow() + 2_000
    $.ui.invalidate('ui.render')
    return
  }
  background = false
  hdRefusals += 1
  // never for good: a terminal that refused at start (a new or resumed session) often takes pictures
  // a little later, so try again after a minute, then every few minutes, with no /pet hd needed
  hdRetryAt = clockNow() + (hdRefusals < HD_TRIES ? 60_000 : HD_RETRY_LATER_MS)
  $.ui.log(`clawdsito: pictures refused (${why}); using blocks, trying pictures again soon`)
  $.ui.invalidate('ui.render')
}

function tick($: Dollar) {
  if (pet.hidden) return
  const now = clockNow()
  if (retryPictures(now)) {
    $.ui.invalidate('ui.render') // draw the picture again; its next blit says if it holds
    return
  }
  const changed = settle(now)
  if ((ball?.n ?? 0) !== ballDrawn && (desktop || band)) {
    $.ui.invalidate('ui.render')
    return
  }
  if (desktop && (changed || spotNow() !== desktop.at || captionText() !== desktop.caption)) {
    $.ui.invalidate('ui.render')
    return
  }
  if (compact && (playing !== compact.clip || captionText() !== compact.caption)) {
    $.ui.invalidate('ui.render')
    return
  }
  if (band === null) return
  if (Math.min(bandRows(now), band.maxRows) !== band.rows || captionText() !== cap.text) {
    $.ui.invalidate('ui.render')
    return
  }
  // deep asleep: the frame on screen stays
  if (!changed && !shot && shownMood === 'sleep' && now - lastActive > DEEP_SLEEP_MS) return
  const f = frameNow(now)
  const flip = facing < 0 && !onJob()
  const lift = liftAt(Math.round(x))
  const key = `${playing}:${anim(spriteOf(playing)).same[f]}:${Math.round(x)}:${flip}:${band.cols}:${lift}`
  if (key === lastPaint) return
  lastPaint = key
  if (band.image && hasPicture(playing)) {
    // the picture moves by a redraw (a step along, a hop), and changes frames by a blit
    if (Math.round(x) !== band.x || hopRows(lift) !== band.hop) {
      $.ui.invalidate('ui.render')
      return
    }
    const pic = picture($.plugin.root, spriteOf(playing), f, drawingSize(), flip)
    void $.ui.blit({ requestId: band.requestId, key: picKey(drawingSize()), source: pic.source }).then(
      r => ('deny' in r && r.deny ? refused($, r.deny) : (hdRefusals = 0)),
      err => refused($, String((err as Error)?.message ?? err)), // a refusal may come as a rejection
    )
    return
  }
  if (band.image) {
    $.ui.invalidate('ui.render') // from a picture to blocks: another element
    return
  }
  if (!background) {
    const columns = band.cols - band.laneLeft
    const cells = scene(sub(spriteOf(playing), drawingSize()), f, columns, band.rows, Math.round(x) - band.laneLeft, flip)
    void $.ui.blit({ requestId: band.requestId, key: RASTER_KEY, columns, rows: band.rows, cells }).catch(() => {})
  }
}

const captionNow = () => {
  const said = noteNow()
  if (said) return said
  if (shownMood === 'alarm' || shownMood === 'ask') return CAPTION[shownMood]
  return shownMood === 'sleep' && night ? 'es tarde… zzz' : shownMood === 'idle' && song?.playing ? 'bailando' : CAPTION[shownMood]
}
/** The level won by playing, always beside Clawd's name. */
const badge = () => `Lvl ${game.level}`
let lineColumns = 160 // the band's width at its last drawing: how much of the song fits
/** One thing at a time, so Clawd keeps its room: what it says or needs seen comes before the song, and the song before what it is up to. */
const songNow = () => (song?.playing && !noteNow() && !['alarm', 'ask', 'crowded'].includes(shownMood) ? songLine(song, lineColumns) : '')
const doingNow = () => (songNow() ? '' : captionNow())
const captionText = () => `${nameOf()} ${badge()} · ${songNow() || doingNow()}`

const base = (path: string) => path.split(/[\\/]/).filter(Boolean).pop() ?? path

/** Terminal columns a string takes: East Asian wide and emoji count two. */
const widthOf = (text: string) =>
  [...text].reduce((w, ch) => w + (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]|\p{Extended_Pictographic}/u.test(ch) ? 2 : 1), 0)

function say($: Dollar, text: string, color = tint(), ms = 3000) {
  note = text
  noteColor = color
  noteUntil = clockNow() + ms
  $.ui.invalidate('ui.render')
  $.clock.after(ms, () => $.ui.invalidate('ui.render'))
}

// The news of the game. Outside the terminal a toast always carries the plugin's name, so there
// they are drawn on a row of Clawd's own; the toast is left for when that row is not on screen.
const ALERT_MS = 7000
let alerts: { text: string; until: number }[] = []
let bandSurface = '' // where the band was last drawn; '' while it is not
function tell($: Dollar, text: string) {
  if (bandSurface === 'terminal') { $.ui.toast(text, { place: 'bar', timeoutMs: ALERT_MS }); return }
  if (!bandSurface) { $.ui.toast(text); return }
  alerts = [...alerts.filter(a => a.until > clockNow()), { text, until: clockNow() + ALERT_MS }].slice(-3)
  $.ui.invalidate('ui.render')
  $.clock.after(ALERT_MS, () => $.ui.invalidate('ui.render'))
}
async function rename($: Dollar, raw: string): Promise<string> {
  if (!raw.trim()) return `Se llama ${nameOf()}. Para cambiarlo: /nombre Bruno`
  if (!(await trade($, 'nombre', { name: raw }))) return playError || 'Ese nombre no se puede usar.'
  react($, 'wave')
  say($, `¡decime ${nameOf()}!`)
  return `Ahora se llama ${nameOf()}.`
}

// --- the game: the save, mining, and the backpack's pane ---
const BAG = 'clawd'
const CAPTION_ROOM = 28 // the cells kept for what Clawd is doing, whatever it says
const LANE_CAPTION = 18 // the same on the desktop, where the lane comes first
const SMALL_CAPTION = 9 // and in a window narrower than SMALL_WINDOW cells, where a longer one is cut short
const SMALL_WINDOW = 80
const LETTER = 0.85 // the desktop's letters are this much of a cell wide, on average
const MENU_CELLS = 11 // the room the menu button takes on the desktop
const BAG_CELLS = 16 // the room the backpack's button takes at the band's right end
/** The last button of the panel pressed there, and how many so far. */
let pressed = { key: '', n: 0 }
/** The key each button took when pressed. It never goes back to the old one: the app would find it, focus it and scroll to it. */
const pressedAs: Record<string, number> = {}
let bagTimer: Timer | undefined
/**
 * The desktop app swaps the whole menu for each new drawing, and one that is scrolled down jumps back up. So while
 * it is, only what matters redraws it: not Clawd's next move (out of sight up there), nor a clock's next second.
 */
let bagRow = 0
let bagDraws = 0
let bagKeys = new Set<string>() // the buttons of the last drawing, by the key they took
let bagHeld = { on: false, at: 0 } // a button that kept the focus, and since when
let bagDrops = 0 // how many times the menu was drawn again to take it away
let bagDrawn: { sign: string; tree: RenderElement; until: number } | null = null // `until`: when the first thing it counts down to is due
const RESTLESS = new Set(['xp', 'ago', 'left', 'duelWait', 'doing', 'next', 'heard', 'giant'])
/** Of the friends, what is worth redrawing a scrolled menu for: who they are and what waits, not how they are doing. */
const crewSign = () => crew && { ...crew, players: crew.players.map(p => [p.id, p.friend]) }
const COMMANDS = [
  ['cazar', 'Clawd sale a cazar (cada minuto)'], ['aventura', 'Clawd pelea con algo grande (cada hora)'], ['curar', 'Clawd toma una poción'],
  ['talar', 'Clawd trae madera (un trabajo cada 5 minutos)'], ['pescar', 'Clawd trae peces (un trabajo cada 5 minutos)'],
  ['recoger', 'Clawd junta fruta (desde el área 3)'], ['minar', 'Clawd busca monedas y rubíes (desde el área 5)'], ['cultivar', 'Clawd planta una semilla (desde el área 4)'],
  ['entrenar', 'Una pregunta por experiencia (cada 15 minutos)'], ['calabozo', 'El dragón del área: vencerlo abre la que sigue'],
  ['diario', 'El premio de cada día'], ['semanal', 'El premio de cada semana'], ['esperas', 'Qué puede hacer Clawd ahora y cuánto falta para el resto'],
  ['wiki', 'Abre la wiki: qué hace cada cosa y todos los números del juego'], ['pelota', 'Tirarle a Clawd la pelota o el juguete elegido'], ['perfil', 'Nivel, vida, ataque, defensa y equipo de Clawd'], ['menu', 'Abre el menú de Clawd en el panel'], ['jugar', 'Abre el menú de Clawd en el panel'],
  ['cuenta', 'Entra con Google para jugar con amigos y seguir la misma partida en otra computadora; /cuenta salir la desvincula'],
  ['amigos', 'Tus amigos; /amigos APODO para agregar uno (la primera vez, es tu propio apodo); /amigos salir'],
  ['grupo', 'Arma un grupo para el dragón: /grupo APODO invita a un amigo'], ['personalizar', 'Cambia el color, el sombrero y el nombre de Clawd'],
  ['duelo', 'Desafía a un amigo: /duelo APODO'], ['regalar', 'Regala monedas: /regalar APODO 500 (los objetos, desde el menú)'],
  ['nombre', 'Cambia el nombre de Clawd: /nombre Bruno'],
  ['mochila', 'Abre la mochila de Clawd'], ['taller', 'Abre el taller: fabricar, encantar y cambiar'], ['tienda', 'Abre la tienda de Clawd'], ['historial', 'Lo último que hizo Clawd'], ['mejoras', 'Mejoras para todos los que juegan'], ['areas', 'Lo que se desbloquea en cada área'], ['vacio', 'El vacío: lo que se junta entre todos para abrirlo, y cómo entrar'], ['estilo', 'La tienda de estilo, que se paga con la onda'], ['eternidad', 'Los dragones eternos'], ['galaxia', 'El mapa de planetas y sus calabozos'], ['fiesta', 'La fiesta del momento'], ['codigo', 'Usa un código de regalo'], ['banco', 'Guarda monedas, que dan más experiencia'], ['alquimia', 'Prepara pociones que mejoran a Clawd por dos horas'], ['retos', 'La misión épica, el ultraentrenamiento, la cima y el vacío'], ['caballo', 'El caballo: entrenarlo, criarlo y correr'], ['loteria', 'El pozo de hoy; /loteria 3 compra tres boletos'], ['santevil', 'Clawd le pega a Santevil, el jefe de todos en Navidad (cada hora)'], ['coleccion', 'Las cartas, la baraja y los artefactos'], ['mano', 'La mano de cartas de cada día'], ['mascotas', 'Las mascotas de Clawd: pasearlas, fusionarlas y competir'], ['gremio', 'El gremio: asaltar juntos y cobrar cada semana'], ['oficios', 'En qué se está haciendo bueno Clawd'], ['logros', 'Los logros, para cobrar monedas épicas y títulos'], ['apuestas', 'Dados, vasos, tragamonedas y veintiuno, con monedas del juego'], ['minijefe', 'Llama a tus amigos contra un minijefe (cada 12 horas)'], ['arena', 'Abre la arena para tus amigos (una por día)'], ['evento', 'Suma a Clawd al evento de un amigo'], ['mision', 'La misión de Clawd: pedirla, ver cómo va o cobrarla'], ['navidad', 'El evento de Navidad: regalos, árbol y calendario'],
] as const

// 'partida' and 'game' are where the first version of the game kept its save: read once, then left
// alone, since a session still running that version would write over this one
const GAME_KEY = 'aventura'
const SEAT = 'cuenta' // this computer's key to the account; without one the game stays on this computer
const KEPT = 'partida-cuenta' // the account's game as last seen, to draw before the server answers
const SEEN = 'visto' // the last fights, duels and gifts told on this computer
let account = ''
let playError = '' // why the last play could not be made, when it was not the rules
const NO_LINK = 'No hay conexión con el servidor. Probá de nuevo en un rato.'
const UNLINKED = 'Esta computadora ya no está vinculada.'
async function savedGame($: Dollar): Promise<Game> {
  const seat = (await $.store.get(SEAT).catch(() => undefined)) as { secret?: string } | undefined
  account = seat?.secret ?? ''
  if (account) return asGame(await $.store.get(KEPT))
  const saved = await $.store.get(GAME_KEY)
  return saved ? asGame(saved) : fromFirst((await $.store.get('partida')) ?? (await $.store.get('game')))
}
async function loadGame($: Dollar) {
  game = await savedGame($)
}

/** One request to the server; a string is what to tell when it could not be done. */
/** The server already runs a newer version than this one. */
let newBuild = false
let asks = 0 // requests sent so far, and the one the game drawn came with
let gameOfAsk = 0
async function ask($: Dollar, op: string, body: Record<string, unknown> = {}): Promise<any> {
  let got: any = null
  const turn = ++asks
  try {
    const { text } = await $.http.fetch(CREW_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ op, build: BUILD, ...(account ? { secret: account } : {}), ...body }), timeoutMs: 15_000 })
    got = JSON.parse(text)
  } catch (err) {
    $.ui.log(`clawdsito: request failed: ${err}`)
    return NO_LINK
  }
  if (Number.isFinite(got?.build)) {
    const was = newBuild
    newBuild = got.build > BUILD
    if (newBuild && !was) tell($, 'Hay una versión nueva. Se instala con un botón, desde el menú.')
  }
  if (typeof got?.error !== 'string') return got ? { ...got, turn } : NO_LINK
  if (got.error === UNLINKED) await unlink($)
  return got.error.replace(/[<>\n\r]/g, '').slice(0, 200)
}
/** Forgets the account here: the game this computer had on its own comes back. */
async function unlink($: Dollar) {
  for (const key of [SEAT, KEPT, SEEN]) await $.store.delete(key).catch(() => {})
  crew = null
  crewTimer?.cancel()
  await loadGame($)
  lastPaint = ''
  $.ui.invalidate('ui.render')
}
/** Keeps the game the server sent, its waits moved to this computer's clock. */
async function takeGame($: Dollar, got: any) {
  // an answer asked for before the one already here is older news: a slow look must not undo a play
  if (!got?.game || got.turn < gameOfAsk) return
  gameOfAsk = got.turn
  const next = asGame(got.game)
  const off = clockNow() - (typeof got.now === 'number' ? got.now : clockNow())
  for (const what of Object.keys(next.next) as Wait[]) next.next[what]! += off
  const before = game
  game = next
  lastPaint = ''
  await $.store.set(KEPT, next).catch(err => $.ui.log(`clawdsito: game copy not kept: ${err}`))
  earned($, before)
  // sin haber mirado antes, no se sabe desde cuándo
  if (crew && next.shared > before.shared) tell($, `Tu pareja cazó para los dos: +${num(next.shared - before.shared)} monedas.`)
}
/** Hats won since then are told, and the pieces of the artifacts that go by pieces. */
function earned($: Dollar, before: Game) {
  for (const [id, hat] of Object.entries(HAT_LIST)) if (hat.goal && !ownsHat(before, id) && ownsHat(game, id)) tell($, `¡${nameOf()} ganó un sombrero! ${hat.label}: está en Personalizar, en el menú.`)
  if (before.last) for (const p of game.pets) if (isSpecial(p.kind) && !before.pets.some(q => q.id === p.id) && game.pets.length > before.pets.length) {
    const { one, gift, gives } = infoOf(p.kind)
    void jot($, 'mascota', `Llegó ${one}`, [], p.kind)
    tell($, `¡Llegó ${one}! ${gift}: ${gives}.`)
    react($, or('confettiCine', 'startHop'))
  }
  // otra partida, o la primera vez en esta computadora: nada es nuevo
  if (before.last) for (const { id, built } of newParts(before, game)) {
    const { label, gives, parts } = RELICS[id]
    void jot($, 'coleccion', built ? `Armó un artefacto: ${label}` : `Pieza: ${label}`, [], id)
    tell($, built ? `¡${label}, armada! ${gives}.`.replace(/^¡((?:Reloj|Tomo|Pico|Cinturón|Dientes).*), armada!/, (_, name) => `¡${name}, ${name.startsWith('Dientes') ? 'armados' : 'armado'}!`) : `Encontró una pieza: ${label}, ${partsOf(game, id)} de ${parts.length}.`)
  }
}

/** One play, by name (play.ts): the server makes it for an account, this computer without one. Null when it cannot be. */
/** Buys or picks a toy. */
const pickToy = ($: Dollar, act: 'comprarJuguete' | 'juguete', id: string) => trade($, act, { id })
async function trade($: Dollar, act: string, args: Record<string, unknown> = {}): Promise<Done | null> {
  let out: Done | null = null
  playError = ''
  try {
    const kept = await savedGame($)
    if (account) {
      const got = await ask($, 'jugada', { act, args })
      if (typeof got === 'string') playError = got
      else {
        await takeGame($, got)
        if (got.out) out = { ...got.out, game, was: kept.level }
      }
    } else {
      out = await serialized(async () => {
        const latest = await savedGame($)
        const done = play(latest, act, args, clockNow())
        if (done) await $.store.set(GAME_KEY, done.game)
        game = done?.game ?? latest
        lastPaint = ''
        if (done) earned($, latest)
        return done && { ...done, was: latest.level }
      })
    }
  } catch (err) {
    playError = FULL
    $.ui.log(`clawdsito: game save failed: ${err}`)
  }
  if (out?.failed) tell($, 'Falló: en este vacío a veces se pierde lo que llevaba.')
  if (out?.floated) tell($, `Sin gravedad, se le fue de la mochila: ${countOf(out.floated[0], out.floated[1], num(out.floated[1]))}.`)
  if (out?.sun?.baba) tell($, `¡Una baba de verano! +5 cocos y un ${SIPS[out.sun.baba as SipId].label.toLowerCase()} gratis.`)
  if (out?.sun?.mega) tell($, '¡Encontró una palmera MEGA!')
  for (const { kind, tokens } of (out?.luck ?? []) as Luck[]) { const note = LUCK[kind](tokens)[1]; if (note) tell($, note) }
  if (out?.berry) tell($, 'Encontró una baya épica, para el caballo.')
  if (playError && act !== 'respuesta') tell($, playError)
  if (out?.event && isEvent(out.event)) {
    tell($, `${nameOf()} ${isCalled(out.event) ? 'abrió' : 'encontró'}: ${EVENTS[out.event].label.toLowerCase()}. Tus amigos se pueden sumar: cuantos más, mejor el premio.`)
    void readCrew($)
  }
  if (out?.rose) {
    const { id, level, epic } = out.rose as { id: keyof typeof CAREERS; level: number; epic: number }
    const { label } = CAREERS[id]
    if (epic > 0) tell($, `${label} nivel ${level}: +${epic} monedas épicas.`)
    if (epic > 0) void jot($, 'nivel', `${label} nivel ${level}`, [[`+${epic} épicas`, 'cosa']], CAREERS[id].icon)
  }
  if (out?.finds) {
    const { card, piece, built, epic } = out.finds as Finds
    if (card) void jot($, 'coleccion', `Carta: ${cardName(card)}`, epic ? [[`+${epic} épicas`, 'cosa']] : [])
    if (card && epic) tell($, `¡Completaste las cartas de un área! +${epic} monedas épicas.`)
    else if (card && game.cards[card] === 1) tell($, `Carta nueva: ${cardName(card)}, ${RARITIES[rarityOf(card)]!.label.toLowerCase()}.`)
    if (piece) {
      const { label, gives } = ARTIFACTS[piece as Artifact]
      void jot($, 'coleccion', built ? `Armó un artefacto: ${label}` : `Pieza: ${label}`, [], 'engranaje')
      tell($, built ? `¡${label} armado! ${gives}.` : `Encontró una pieza: ${label}, ${game.parts[piece]} de ${PIECES}.`)
    }
  }
  if (out?.offer) { const o = offerOf(game, clockNow()); if (o) tell($, `Pasó un mercader: da ${countOf(o.get, o.m, num(o.m))} por ${countOf(o.give, o.n, num(o.n))}. Está en Jugar, por una hora.`) }
  if (out?.stray) tell($, `¡Apareció ${PETS[out.stray as PetKind].one}! Está en Jugar, en Mascotas.`)
  if (out?.oddity && isOddity(out.oddity)) { oddOver = null; tell($, `¡${ODDITIES[out.oddity].label}! ${ODDITIES[out.oddity].text} Elegí qué hacer en Jugar.`) }
  if (out?.scales) tell($, `Por ser tan buen mercader, además: ${countOf('escama', out.scales, num(out.scales))}.`)
  // las apuestas también traen `back`, pero ahí es lo que vuelve
  if (out?.back && out.bet === undefined) tell($, `El encantamiento le salió gratis, y encima ganó ${num(out.back)} monedas.`)
  if (out?.vibe) tell($, `+${out.vibe} de onda.`)
  if (out?.mission) tell($, '¡Misión cumplida! El premio está en Jugar, en el menú.')
  $.ui.invalidate('ui.render')
  return out
}

// --- what happened lately, for the menu ---
const DIARY = 'historial'
let diary: Tale[] = []
async function loadDiary($: Dollar) {
  diary = asTales(await $.store.get(DIARY).catch(() => []))
  $.ui.invalidate('ui.render')
}
/** Writes one thing down. `id` names what another open session may write too. */
function jot($: Dollar, kind: Tale['kind'], text: string, bits: (Bit | false)[] = [], icon = '', id = '') {
  const tale = { at: clockNow(), id, kind, text, icon, bits: bits.filter(b => b !== false) as Bit[] }
  return serialized(async () => {
    diary = addTale(asTales(await $.store.get(DIARY)), tale)
    await $.store.set(DIARY, diary)
    $.ui.invalidate('ui.render')
  }).catch(err => $.ui.log(`clawdsito: diary not kept: ${err}`))
}
const coinsBit = (n: number): Bit | false => n > 0 && [`+${num(n)} monedas`, 'monedas']
const xpBit = (n: number): Bit | false => n > 0 && [`+${num(n)} XP`, 'xp']
const stuffBits = (x?: Stuff): Bit[] => !x ? [] : [
  ...(x.goo ? [[`+${x.goo} de baba alienígena`, 'cosa'] as Bit] : []), ...(x.dung ? [[`+${x.dung} de caca alienígena`, 'cosa'] as Bit] : []), ...(x.boxes ? [['+1 caja galáctica', 'cosa'] as Bit] : []),
]
const itemBits = (items: Record<string, number>, sign = '+'): Bit[] => (Object.entries(items) as [Item, number][]).map(([item, n]) => [`${sign}${countOf(item, n, num(n))}`, 'cosa'])
/** What Christmas added to a play. */
const foundBits = (found?: Found): Bit[] => !found ? [] : [
  ...(found.baba ? [['Baba navideña', 'cosa'] as Bit] : []),
  ...(found.gift === null ? [] : [[`+1 ${PRESENTS[found.gift]!.toLowerCase()}`, 'cosa'] as Bit]),
  [`+${found.copos} ${found.copos === 1 ? 'copo' : 'copos'}`, 'xp'],
]
/** What a feast can leave besides its tokens, as a bit and, when it is worth a word, as a note. */
const LUCK: Record<Luck['kind'], (n: number) => [string, string]> = {
  loba: n => [`Lobo rosa: +${n} corazones`, `¡Un lobo rosa! +${n} corazones.`], conejo: () => ['Apareció un conejo', '¡Apareció un conejo! Está en la fiesta, en Jugar: hay que ganarse su confianza.'],
  despierta: n => [`Calabaza despierta: +${n} calabazas`, `¡Una calabaza despierta! +${n} calabazas.`], redondo: () => ['+1 huevo redondo', '¡Un huevo redondo! Con siete se llama al dios conejo.'],
  zanahoria: () => ['+1 zanahoria arcoíris', ''], rosa: () => ['+1 huevo rosa', ''], alma: () => ['+1 alma', ''], orbe: () => ['+1 orbe', ''], campana: () => ['+1 campana', ''],
}
/** What a feast added: its tokens, and in summer palms and slime. */
const partyBits = (out: Done): Bit[] => {
  const token = partyNow(clockNow())?.token
  const sun = out.sun as Sun | undefined
  return [
    ...(out.tokens && token ? [[`+${out.tokens} ${token[out.tokens === 1 ? 0 : 1]}`, 'xp'] as Bit] : []), ...(sun?.palmas ? [[`+${sun.palmas} ${sun.palmas === 1 ? 'palmera' : 'palmeras'}`, 'cosa'] as Bit] : []),
    ...(sun?.mega ? [['+1 palmera MEGA', 'cosa'] as Bit] : []), ...(sun?.baba ? [['Baba de verano: +5 cocos', 'cosa'] as Bit] : []), ...(sun?.healed ? [['Lo curaron los anteojos', 'vida'] as Bit] : []),
    ...((out.luck ?? []) as Luck[]).map(({ kind, tokens }) => [LUCK[kind](tokens)[0], 'cosa'] as Bit),
  ]
}
const foundText = (found?: Found) => found && found.gift !== null ? ` +1 ${PRESENTS[found.gift]!.toLowerCase()}` : ''
const giftBit = (what: GiftKind, n: number, sign: string): Bit => [`${sign}${giftText(what, n)}`, what === 'monedas' ? 'monedas' : 'cosa']

function leveled($: Dollar, before: number) {
  if (game.level <= before) return
  void jot($, 'nivel', `Llegó a nivel ${game.level}`)
  react($, or('sparkCine', 'startHop'))
  tell($, `${nameOf()} llegó a nivel ${game.level}`)
}

/** Plays a job of the game: its clip, then how it went, then what there is to say. */
type Work = { clip: string; next: string | undefined; doing: string; then: () => void }
/** What it was sent to do while still busy: each waits for the one before to end. */
const waiting: Work[] = []
function act($: Dollar, clip: string, next: string | undefined, doing: string, then: () => void) {
  lastActive = clockNow()
  pet.hidden = false
  const work = { clip, next, doing, then }
  if (onJob()) waiting.push(work)
  else startWork($, work)
}
function startWork($: Dollar, { clip, next, doing, then }: Work) {
  const now = clockNow()
  crewDoing = doing.replace('…', '')
  facing = 1 // whatever it works on or fights is drawn on its right
  if (isDuet(clip)) x = Math.max(minX, Math.min(x, duetX()))
  shot = { clip, until: now + clipMs(clip), next, job: true }
  playing = ''
  settle(now) // on screen from the first drawing, the menu's too
  const ms = clipMs(clip) + (next ? clipMs(next) : 0)
  say($, doing, '#efb154', ms)
  $.clock.after(ms, () => {
    shot = null
    then()
    const after = waiting.shift()
    if (after) startWork($, after)
    else kick($)
    $.ui.invalidate('ui.render')
  })
  kick($)
}

const LAST = `${DUO.name}: se pelea de a dos, con la espada y la armadura extremas y una llave cada uno. Se empieza desde Amigos, en el menú.`
const FULL = 'No pude guardar la partida. Probá de nuevo.'
const busy = () => `${nameOf()} está peleando con ${dungeonOf((game.fight ?? game.board)!.dungeon)!.name}. Primero hay que terminar esa pelea.`

async function goTrip($: Dollar, kind: 'cazar' | 'aventura', together = false): Promise<string> {
  await syncClock($)
  const out = await trade($, together ? 'cazarJuntos' : kind, hardOn && canHard(game, kind) ? { hard: true } : {})
  if (!out) {
    const wait = waitOf(game, kind, clockNow())
    return playError || (game.fight || game.board ? busy() : game.waves ? IN_WAVES : wait > 0 ? `${nameOf()} está recuperando el aliento. Puede ${kind === 'cazar' ? 'cazar' : 'salir de aventura'} en ${clockText(wait)}.` : FULL)
  }
  const { foe, died, lost, coins, xp } = out
  const items: Record<string, number> = out.stolen ? {} : out.items
  const taken = out.stolen ? Object.fromEntries((Object.entries(out.items) as [string, number][]).map(([item, n]) => [item, -n])) : {}
  if (out.stolen) tell($, Object.keys(taken).length ? `${foe.name} le robó: ${listItems(taken)}.` : `${foe.name} quiso robarle y no encontró nada.`)
  const drop = listItems(items)
  const found = Object.keys(items)[0]
  void jot($, kind === 'cazar' ? 'batalla' : 'aventura', out.saved ? `El caballo lo salvó de ${foe.name}` : died ? `Cayó contra ${foe.name}` : `Venció a ${foe.name}`, [
    lost > 0 && [`−${num(lost)} de vida`, 'vida'], ...(out.saved ? [['Queda 1 de vida', 'vida'] as Bit] : died ? [[out.game.level < out.was ? '−1 nivel' : 'Perdió su XP', 'vida'] as Bit] : [xpBit(xp), coinsBit(coins), out.epic && (['+1 épica', 'cosa'] as Bit), out.energy && ([`+${out.energy} de energía oscura`, 'cosa'] as Bit), ...itemBits(taken, '−'), out.flames && ([`+${out.flames} ${out.flames === 1 ? 'llama' : 'llamas'}`, 'cosa'] as Bit), out.fuel && ([`+${out.fuel} de combustible`, 'cosa'] as Bit), ...stuffBits(out.stuff), ...itemBits(items), ...foundBits(out.found)]),
  ])
  const last = died ? 'Dizzy' : found ? `Loot_${found}` : 'startHop'
  // with two spouses, the one who helps: the strongest
  const mate = together ? matesOf().sort((a, b) => b.attack + b.defense - a.attack - a.defense)[0] : undefined
  const paired = !!mate && duetX() >= minX
  if (mate) mateLook = { hat: mate.hat, color: mate.color }
  act($, paired ? `Duet_${foe.id}_${last === 'startHop' ? 'JumpingHappy' : last}` : `${kind === 'cazar' ? 'Hunt' : 'Win'}_${foe.id}`, paired ? undefined : last, kind === 'cazar' ? 'cazando…' : 'de aventura…', () => {
    say($, out.saved ? '¡me salvó el caballo!' : died ? 'uf, me ganó' : `+${num(coins)} monedas${drop ? ` +${drop}` : ''}${foundText(out.found)}`, died ? '#e06c5a' : '#77c3ab', 5000)
    leveled($, out.was)
  })
  if (out.saved) return `${nameOf()} iba a caer contra ${foe.name}, pero el caballo lo salvó. Queda 1 de vida: conviene curarse.`
  if (died) return `${nameOf()} se cruzó con ${foe.name}, que le sacó ${lost}, y no aguantó. ${out.game.level < out.was ? `Bajó a nivel ${out.game.level}.` : 'Perdió la experiencia que llevaba.'}`
  return `${nameOf()} venció a ${foe.name} y perdió ${lost} de vida. +${num(coins)} monedas, +${num(xp)} de experiencia${drop ? `, +${drop}` : ''}${stuffBits(out.stuff).map(b => `, ${b[0]}`).join('')}. Le queda ${out.game.life} de ${maxLife(out.game)} de vida.`
}

const IN_WAVES = 'Está en la misión épica. Primero hay que seguir o retirarse, desde Retos.'
let hardOn = false // hunting and adventures in hard mode
const matesOf = () => crew?.players.filter(p => p.wed === 'si') ?? []

/** The last turn of a fight is still on screen. */
const busyFighting = (now: number) => onJob() && now < shot!.until

async function goDungeon($: Dollar, deep = false) {
  await syncClock($)
  if (crew?.party) return tell($, 'Ya estás en un grupo para el dragón.')
  if (await trade($, 'entrar', deep ? { deep } : {})) { bagTab = 'jugar'; say($, `¡es ${dungeonOf(game.fight!.dungeon)!.name}!`, '#efb154', 4000) }
}

async function goStrike($: Dollar, move: Move | 'coquetear') {
  await syncClock($)
  if (busyFighting(clockNow())) return
  const turn = await (move === 'coquetear' ? trade($, 'coquetear') : trade($, 'golpe', { move }))
  if (!turn) return
  const { end, text, coins } = turn
  const dungeon = dungeonOf(turn.dungeon)!
  const id = `dragon${turn.dungeon === TOP ? 15 : turn.dungeon + 1}`
  if (end !== 'sigue') void jot($, 'dragon', end === 'gana' ? `Venció a ${dungeon.name}` : `Cayó contra ${dungeon.name}`, end === 'gana' ? [coinsBit(coins), isAbyssal(turn.dungeon) ? ['+1 salto épico', 'cosa'] : [`Área ${game.area}`, 'cosa']] : [['Quedó con 1 de vida', 'vida']])
  const clip = end === 'gana' ? `Win_${id}` : move === 'cura' || move === 'esquiva' ? `Guard_${id}` : `Fight_${id}`
  act($, clip, end === 'gana' ? or('confettiCine', 'startHop') : end === 'pierde' ? 'Dizzy' : undefined, 'peleando…', () => {
    if (end === 'sigue') return
    say($, end === 'gana' ? `¡vencí a ${dungeon.name}!` : 'uf, me ganó', end === 'gana' ? '#77c3ab' : '#e06c5a', 6000)
    tell($, end === 'gana' ? `¡${nameOf()} venció a ${dungeon.name}! +${num(coins)} monedas${isAbyssal(turn.dungeon) ? ', un salto épico, una esencia y energía oscura' : game.area === AREAS.length && turn.dungeon === AREAS.length - 1 ? ' y una esencia del tiempo' : `. Se abrió el área ${game.area}`}.` : `${dungeon.name} fue demasiado. ${nameOf()} quedó con 1 de vida${isAbyssal(turn.dungeon) ? '' : ' y perdió la llave'}.`)
  })
}

async function goHeal($: Dollar, what: 'pocion' | 'pan' = 'pocion'): Promise<string> {
  if (!(await trade($, 'curar', { what })))
    return playError || (game.fight || game.board ? busy() : game.life >= maxLife(game) ? `${nameOf()} tiene la vida llena.` : what === 'pan' ? 'No queda pan.' : `No quedan pociones. En la tienda salen ${POTION} monedas.`)
  react($, 'excitedPick')
  say($, 'como nuevo', '#77c3ab')
  kick($)
  return `${nameOf()} se curó: ${game.life} de vida. ${what === 'pan' ? '' : `Quedan ${game.potions} pociones.`}`.trim()
}

async function goWork($: Dollar, job: Job): Promise<string> {
  await syncClock($)
  const { clip, doing, label, tiers } = JOBS[job]
  const haul = await trade($, 'trabajar', { job })
  if (!haul) {
    const wait = waitOf(game, 'trabajo', clockNow())
    return playError || (game.fight || game.board ? busy() : tierOf(job, reachOf(game)) < 0 ? `${label} se abre en el área ${tiers[0]}. ${nameOf()} está en la ${game.area}.` : wait > 0 ? `${nameOf()} está descansando. Puede volver a trabajar en ${clockText(wait)}.` : FULL)
  }
  const got = listItems(haul.items) || `${num(haul.coins)} monedas`
  void jot($, 'trabajo', label, [haul.lots && ['Cinco veces más', 'xp'], coinsBit(haul.coins ?? 0), ...itemBits(haul.items ?? {}), ...foundBits(haul.found), ...partyBits(haul)], haul.best)
  act($, clip, `Loot_${haul.best}`, doing, () => say($, `+${got}${foundText(haul.found)}`, '#77c3ab', 6000))
  return `${nameOf()} trajo ${got}.${haul.lots ? ' El módulo obrero lo hizo valer por cinco.' : ''}`
}

async function goFarm($: Dollar, seed?: Item): Promise<string> {
  await syncClock($)
  const crop = await trade($, 'cultivar', seed ? { seed } : {})
  if (!crop) {
    const wait = waitOf(game, 'cultivar', clockNow())
    return playError || (game.fight || game.board ? busy() : game.area < 4 ? `La huerta se abre en el área 4. ${nameOf()} está en la ${game.area}.` : wait > 0 ? `La tierra descansa. Se puede plantar en ${clockText(wait)}.` : `Hace falta una semilla. En la tienda sale ${num(SEED)} monedas.`)
  }
  void jot($, 'trabajo', 'Cosechar', [...itemBits(crop.items), xpBit(crop.xp ?? 0), ...foundBits(crop.found), ...partyBits(crop)], crop.best)
  act($, 'Planting', `Loot_${crop.best}`, 'en la huerta…', () => {
    say($, `+${listItems(crop.items)}${foundText(crop.found)}`, '#77c3ab', 6000)
    leveled($, crop.was)
  })
  return `${nameOf()} cosechó ${listItems(crop.items)}.`
}

async function goTrain($: Dollar): Promise<string> {
  await syncClock($)
  if (!game.quiz && !(await trade($, 'entrenar')) && !game.quiz) return playError || (game.area < 2 ? 'Entrenar se abre en el área 2.' : `Puede entrenar en ${clockText(waitOf(game, 'entrenar', clockNow()))}.`)
  return `${game.quiz!.words ?? game.quiz!.ask} Se contesta desde el panel.`
}
async function answer($: Dollar, option: string) {
  const out = await trade($, 'contestar', { option })
  if (!out) return
  if (out.won) void jot($, 'premio', 'Entrenamiento', [xpBit(out.xp)], 'cafe')
  react($, out.won ? 'startHop' : 'facepalm')
  say($, out.won ? `¡bien! +${num(out.xp)} de experiencia` : `era ${out.answer}`, out.won ? '#77c3ab' : '#e06c5a', 5000)
  leveled($, out.was)
  kick($)
}

/** What the quest asks for. */
function questText(): string {
  const { what, id, n } = game.quest!
  const foe = AREAS.flatMap(a => [...a.hunt, ...a.adventure]).find(f => f.id === id)?.name ?? ''
  switch (what) {
    case 'cazar': return `Cazar ${n} veces a ${foe}`
    case 'aventura': return `Vencer a ${foe} en una aventura`
    case 'juntar': return `Fabricar ${countOf(id as Item, n)}`
    case 'trabajar': return `${JOBS[id as Job].label} ${n} veces`
    case 'cambiar': return 'Hacer un cambio en el Taller'
    case 'entrenar': return `Entrenar y acertar ${n} veces`
    case 'cultivar': return `Plantar ${n} veces`
    case 'ganarApuesta': return `Ganar ${n} apuestas`
    case 'cocinar': return 'Cocinar algo'
    case 'asalto': return 'Asaltar con tu gremio'
    case 'convocar': return 'Llamar a un minijefe o a la arena'
  }
}
const questPrize = () => {
  const { xp, coins, items } = questPay(game)
  return `${num(xp)} XP, ${num(coins)} monedas y ${listItems(items)}`
}
/** Asks for a quest, tells how it goes, or is paid for it: whatever is next. */
async function goQuest($: Dollar): Promise<string> {
  await syncClock($)
  if (questDone(game)) {
    const text = questText()
    const out = await trade($, 'cobrarMision')
    if (!out) return playError || FULL
    void jot($, 'premio', `Misión: ${text}`, [xpBit(out.xp), coinsBit(out.coins), ...itemBits(out.items)], 'mision')
    react($, or('confettiCine', 'startHop'))
    say($, `+${num(out.xp)} XP y ${num(out.coins)} monedas`, '#77c3ab', 5000)
    leveled($, out.was)
    kick($)
    return `Misión cumplida: +${num(out.xp)} XP, +${num(out.coins)} monedas y ${listItems(out.items)}.`
  }
  if (!game.quest && !(await trade($, 'mision'))) return playError || `La próxima misión llega en ${clockText(waitOf(game, 'mision', clockNow()))}.`
  return `Misión: ${questText()} (${game.quest!.have}/${game.quest!.n}). Premio: ${questPrize()}.`
}
async function claim($: Dollar, what: 'diario' | 'semanal'): Promise<string> {
  await syncClock($)
  if (!(await trade($, what))) return playError || `El premio ${what} vuelve en ${clockText(waitOf(game, what, clockNow()))}.`
  const day = dailyOf(game.area, game.streak)
  const week = weeklyOf(game.area)
  const text = what === 'diario' ? `+${num(day.coins)} monedas y ${day.potions} pociones, 1 frasco${day.box ? ` y 1 ${nameOfItem(day.box).toLowerCase()}` : ''}` : `+${num(week.coins)} monedas, ${ALCHEMY.weekly} frascos y 1 ${nameOfItem(week.box).toLowerCase()}`
  void jot($, 'premio', what === 'diario' ? 'Premio diario' : 'Premio semanal', [[text, 'monedas']])
  react($, or('confettiCine', 'startHop'))
  say($, text, '#efb154', 5000)
  kick($)
  return `Premio ${what}: ${text}.`
}

const TIMED: readonly [Wait, string, number][] = [['cazar', 'Cazar', 1], ['aventura', 'Aventura', 1], ['trabajo', 'Trabajar', 1], ['entrenar', 'Entrenar', 2], ['cultivar', 'Cultivar', 4], ['caja', 'Comprar una caja', 1], ['mision', 'Misión', 1], ['minijefe', 'Minijefe', 1], ['arena', 'Arena', 1], ['calabozo', 'Calabozo', 1], ['diario', 'Premio diario', 1], ['semanal', 'Premio semanal', 1], ['asalto', 'Asalto del gremio', 2], ['mano', 'Mano de cartas', 1]]
const profile = () => {
  const gear = (slot: Slot) => {
    const piece = pieceOf(game, slot)
    const e = ENCHANTS[game.enchant[slot] - 1]
    return piece ? `${piece.name}${e ? ` (${e[0]}, +${e[1]}%)` : ''}` : `Sin ${slot}`
  }
  return { sword: gear('espada'), armor: gear('armadura') }
}

async function celebrate($: Dollar, done: Promise<unknown>, text: () => string) {
  if (!(await done)) return
  react($, or('sparkCine', 'startHop'))
  say($, text(), '#efb154', 5000)
  kick($)
}

type Tab = 'look' | 'jugar' | 'mochila' | 'taller' | 'tienda' | 'amigos' | 'historial' | 'navidad' | 'caballo' | 'oficios' | 'logros' | 'apuestas' | 'mascotas' | 'gremio' | 'coleccion' | 'banco' | 'alquimia' | 'retos' | 'galaxia' | 'eternidad' | 'mejoras' | 'fiesta' | 'areas' | 'estilo' | 'vuelta' | 'vacio'
let voidSeen = 0 // the void whose card is open; 0 is the one that matters now
let petsOut = 0 // the pets out in the fight of the summit
let summitOver = '' // how the last fight of the summit ended
let areaSeen = 0 // the area whose list is open; 0 is the next one
let bagTab: Tab = 'jugar'
let selling = false // the backpack sells instead of counting
/** Puts something on Clawd to see how it looks; nothing is bought, and it comes off by itself. */
const RGB = ['#e0484d', '#3fb27f', '#4f9be8']
function tryOn($: Dollar, look: { color?: string; hat?: string }) {
  if (look.color !== undefined) draft = look.color
  if (look.hat !== undefined) trying = look.hat
  tryTimer?.cancel()
  if (draft || trying) tryTimer = $.clock.after(180_000, () => tryOn($, { color: '', hat: '' }))
  lastPaint = ''
  $.ui.invalidate('ui.render')
  kick($)
}
async function openBag($: Dollar, tab: Tab = 'jugar') {
  if (draft || trying) tryOn($, { color: '', hat: '' })
  bagTab = tab
  await loadGame($).catch(err => $.ui.log(`clawdsito: game load failed: ${err}`))
  await $.ui.open({ id: BAG, title: 'Clawd' })
  $.ui.invalidate('ui.render')
}

// --- the group: friends who play together, through a small server; without one, nothing is ever sent ---
let crew: Crew | null = null
let crewTimer: Timer | undefined
let crewError = ''
let crewReadAt = 0 // when the friends were last heard of: what is `left` counts from there
let crewSeenAt = 0 // when the friends' tab was last drawn
let crewMovedAt = 0 // when the shared fight last changed
let naming = false // the menu's name field is open
let amountOf = '' // what the menu is asking an amount for: one field open at a time
let amountNo = { n: 0, text: '' } // the last one it could not take, and why
const TWIN_PX = 86
const [TWIN_COLUMNS, TWIN_ROWS] = [10.24, 4.3] // the same, in the panel's cells
let lookPart: 'color' | 'sombreros' | 'fondo' | 'animacion' | 'insignia' | 'juguete' | 'nombre' = 'color'
let tryTimer: Timer | undefined
let crewDoing = '' // what Clawd did last, for the friends to see
let copied = false // Google's code is on the clipboard
let seen: Seen = { duo: 0, party: 0, dueled: 0, gifted: 0, event: 0, meet: 0, boss: 0, lotto: 0 }
let worldWas: Record<string, number> = {}
// what ended while this session was not here, maybe told already on another computer: it goes to the diary, with no show
let catching = true
let missed: string[] = []
const ended = ($: Dollar, text: string) => (catching ? void missed.push(text) : tell($, text))
let diceOver: Crew['dices'][number] | null = null
let diceFor = 0
let friendOn = 0 // the friend whose page is open in the menu
let giftFor = 0 // the friend a gift is being picked for
let gift: { what: GiftKind; n: number } | null = null
let duelOver: Crew['duels'][number] | null = null // the last duel's result, until it is closed
/** How far − and + move a gift: items one by one, coins by their own size. */
const giftStep = (what: GiftKind, n: number) => (what === 'monedas' ? Math.max(100, 10 ** Math.floor(Math.log10(Math.max(1, n)))) : 1)
/** The friend about to be removed, waiting for a yes. */
/** "3,45 M": what fits by the name. */
const brief = (n: number) => (n < 1e6 ? num(n) : `${(Math.floor(n / 1e4) / 100).toFixed(n < 1e8 ? 2 : 0).replace('.', ',')} M`)
let wedFor = 0 // the friend whose wedding is being decided
let dropFor = 0
const myTurn = () => crew?.party?.status === 'pelea' && crew.party.turn === crew.me
/** What waits for this player's answer. */
const calls = () => Number(!!crew?.dice && !crew.dice.mine) + Number(crew?.fight?.status === 'espera' && !crew.fight.mine) + Number(!!crew?.duel && (crew.duel.status === 'espera' ? !crew.duel.mine : !crew.duel.picked)) + Number(myTurn()) + Number(!crew?.party && !!crew?.lobbies.length) + (crew?.asks.filter(a => !a.mine).length ?? 0) + (account ? game.boxes.length : 0) + openEvents().length
const friendOf = (id: number) => crew?.players.find(p => p.id === id)?.nick ?? 'tu amigo'

/** One request about the friends; what came back is kept and drawn. Resolves to an error to tell, or ''. */
/** What the last request to the friends brought besides how they stand. */
let crewOut: any = null
let tableBy: TableName = 'nivel'
async function askCrew($: Dollar, op: string, body: Record<string, unknown> = {}): Promise<string> {
  const got = await ask($, op, { seen, doing: crewDoing, ...body })
  if (typeof got === 'string') return got
  crewOut = got.out ?? null
  await hearCrew($, got)
  return ''
}
async function hearCrew($: Dollar, got: any) {
  const { level } = game
  await takeGame($, got)
  const before = crew
  crew = asCrew(got)
  crewReadAt = clockNow()
  if (crew) {
    const old = seen
    const latest = (key: keyof Seen, ids: number[]) => Math.max(old[key], ...ids)
    seen = { dice: latest('dice', crew.dices.map(d => d.id)), duo: latest('duo', [crew.ended?.id ?? 0]), party: latest('party', crew.parties.map(p => p.id)), dueled: latest('dueled', crew.duels.map(d => d.id)), gifted: latest('gifted', crew.gifts.map(g => g.id)), event: latest('event', crew.eventsOver.filter(x => !isMeet(x.kind)).map(x => x.id)), meet: latest('meet', crew.eventsOver.filter(x => isMeet(x.kind)).map(x => x.id)), boss: latest('boss', crew.bossOver.map(b => b.id)), lotto: latest('lotto', [game.lotto.last]) }
    if (JSON.stringify(seen) !== JSON.stringify(old)) await $.store.set(SEEN, seen).catch(() => {})
    catching = !before || (catching && missed.length > 0)
    missed = []
    fightMoved($, before?.fight)
    fightEnded($, old)
    partyMoved($, before, old)
    takeNews($, before, old, level)
    eventsMoved($, before, old, level)
    prizesCame($, before, old)
    if (before) for (const kind of Object.keys(WORLD) as Boon[]) if ((game.world[kind] ?? 0) > clockNow() && (worldWas[kind] ?? 0) < clockNow()) tell($, `Mejora para todos: ${WORLD[kind].about.toLowerCase()} por ${clockText(game.world[kind]! - clockNow())}.`)
    worldWas = game.world
    for (const d of crew.dices) {
      if (d.id <= old.dice) continue
      const [mine, theirs] = [d.own, d.theirs].map(r => r.reduce((a, b) => a + b, 0)) as [number, number]
      if (!catching) diceOver = d
      void jot($, 'duelo', `Dados con ${friendOf(d.other)}: ${mine} contra ${theirs}`, [mine > theirs ? coinsBit(d.bet) : [`−${num(d.bet)} monedas`, 'vida']], 'dado', `dados-${d.id}`)
      ended($, mine > theirs ? `Ganaste ${num(d.bet)} monedas a los dados contra ${friendOf(d.other)}.` : `${friendOf(d.other)} te ganó ${num(d.bet)} monedas a los dados.`)
    }
    if (missed.length) tell($, missed.length === 1 ? missed[0]! : `${missed.length} novedades desde la última vez. Están en Historial.`)
    // the server sends five at a time: with less there is nothing else behind
    if (crew.parties.length < 5 && crew.duels.length < 5) missed = []
    if (crew.dice && !crew.dice.mine && crew.dice.id !== before?.dice?.id) tell($, `${friendOf(crew.dice.other)} te desafía a los dados por ${num(crew.dice.bet)} monedas. Está en Amigos.`)
    for (const a of crew.guildAsks) if (!before?.guildAsks.some(b => b.id === a.id)) tell($, `Te invitaron al gremio ${a.name}. Está en Jugar, en Gremio.`)
  }
  $.ui.invalidate('ui.render')
}

/** What changed in the shared fight since the last look: an invitation, a round, the end. */
function fightMoved($: Dollar, before: Crew['fight'] | undefined) {
  const f = crew?.fight
  if (!f) return
  const isNew = before?.id !== f.id
  if (isNew || before?.round !== f.round || before?.status !== f.status) crewMovedAt = clockNow()
  if (f.status === 'espera' && !f.mine && isNew) tell($, `${friendOf(f.other)} te invitó a pelear con ${foeName(f.space)}. Se acepta desde Amigos, en el menú.`)
  if (f.status === 'pelea') {
    if (before?.status === 'espera' && !isNew) tell($, `Empezó la pelea con ${foeName(f.space)}. ${f.role === 'ataca' ? 'Te toca atacar.' : 'Te toca defender.'}`)
    if (!isNew && before?.round !== f.round && !f.space && !onJob()) act($, 'Guard_dragon10', undefined, 'peleando de a dos…', () => {})
  }
}
function fightEnded($: Dollar, old: Seen) {
  const f = crew?.ended
  if (!f || f.id <= old.duo) return
  const { won, coins } = f
  if (f.space) {
    const { level, capsules, gold, epic, pearls } = f.space
    void jot($, 'dragon', won ? `Con ${friendOf(f.other)}, venció el calabozo ${level} de la GALAXIA` : `Con ${friendOf(f.other)}, cayó en el calabozo ${level} de la GALAXIA`, won ? [[`+${num(capsules)} cápsulas`, 'cosa'], [`+${num(gold)} de oro`, 'cosa'], pearls > 0 && [`+${pearlText(pearls)}`, 'cosa']] : [], 'nave', `duo-${f.id}`)
    if (!catching) react($, won ? or('confettiCine', 'startHop') : 'Dizzy')
    return ended($, won ? `¡${nameOf()} y ${friendOf(f.other)} vencieron el calabozo ${level}! +${num(capsules)} cápsulas y +${num(gold)} de oro.` : `El calabozo ${level} les ganó. ${f.text}`)
  }
  void jot($, 'dragon', won ? `Con ${friendOf(f.other)}, venció a ${DUO.name}` : `Con ${friendOf(f.other)}, cayó contra ${DUO.name}`, won ? [coinsBit(coins)] : [], '', `duo-${f.id}`)
  if (!catching) act($, won ? 'Win_dragon10' : 'Dizzy', won ? or('confettiCine', 'startHop') : undefined, 'peleando de a dos…', () => say($, won ? `¡vencimos a ${DUO.name}!` : 'uf, nos ganó', won ? '#77c3ab' : '#e06c5a', 6000))
  ended($, won ? `¡${nameOf()} y ${friendOf(f.other)} vencieron a ${DUO.name}! +${num(coins)} monedas.` : `${DUO.name} les ganó. ${f.text}`)
}

/** The group against a dragon: who is gathering one, whose turn it is, and how it ended. */
function partyMoved($: Dollar, before: Crew | null, seenBefore: Seen) {
  const { party, lobbies, parties, me } = crew!
  const old = before?.party
  if (party && (party.step !== old?.step || party.status !== old.status || party.members.length !== old.members.length)) crewMovedAt = clockNow()
  for (const l of lobbies) if (!before?.lobbies.some(b => b.id === l.id)) tell($, `${friendOf(l.host)} te invitó a su grupo contra ${dungeonOf(l.dungeon)!.name}. Se acepta desde Amigos, en el menú.`)
  if (party && old && party.id === old.id && party.status === 'espera') {
    for (const m of party.members) if (m.id !== me && !old.members.some(o => o.id === m.id)) tell($, `${friendOf(m.id)} se sumó al grupo.`)
    for (const id of old.invited) if (party.host === me && !party.invited.includes(id) && !party.members.some(m => m.id === id)) tell($, `${friendOf(id)} no puede sumarse al grupo ahora.`)
  }
  if (party?.status === 'pelea' && !party.members.find(m => m.id === me)?.gone) {
    const { name } = dungeonOf(party.dungeon)!
    if (old?.status === 'espera') tell($, `Empezó la pelea con ${name}. ${party.turn === me ? 'Te toca pegar primero.' : `Empieza ${friendOf(party.turn)}.`}`)
    else if (old && old.step !== party.step) {
      if (!onJob()) act($, `Fight_dragon${party.dungeon + 1}`, undefined, 'peleando en grupo…', () => {})
      if (party.turn === me && old.turn !== me) tell($, `Te toca pegarle a ${name}.`)
    }
  }
  for (const past of parties) {
    if (past.id <= seenBefore.party) continue
    const { coins } = past
    const { name } = dungeonOf(past.dungeon)!
    const candy = past.dungeon === CANDY
    const got = candy && game.xmas?.candy?.id === past.id ? game.xmas.candy : null
    void jot($, 'dragon', `${past.solo ? 'Solo' : 'En grupo'}, ${past.won ? 'venció a' : 'cayó contra'} ${name}`, past.won ? [coinsBit(coins), got && [`+${num(got.copos)} copos`, 'xp'], got && [got.gifts > 1 ? `+${got.gifts} regalos épicos` : '+1 regalo épico', 'cosa'], got && ['+1 caja épica', 'cosa'], got?.key && ['+1 llave de caramelo', 'cosa']] : [['Quedó con 1 de vida', 'vida']], '', `grupo-${past.id}`)
    if (!catching) act($, past.won ? `Win_dragon${past.dungeon + 1}` : 'Dizzy', past.won ? or('confettiCine', 'startHop') : undefined, past.solo ? 'peleando…' : 'peleando en grupo…', () => say($, past.won ? `¡vencimos a ${name}!` : past.solo ? 'uf, me ganó' : 'uf, nos ganó', past.won ? '#77c3ab' : '#e06c5a', 6000))
    ended($, past.won ? `¡${past.solo ? `${nameOf()} venció` : 'Vencieron'} a ${name}! +${num(coins)} monedas${candy ? got ? `, ${num(got.copos)} copos, una caja épica y ${got.gifts > 1 ? `${got.gifts} regalos épicos` : 'un regalo épico'}${got.key ? '. Además, otra llave de caramelo' : ''}${got.sooner ? '. Las esperas se adelantaron' : ''}` : '' : isAbyssal(past.dungeon) ? ', un salto épico, una esencia y energía oscura' : `. Se abrió el área ${game.area}`}.` : `${name} ${past.solo ? 'le' : 'les'} ganó. ${past.text} ${nameOf()} quedó con 1 de vida${candy ? ', pero la llave le queda' : isAbyssal(past.dungeon) ? '' : ' y perdió la llave'}.`)
  }
}

/** Duels that moved or ended, and gifts that came. */
function takeNews($: Dollar, before: Crew | null, old: Seen, level: number) {
  const { duel, duels, gifts, asks } = crew!
  for (const a of asks) if (!a.mine && !before?.asks.some(b => b.id === a.id)) tell($, `${a.nick} quiere ser tu amigo. Se acepta desde Amigos, en el menú.`)
  for (const p of before ? crew!.players : []) {
    const was = before!.players.find(b => b.id === p.id)?.wed
    if (p.wed === 'pide' && was === '') tell($, `¡${p.nick} te pidió casamiento! Se contesta en su página, en Amigos.`)
    if (p.wed === 'si' && was === 'pedido') { tell($, `¡${p.nick} dijo que sí! Ya pueden cazar en pareja.`); void jot($, 'amigo', `Se casó con ${p.nick}`, [], 'anillo', `boda-${p.id}`); react($, or('confettiCine', 'startHop')) }
  }
  for (const a of before?.asks ?? []) if (a.mine && crew!.players.some(p => p.id === a.id && p.friend)) { tell($, `${a.nick} aceptó: ya son amigos.`); void jot($, 'amigo', `${a.nick} es tu amigo`, [], '', `amigo-${a.id}`) }
  if (duel && duel.status === 'espera' && !duel.mine && before?.duel?.id !== duel.id) tell($, `${friendOf(duel.other)} te invitó a un duelo. Se acepta desde Amigos, en el menú.`)
  if (duel && duel.status === 'pelea' && duel.mine && before?.duel?.status === 'espera') tell($, `${friendOf(duel.other)} aceptó el duelo. Elegí tu arma desde Amigos, en el menú.`)
  const fresh = duels.filter(d => d.id > old.dueled)
  if (fresh.length) {
    for (const d of fresh) {
      ended($, duelText(d))
      const nick = friendOf(d.other)
      void jot($, 'duelo', d.hit > d.back ? `Le ganaste a ${nick}` : d.hit < d.back ? `Te ganó ${nick}` : `Empate con ${nick}`, [[`${d.hit} contra ${d.back}`, d.hit < d.back ? 'vida' : 'cosa'], coinsBit(d.coins), xpBit(d.xp)], '', `duelo-${d.id}`)
    }
    const d = fresh.at(-1)
    if (d && !catching) {
      duelOver = d
      const p = crew!.players.find(p => p.id === d.other)
      foeLook = p ? { hat: p.hat, color: p.color } : null
    }
    if (d && !catching) act($, d.hit > d.back ? 'Win_rival' : d.hit < d.back ? 'Fight_rival' : 'Guard_rival', d.hit > d.back ? 'breakSpin' : d.hit < d.back ? 'Lost' : undefined, 'en duelo…', () => {
      say($, d.hit > d.back ? `¡gané! +${num(d.coins)} monedas` : d.hit < d.back ? 'uf, me ganó' : 'empatamos', d.hit < d.back ? '#e06c5a' : '#77c3ab', 5000)
      leveled($, level)
    })
  }
  const news = gifts.filter(g => g.id > old.gifted)
  if (news.length) {
    for (const g of news) if (isGift(g.what)) ended($, `${giverOf(g.giver)} te mandó un regalo. Abrilo en Amigos, en el menú.`)
    if (!catching) react($, or('sparkCine', 'startHop'))
    kick($)
  }
}
/** Events of friends this player has not joined yet. */
const openEvents = () => crew?.events.filter(x => !x.joined && x.people < EVENT.most && !isMeet(x.kind)) ?? []
/** Events: the ones that showed up, and what the ended ones left. */
function eventsMoved($: Dollar, before: Crew | null, old: Seen, level: number) {
  for (const x of openEvents()) if (!before?.events.some(b => b.id === x.id)) tell($, `${friendOf(x.host)} ${isCalled(x.kind) ? 'abrió' : 'encontró'}: ${EVENTS[x.kind].label.toLowerCase()}. Sumate desde el menú.`)
  for (const x of crew!.eventsOver) {
    if (x.id <= (isMeet(x.kind) ? old.meet : old.event)) continue
    const { label, icon } = EVENTS[x.kind]
    const bits = [coinsBit(x.coins), ...itemBits(x.items), x.levels > 0 && (['+1 nivel', 'xp'] as Bit), x.epic > 0 && ([`+${x.epic} épicas`, 'cosa'] as Bit), x.cocos > 0 && ([`+${x.cocos} cocos`, 'xp'] as Bit), x.beach > 0 && ([`10% más de todo por ${x.beach} horas`, 'cosa'] as Bit), x.eggs > 0 && ([`+${x.eggs} huevos`, 'xp'] as Bit), x.gold > 0 && ([`+${x.gold} ${x.gold === 1 ? 'huevo dorado' : 'huevos dorados'}`, 'cosa'] as Bit)]
    const got = bits.filter(b => b !== false).map(b => (b as Bit)[0]).join(', ')
    const many = x.people > 1 ? `, entre ${x.people}` : ''
    const good = x.won || x.coins > 0 || x.cocos > 0
    const text = x.kind === 'arena' || x.kind === 'granArena' || x.kind === 'pelota' ? `${label}, ${crowdOf(x.people)}: salió ${x.place}º` : x.won ? `${label}${many}` : `${label}${many}: se escapó`
    void jot($, 'evento', text, bits, icon, `evento-${x.id}`)
    ended($, good ? `${text}: ${got}.` : `${text}. Con más amigos es más fácil.`)
    if (!catching) act($, good ? or('confettiCine', 'startHop') : 'Dizzy', undefined, 'en un evento…', () => { say($, good ? got : 'uf, se escapó', good ? '#77c3ab' : '#e06c5a', 5000); leveled($, level) })
  }
}
/** The lottery's draw, a beaten Santevil, and a raid on this player's guild. */
function prizesCame($: Dollar, before: Crew | null, old: Seen) {
  const { lottery, bossOver, guild } = crew!
  const { last, prize } = game.lotto
  if (last > old.lotto) {
    const draw = lottery?.last?.round === last ? lottery.last : null
    const alone = draw?.people === 1
    if (prize && !alone && !catching) react($, or('confettiCine', 'startHop'))
    void jot($, 'premio', alone ? 'Lotería: no jugó nadie más' : prize ? '¡Ganó la lotería!' : 'La lotería la ganó otro', [coinsBit(prize), !!prize && !alone && [`+${LOTTERY.epic} épicas`, 'cosa']], 'boleto', `loteria-${last}`)
    ended($, alone ? `Nadie más jugó a la lotería: volvieron tus ${num(prize)} monedas.` : prize ? `¡${nameOf()} ganó la lotería! +${num(prize)} monedas y ${LOTTERY.epic} épicas.` : `La lotería la ganó ${draw?.nick || 'otra persona'}.`)
  }
  for (const b of bossOver) {
    if (b.id <= old.boss) continue
    void jot($, 'navidad', 'Cayó Santevil', [coinsBit(b.coins), [`+${b.copos} copos`, 'xp'], ['+1 regalo épico', 'cosa']], 'santevil', `santevil-${b.id}`)
    ended($, `¡Entre todos vencieron a Santevil! +${num(b.coins)} monedas, ${b.copos} copos y un regalo épico.`)
    if (!catching) act($, 'Win_santevil', or('confettiCine', 'startHop'), 'peleando con Santevil…', () => {})
  }
  const less = guild && before?.guild?.id === guild.id && before.guild.total === guild.total ? before.guild.points - guild.points : 0
  // al cambiar la semana los puntos vuelven a cero solos
  if (guild && less > 0 && guild.points > 0) {
    tell($, `Asaltaron a ${guild.name}: −${less} puntos. Con más sigilo se pierde menos.`)
    void jot($, 'gremio', `Asaltaron a ${guild.name}`, [[`−${less} puntos`, 'vida']])
  }
}
async function goLottery($: Dollar, n: number): Promise<string> {
  await syncClock($)
  if (!crew) return NO_FRIENDS
  if (!(await trade($, 'boletos', { n }))) return playError || (ticketsOf(game.lotto, clockNow()) >= LOTTERY.most ? `Ya tenés los ${LOTTERY.most} boletos de hoy.` : `Cada boleto sale ${LOTTERY.price} monedas, hasta ${LOTTERY.most} por sorteo.`)
  await readCrew($)
  react($, 'startHop')
  return `Tenés ${ticketsOf(game.lotto, clockNow())} de ${LOTTERY.most} boletos. Se sortea en ${clockText(roundEnds(clockNow()) - clockNow())}.`
}
async function goBoss($: Dollar): Promise<string> {
  await syncClock($)
  const error = await readCrew($, 'santevil')
  if (error) return error
  const { damage, beaten } = crewOut ?? {}
  void jot($, 'navidad', 'Le pegó a Santevil', [[`${damage} de daño`, 'cosa']], 'santevil')
  if (!beaten) act($, 'Win_santevil', undefined, 'peleando con Santevil…', () => say($, `¡le saqué ${damage}!`, '#77c3ab', 5000))
  return beaten ? '¡Santevil cayó!' : `Le sacó ${damage} de vida. Le quedan ${num(crew?.boss?.hp ?? 0)}.`
}
async function goRing($: Dollar, id: string, label: string) {
  const out = await trade($, 'comprarAnillo', { id })
  if (!out) return
  void jot($, 'gremio', out.card ? `Carta: ${cardName(out.card)}` : label, out.epic ? [[`+${out.epic} épicas`, 'cosa']] : [], out.card ? 'carta' : 'anillo')
  tell($, out.card ? `Carta nueva: ${cardName(out.card)}.` : `Listo: ${label.toLowerCase()}.`)
}
async function goOffer($: Dollar) {
  const out = await trade($, 'trueque')
  if (!out) return
  void jot($, 'premio', 'Trueque con el mercader', itemBits(out.items), 'mercader')
  say($, `+${listItems(out.items)}`, '#77c3ab', 5000)
  react($, 'startHop')
  kick($)
}
/** Calls the friends to a mini boss or to the arena. */
async function goCall($: Dollar, kind: Called): Promise<string> {
  await syncClock($)
  if (!crew) return NO_FRIENDS
  const { label } = EVENTS[kind]
  if (!(await trade($, 'convocar', { kind }))) return playError || (game.fight || game.board ? busy() : `${label}: vuelve en ${clockText(waitOf(game, kind, clockNow()))}.`)
  react($, 'excitedPick')
  kick($)
  return `${label}: tus amigos tienen 15 minutos para sumarse.`
}
/** One bet, or one step of a hand of twenty-one; what happened stays on the screen. */
let betSize = 0
let betLast: { kind: string; text: string; gain: number; at: number; spot: number; sides?: number; table?: { mine: number[]; house: number[] } } | null = null
async function goBet($: Dollar, kind: Bet | 'veintiuno', args: Record<string, unknown>) {
  await syncClock($)
  const out = await trade($, args.stand === undefined ? (kind === 'veintiuno' ? 'veintiuno' : 'apostar') : 'carta', { kind, ...args })
  if (!out) return
  betLast = out.text === undefined ? null : { kind, text: out.text, gain: out.back - out.bet, at: clockNow(), spot: out.spot ?? 0, table: out.table }
  if (betLast) {
    feelBet($, betLast.gain, kind === 'suerte' ? SPIN : 0)
  }
  $.ui.invalidate('ui.render')
  kick($)
}
/** What Clawd makes of a bet, once what was turning stops. */
function feelBet($: Dollar, gain: number, after: number) {
    const feel = () => {
      say($, gain > 0 ? `+${num(gain)} monedas` : gain < 0 ? `-${num(-gain)} monedas` : 'empate', gain > 0 ? '#77c3ab' : gain < 0 ? '#e06c5a' : '#efb154', 4000)
      if (gain) react($, gain > 0 ? 'startHop' : 'Dizzy')
      kick($)
    }
    if (after) $.clock.after(after, feel)
    else feel()
}
/** The giant die, for the pot everybody feeds. */
async function goGiant($: Dollar, bet: number) {
  await syncClock($)
  crewOut = null
  await readCrew($, 'gigante', { bet })
  const out = crewOut as { sides: number; face: number; won: boolean; bet: number; prize: number } | null
  if (!out?.sides) return
  betLast = { kind: 'gigante', text: `Salió ${num(out.face)} de ${num(out.sides)}`, gain: out.prize - out.bet, at: clockNow(), spot: out.face, sides: out.sides }
  feelBet($, betLast.gain, ROLL)
  if (out.won) void jot($, 'premio', 'Ganó el pozo del Dado gigante', [coinsBit(out.prize)], 'dado')
  $.ui.invalidate('ui.render')
}
/** What the last oddity came to, until it is closed. */
let oddOver: { label: string; text: string; bits: Bit[]; won: boolean } | null = null
async function goOdd($: Dollar, i: number) {
  await syncClock($)
  const kind = game.odd?.kind
  const out = kind && await trade($, 'elegir', { i })
  if (!kind || !out) return
  const { label, icon } = ODDITIES[kind]
  const bits = [coinsBit(out.coins), xpBit(out.xp), out.epic > 0 && ([`+${out.epic} épicas`, 'cosa'] as Bit), ...itemBits(out.items), out.levels !== 0 && ([`${out.levels > 0 ? '+' : '−'}${Math.abs(out.levels)} ${Math.abs(out.levels) === 1 ? 'nivel' : 'niveles'}`, out.levels > 0 ? 'cosa' : 'vida'] as Bit), out.hearts !== 0 && ([`${out.hearts > 0 ? '+' : '−'}${Math.abs(out.hearts)} de vida máxima`, 'vida'] as Bit), out.career && ([`+${num(out.career[1])} de ${CAREERS[out.career[0] as keyof typeof CAREERS].label.toLowerCase()}`, 'cosa'] as Bit), out.magic && ([`${out.slot === 'espada' ? 'Espada' : 'Armadura'}: ${out.magic}`, 'cosa'] as Bit), out.lost > 0 && ([`−${num(out.lost)} de vida`, 'vida'] as Bit)].filter(b => Array.isArray(b)) as Bit[]
  oddOver = { label, text: out.text, bits, won: out.won }
  void jot($, 'aventura', `${label}: ${String(out.text).replace(/\.$/, '').toLowerCase()}`, bits, icon)
  react($, out.won ? 'startHop' : 'Dizzy')
  leveled($, out.was)
  kick($)
}
/** The wave Clawd is on: the last thing the sea said, until it surfs again. */
let seaSaid = ''
async function goSurf($: Dollar, trick: Trick | null) {
  await syncClock($)
  const out = await trade($, trick ? 'ola' : 'surfear', trick ? { trick } : {})
  if (!out) return
  if (!trick) { seaSaid = ''; kick($); return }
  const bits: (Bit | false)[] = [out.cocos > 0 && [`+${out.cocos} cocos`, 'xp'], coinsBit(out.coins), out.wave && ['+1 palmera', 'cosa'], out.mega && ['+1 palmera MEGA', 'cosa']]
  seaSaid = !out.wave ? 'Se cayó. Lo que ganó en las olas anteriores se queda.' : `${out.over ? '¡Pasó las tres olas!' : 'Pasó la ola.'} +${out.cocos} cocos y ${num(out.coins)} monedas${out.mega ? ', y una palmera MEGA' : ''}.`
  void jot($, 'premio', !out.wave ? 'Surf: se cayó' : out.over ? 'Surf: pasó las tres olas' : 'Surf: pasó una ola', bits, 'ola')
  react($, !out.wave ? 'Dizzy' : out.over ? or('confettiCine', 'startHop') : 'startHop')
  say($, !out.wave ? '¡glub!' : `+${out.cocos} cocos`, out.wave ? '#77c3ab' : '#e06c5a', 4000)
  kick($)
}
/** Any other thing of the summer: what it was, and what it left. */
async function goBeach($: Dollar, act: string, args: Record<string, unknown>, text: string, picture: string, bits: (out: Done) => (Bit | false)[] = () => []) {
  await syncClock($)
  const out = await trade($, act, args)
  if (!out) return
  void jot($, 'premio', text, bits(out), picture)
  if (out.joined) tell($, `Esta semana juega para el equipo ${out.joined}: ${PERKS[out.joined as Color]}.`)
  react($, act === 'tortuga' || out.won ? or('confettiCine', 'startHop') : 'startHop')
  if (act === 'colores') tell($, out.won ? `¡Ganó tu equipo! +${out.megas} palmeras MEGA, ${out.epic} épicas y la insignia Rey de la playa.` : `Esta vez no ganó tu equipo. +${out.megas} palmera MEGA y ${out.epic} épicas.`)
  kick($)
}
/** What the last thing of the feast left, said on its page until the next one. */
let fairSaid: { at: string; text: string } = { at: '', text: '' }
/** Any play of Valentine's, Easter or Halloween: what it was, what it left, and what is said of it. */
async function goFair($: Dollar, act: string, args: Record<string, unknown>, picture: string, tale: (out: Done) => { text: string; note?: string; bits?: (Bit | false)[]; good?: boolean }) {
  await syncClock($)
  const out = await trade($, act, args)
  if (!out) return
  const { text, note, bits = [], good = true } = tale(out)
  if (text) void jot($, 'premio', text, bits, picture)
  fairSaid = { at: act, text: note ?? '' }
  const big = act === 'mascotaFiesta' || act === 'dios' || act === 'cobrarJefe' || out.best || out.tamed
  react($, !good ? 'Dizzy' : big ? or('confettiCine', 'startHop') : 'startHop')
  kick($)
}
async function goFeast($: Dollar, id: string, label: string) {
  if (!(await trade($, 'fiesta', { id }))) return
  void jot($, 'premio', label, [], 'regalo')
  tell($, `Listo: ${label.toLowerCase()}.`)
  react($, 'startHop')
}
async function goCode($: Dollar, code: string): Promise<string> {
  if (!code.trim()) return 'Falta el código: /codigo CLAWD.'
  const before = game
  const error = await readCrew($, 'codigo', { code })
  if (error) return error
  const bits = [coinsBit(game.coins - before.coins), game.epic > before.epic && ([`+${game.epic - before.epic} épicas`, 'cosa'] as Bit)]
  void jot($, 'premio', 'Código de regalo', bits, 'regalo')
  react($, 'startHop')
  tell($, '¡Código cobrado! El premio ya está en tu partida.')
  return '¡Código cobrado!'
}
async function goCups($: Dollar) {
  const out = await trade($, 'logros')
  if (!out) return
  const text = `${out.cups} ${out.cups === 1 ? 'logro cobrado' : 'logros cobrados'}`
  void jot($, 'premio', text, [[`+${out.epic} épicas`, 'cosa']], 'medalla')
  tell($, `${text}: +${out.epic} monedas épicas.${out.titles.length ? ` Título nuevo: ${out.titles.join(', ')}.` : ''}`)
  react($, or('confettiCine', 'startHop'))
  kick($)
}
/** What is done with the horse, and what there is to say. */
async function goHorse($: Dollar, act: 'caballo' | 'entrenarCaballo' | 'zanahorias'): Promise<void> {
  const out = await trade($, act)
  if (!out) return
  const { kind, level } = game.horse!
  say($, act === 'entrenarCaballo' ? `caballo nivel ${level}` : `un caballo ${HORSES[kind].label.toLowerCase()}`, '#efb154', 4000)
  react($, 'startHop')
  kick($)
}
async function goBreed($: Dollar, other: number) {
  const out = await trade($, 'criar', { other })
  if (!out) return
  const text = out.won ? `El caballo subió al rango ${game.horse!.tier}` : out.up ? `El caballo ganó ${out.up} de epicidad` : 'La cría no salió'
  void jot($, 'caballo', `${text}, con el de ${friendOf(other)}`, [], '')
  tell($, `${out.won || out.up ? `¡${text}!` : `${text}. La próxima está más cerca.`}${out.won && out.up ? ` Además, +${out.up} de epicidad.` : ''}${out.berries > 0 ? ` Trajo ${out.berries} bayas épicas.` : ''}${out.kept ? ' Conservó su tipo con una ficha.' : ` Ahora es ${HORSES[game.horse!.kind].label.toLowerCase()}.`}`)
  if (out.ship) {
    void jot($, 'nivel', 'Encontró la nave', [], 'nave')
    tell($, '¡La cría trajo una nave! Ya puede ir a la GALAXIA: está en Retos.')
  }
  react($, out.won || out.up || out.ship ? or('confettiCine', 'startHop') : 'Dizzy')
  kick($)
}
let cupKind: (typeof CUP_KINDS)[number] = 'Progreso' // which achievements are open
let traveling = false
let travelGift: TravelGift = 'cajas'
let supreme: Supreme | '' = '' // what the supreme travel takes along; empty is the common one
/** The bank, the potions, the hard training, the waves, the void: what each leaves to say. */
async function goBank($: Dollar, n: number) {
  if (!n || !(await trade($, 'banco', { n }))) return
  say($, n > 0 ? `guardé ${num(n)}` : `saqué ${num(-n)}`, '#efb154')
  kick($)
}
async function goWelcome($: Dollar) {
  const out = await trade($, 'bienvenida')
  if (!out) return
  void jot($, 'premio', 'Premio por volver', [[out.text, 'cosa']], 'regalo')
  tell($, `Premio por volver: ${out.text}.`)
  react($, 'startHop')
}
const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
async function goSmol($: Dollar, id: string) {
  const out = await trade($, 'comprarVuelta', { id })
  if (out) say($, out.text, '#efb154', 5000)
  kick($)
}
async function goCool($: Dollar, id: string, label: string) {
  const out = await trade($, 'comprarOnda', { id })
  if (!out) return
  void jot($, 'premio', `Con estilo: ${label.toLowerCase()}`, [], 'estilo')
  say($, '¡qué estilo!', '#77c3ab', 5000)
  react($, 'startHop')
  kick($)
}
async function goWish($: Dollar, id: string) {
  const out = await trade($, 'desear', { id })
  if (!out) return
  if (out.won) void jot($, 'premio', 'Se cumplió un deseo', [[out.text, 'cosa']], 'estrella')
  tell($, out.won ? `¡Se cumplió! ${out.text}.` : `Esta vez no se cumplió, pero ganaste ${WISH.potions} pociones. ${game.wishes ? `Te ${game.wishes === 1 ? 'queda 1 deseo' : `quedan ${num(game.wishes)} deseos`}` : 'No te quedan deseos'}.`)
  react($, out.won ? or('confettiCine', 'startHop') : 'Dizzy')
}
let brewTier = 0 // the shelf of potions on screen, and the one open in it
let brewOpen = ''
let relicOpen = '' // the artifact open in its page
async function goSkip($: Dollar) {
  if (!(await trade($, 'saltear'))) return
  tell($, `La llave maestra abrió el paso: ${nameOf()} está en el área ${game.area}.`)
  void jot($, 'nivel', `Salteó un dragón: área ${game.area}`, [], 'maestra')
  react($, or('confettiCine', 'startHop'))
  kick($)
}
async function goBrew($: Dollar, id: Brew) {
  await syncClock($)
  if (!(await trade($, 'alquimia', { id }))) return
  react($, 'excitedPick')
  brewOpen = ''
  void jot($, 'premio', BREWS[id].label, [], BREWS[id].icon)
  say($, `¡${BREWS[id].label.toLowerCase()}!`, '#77c3ab', 4000)
  kick($)
}
async function goUltra($: Dollar, move: UltraMove) {
  await syncClock($)
  const out = await trade($, 'ultra', { move })
  if (!out) return
  void jot($, 'premio', out.won ? 'Ultraentrenamiento' : 'Ultraentrenamiento: no salió', out.won ? [xpBit(out.xp), [`+${out.cool} de onda`, 'cosa']] : [], 'cafe')
  react($, out.won ? 'startHop' : 'Dizzy')
  say($, out.won ? `¡qué onda! +${out.cool}` : 'no me salió', out.won ? '#77c3ab' : '#e06c5a', 5000)
  leveled($, out.was)
  kick($)
}
let waveOver = '' // how the last epic quest went
async function goWave($: Dollar, act: 'oleada' | 'retirarse' = 'oleada') {
  await syncClock($)
  const { waves } = game
  if (waves && busyFighting(clockNow())) return
  const out = await trade($, act)
  if (!out) return
  const n = out.n ?? waves!.n
  if (out.end === 'sigue') { waveOver = ''; return waveScene($) }
  waveOver = `${out.end === 'pierde' ? `Cayó en la oleada ${n}: se lleva la mitad` : out.end === 'gana' ? `¡Pasó las ${n} oleadas!` : `Se retiró en la oleada ${n}`}. +${num(out.coins)} monedas, +${num(out.xp)} de experiencia.`
  void jot($, 'aventura', out.end === 'pierde' ? `Misión épica: cayó en la oleada ${n}` : `Misión épica: ${n} ${n === 1 ? 'oleada' : 'oleadas'}`, [coinsBit(out.coins), xpBit(out.xp)], 'caballo')
  tell($, waveOver)
  react($, out.end === 'pierde' ? 'Dizzy' : or('confettiCine', 'startHop'))
  leveled($, out.was)
  kick($)
}
const waveScene = ($: Dollar) => act($, `Hunt_${AREAS[game.area - 1]!.hunt[game.waves!.n % 3]!.id}`, 'startHop', 'en la misión épica…', () => {})
/** Gives something of its own towards a void: with the last of it, it opens for everyone. */
async function goGive($: Dollar, k: number, what: Gift, n: number) {
  const had = ownGift(game, what)
  if (await readCrew($, 'aportar', { area: k, what, n })) return
  const given = had - ownGift(game, what)
  if (given > 0) void jot($, 'premio', `Aportó para el vacío ${k}`, [[`−${num(given)} ${GIFTS[what].label.toLowerCase()}`, 'cosa']], 'vacio')
  react($, isUnsealed(game, k, clockNow()) ? or('confettiCine', 'startHop') : 'startHop')
  kick($)
}
async function goDeeper($: Dollar, to: number) {
  if (!(await trade($, 'viajar', { area: to }))) return
  const k = depthOf(to)
  if (!k) return kick($)
  void jot($, 'nivel', `Entró al vacío ${k}`, [], 'vacio')
  say($, `el vacío ${k}…`, '#a78bda', 4000)
  react($, 'startHop')
  kick($)
}
/** The voids known to be open, so that a new one is told once. */
let voidsOpen: number[] | null = null
function voidNews($: Dollar) {
  if (!canTop(game)) return
  const open = DEEP.map((_, i) => i + 1).filter(k => isUnsealed(game, k, clockNow()))
  for (const k of open) if (voidsOpen && !voidsOpen.includes(k)) tell($, `Se abrió el vacío ${k} por ${DEEP[k - 1]!.days} días. Se entra desde Retos.`)
  voidsOpen = open
}
/** Into the board of a dragon 11 to 15: for real, or to practise. */
async function goBoard($: Dollar, trial = false) {
  await syncClock($)
  if (crew?.party) return tell($, 'Ya estás en un grupo para el dragón.')
  if (!(await trade($, 'tablero', trial ? { trial } : {}))) return
  boardOver = ''
  boardOut = false
  bagTab = 'jugar'
  say($, trial ? 'a practicar' : `¡es ${dungeonOf(game.board!.dungeon)!.name}!`, '#efb154', 4000)
}
/** What weighs in each one. */
const SOLO_STAKE = { fuego: 'Pesa el ataque', orbes: 'Pesan la vida y la defensa', preguntas: 'Pesa lo que sabés', colores: 'Pesan la vida y la defensa', mascotas: 'No pesa el equipo' } as const
let foodOpen: FoodId | '' = '' // the recipe being looked at
let boardOver = '' // how the last board ended
let boardOut = false // asked to leave, and not sure yet
async function goStep($: Dollar, move: BoardMove) {
  await syncClock($)
  if (busyFighting(clockNow())) return
  boardOut = false
  const turn = await trade($, 'paso', { move })
  if (!turn) return
  const { end, text, coins, dungeon, trial } = turn
  if (end === 'sigue') return
  const { name } = dungeonOf(dungeon)!
  const id = `dragon${dungeon + 1}`
  boardOver = trial ? (end === 'gana' ? '¡Ganó la práctica!' : `Perdió la práctica. ${text}`) : end === 'gana' ? `¡Venció a ${name}!` : `${name} ganó. ${text}`
  if (!trial) void jot($, 'dragon', end === 'gana' ? `Venció a ${name}` : `Cayó contra ${name}`, end === 'gana' ? [coinsBit(coins), [`Área ${game.area}`, 'cosa']] : [['Quedó con 1 de vida', 'vida']])
  act($, end === 'gana' ? `Win_${id}` : `Fight_${id}`, end === 'gana' ? or('confettiCine', 'startHop') : 'Dizzy', 'peleando…', () => {
    say($, end === 'gana' ? `¡vencí a ${name}!` : 'uf, me ganó', end === 'gana' ? '#77c3ab' : '#e06c5a', 6000)
    tell($, trial ? boardOver : end === 'gana' ? `¡${nameOf()} venció a ${name}! +${num(coins)} monedas${dungeon === AREAS.length - 1 ? ' y una esencia del tiempo' : `. Se abrió el área ${game.area}`}.` : `${name} fue demasiado. ${nameOf()} quedó con 1 de vida y perdió la llave.`)
  })
}
async function goSummit($: Dollar) {
  await syncClock($)
  if (crew?.party) return tell($, 'Ya estás en un grupo para el dragón.')
  if (!(await trade($, 'subir'))) return
  summitOver = ''
  petsOut = 0
  bagTab = 'jugar'
  say($, `¡es ${dungeonOf(TOP)!.name}!`, '#efb154', 4000)
}
async function goFace($: Dollar, move: Feat) {
  await syncClock($)
  if (busyFighting(clockNow())) return
  const turn = await trade($, 'cumbre', { move, out: petsOut })
  if (!turn) return
  const { end, text, coins, epic } = turn
  const { name } = dungeonOf(TOP)!
  if (end !== 'sigue') {
    summitOver = end === 'gana' ? `¡Venció a ${name}! +${num(coins)} monedas, +${epic} monedas épicas y un salto épico.` : `${name} ganó. ${text}`
    void jot($, 'dragon', end === 'gana' ? `Venció a ${name} en la cima` : `Cayó en la cima contra ${name}`, end === 'gana' ? [coinsBit(coins), [`+${epic} épicas`, 'cosa'], ['+1 salto épico', 'cosa']] : [['Quedó con 1 de vida', 'vida']], 'cima')
    bagTab = 'retos'
  }
  act($, end === 'gana' ? 'Win_dragon15' : move === 'golpe' || move === 'devolver' ? 'Fight_dragon15' : 'Guard_dragon15', end === 'gana' ? or('confettiCine', 'startHop') : end === 'pierde' ? 'Dizzy' : undefined, 'peleando en la cima…', () => {
    if (end === 'sigue') return
    say($, end === 'gana' ? '¡llegué a la cima!' : 'uf, me ganó', end === 'gana' ? '#77c3ab' : '#e06c5a', 6000)
    tell($, summitOver)
  })
}
let mechaOver = '' // how the last rematch ended
let mechaOut = false // asked to leave it, and not sure yet
async function goRematch($: Dollar, trial = false) {
  await syncClock($)
  if (crew?.party) return tell($, 'Ya estás en un grupo para el dragón.')
  if (!(await trade($, 'revancha', trial ? { trial } : {}))) return
  mechaOver = ''
  mechaOut = false
  bagTab = 'jugar'
  say($, trial ? 'a practicar' : '¡la revancha!', '#efb154', 4000)
}
async function buildIt($: Dollar) {
  if (!(await trade($, 'armarMecha'))) return
  void jot($, 'nivel', 'Armó el mecha', [], 'mecha')
  say($, '¡tengo un mecha!', '#77c3ab', 6000)
  react($, or('confettiCine', 'startHop'))
  kick($)
}
async function goMecha($: Dollar, move: MechaAct) {
  await syncClock($)
  if (busyFighting(clockNow())) return
  mechaOut = false
  const turn = await trade($, 'mecha', { move })
  if (!turn || turn.end === 'sigue') return
  const { end, text, coins, epic, trial, first } = turn
  const { name } = dungeonOf(TOP)!
  const won = end === 'gana'
  const box = first ? 'una caja del vacío' : 'una caja ultra'
  mechaOver = trial ? (won ? '¡Ganó la práctica!' : `Perdió la práctica. ${text}`) : won ? `¡Ganó la revancha! +${num(coins)} monedas, +${epic} monedas épicas, un salto épico y ${box}.` : `${name} ganó. ${text}`
  if (!trial) void jot($, 'dragon', won ? 'Ganó la revancha de la cima' : 'Cayó en la revancha de la cima', won ? [coinsBit(coins), [`+${epic} épicas`, 'cosa'], ['+1 salto épico', 'cosa'], [`+${box}`, 'cosa']] : [['Quedó con 1 de vida', 'vida']], 'mecha')
  bagTab = 'retos'
  act($, won ? 'Win_dragon27' : 'Fight_dragon27', won ? or('confettiCine', 'startHop') : 'Dizzy', 'peleando en el mecha…', () => {
    say($, won ? (trial ? '¡práctica ganada!' : '¡gané la revancha!') : 'uf, me ganó', won ? '#77c3ab' : '#e06c5a', 6000)
    tell($, mechaOver)
  })
}
let cardTab: 'mano' | 'baraja' | 'album' | 'artefactos' = 'mano'
let lastHand: { cards: number[]; prize: Won } | null = null // the hand of the day that just ended
let cardOver = '' // how the last thing done with the cards went
let handsOpen = false // the list of every hand
const prizeParts = (p: { id?: HandId; coins?: number; rings?: number; box3?: number; box4?: number; epic?: number; rounds?: number }): string[] => [
  !!p.coins && `${num(p.coins)} monedas`, !!p.rings && `${p.rings} ${p.rings === 1 ? 'anillo' : 'anillos'}`, !!p.box3 && `${p.box3} ${p.box3 === 1 ? 'caja épica' : 'cajas épicas'}`, !!p.box4 && `${p.box4} ${p.box4 === 1 ? 'caja extrema' : 'cajas extremas'}`,
  !!p.id && FLASKED.has(p.id) && '1 frasco',  !!p.epic && `${p.epic} ${p.epic === 1 ? 'moneda épica' : 'monedas épicas'}`, !!p.rounds && `${p.rounds} ${p.rounds === 1 ? 'carta redonda' : 'cartas redondas'}`,
].filter(Boolean) as string[]
async function goCards($: Dollar, act: 'mano' | 'turnoMano' | 'baraja' | 'redonda', args: Record<string, unknown> = {}) {
  await syncClock($)
  const out = await trade($, act, args)
  if (!out) return
  cardOver = ''
  if (act === 'mano') { lastHand = null; return }
  if (act === 'turnoMano') {
    if (!out.prize) return
    lastHand = { cards: out.cards, prize: out.prize }
    const { label } = HANDS[out.prize.id as HandId]
    void jot($, 'premio', `Mano de cartas: ${label.toLowerCase()}`, prizeParts(out.prize).map(p => [`+${p}`, 'cosa'] as Bit), 'carta')
    react($, out.prize.id === 'nada' ? 'startHop' : or('confettiCine', 'startHop'))
    return kick($)
  }
  if (act === 'baraja') {
    cardOver = `Salió ${pokerText(out.made)}.`
    void jot($, 'coleccion', `Baraja: ${pokerText(out.made)}`, [], 'carta')
    return react($, or('sparkCine', 'startHop'))
  }
  if (!args.how) { cardOver = ''; say($, '¡a toda velocidad!', '#efb154', 4000); return react($, or('sparkCine', 'startHop')) }
  const auto = out as Done & Auto
  const got = [auto.coins > 0 && `${num(auto.coins)} monedas`, auto.xp > 0 && `${num(auto.xp)} de experiencia`, listItems(auto.items)].filter(Boolean).join(', ')
  cardOver = `${auto.runs} ${auto.how === 'aventura' ? 'aventuras' : 'trabajos'}: +${got}.`
  void jot($, auto.how === 'aventura' ? 'aventura' : 'trabajo', `Carta redonda: ${auto.runs} ${auto.how === 'aventura' ? 'aventuras' : `veces ${JOBS[auto.how as Job].label.toLowerCase()}`}`, [xpBit(auto.xp), coinsBit(auto.coins), ...itemBits(auto.items)], 'redonda')
  leveled($, out.was)
  react($, or('confettiCine', 'startHop'))
  kick($)
}
let aim: Place | null = null // the place of the map being looked at
let spaceOver = '' // how the last thing done there went
let spaceTab: 'mapa' | 'modulos' | 'recetas' = 'mapa'
let tuning = 0 // the module being improved
const comma = (n: number) => String(n).replace('.', ',')
const modText = (kind: keyof typeof MODS, n: number) => `+${comma(n)}${kind === 'vida' ? '' : '%'} ${MODS[kind].gives}`
const pearlText = (n: number) => `${n} ${n === 1 ? 'perla' : 'perlas'}`
const SPACE_DOT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 26 26"><circle cx="13" cy="13" r="1" fill="#77777a"/></svg>'
async function goSpace($: Dollar, act: 'volar' | 'juntarGalaxia' | 'modulo' | 'ponerModulo' | 'comprarOro' | 'capsulas' | 'entrarGalaxia' | 'pasoGalaxia' | 'mejorarModulo' | 'recolectora' | 'comprimir' | 'cajaGalaxia' | 'recetaGalaxia', args: Record<string, unknown> = {}) {
  const out = await trade($, act, args)
  if (!out) return
  if (act === 'volar') { aim = null; spaceOver = ''; return react($, 'startHop') }
  if (act === 'juntarGalaxia') {
    spaceOver = `Juntó ${num(out.capsules)} cápsulas y ${num(out.gold)} de oro${out.pearls ? ' y una perla' : ''}${out.free ? ', sin gastar la visita' : ''}.`
    void jot($, 'trabajo', 'Juntó en la GALAXIA', [[`+${num(out.capsules)} cápsulas`, 'cosa'], [`+${num(out.gold)} de oro`, 'cosa'], out.pearls > 0 && ['+1 perla', 'cosa']], 'capsula')
    return react($, 'startHop')
  }
  if (act === 'modulo') { spaceOver = `Armó un ${MODS[out.made.kind as keyof typeof MODS].label.toLowerCase()} de ${out.made.n}${out.twin ? ` y otro más: ${MODS[out.twin.kind as keyof typeof MODS].label.toLowerCase()} de ${out.twin.n}` : ''}.`; return react($, 'startHop') }
  if (act === 'ponerModulo' && args.romper === true) tuning = 0
  if (act === 'mejorarModulo') {
    const m = out.module as Fitting
    spaceOver = args.how === 'afinar' ? `Quedó en ${comma(m.n)}.` : `Segundo dato: ${modText(m.extra!.kind, extraOf(m.extra!))}.`
    return react($, 'startHop')
  }
  if (act === 'recolectora') { spaceOver = 'Mejoró la recolectora.'; return react($, 'startHop') }
  if (act === 'comprimir') { spaceOver = 'Hizo un material comprimido.'; return }
  if (act === 'cajaGalaxia') {
    const { goo, capsules, pearls, press } = out.got
    const got = [`${goo} de baba`, `${capsules} cápsulas`, pearls > 0 && pearlText(pearls), press > 0 && 'un material comprimido'].filter(Boolean) as string[]
    spaceOver = `En la caja había ${got.slice(0, -1).join(', ')} y ${got.at(-1)}.`
    void jot($, 'premio', 'Caja galáctica', got.map(g => [`+${g}`, 'cosa'] as Bit), 'cajagalactica')
    return react($, or('confettiCine', 'startHop'))
  }
  if (act === 'recetaGalaxia') {
    const it = RECIPES[args.id as Recipe]
    spaceOver = `Hizo: ${it.label.toLowerCase()}.${out.career ? ` +200 para ${CAREERS[out.career as keyof typeof CAREERS].label.toLowerCase()}.` : ''}`
    void jot($, 'premio', it.label, [], it.icon)
    return react($, or('confettiCine', 'startHop'))
  }
  if (act === 'comprarOro') { spaceOver = `Compró: ${GOLD_SHOP[args.id as GoldId].label.toLowerCase()}.`; return }
  if (act === 'capsulas') {
    void jot($, 'nivel', `Viaje en el tiempo número ${game.travels}, con cápsulas`, [], 'capsula')
    tell($, `Sumó un viaje en el tiempo sin empezar de nuevo. Ahora tiene ${Math.round(100 * (travelXp(game) - 1))}% más de experiencia.`)
    react($, or('confettiCine', 'startHop'))
    return kick($)
  }
  if (act !== 'pasoGalaxia' || out.end === 'sigue') { if (act === 'entrarGalaxia') spaceOver = ''; return }
  const won = out.end === 'gana'
  spaceOver = won ? `¡Venció el calabozo ${out.level}! +${num(out.capsules)} cápsulas, +${num(out.gold)} de oro, +${pearlText(out.pearls)} y +${out.epic} monedas épicas.` : `No pudo con el calabozo ${out.level}. No pierde nada.`
  void jot($, 'dragon', won ? `Venció el calabozo ${out.level} de la GALAXIA` : `Cayó en el calabozo ${out.level} de la GALAXIA`, won ? [[`+${num(out.capsules)} cápsulas`, 'cosa'], [`+${num(out.gold)} de oro`, 'cosa'], [`+${pearlText(out.pearls)}`, 'cosa'], [`+${out.epic} épicas`, 'cosa']] : [], 'nave')
  tell($, spaceOver)
  react($, won ? or('confettiCine', 'startHop') : 'Dizzy')
  kick($)
}
const foeName = (space: { level: number } | null) => (space ? `el dragón del calabozo ${space.level} de la GALAXIA` : DUO.name)
let eternalOver = '' // how the last eternal fight went
let forged = '' // and the last time the gear was worked on
async function goEternal($: Dollar, act: 'abrirEterno' | 'pelearEterno' | 'golpeEterno' | 'forjar', args: Record<string, unknown> = {}) {
  const out = await trade($, act, args)
  if (!out) return
  if (act === 'abrirEterno') {
    void jot($, 'nivel', 'Abrió la ETERNIDAD', [], 'llama')
    tell($, 'Se abrió la ETERNIDAD por 3 días.')
    react($, or('confettiCine', 'startHop'))
    return kick($)
  }
  if (act === 'pelearEterno') { eternalOver = ''; return }
  if (act === 'forjar') {
    forged = `${out.tries} ${out.tries === 1 ? 'intento' : 'intentos'}: ${out.moved > 0 ? `subió ${out.moved}` : out.moved < 0 ? `bajó ${-out.moved}` : 'quedó igual'}.`
    return react($, out.moved > 0 ? 'startHop' : 'Dizzy')
  }
  if (out.end === 'sigue') return
  const won = out.end === 'gana'
  const n = game.eternal!.n + (won ? 0 : 1)
  eternalOver = won ? `¡Venció al dragón eterno ${n}! +${out.flames} llamas${out.epic ? ` y +${out.epic} monedas épicas` : ''}.` : `Cayó contra el dragón eterno ${n}. No pierde nada.`
  void jot($, 'dragon', won ? `Venció al dragón eterno ${n}` : `Cayó contra el dragón eterno ${n}`, won ? [[`+${out.flames} llamas`, 'cosa'], ...(out.epic ? [[`+${out.epic} épicas`, 'cosa'] as Bit] : [])] : [], 'llama')
  tell($, eternalOver)
  react($, won ? or('confettiCine', 'startHop') : 'Dizzy')
  kick($)
}
async function goAscend($: Dollar) {
  if (!(await trade($, 'ascender'))) return
  tell($, `¡${nameOf()} ascendió! Usa siempre las mejores herramientas. +50 monedas épicas.`)
  void jot($, 'nivel', 'Ascendió', [['+50 épicas', 'cosa']], 'estrella')
  react($, or('confettiCine', 'startHop'))
  kick($)
}
async function goTravel($: Dollar) {
  const out = await trade($, 'viajeTiempo', supreme && canTop(game) ? { supreme } : game.area === AREAS.length ? { gift: travelGift } : {})
  const best = supreme
  traveling = false
  supreme = ''
  if (!out) return
  void jot($, 'nivel', `Viaje ${best ? 'supremo' : 'en el tiempo'} número ${game.travels}`, [['+10 épicas', 'cosa'], ...(best ? [[SUPREME[best].label, 'cosa'] as Bit] : [])], 'reloj')
  tell($, `¡${nameOf()} viajó en el tiempo! Empieza de nuevo con ${Math.round(100 * (travelXp(game) - 1))}% más de experiencia.`)
  react($, or('confettiCine', 'startHop'))
  kick($)
}
let petOpen = 0 // the pet whose page is open, the one about to be let go, and whether the special ones are listed
let petLeaving = 0
let specialsOpen = false
async function goPets($: Dollar, act: 'mimar' | 'adoptar' | 'pasear' | 'recibir' | 'fusionar' | 'ascenderMascota' | 'soltar', args: Record<string, unknown> = {}) {
  await syncClock($)
  const out = await trade($, act, args)
  if (!out) return
  if (act === 'adoptar') {
    const name = PETS[out.kind as PetKind].one
    tell($, out.won ? `¡${nameOf()} adoptó ${name}!` : `Se fue ${name}. Ya va a aparecer otra.`)
    if (out.won) void jot($, 'mascota', `Adoptó ${name}`, (Object.keys(out.skills) as Skill[]).map(id => [SKILLS[id].label, 'cosa'] as Bit), out.kind)
    react($, out.won ? or('confettiCine', 'startHop') : 'Dizzy')
  }
  if (act === 'recibir') {
    void jot($, 'mascota', out.pets === 1 ? 'Volvió una mascota' : `Volvieron ${out.pets} mascotas`, [coinsBit(out.coins), ...itemBits(out.items)])
    const got = [out.coins > 0 && `+${num(out.coins)} monedas`, listItems(out.items)].filter(Boolean).join(', ')
    const taught = out.learned as { kind: PetKind; skill: Skill; n: number }[]
    for (const { kind, skill, n } of taught) void jot($, 'mascota', `${PETS[kind].label}: ${SKILLS[skill].label} ${MARKS[n - 1]}`, [], kind)
    if (taught.length) tell($, `Aprendió: ${taught.map(({ kind, skill, n }) => `${PETS[kind].label.toLowerCase()}, ${SKILLS[skill].label} ${MARKS[n - 1]}`).join('; ')}.`)
    say($, got || '¡aprendió algo!', '#77c3ab', 5000)
    react($, 'startHop')
  }
  if (act === 'ascenderMascota') {
    tell($, '¡Ascendió! A veces va a volver del paseo con otra mascota.')
    react($, or('confettiCine', 'startHop'))
  }
  if (act === 'recibir' && out.brought) tell($, `¡Trajo ${PETS[out.brought as PetKind].one}! Mirá en Mascotas si se queda.${out.joined ? ` Y ${out.joined === 1 ? 'otra se quedó' : `otras ${out.joined} se quedaron`} sola${out.joined === 1 ? '' : 's'}.` : ''}`)
  if (act === 'fusionar') {
    petOpen = out.pet.id
    const gone = (out.lost as Skill[]).map(id => SKILLS[id].label).join(' y ')
    tell($, `${out.won ? '¡La fusión salió! Subió de rango.' : 'La fusión no salió: quedó una sola.'}${gone ? ` Perdió ${gone}.` : ''}`)
    react($, out.won ? or('confettiCine', 'startHop') : 'Dizzy')
  }
  kick($)
}
let contested: { name: string; tier: number; mine?: boolean }[] | null = null
async function goContest($: Dollar) {
  await syncClock($)
  const out = await trade($, 'torneo')
  if (!out) return
  contested = out.order
  void jot($, 'mascota', `Torneo: salió ${out.place}º`, [coinsBit(out.coins), ...(out.epic ? [[`+${out.epic} épica`, 'cosa'] as Bit] : [])], 'copa')
  say($, `${out.place}º: +${num(out.coins)} monedas`, out.place < 3 ? '#77c3ab' : '#efb154', 5000)
  react($, out.place === 1 ? or('confettiCine', 'startHop') : 'startHop')
  kick($)
}
/** Whatever is done in the guild; the answer brings the guild as it stands. */
let leaving = false
async function goGuild($: Dollar, what: string, args: Record<string, unknown> = {}) {
  const error = await readCrew($, 'gremio', { what, ...args })
  leaving = false
  if (error) return
  const guild = crew?.guild?.name ?? ''
  if (what === 'asaltar' && crewOut?.points) {
    void jot($, 'gremio', crewOut.rival ? `Asaltó a ${crewOut.rival}` : `Asaltó con ${guild}`, [[`+${crewOut.points} puntos`, 'xp'], ['+1 anillo', 'cosa']])
    if (crewOut.loss) tell($, `${crewOut.rival} perdió ${crewOut.loss} puntos.`)
    say($, `+${crewOut.points} puntos para ${guild}`, '#77c3ab', 5000)
    react($, 'excitedPick')
  }
  if (what === 'reforzar' && crewOut) {
    void jot($, 'gremio', `Reforzó a ${guild}`, [[`+${crewOut.gain} de sigilo`, 'xp'], ['+1 anillo', 'cosa']])
    say($, `+${crewOut.gain} de sigilo para ${guild}`, '#77c3ab', 5000)
    react($, 'excitedPick')
  }
  if (what === 'tarea' && crewOut?.rings) {
    void jot($, 'gremio', `Tarea del gremio: ${ERRANDS[args.task as Task].label.toLowerCase()}`, [[`+${crewOut.rings} anillos`, 'cosa']])
    say($, `+${crewOut.rings} anillos`, '#77c3ab', 5000)
    react($, 'startHop')
  }
  if (what === 'cobrar' && crewOut?.epic) {
    void jot($, 'gremio', 'Premio de la semana', [coinsBit(crewOut.coins), [`+${crewOut.epic} épicas`, 'cosa'], [`+${crewOut.rings} anillos`, 'cosa']])
    tell($, `Premio del gremio: ${num(crewOut.coins)} monedas, ${crewOut.epic} épicas y ${crewOut.rings} anillos.`)
    react($, or('confettiCine', 'startHop'))
  }
  kick($)
}
let raced: { order: { name: string; tier: number; level: number; mine?: boolean }[]; coins: number } | null = null
async function goRace($: Dollar) {
  await syncClock($)
  const out = await trade($, 'carrera')
  if (!out) return
  raced = { order: out.order, coins: out.coins }
  void jot($, 'caballo', `Carrera: salió ${out.place}º`, [coinsBit(out.coins)])
  say($, `${out.place}º: +${num(out.coins)} monedas`, out.place < 3 ? '#77c3ab' : '#efb154', 5000)
  react($, out.place === 1 ? or('confettiCine', 'startHop') : 'startHop')
  kick($)
}
async function joinEvent($: Dollar, id: number, phrase = ''): Promise<string> {
  const x = crew?.events.find(x => x.id === id)
  if (x?.kind === 'dios' && !saidRight(id, phrase)) return `Al dios hay que escribirle: /evento ${phraseOf(id)}`
  const error = await readCrew($, 'evento', { event: id, phrase })
  if (error || !x) return error
  react($, 'excitedPick')
  kick($)
  return `Te sumaste: ${EVENTS[x.kind].label.toLowerCase()}. El premio llega en ${clockText(x.left)}.`
}
const giverOf = (id: number) => crew?.players.find(p => p.id === id)?.nick ?? 'Un amigo'
/** The gift just opened, shown until it is closed. */
let opened: { id: number; giver: number; what: GiftKind; n: number } | null = null
async function openGift($: Dollar, id: number) {
  const out = await trade($, 'abrirRegalo', { id })
  if (!out) return
  const { giver, what, n } = opened = out.present
  void jot($, 'regalo', `${giverOf(giver)} te regaló`, [giftBit(what, n, '+')], what === 'monedas' ? 'moneda' : what, `regalo-${id}`)
  act($, lootOf(what), undefined, 'abriendo un regalo…', () => say($, `+${giftText(what, n)}`, '#77c3ab', 5000))
}
const lootOf = (what: GiftKind) => { const clip = `Loot_${what === 'monedas' ? 'moneda' : what}`; return GAME_SPRITES[clip] ? clip : 'Loot_caja0' }
const giftText = (what: GiftKind, n: number) => (what === 'monedas' ? `${num(n)} monedas` : countOf(what, n, num(n)))
const duelText = (d: Crew['duels'][number]) => {
  const arm = (w: Weapon | '') => (w ? WEAPONS[w].label.toLowerCase() : 'sin arma')
  const blows = `${d.hit} (${arm(d.weapon)}) contra ${d.back} (${arm(d.against)})`
  return d.hit > d.back ? `Le ganaste el duelo a ${friendOf(d.other)}: ${blows}. +${num(d.coins)} monedas, +${num(d.xp)} de experiencia.` : d.hit < d.back ? `${friendOf(d.other)} te ganó el duelo: ${blows}.` : `Empate con ${friendOf(d.other)}: ${blows}.`
}

async function goGift($: Dollar, other: number, what: GiftKind, n: number): Promise<string> {
  const nonce = `${crew?.me ?? 0}-${clockNow()}-${Math.random().toString(36).slice(2)}`
  const to = friendOf(other)
  // its own number lets it be sent again without arriving twice
  let error = await readCrew($, 'regalar', { other, what, n, nonce })
  if (error === NO_LINK) error = await readCrew($, 'regalar', { other, what, n, nonce })
  if (error) return error
  void jot($, 'regalo', `Le regalaste a ${to}`, [giftBit(what, n, '−')], what === 'monedas' ? 'moneda' : what)
  react($, 'excitedPick')
  say($, `regalo para ${to}`, '#efb154', 4000)
  kick($)
  return `Le regalaste ${giftText(what, n)} a ${to}.`
}
/** The friend a command names, or what to say. */
async function namedFriend($: Dollar, nick: string): Promise<number | string> {
  const error = await readCrew($)
  if (!crew) return error || NO_FRIENDS
  const found = crew.players.find(p => p.friend && p.id !== crew!.me && p.nick.toLowerCase() === nick.trim().toLowerCase())
  return found?.id ?? (nick.trim() ? `No tenés un amigo con ese apodo. Tus amigos: ${ranking(crew).filter(p => p.id !== crew!.me).map(p => p.nick).join(', ') || 'todavía ninguno'}.` : 'Falta el apodo de tu amigo.')
}

const NO_FRIENDS = 'Falta tu apodo. Elegilo en Amigos, en el menú, o escribí /amigos APODO.'
/** Runs one request at a time and plans the next look: seconds in a fight, minutes otherwise. */
const crewQueue = { last: Promise.resolve() as Promise<unknown> }
function readCrew($: Dollar, op = 'ver', body: Record<string, unknown> = {}): Promise<string> {
  const run = crewQueue.last.then(async () => {
    crewTimer?.cancel()
    await loadGame($).catch(() => {})
    if (!account) {
      crew = null
      return 'Primero entrá con tu cuenta: /cuenta.'
    }
    seen = { ...seenIn(game), ...((await $.store.get(SEEN).catch(() => undefined)) as Seen | undefined) }
    const error = await askCrew($, op, body)
    if (!account) return error // unlinked meanwhile
    voidNews($)
    crewError = error
    const still = clockNow() - crewMovedAt
    const looking = bagTab === 'amigos' && clockNow() - crewSeenAt < 60_000
    // whoever is at it hears of the other within a couple of seconds; an open menu left alone, every 20
    const live = !!crew?.fight || !!crew?.duel || !!crew?.party
    const wait = live && still < 600_000 ? (looking || crew?.fight?.status === 'pelea' || crew?.party?.status === 'pelea' ? 2000 : 5000) : looking && still < 120_000 ? 5000 : (live && crew?.fight?.status !== 'pelea') || crew?.lobbies.length || looking ? 20_000 : clockNow() - lastActive < 600_000 ? 60_000 : 300_000
    crewTimer?.cancel()
    crewTimer = $.clock.after(wait, () => void readCrew($))
    $.ui.invalidate('ui.render')
    return error
  })
  crewQueue.last = run.catch(() => {})
  return run
}

// --- the account: a short code typed at google.com/device, as a TV does; Google never tells who it is ---
const GOOGLE_URL = 'https://www.google.com/device'
const WIKI = 'https://clawdsito-wiki.netlify.app'
/** The page of the wiki about each screen; the rest go to its front page. */
const WIKI_PAGES: Partial<Record<Tab, string>> = {
  look: 'personalizar', jugar: 'primeros-pasos', mochila: 'objetos', taller: 'taller', tienda: 'tienda', amigos: 'amigos', navidad: 'navidad', caballo: 'caballo', oficios: 'oficios',
  logros: 'logros', apuestas: 'apuestas', mascotas: 'mascotas', gremio: 'gremio', coleccion: 'cartas', banco: 'banco', alquimia: 'alquimia', retos: 'mision-epica', galaxia: 'galaxia',
  eternidad: 'eternidad', fiesta: 'calendario', areas: 'guia', estilo: 'onda', vuelta: 'volver', vacio: 'vacio',
}
const wikiOf = (tab: Tab) => (WIKI_PAGES[tab] ? `${WIKI}/${WIKI_PAGES[tab]}.html` : WIKI)
type Login = { device: string; code: string; until: number; every: number }
let login: Login | null = null
let loginTimer: Timer | undefined
// --- road signs: a triangle for each degree of danger, told apart by color and by mark ---
type Danger = 'precaucion' | 'advertencia' | 'peligro'
const DANGER: Record<Danger, { label: string; color: string; ink: string; mark: string[] }> = {
  precaucion: { label: 'Precaución', color: '#f5c84b', ink: '#1f1a14', mark: ['.#.', '.#.', '.#.', '...', '.#.'] },
  advertencia: { label: 'Advertencia', color: '#f0883e', ink: '#1f1a14', mark: ['#.#', '#.#', '#.#', '...', '#.#'] },
  peligro: { label: 'Peligro', color: '#e5484d', ink: '#ffffff', mark: ['...', '#.#', '.#.', '#.#', '...'] },
}
const ICON_CELLS = 3 // a row's icon, 24 px, in cells of 8
const SIGN = { width: 11, height: 10 }
const signSvg = (kind: Danger) => {
  const { color, ink, mark } = DANGER[kind]
  const dot = (left: number, y: number, width: number, fill: string) => `<rect x="${left}" y="${y}" width="${width}" height="1" fill="${fill}"/>`
  let out = ''
  for (let y = 0; y < SIGN.height; y++) {
    const half = Math.ceil(y / 2)
    out += dot(5 - half, y, half * 2 + 1, color)
  }
  mark.forEach((row, y) => [...row].forEach((c, i) => { if (c === '#') out += dot(4 + i, 4 + y, 1, ink) }))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIGN.width} ${SIGN.height}" shape-rendering="crispEdges">${out}</svg>`
}

// --- updating: the plugin asks Claude Code to fetch the new version and to load it ---
const PLUGIN = 'clawdsito@clawdsito'
const UPDATE_BY_HAND = 'No se pudo actualizar solo. Escribí /plugin, elegí clawdsito en Installed y Update now; después, abrí una sesión nueva.'
let updating = false
/** Already downloaded, waiting for the person to load it. */
let fetched = false
let typed = false // the command that loads it is on the clipboard
let updateError = ''
/** Where this very Claude Code is: in the desktop app it is not on the path. */
async function claudePaths($: Dollar): Promise<string[]> {
  const parent = [
    ['sh', '-c', 'readlink /proc/$PPID/exe || ps -o comm= -p $PPID'],
    ['powershell', '-NoProfile', '-Command', '(Get-Process -Id (Get-CimInstance Win32_Process -Filter "ProcessId=$PID").ParentProcessId).Path'],
  ]
  const found = [await $.env.get('CLAUDE_CODE_EXECPATH').catch(() => undefined)]
  for (const argv of parent) found.push((await $.process.run(argv, { timeoutMs: 8000 }).catch(() => null))?.stdout.trim())
  return [...new Set([...found.filter((path): path is string => !!path && /claude/i.test(path)), 'claude'])]
}
async function updateSelf($: Dollar) {
  if (updating) return
  updating = true
  updateError = ''
  $.ui.invalidate('ui.render')
  let done = false
  for (const claude of await claudePaths($)) {
    const run = (...args: string[]) => $.process.run([claude, 'plugin', ...args], { timeoutMs: 120_000 }).catch(() => null)
    const market = await run('marketplace', 'update', 'clawdsito')
    if (!market) continue // not there: the next place
    done = market.exitCode === 0 && (await run('update', PLUGIN))?.exitCode === 0
    break
  }
  updating = false
  fetched = done
  if (!done) updateError = UPDATE_BY_HAND
  $.ui.invalidate('ui.render')
  if (!done) return
  // not awaited: while Claude is answering, that call waits for the turn to end
  // where Claude Code lets a plugin load itself, this module ends here; the desktop app leaves that to the person
  void $.command.run({ command: 'reload-plugins' }).catch(() => null)
  typed = await $.ui.copy({ text: '/reload-plugins' }).then(it => it.isCopied, () => false)
  $.ui.invalidate('ui.render')
}

/** Opens a page in this computer's browser. Where it cannot, whoever asks shows the link. */
async function openPage($: Dollar, url: string): Promise<boolean> {
  // on Linux the browser would keep this program's output open, and the call would wait for it until it gave up
  for (const argv of [['sh', '-c', 'command -v xdg-open >/dev/null && setsid -f xdg-open "$1" >/dev/null 2>&1', 'sh', url], ['open', url], ['cmd', '/c', 'start', '', url]]) {
    const done = await $.process.run(argv, { timeoutMs: 4000 }).catch(() => null)
    if (done?.exitCode === 0) return true
  }
  return false
}
async function openWiki($: Dollar) {
  const url = wikiOf(bagTab)
  if (!(await openPage($, url))) $.ui.toast(`La wiki está en ${url}`)
}
async function startLogin($: Dollar): Promise<string> {
  await loadGame($)
  if (account) return 'Esta computadora ya está vinculada a tu cuenta.'
  const got = await ask($, 'acceso')
  if (typeof got === 'string') return (crewError = got)
  if (typeof got.device !== 'string' || typeof got.code !== 'string') return (crewError = 'El servidor contestó algo que no entiendo.')
  crewError = ''
  login = { device: got.device, code: got.code.replace(/[^\w-]/g, '').slice(0, 20), until: clockNow() + Math.min(1800, Number(got.left) || 900) * 1000, every: Math.max(5, Number(got.every) || 5) * 1000 }
  loginTimer?.cancel()
  loginTimer = $.clock.after(login.every, () => void waitLogin($))
  copied = await $.ui.copy({ text: login.code }).then(it => it.isCopied, () => false)
  await openBag($, 'amigos')
  void openPage($, GOOGLE_URL)
  return `Se abre ${GOOGLE_URL}. ${copied ? 'Pegá' : 'Escribí'} ahí este código: ${login.code}`
}
function endLogin($: Dollar, error = '') {
  login = null
  crewError = error
  loginTimer?.cancel()
  $.ui.invalidate('ui.render')
}
async function waitLogin($: Dollar) {
  const mine = login
  if (!mine) return
  if (clockNow() > mine.until) return endLogin($, 'El código de Google venció. Empezá de nuevo.')
  const got = await ask($, 'esperar', { device: mine.device, game })
  if (login !== mine) return
  if (typeof got === 'string' && got !== NO_LINK) return endLogin($, got)
  if (typeof got === 'string' || got.wait) {
    if (got.slow) mine.every += 5000
    loginTimer = $.clock.after(mine.every, () => void waitLogin($))
    return
  }
  if (typeof got.secret !== 'string') return endLogin($, 'El servidor contestó algo que no entiendo.')
  await $.store.set(SEAT, { secret: got.secret })
  account = got.secret
  game = asGame(got.game) // another game altogether: nothing in it is news
  seen = seenIn(game)
  await $.store.set(SEEN, seen).catch(() => {})
  endLogin($, typeof got.note === 'string' ? got.note : '')
  await hearCrew($, got)
  react($, or('sparkCine', 'startHop'))
  tell($, crew ? 'Listo: acá sigue el mismo Clawd de tu cuenta.' : 'Ya entraste. Falta elegir tu apodo, en Amigos.')
  await readCrew($)
}

async function goAccount($: Dollar, args: string): Promise<string> {
  await syncClock($)
  const [verb = ''] = args.trim().split(/\s+/)
  await loadGame($)
  if (verb === 'salir') {
    if (!account) return 'Esta computadora no está vinculada a ninguna cuenta.'
    const error = await ask($, 'cerrar')
    if (typeof error === 'string' && error !== UNLINKED) return error
    await unlink($)
    return 'Esta computadora ya no usa tu cuenta. Tu Clawd sigue guardado: volvés con /cuenta. Acá queda la partida que había antes.'
  }
  if (account && !crew) {
    await openBag($, 'amigos')
    return NO_FRIENDS
  }
  if (account) return `Esta computadora usa tu cuenta${crew ? `, y tus amigos te ven como ${crew.nick}` : ''}. En otra, escribí /cuenta y entrá con el mismo Google.`
  return startLogin($)
}

async function goCrew($: Dollar, args: string): Promise<string> {
  await syncClock($)
  await loadGame($)
  const verb = args.trim()
  if (!account) return startLogin($)
  if (verb === 'salir') {
    const error = await readCrew($, 'salir')
    if (error) return error
    crew = null
    $.ui.invalidate('ui.render')
    return 'Se borraron tu apodo y tu lista de amigos. Tu partida sigue igual.'
  }
  let error = await readCrew($)
  if (!error && verb) {
    error = await readCrew($, crew ? 'agregar' : 'entrar', { nick: verb })
    if (!error && crew && crew.nick.toLowerCase() !== verb.toLowerCase()) {
      await openBag($, 'amigos')
      return crew.asks.some(a => a.mine && a.nick.toLowerCase() === verb.toLowerCase()) ? `Listo. Falta que ${verb} acepte.` : `${verb} y vos ya son amigos.`
    }
  }
  await openBag($, 'amigos')
  if (!crew || error) return error || NO_FRIENDS
  return [crew.name, ...ranking(crew).map((p, i) => `${i + 1}. ${p.nick}: área ${p.area}, nivel ${p.level}`)].join('\n')
}
/** Invites a friend to the group for the dragon; without a name, it starts one. */
async function goParty($: Dollar, nick: string): Promise<string> {
  await syncClock($)
  const other = nick.trim() ? await namedFriend($, nick) : 0
  if (typeof other === 'string') return other
  const error = await readCrew($, 'invitar', other ? { other } : {})
  await openBag($, 'amigos')
  return error || (other ? `Invitaste a ${friendOf(other)} al grupo.` : 'Grupo armado. Invitá a tus amigos desde el menú.')
}

// --- music: what plays on this computer, read every few seconds ---
let musicTimer: Timer | undefined
async function readMusic($: Dollar) {
  musicTimer?.cancel()
  let wait = 10_000
  let found: Song | null = null
  try {
    const { stdout } = await $.process.run(READ_SONG, { timeoutMs: 2000 })
    found = parseSong(stdout)
    if (found) wait = 3000
  } catch {
    wait = 60_000 // no playerctl here
  }
  if (JSON.stringify(found) !== JSON.stringify(song)) {
    const flipped = !!song?.playing !== !!found?.playing
    song = found
    if (flipped) musicChanged()
    $.ui.invalidate('ui.render')
    kick($)
  }
  musicTimer?.cancel() // two reads at once leave one timer
  musicTimer = $.clock.after(wait, () => void readMusic($))
}

const HELP = [
  '/minar | /talar | /pescar           sale a trabajar (cada 5 minutos, uno por vez)',
  '/menu                               abre el menú: jugar, mochila, taller, tienda y amigos',
  '/cuenta                             entrar con Google: misma partida en todas tus computadoras | salir',
  '/amigos                             tus amigos | APODO, para agregarlo (la primera vez, el tuyo) | salir',
  '/grupo APODO                        invitar a un amigo a pelear juntos con el dragón',
  '/personalizar                       color, sombrero y nombre',
  '/cazar  /aventura  /curar           pelear y curarse',
  '/talar  /pescar  /recoger  /minar   trabajar, uno cada 5 minutos',
  '/cultivar  /entrenar  /calabozo     la huerta, las preguntas y el dragón del área',
  '/diario  /semanal                   los premios',
  '/esperas  /perfil  /taller          lo que falta, cómo está Clawd y fabricar',
  '/mochila                            abre la mochila: lo que juntó, monedas y nivel',
  '/tienda                             mejorar herramientas, comprar y vender',
  '/calabozo                           el dragón, solo; en grupo se arma desde el menú',
  '/duelo APODO  /regalar APODO 500    desafiar a un amigo, o darle monedas',
  '/musica                             qué está sonando',
  '/clawdsito                          mostrar u ocultar (se oculta solo hasta que termina la sesión)',
  '/clawdsito pat                      mimarlo',
  '/clawdsito size 6                   tamaño de 4 a 40; /clawdsito bigger | smaller',
  '/clawdsito come | run | stay | roam que venga | que corra | que se quede quieto | que pasee',
  `/clawdsito ${Object.keys(TRICKS).join(' | ')}   (algunos se aprenden con el nivel)`,
  '/clawdsito hat corona | off         ponerle un sombrero que ya tenga',
  '/nombre Bruno                       cambiarle el nombre',
  '/clawdsito sound on | off           ruiditos cuando reacciona (apagado de fábrica)',
  '/clawdsito hd | pixel               imágenes, o bloques si no se puede | siempre bloques',
  '/clawdsito stats                    nivel, título, ánimo y movimientos',
  'El comando corto pet también sirve, si otro plugin no lo usa.',
  'Hacele clic a Clawd para mimarlo; si le hacés muchos, se marea.',
].join('\n')

/** Runs a /clawdsito subcommand and answers with the line to show. */
async function command($: Dollar, raw: string): Promise<string> {
  // forgive copied placeholders: /clawdsito size <4> and /clawdsito name <Bob> mean 4 and Bob
  const cleaned = raw.replace(/[<>"'“”「」]/g, ' ').trim()
  const [first = '', ...rest] = cleaned.split(/\s+/)
  const bare = /^\d+(\.\d+)?$/.test(first) // /clawdsito 6 is /clawdsito size 6
  const head = bare ? 'size' : first
  const verb = head.toLowerCase()
  const arg = bare ? first : rest.join(' ')
  lastActive = clockNow()
  if (verb === '') {
    pet.hidden = !pet.hidden
    await save($)
    $.ui.invalidate('ui.render')
    return pet.hidden ? `${nameOf()} se escondió. Con /clawdsito vuelve.` : `¡${nameOf()} volvió! /clawdsito help muestra los trucos.`
  }
  if (verb === 'help') return HELP
  if (verb === 'hide' || verb === 'show') {
    pet.hidden = verb === 'hide'
    await save($)
    $.ui.invalidate('ui.render')
    return pet.hidden ? `${nameOf()} se escondió.` : `¡${nameOf()} volvió!`
  }
  if (pet.hidden) {
    pet.hidden = false
    $.ui.invalidate('ui.render')
  }
  if (verb === 'size' || verb === 'bigger' || verb === 'smaller' || verb === 'big' || verb === 'small') {
    const now = sizeOf()
    const want =
      verb === 'bigger' ? now + Math.max(1, Math.round(now / 4))
      : verb === 'smaller' ? now - Math.max(1, Math.round(now / 5))
      : verb === 'big' ? 18
      : verb === 'small' ? SIZE_DEFAULT
      : Number(arg.match(/\d+(\.\d+)?/)?.[0] ?? NaN)
    if (!Number.isFinite(want)) return `El tamaño es ${now}. Probá /clawdsito size 6 (de ${SIZE_MIN} a ${SIZE_MAX}, el ancho del cuerpo en columnas).`
    pet.size = Math.max(SIZE_MIN, Math.min(SIZE_MAX, Math.round(want)))
    x = Math.max(minX, Math.min(x, maxX()))
    plan = []
    step = { clip: 'stand', until: 0 }
    await save($)
    $.ui.invalidate('ui.render')
    return `${nameOf()} ahora es de tamaño ${pet.size} (de ${SIZE_MIN} a ${SIZE_MAX}).`
  }
  if (verb === 'pat') {
    addLove(15)
    react($, pet.love >= 100 ? 'danceOnce' : 'wave')
    say($, pet.love >= 100 ? '¡te quiero!' : 'jeje~', '#e8495c')
    await save($)
    return `${nameOf()} ánimo ${bar(pet.love)}`
  }
  if (verb === 'come') {
    pet.still = false
    plan = [{ clip: 'walk', to: offCaption(Math.round((minX + maxX()) / 2)), speed: walkSpeed(0.3) }, once('wave'), hold('stand', 6000, clockNow())]
    step = { clip: 'stand', until: 0 }
    say($, '¡voy!')
    return `${nameOf()} está viniendo.`
  }
  if (verb === 'run') {
    pet.still = false
    plan = [{ clip: or('run', 'walk'), to: x < (minX + maxX()) / 2 ? maxX() : minX, speed: walkSpeed(knows('run') ? 0.9 : 0.6) }, once('startHop')]
    step = { clip: 'stand', until: 0 }
    say($, '¡zum!')
    return `${nameOf()} está corriendo.`
  }
  if (verb === 'stay' || verb === 'roam') {
    pet.still = verb === 'stay'
    plan = []
    if (step.to !== undefined) step = { clip: 'stand', until: 0 }
    await save($)
    return pet.still ? `${nameOf()} se queda quieto. /clawdsito roam lo deja pasear.` : `${nameOf()} vuelve a pasear.`
  }
  if (verb === 'name') {
    return rename($, arg)
  }
  if (verb === 'hat' || verb === 'hats') {
    const plain = (text: string) => text.toLowerCase().normalize('NFD').replace(/[^a-z ]/g, '').trim()
    const which = plain(arg)
    const mine = Object.keys(HAT_LIST).filter(id => ownsHat(game, id))
    if (!which) return `${nameOf()} tiene puesto: ${hatOn() ? HAT_LIST[hatOn()!]!.label.toLowerCase() : 'ningún sombrero'}. Tiene: ${mine.map(id => HAT_LIST[id]!.label.toLowerCase()).join(', ')}. El resto se consigue en /personalizar.`
    if (/^(off|none|no|remove|nada)$/.test(which)) {
      if (!(await trade($, 'sombrero', { hat: '' }))) return playError
      kick($)
      return `${nameOf()} se sacó el sombrero.`
    }
    const hat = Object.keys(HAT_LIST).find(id => id === which || plain(HAT_LIST[id]!.label).includes(which))
    if (!hat) return `No hay ningún sombrero ${arg}. Los ves todos en /personalizar.`
    const { label, price, goal } = HAT_LIST[hat]!
    if (!(await trade($, 'sombrero', { hat }))) return playError || (goal ? `${label}: se gana con esto: ${goal.text.toLowerCase()} (${progressOf(game, hat)} de ${num(goal.n)}).` : `${label}: sale ${num(price!)} monedas en /personalizar.`)
    react($, 'turning')
    say($, '¡mirá mi sombrero!')
    return `${nameOf()} se puso: ${label.toLowerCase()}.`
  }
  if (verb === 'hd' || verb === 'pixel') {
    pet.hd = verb === 'hd'
    hd = pet.hd
    background = false
    hdRefusals = 0
    hdRetryAt = 0
    await save($)
    $.ui.invalidate('ui.render')
    return hd ? `${nameOf()} usa imágenes donde se puede y bloques donde no.` : `${nameOf()} usa bloques. /clawdsito hd vuelve a probar con imágenes.`
  }
  if (verb === 'sound' || verb === 'mute') {
    pet.sound = verb === 'mute' ? false : /^(off|0|no|false)$/i.test(arg) ? false : /^(on|1|yes|true)$/i.test(arg) ? true : !pet.sound
    await save($)
    if (pet.sound) react($, 'wave')
    return pet.sound ? `${nameOf()} ahora hace ruiditos. /clawdsito sound off lo calla.` : `${nameOf()} está en silencio.`
  }
  if (verb === 'stats') {
    const level = levelNow()
    const next = LEARNED.filter(([lv]) => lv > level)
    const at = next[0]?.[0]
    const known = FLOURISH.filter(([m]) => knows(m)).length + routines().length
    const total = FLOURISH.length + ROUTINES.length
    return [
      `${nameOf()}  Nv.${game.level}, área ${game.area} (${num(game.xp)} de ${num(needOf(game.level))} de experiencia)`,
      `ánimo ${bar(pet.love)} ${Math.round(pet.love)}%`,
      ...(bandSurface === 'terminal' ? [`tamaño ${sizeOf()}, ${hdOn() ? 'dibujado con imágenes' : background ? 'oculto (sesión de fondo)' : 'dibujado con bloques'}`] : []),
      pet.sound ? 'sonido prendido (/clawdsito sound off lo apaga)' : 'sonido apagado (/clawdsito sound on lo prende)',
      `tokens usados con Claude: ${millions(tokensTotal())}`,
      `movimientos: aprendió ${known} de ${total}${at ? ` · a los ${millions(at * TOKENS_PER_LEVEL)} de tokens: ${next.filter(([lv]) => lv === at).map(([, , name]) => name).join(', ')}` : ' · ¡todos!'}`,
    ].join('\n')
  }
  const trick = TRICKS[verb]
  if (trick && (TRICK_LEVEL[verb] ?? 1) > levelNow()) {
    react($, 'turning')
    return `${nameOf()} aprende ${verb} a los ${millions(TRICK_LEVEL[verb]! * TOKENS_PER_LEVEL)} de tokens (van ${millions(tokensTotal())}). ¡Sigan trabajando juntos!`
  }
  if (trick) {
    react($, trick[0], trick[1])
    say($, trick[2], '#e8495c', Math.min(6000, trick[1] * clipMs(trick[0])))
    addLove(2)
    return `${nameOf()}: ${trick[2]}`
  }
  return `${nameOf()} no conoce "${head}".\n${HELP}`
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await syncClock($, true)
    lastActive = lastDecay = lastSave = clockNow()
    const saved = (await readSaved($)).pet
    if (saved && typeof saved.food === 'number') {
      const minutes = Math.max(0, (clockNow() - (saved.savedAt || clockNow())) / 60_000)
      pet = { ...saved, love: clamp(saved.love - minutes / 12) }
      lastDecay = clockNow()
      if (typeof pet.size !== 'number') pet.size = SIZE_DEFAULT
    }
    // every session opens with Clawd out: /pet hides it for this session only
    pet.hidden = false
    loadedPet(pet)
    // a new or resumed session starts from pictures, whatever an earlier one fell back to
    hd = pet.hd !== false
    background = false
    hdRefusals = 0
    hdRetryAt = 0
    // pictures need the frames made ahead; without them, blocks
    if (!(await $.fs.exists(`${$.plugin.root}/frames/Swaying/0.png`).catch(() => false))) hd = false
    await readTokens($)
    await loadGame($).catch(err => $.ui.log(`clawdsito: game load failed: ${err}`))
    await catchUp($)
    await syncHosts($)
    void checkNight($, clockNow())
    void readMusic($)
    void readCrew($)
    kick($)
    await $.command.register({ name: 'musica', description: 'Qué está sonando; pausa, siguiente o anterior' }).catch(err => $.ui.log(`clawdsito: /musica unavailable: ${err}`))
    await $.command.register({ name: 'clawdsito', description: 'Clawd: /clawdsito help muestra los comandos' }).catch(err => $.ui.log(`clawdsito: command unavailable: ${err}`))
    for (const [name, description] of COMMANDS)
      await $.command.register({ name, description }).catch(err => $.ui.log(`clawdsito: /${name} unavailable: ${err}`))
    const commands = await $.command.list().catch(() => [])
    petAlias = !commands.some(c => c.name === 'pet' && c.plugin !== $.plugin.name)
    if (petAlias) await $.command.register({ name: 'pet', description: 'Clawd: /pet help muestra todo (pat, size, dance…)' }).catch(() => { petAlias = false })
    return next(e)
  })

  on('classic.SessionStart', { source: ['clear', 'resume', 'fork'] }, async ($, e, next) => {
    const result = await next(e)
    await catchUp($)
    await syncHosts($)
    $.ui.invalidate('ui.render')
    return result
  })

  on('command.register', { name: 'pet' }, async ($, e, next) => {
    const result = await next(e)
    if ('value' in result && next.origin.plugin !== $.plugin.name) petAlias = false
    return result
  })

  on('command.run', { command: ['pet', 'clawdsito'] }, async ($, e, next) => {
    if (e.command === 'pet') {
      if (!petAlias) return next(e)
      const owner = (await $.command.list().catch(() => [])).find(c => c.name === 'pet')
      if (owner && owner.plugin !== $.plugin.name) return next(e)
    }
    await syncClock($)
    const text = await command($, e.args)
    await syncHosts($) // hide and show flip who draws the readout
    kick($)
    return { text }
  })

  on('command.run', { command: ['minar', 'talar', 'pescar', 'recoger'] }, async ($, e) => ({ text: await goWork($, e.command as Job) }))
  on('command.run', { command: ['cazar', 'aventura'] }, async ($, e) => ({ text: await goTrip($, e.command as 'cazar' | 'aventura') }))
  on('command.run', { command: ['minijefe', 'arena'] }, async ($, e) => {
    const error = await readCrew($)
    return { text: error || (await goCall($, e.command as Called)) }
  })
  on('command.run', { command: 'evento' }, async ($, e) => {
    const error = await readCrew($)
    const next = openEvents()[0]
    return { text: error || (next ? await joinEvent($, next.id, e.args ?? '') : crew?.events.length ? 'Ya estás en el evento. El premio llega cuando termina.' : 'No hay ningún evento ahora. Aparecen cazando, trabajando o en una aventura.') }
  })
  on('command.run', { command: 'loteria' }, async ($, e) => {
    const error = await readCrew($)
    if (error || !crew) return { text: error || NO_FRIENDS }
    const n = Number(e.args)
    if (n > 0) return { text: await goLottery($, Math.floor(n)) }
    const now = clockNow()
    return { text: `Pozo: ${num(crew.lottery?.pot ?? 0)} monedas. Se sortea en ${clockText(roundEnds(now) - now)}. Tenés ${ticketsOf(game.lotto, now)} de ${LOTTERY.most} boletos; para comprar, /loteria 3` }
  })
  on('command.run', { command: 'santevil' }, async $ => ({ text: await goBoss($) }))
  on('command.run', { command: 'mision' }, async $ => ({ text: await goQuest($) }))
  on('command.run', { command: ['diario', 'semanal'] }, async ($, e) => ({ text: await claim($, e.command as 'diario' | 'semanal') }))
  on('command.run', { command: 'curar' }, async $ => ({ text: await goHeal($) }))
  on('command.run', { command: 'cultivar' }, async $ => ({ text: await goFarm($) }))
  on('command.run', { command: 'entrenar' }, async $ => {
    const text = await goTrain($)
    if (game.quiz) await openBag($)
    return { text }
  })
  on('command.run', { command: 'calabozo' }, async $ => {
    await syncClock($)
    await openBag($)
    const dungeon = dungeonOf(game.area - 1)
    const wait = waitOf(game, 'calabozo', clockNow())
    if (game.fight) return { text: `La pelea con ${dungeonOf(game.fight.dungeon)!.name} sigue en el panel.` }
    if (!dungeon) return { text: LAST }
    return { text: wait > 0 ? `El próximo calabozo, en ${clockText(wait)}.` : `${dungeon.name}: ${num(dungeon.hp)} de vida, pega ${dungeon.at}. ${hasKey(game, clockNow()) ? 'Tenés la llave: se entra desde el panel.' : `La llave sale ${num(dungeon.key)} monedas en la tienda.`}` }
  })
  on('command.run', { command: 'esperas' }, async $ => {
    await syncClock($)
    await loadGame($)
    const now = clockNow()
    return { text: TIMED.filter(([, , area]) => area <= game.area).map(([what, label]) => `${waitOf(game, what, now) > 0 ? `⏳ ${label}: ${clockText(waitOf(game, what, now))}` : `✅ ${label}`}`).join('\n') }
  })
  on('command.run', { command: 'wiki' }, async $ => ({ text: (await openPage($, WIKI)) ? `Se abrió la wiki en el navegador: ${WIKI}` : `La wiki está en ${WIKI}` }))
  on('command.run', { command: 'pelota' }, async $ => {
    await syncClock($)
    const lane = ballLane()
    return { text: lane && throwBall($, lane[0] + Math.random() * (lane[1] - lane[0])) ? '¡Ahí va!' : 'Acá Clawd no tiene lugar para correr.' }
  })
  on('command.run', { command: 'perfil' }, async $ => {
    await loadGame($)
    const { sword, armor } = profile()
    return { text: [`${nameOf()}, nivel ${game.level} (${num(game.xp)} de ${num(needOf(game.level))}), área ${game.area}`, `Vida ${game.life} de ${maxLife(game)} · Ataque ${attackOf(game)} · Defensa ${defenseOf(game)}`, sword, armor, `${num(game.coins)} monedas, ${game.potions} pociones`].join('\n') }
  })
  on('command.run', { command: 'nombre' }, async ($, e) => {
    await syncClock($)
    return { text: await rename($, e.args) }
  })
  on('command.run', { command: 'duelo' }, async ($, e) => {
    await syncClock($)
    const id = await namedFriend($, e.args)
    if (typeof id === 'string') return { text: id }
    return { text: (await readCrew($, 'duelo', { other: id })) || `Invitaste a ${friendOf(id)} a un duelo. Cuando acepte, elegís tu arma desde el menú.` }
  })
  on('command.run', { command: 'regalar' }, async ($, e) => {
    await syncClock($)
    const parts = e.args.trim().match(/^(.+?)\s+([\d.]+)$/)
    const n = Number(parts?.[2]?.replace(/\./g, ''))
    if (!parts || !(n > 0)) return { text: 'Se escribe así: /regalar APODO 500. Para regalar objetos, entrá a Amigos en el menú.' }
    const id = await namedFriend($, parts[1]!)
    return { text: typeof id === 'string' ? id : await goGift($, id, 'monedas', n) }
  })
  on('command.run', { command: 'amigos' }, async ($, e) => ({ text: await goCrew($, e.args) }))
  on('command.run', { command: 'cuenta' }, async ($, e) => ({ text: await goAccount($, e.args) }))
  on('command.run', { command: 'grupo' }, async ($, e) => ({ text: await goParty($, e.args) }))
  on('command.run', { command: 'personalizar' }, async $ => {
    await openBag($, 'look')
    return { text: 'Abierto en el panel.' }
  })
  on('command.run', { command: ['menu', 'jugar', 'taller', 'tienda', 'historial', 'navidad', 'caballo', 'oficios', 'logros', 'apuestas', 'mascotas', 'gremio', 'coleccion', 'banco', 'alquimia', 'retos', 'galaxia', 'eternidad', 'mejoras', 'fiesta', 'areas', 'estilo', 'vacio'] }, async ($, e) => {
    if (e.command === 'historial') await loadDiary($)
    await openBag($, e.command === 'menu' ? 'jugar' : (e.command as Tab))
    return { text: `Abierto en el panel. Tenés ${num(game.coins)} monedas.` }
  })
  on('command.run', { command: 'mano' }, async $ => {
    cardTab = 'mano'
    await openBag($, 'coleccion')
    return { text: 'Abierta en el panel.' }
  })
  on('command.run', { command: 'codigo' }, async ($, e) => ({ text: await goCode($, e.args) }))
  on('command.run', { command: 'musica' }, async ($, e) => {
    await readMusic($)
    if (!song) return { text: 'No encuentro ningún reproductor con música.' }
    return { text: `${song.playing ? 'Sonando' : 'En pausa'}: ${song.title}${song.artist ? `, de ${song.artist}` : ''}.` }
  })
  on('command.run', { command: 'mochila' }, async $ => {
    await openBag($, 'mochila')
    return { text: `Mochila: ${listItems(game.items) || 'vacía'}. ${num(game.coins)} monedas.` }
  })

  on('prompt.submit', async ($, e, next) => {
    await syncClock($)
    working = true
    turnStartedAt = clockNow()
    asking = 0
    workMood = 'think'
    lastActive = clockNow()
    react($, 'startHop')
    kick($)
    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    await syncClock($)
    working = true
    workMood = TOOL_MOOD[e.tool] ?? 'work'
    const input = e as unknown as Record<string, unknown>
    lastActive = clockNow()
    kick($)
    const ran = await next(e)
    asking = 0 // whatever it waited on (a permission prompt) is answered
    const beats = TOOL_BEATS[workMood]
    if (!ran.isError && !ran.deny && beats && clockNow() - lastBeat > BEAT_GAP_MS && Math.random() < 0.6) {
      lastBeat = clockNow()
      react($, fresh(beats))
    }
    if (ran.isError) react($, pick(OUCH.filter(knows)))
    else if (!ran.deny) {
      // a passing test run is a treat
      const cmd = typeof input.command === 'string' ? input.command : ''
      if (e.tool === 'Bash' && /\b(test|tests|jest|vitest|pytest|mocha|rspec|cargo test|go test)\b/.test(cmd)) {
        addLove(5)
        react($, 'excitedPick')
        say($, '¡pasaron las pruebas!', '#77c3ab')
      }
    }
    return ran
  })

  on('turn.complete', async ($, e, next) => {
    await syncClock($)
    turnStartedAt = 0
    asking = 0
    const before = levelNow()
    working = false
    lastActive = clockNow()
    if (clockNow() - statsReadAt >= STATS_REFRESH_MS) await readTokens($)
    await countTokens($, turnTokens(e.usage))
    const level = levelNow()
    const learned = LEARNED.filter(([lv]) => lv > before && lv <= level)
    if (learned.length) {
      // the newest move it learned, and a toast with all of them
      react($, learned.map(([, m]) => m).filter(m => !GAIT_SPEED[m]).pop() ?? or('sparkCine', 'startHop'))
      tell($, `¡${nameOf()} aprendió ${learned.map(([, , name]) => name).join(', ')}!`)
    } else react($, finale())
    kick($)
    await save($)
    if (e.agentId === undefined && e.reason === 'answer') {
      // every answer Claude finishes is a little adventure too
      const out = await trade($, 'respuesta', { words: e.usage?.output_tokens ?? 0 })
      if (out) leveled($, out.was)
    }
    return next(e)
  })

  // a click on the band: on Clawd, a pat; a flurry of them makes it dizzy
  on('ui.message', async ($, e, next) => {
    if (e.element === 'mezcla') {
      const color = (e.data as { color?: unknown } | null)?.color
      if (typeof color === 'string' && /^#[0-9a-f]{6}$/.test(color)) tryOn($, { color: color === (game.color || SKIN) ? '' : color })
      return {}
    }
    if (e.element !== 'touch') return next(e)
    await syncClock($)
    const at = (e.data as { x?: number } | null)?.x ?? -1
    const [left, right] = desktop ? bodySpan() : [-1, drawingSize()]
    if (at < Math.floor(Math.round(x) + left) || at > Math.round(x) + right) { throwBall($, at); return {} }
    const now = clockNow()
    lastTap = now - lastTap.at < 1500 ? { at: now, count: lastTap.count + 1 } : { at: now, count: 1 }
    lastActive = now
    addLove(3)
    if (lastTap.count >= 4) {
      react($, or('Dizzy', 'startHop'))
      say($, knows('Dizzy') ? 'uy… qué mareo' : '¡ey ey ey!', '#efb154')
      lastTap = { at: 0, count: 0 }
    } else {
      react($, lastTap.count === 1 ? 'wave' : 'startHop')
      say($, lastTap.count === 1 ? 'jeje~' : '¡ey!', '#e8495c', 1500)
    }
    kick($)
    return {}
  })

  // Claude waits on the person (a permission prompt): Clawd waves for attention
  on('classic.Notification', async ($, e, next) => {
    await syncClock($)
    const kind = `${e.notification_type ?? ''} ${e.message ?? ''}`
    if (/permission|approv|allow/i.test(kind)) asking = clockNow()
    else if (/idle|waiting for your input/i.test(kind) && !working) say($, 'te toca~', '#77c3ab')
    kick($)
    return next(e)
  })

  // the other mods' state, followed as they write it: no reads while drawing
  on('state.set', async ($, e, next) => {
    const r = await next(e)
    if (!('value' in r) || !r.value.isSet) return r
    const w = e as unknown as { plugin: string; key: string; value: unknown }
    if (w.plugin !== 'clawdsito' && follow(w.plugin, w.key, await readFollowed($, w.plugin, w.key))) {
      if (w.plugin === 'token-weather' && w.key === 'line') await syncHosts($)
      $.ui.invalidate('ui.render')
      kick($)
    }
    return r
  })

  // Older custom token-weather versions query the inline mod's former name. Bridge only
  // an unset legacy value; an actual claude-pet mod keeps ownership of its own hosts.
  on('state.get', { plugin: 'claude-pet', key: 'hosts' }, async ($, e, next) => {
    const result = await next(e)
    if (!('value' in result) || result.value.value !== undefined) return result
    const hosted = await $.state.get(HOSTS)
    return { value: hosted }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (pet.hidden || e.props.hasSurvey) { bandSurface = ''; return next(e) }
    bandSurface = e.surface
    working = e.props.isWorking
    await syncClock($)
    const now = clockNow()
    settle(now)
    lineColumns = e.surface === 'mobile' || e.surface === 'vscode' ? 60 : e.props.bodyColumns
    const caption = captionNow()
    const shade = noteNow() ? noteColor : CAPTION_COLOR[shownMood]
    const color = shade === SKIN ? tint() : shade
    /** The line past the level: the song, then what Clawd is up to. */
    const tail = () => {
      const { Text } = $.ui.resolve(e)
      const [music, doing] = [songNow(), doingNow()]
      return [
        ...(music ? [<Text color="#77c3ab">{music}</Text>] : []),
        ...(doing ? [<Text color={color}>{doing}</Text>] : []),
      ]
    }
    const below = await next(e)
    const news = e.surface === 'terminal' ? [] : alerts.filter(a => a.until > now)
    const newsRows = () => {
      const { Box, Text } = $.ui.resolve(e)
      return news.length > 0 && <Box flexDirection="column">{news.map(a => <Text color="#efb154">{a.text}</Text>)}</Box>
    }

    // the readout (token-weather) rides on Clawd's line on both surfaces; where that line has no
    // room it gets a line of its own above Clawd, so it shows whenever Clawd hosts it
    const total = Math.max(20, Math.min(512, e.props.bodyColumns))
    const side = fitSide(sideCache, total)
    const runsOf = (segments: Segment[]) =>
      segments.map(seg => {
        const { Text } = $.ui.resolve(e)
        return (
          <Text color={seg.color} bold={seg.bold} dimColor={seg.dimColor}>
            {seg.children}
          </Text>
        )
      })
    const runs = runsOf(side.segments)
    const alone =
      side.width === 0 && sideCache
        ? (() => {
            const { Box, Text } = $.ui.resolve(e)
            const fits = (segments: Segment[]) => segments.reduce((w, seg) => w + widthOf(seg.children), 0) + 2 <= total
            const segments = fits(sideCache.full) ? sideCache.full : sideCache.compact
            return (
              <Box paddingLeft={1}>
                <Text wrap="truncate">{runsOf(segments)}</Text>
              </Box>
            )
          })()
        : null
    if (e.surface === 'mobile' || e.surface === 'vscode') {
      compact = { clip: playing, caption: captionText() }
      const { Box, Text, Button, Svg } = $.ui.resolve(e)
      return (
        <Box flexDirection="column">
          {newsRows()}
          <Box flexDirection="row" columnGap={1} alignItems="center">
            <Svg key={`pet-${playing}-${playingAt}`} source={anew(svg(playing, facing < 0), playingAt)} alt={`${nameOf()}: ${caption}`} width={wideOf(playing)} height={SVG_ROWS} />
            <Box flexGrow={1} flexShrink={1} minWidth={0}>
              <Text wrap="truncate">
                <Text bold color={tint()}>{nameOf()}</Text>
                <Text dimColor> · </Text>
                {tail()}
              </Text>
            </Box>
            <Button key="menu" label={calls() ? `Menú (${calls()})` : 'Menú'} onPress={() => openBag($)} />
          </Box>
          {below}
        </Box>
      )
    }
    if (e.surface === 'desktop') {
      band = null
      renderSize = null
      hostingRoom($, true)
      // the desktop: one compact line, the readout and Clawd's caption fixed on the left, then a lane
      // where Clawd strolls. Clawd floats in the lane (absolute), drawn larger than the lane is tall
      // and centred on it, so neither its size nor its walk moves the text or grows the band.
      // A new clip, a step along or a new caption is a redraw.
      const { Box, Text, Svg, Button, Client } = $.ui.resolve(e) as any
      const scale = hudRows.length > 0 ? DESKTOP_HUD_SCALE : DESKTOP_SCALE
      const petPx = Math.round(CW * scale)
      const petCells = Math.ceil(petPx / DESKTOP_CELL_PX)
      const widthOfRuns = (segments: Segment[]) => segments.reduce((w, seg) => w + widthOf(seg.children), 0)
      // the text gets a room that does not depend on what it says now, so the lane keeps its size and
      // its place beside the menu's button: a longer caption takes the free space, then is cut short
      const hudCells = 8 * Math.ceil(hudRows.reduce((w, row) => w + widthOfRuns(row) + 3, 0) / 8)
      const textCells = (segments: Segment[]) => Math.max(hudCells, (segments.length ? 8 * Math.ceil((widthOfRuns(segments) + 3) / 8) : 0) + Math.ceil(LETTER * (widthOf(`${nameOf()} ${badge()} · `) + (total < SMALL_WINDOW ? SMALL_CAPTION : LANE_CAPTION))))
      const readout = sideCache ? (textCells(sideCache.full) + petCells + 12 + MENU_CELLS <= total ? sideCache.full : sideCache.compact) : []
      // the lane is what that room leaves, up to LANE_RANGE cells of stroll
      minX = 0
      rangeRight = Math.max(0, Math.min(LANE_RANGE, total - textCells(readout) - petCells - 2 - MENU_CELLS))
      keepInRange()
      desktop = { at: spotNow(), caption: captionText() }
      const slide = glide && glide.clip === playing ? sliding(svg(playing, facing < 0), glide, scale) : null
      const [laneWide, laneTall] = [Math.round((rangeRight + petCells) * 8.4), hudRows.length > 0 ? Math.round(LANE_PX * 1.7) : LANE_PX]
      // the lane where Clawd strolls: beside the one text row, or beside the whole block with hud-pane's rows
      const lane = (
        <Box position="relative" flexShrink={0} width={rangeRight + petCells}>
          <Svg source={LANE_SPACER} alt="" width={1} height={LANE_PX} />
          {isBack(game.back) && (
            <Box position="absolute" top={0} bottom={0} left={0} alignItems="flex-end" overflow="hidden">
              <Svg source={laneBack(game.back, laneWide, laneTall)} alt="" width={laneWide} height={laneTall} />
            </Box>
          )}
          {/* the frame stands on the lane's bottom and rises above it: spilling below would give the card something to scroll */}
          <Box position="absolute" top={0} bottom={0} left={slide ? Math.min(glide!.from, glide!.to) : x} alignItems="flex-end" justifyContent="center" overflow="visible">
            <Svg key={`pet-${playing}-${slide ? `glide-${glide!.n}` : playingAt}`} source={slide ? anew(slide.source, `glide-${glide!.n}`) : anew(svg(playing, facing < 0), playingAt)} alt={`${nameOf()}: ${caption}`} width={slide ? slide.width : Math.round(wideOf(playing) * scale)} height={Math.round(SVG_ROWS * scale)} />
          </Box>
          <Box position="absolute" top={0} bottom={0} left={0} alignItems="flex-end">
            <Client key="touch" module="./touch.tsx" width={rangeRight + petCells} height={laneRows = laneTall > 40 ? 3 : 2} props={ballProps(true)} />
          </Box>
        </Box>
      )
      const bag = (
        <Box flexShrink={0} alignSelf="center">
          <Button key="menu" plain label="Menú" onPress={() => openBag($)}>
            <Box flexDirection="row" columnGap={1} alignItems="center">
              <Svg source={menuIcon()} alt="" width={14} height={14} />
              <Text>Menú</Text>
              {calls() > 0 && <Text size="footnote" weight="bold" color={tint()}>{String(calls())}</Text>}
            </Box>
          </Button>
        </Box>
      )
      // stretch: the lane spans the line's full height (its spacer alone does not hold it open on
      // the desktop), so Clawd's feet land on the line's bottom, not its middle; the text stays centred
      const line = (
        <Box flexDirection="row" columnGap={1} alignItems="stretch">
          {readout.length > 0 && (
            <Box flexShrink={0} alignSelf="center">
              <Text wrap="truncate">{runsOf(readout)}</Text>
            </Box>
          )}
          {readout.length > 0 && (
            <Box flexShrink={0} alignSelf="center">
              <Text dimColor>│</Text>
            </Box>
          )}
          <Box flexGrow={1} flexShrink={1} minWidth={0} alignSelf="center">
            <Text wrap="truncate">
              <Text bold color={tint()}>{nameOf()}</Text>
              <Text dimColor> {badge()} · </Text>
              {tail()}
            </Text>
          </Box>
          {hudRows.length === 0 && lane}
          {hudRows.length === 0 && bag}
        </Box>
      )
      return (
        <Box flexDirection="column">
          {newsRows()}
          {hudRows.length > 0 ? (
            // hud-pane's rows above Clawd's line: the desktop card has no blank rows and clips what
            // spills, so here (the one exception) the band grows by these rows; Clawd strolls beside
            // the whole block, drawn as tall as it
            // stretch: the lane is as tall as the text block, so Clawd stands on the card's last line
            <Box flexDirection="row" columnGap={1} alignItems="stretch">
              <Box flexDirection="column" flexGrow={1} flexShrink={1} minWidth={0}>
                {/* hud-pane's rows joined into one line of session info above the status line: two rows, not three */}
                <Text wrap="truncate">
                  {hudRows.flatMap((row, i) => (i > 0 ? [<Text dimColor> · </Text>, ...runsOf(row)] : runsOf(row)))}
                </Text>
                {line}
              </Box>
              {lane}
              {bag}
            </Box>
          ) : (
            line
          )}
          {below}
        </Box>
      )
    }

    // the terminal, laid out like the desktop: a text block at the band's bottom left (hud-pane's rows
    // joined into one line, then the readout and Clawd's caption), and Clawd strolling in a lane just
    // right of it, its feet on the block's last line. The band keeps its size; other bands sit below.
    desktop = null
    const fullCols = Math.max(1, Math.min(512, e.props.bodyColumns))
    // the backpack's button sits at the right end, out of Clawd's lane; a narrow band has /mochila
    const cols = fullCols >= 100 ? fullCols - BAG_CELLS : fullCols
    const maxRows = Math.max(0, e.props.maxRows - terminalRows(below, fullCols))
    hostingRoom($, maxRows > 0)
    if (maxRows === 0) { band = null; return below }
    const text = captionText()
    const segWidth = (segments: Segment[]) => segments.reduce((w, seg) => w + widthOf(seg.children), 0)
    const readoutSegs = sideCache ? (fitSide(sideCache, cols).width ? side.segments : sideCache.compact) : []
    const captionWidth = (readoutSegs.length ? segWidth(readoutSegs) + widthOf(SIDE_SEP) : 0) + Math.max(widthOf(text), widthOf(`${nameOf()} ${badge()} · `) + CAPTION_ROOM)
    const hudWidth = hudRows.reduce((w, row, i) => w + (i > 0 ? 3 : 0) + segWidth(row), 0)
    const blockWidth = Math.min(Math.max(captionWidth, hudWidth), Math.max(1, cols - Math.min(2 * sizeOf(), Math.floor(cols / 3)) - 3))
    renderSize = Math.max(1, Math.min(sizeOf(), Math.floor((cols - blockWidth - 3) / 2), Math.floor(Math.max(1, maxRows - 1) * 48 / PIC_PX)))
    const laneLeft = Math.min(cols - 1, 1 + blockWidth + 2)
    // no caption in Clawd's lane, so nothing to hop over
    cap = { left: 0, width: 0, text }
    minX = laneLeft - (hdOn() ? picLeft(drawingSize()) : 0)
    rangeRight = Math.max(minX, Math.min(cols - (hdOn() ? 2 * drawingSize() + picLeft(drawingSize()) : drawingSize()), minX + DESKTOP_RANGE))
    const fullRows = bandRows(now)
    const rows = Math.min(fullRows, maxRows)
    const { Box, Text, Raster, Image, Client, Button } = $.ui.resolve(e)
    // Clawd's caption as runs of Text, to sit inside another Text (a fragment there is refused)
    const own = [
      <Text bold color={tint()}>{nameOf()}</Text>,
      <Text dimColor> {badge()} · </Text>,
      ...tail(),
    ]
    const block = (
      <Box flexDirection="column" width={blockWidth}>
        {hudRows.length > 0 && rows > 1 && (
          <Text wrap="truncate">
            {hudRows.flatMap((row, i) => (i > 0 ? [<Text dimColor> · </Text>, ...runsOf(row)] : runsOf(row)))}
          </Text>
        )}
        <Text wrap="truncate">
          {readoutSegs.length > 0 && runsOf(readoutSegs)}
          {readoutSegs.length > 0 && <Text dimColor>{SIDE_SEP}</Text>}
          {own}
          {rows < 2 && hudRows.length > 0 && <Text dimColor> · {hudRows.flatMap(row => runsOf(row))}</Text>}
        </Text>
      </Box>
    )
    keepInRange()
    if (rows < 1) {
      band = null
      return (
        <Box flexDirection="column">
          <Box paddingLeft={1}>{block}</Box>
          {below}
        </Box>
      )
    }
    band = { requestId: e.requestId, cols, rows, maxRows, x: Math.round(x), hop: hopRows(liftAt(Math.round(x))), laneLeft, image: hdOn() && cols - laneLeft >= 2 * drawingSize() }
    const f = frameNow(now)
    const flip = facing < 0 && !onJob()
    const lift = liftAt(Math.round(x))
    lastPaint = `${playing}:${anim(spriteOf(playing)).same[f]}:${Math.round(x)}:${flip}:${cols}:${lift}`
    const pic = band.image && hasPicture(playing) ? picture($.plugin.root, spriteOf(playing), f, drawingSize(), flip) : null
    const rasterCols = cols - laneLeft
    return (
      <Box flexDirection="column">
        <Box width={fullCols} height={rows}>
          {pic ? (
            <Box position="absolute" bottom={0} left={Math.round(x) + pic.left}>
              <Image key={picKey(drawingSize())} source={pic.source} columns={pic.columns} rows={pic.rows} alt=" " />
            </Box>
          ) : !background && (
            <Box position="absolute" bottom={0} left={laneLeft}>
              <Raster key={RASTER_KEY} columns={rasterCols} rows={rows} cells={scene(sub(spriteOf(playing), drawingSize()), f, rasterCols, rows, Math.round(x) - laneLeft, flip)} />
            </Box>
          )}
          <Box position="absolute" top={0} left={0}>
            <Client key="touch" module="./touch.tsx" width={cols} height={rows} props={ballProps(false)} />
          </Box>
          <Box position="absolute" bottom={0} left={1}>
            {block}
          </Box>
          {cols < fullCols && (
            <Box position="absolute" bottom={0} left={cols + 2}>
              <Button key="menu" label={calls() ? `menú (${calls()})` : 'menú'} onPress={() => openBag($)} />
            </Box>
          )}
        </Box>
        {below}
      </Box>
    )
  })

  on('ui.close', async ($, e, next) => {
    if (e.id === BAG) {
      bagRow = 0
      if (draft || trying) tryOn($, { color: '', hat: '' })
    }
    return next(e)
  })
  on('ui.scroll', { requestId: BAG }, async ($, e, next) => {
    const was = bagRow
    bagRow = e.offset
    // A right click leaves its button focused, and the wheel fights with it: at the first scroll the menu is drawn
    // under other keys, so the focus goes to the panel, as after a press. A scroll right after the focus is the
    // app's own, bringing into view the button that Tab reached: that one keeps it.
    if (bagHeld.on) await syncClock($)
    const drops = bagHeld.on && clockNow() - bagHeld.at > 150
    if (drops) {
      bagHeld.on = false
      bagDrops++
    }
    if (drops || (was > 0 && bagRow === 0)) $.ui.invalidate('ui.render')
    return next(e)
  })
  on('ui.focus', { requestId: BAG }, async ($, e, next) => {
    await syncClock($)
    bagHeld = { on: e.element !== undefined && bagKeys.has(e.element), at: clockNow() }
    return next(e)
  })
  on('ui.render', { component: 'Pane', requestId: BAG }, async ($, e) => {
    await syncClock($)
    const now = clockNow()
    if (bagTab === 'amigos') crewSeenAt = now // also when what is drawn is the same
    const waits = [...TIMED.map(([what]) => waitOf(game, what, now)), waitOf(game, 'surf', now)].filter(ms => ms > 0)
    const soon = Math.min(...waits)
    /** The desktop's clocks run by themselves: there the menu is drawn again when the first of them is due. */
    const drawWhenDue = (until: number) => {
      const due = Math.min(until - now, soon)
      bagTimer?.cancel()
      bagTimer = Number.isFinite(due) ? $.clock.after(Math.min(3_600_000, Math.max(250, due)), () => $.ui.invalidate('ui.render')) : undefined
    }
    bagTimer?.cancel()
    // elsewhere, while something counts down, a redraw a second only as long as the pane is on screen
    bagTimer = e.surface !== 'desktop' && (waits.length || crew?.events.length || crew?.party?.status === 'espera') && bagTab !== 'look' ? $.clock.after(soon > 3_600_000 ? 30_000 : Math.min(1000, soon), () => $.ui.invalidate('ui.render')) : undefined
    if (bagTab !== 'taller' && bagTab !== 'mochila' && !(bagTab === 'amigos' && giftFor && amountOf === 'regalo')) amountOf = ''
    // with an amount being written, a scrolled menu waits: the app gives the field its focus back at every redraw, and that moves the scroll
    const writing = amountOf && `${bagDrops}|${amountOf}|${amountNo.n}|${pressed.n}|${bagTab}|${e.surface}|${e.props.bodyColumns}`
    const sign = writing && bagRow > 0 ? writing : JSON.stringify([bagDrops, amountOf, e.surface, e.props.bodyColumns, pressed.n, newBuild, updating, fetched, updateError, bagTab, lookPart, draft, trying, naming, friendOn, giftFor, gift, dropFor, duelOver, opened?.id, diary.length, diary.at(-1)?.at, crewError, playError, login?.code, copied, account !== null, waits.length, daysLeft(now) * (seasonOf(now) ? 1 : 0), game, crewSign()], (key, value) => (RESTLESS.has(key) ? undefined : value))
    if (e.surface !== 'terminal' && bagRow > 0 && bagDrawn?.sign === sign && (writing || bagDrawn.until > now)) {
      if (e.surface === 'desktop' && !writing) drawWhenDue(bagDrawn.until)
      return bagDrawn.tree
    }
    const { Box, Text, Button, Input, Link, Progress } = $.ui.resolve(e)
    // The app gives the pressed button its focus back at every redraw, and that breaks the wheel. Under
    // another key it is not found, so the focus goes to the panel itself, as when its scroll bar is held.
    // A right click focuses a button without pressing it, and tells no one: so while the menu is scrolled every
    // button takes another key at each drawing.
    bagDraws++
    bagKeys = new Set()
    const liveKey = (key: string) => {
      if (e.surface === 'terminal') return key
      const live = bagRow > 0 ? `${key}~d${bagDraws}` : pressedAs[key] ? `${key}~${pressedAs[key]}` : key
      bagKeys.add(live)
      return live
    }
    const touch = (key: string, onPress: () => unknown) => async () => {
      pressed = { key, n: pressed.n + 1 }
      pressedAs[key] = pressed.n
      bagHeld.on = false
      if (bagTab === 'amigos') crewMovedAt = clockNow()
      $.ui.invalidate('ui.render')
      await onPress()
    }
    const icon = (name: string, size: number) => {
      if (e.surface === 'terminal' || !ICONS[name]) return null
      const { Svg } = $.ui.resolve(e)
      return <Svg source={ICONS[name]!} alt="" width={size} height={size} />
    }
    const signIcon = (kind: Danger, size: number) => {
      if (e.surface === 'terminal') return <Text color={DANGER[kind].color}>⚠</Text>
      const { Svg } = $.ui.resolve(e)
      return <Svg source={signSvg(kind)} alt={DANGER[kind].label} width={SIGN.width * size} height={SIGN.height * size} />
    }
    /** An aside of one quiet line, its sign under the icon above it and its words under the name. */
    const danger = (kind: Danger, text: string) => (
      <Box flexDirection="row" columnGap={1} alignItems="center">
        <Box flexShrink={0} width={e.surface === 'terminal' ? undefined : ICON_CELLS} justifyContent="center">{signIcon(kind, 1)}</Box>
        <Box flexShrink={1} minWidth={0}><Text size="caption" dimColor wrap="truncate">{`${DANGER[kind].label}: ${text}`}</Text></Box>
      </Box>
    )
    const face = (hat: string, color: string, size: number, back = '') => {
      if (e.surface === 'terminal') return null
      const { Svg } = $.ui.resolve(e)
      return <Svg source={backed(portrait(hat, color), back)} alt="" width={size} height={size} />
    }
    /** A Clawd as its friends see it: doing what it was bought, or still. */
    const friendly = (p: Garb & { back: string; dance: string }, size: number) => {
      if (e.surface === 'terminal' || !isDance(p.dance)) return face(p.hat, p.color, size, p.back)
      const { Svg } = $.ui.resolve(e)
      return <Svg source={backed(dancing(p.dance, p), p.back)} alt="" width={size} height={size} />
    }
    /** The very clip Clawd is playing above the prompt. */
    const twin = () => {
      if (e.surface === 'terminal') return null
      if (!playing) return face(hatOn() ?? '', colorOn(), 44, game.back) // the band has not drawn yet
      if (e.surface === 'desktop' && bagTab === 'look' && lookPart === 'color') {
        const { Client } = $.ui.resolve(e) as { Client: any }
        return <Client key="gemelo" module="./mixer.tsx" width={TWIN_COLUMNS} height={TWIN_ROWS} props={{ color: draft || game.color || SKIN, film: filmOf(isDuet(playing) ? 'stand' : playing, facing < 0, game.back) }} />
      }
      const { Svg } = $.ui.resolve(e)
      return <Svg key={`twin-${playing}-${playingAt}-${game.back}`} source={anew(backed(squared(svg(playing, facing < 0)), game.back), playingAt)} alt="" width={TWIN_PX} height={Math.round((TWIN_PX * SVG_ROWS) / CW)} />
    }
    const friendFace = (id: number, size: number) => {
      const p = crew?.players.find(p => p.id === id)
      return p ? face(p.hat, p.color, size, p.back) : icon('clawd', size)
    }
    /** How long is left, for a text of this menu. On the desktop it goes in as the moment it ends, and `told` lets it count by itself. */
    const clock = (ms: number) => {
      if (e.surface !== 'desktop') return clockText(ms)
      if (ms > 0) firstDue = Math.min(firstDue, now + ms)
      return moment(now + ms)
    }
    let firstDue = Infinity
    let clocks = 0
    const told = (text: string, look: Look) => {
      if (!hasMoment(text)) return <Text {...look}>{text}</Text>
      const { Client } = $.ui.resolve(e) as { Client: any }
      return <Client key={`reloj-${clocks++}`} module="./clock.tsx" props={{ text, look }} />
    }
    const dim = (text: string) => told(text, { dimColor: true, size: 'footnote' })
    const good = (text: string) => told(text, { color: 'success', size: 'footnote' })
    const warn = (text: string) => <Text color="error" size="footnote" weight="medium">{text}</Text>
    /** What a part of the menu is called, and in a few words what to know about it. */
    const title = (text: string, note = '') => (
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" columnGap={1}>
        <Text weight="semibold">{text}</Text>
        {note !== '' && dim(note)}
      </Box>
    )
    const stack = (...children: unknown[]) => <Box flexDirection="column">{children}</Box>
    const stack2 = (...children: unknown[]) => <Box flexDirection="column" rowGap="sm">{children}</Box>
    /** What goes together, framed; the terminal has no rows to spare for frames. */
    const card = (...children: unknown[]) => e.surface === 'terminal'
      ? <Box flexDirection="column">{children}</Box>
      : <Box flexDirection="column" rowGap="sm" paddingX="sm" paddingY="sm" borderStyle="round" borderColor="promptBorder">{children}</Box>
    /** The one that waits for an answer. */
    const callCard = (...children: unknown[]) => e.surface === 'terminal' ? card(...children) : <Box flexDirection="column" rowGap="sm" paddingX="sm" paddingY="sm" borderStyle="round" borderColor={tint()}>{children}</Box>
    const line = (...children: unknown[]) => <Box flexDirection="row" flexWrap="wrap" columnGap={1} rowGap={0.5}>{children}</Box>
    const button = (key: string, label: string, onPress: () => unknown, main = false) => <Button key={liveKey(key)} label={label} variant={main ? 'primary' : undefined} onPress={touch(key, onPress)} />
    /** A price: the figure and its coin, told in words to who cannot see it. */
    const cost = (n: number, coin: 'moneda' | 'epica' | 'monedita' = 'moneda') => e.surface === 'terminal' ? dim(`${num(n)} ${coin}s`) : <Box flexDirection="row" columnGap={0.5} alignItems="center"><Text dimColor size="footnote">{num(n)}</Text>{icon(coin, 14)}</Box>
    const pay = (key: string, n: number, onPress: () => unknown, coin: 'moneda' | 'epica' | 'monedita' = 'moneda') => e.surface !== 'desktop' ? button(key, `${num(n)} ${coin}s`, onPress) : (
      <Button key={liveKey(key)} plain label={`Comprar por ${num(n)} ${coin}s`} onPress={touch(key, onPress)}>
        <Box flexDirection="row" columnGap={0.5} alignItems="center" paddingX="sm" paddingY="xs" borderStyle="round" borderColor="#00000000" backgroundColor="userMessageBackgroundHover"><Text weight="medium">{num(n)}</Text>{icon(coin, 16)}</Box>
      </Button>
    )
    /** What can be picked: the picked one wears the same rounded shape the pointer lights. */
    const pick = (lit: boolean, ...children: unknown[]) => (
      <Box flexDirection="column" alignItems="center" paddingX="xs" paddingY="xs" borderStyle="round" borderColor={lit ? tint() : '#00000000'} backgroundColor={lit ? 'userMessageBackgroundHover' : undefined}>{children}</Box>
    )
    const tab = (name: Tab, label: string, picture: string, onPress: () => unknown = () => { bagTab = name; $.ui.invalidate('ui.render') }, news = 0) => {
      const told = news ? `${label} (${news})` : label
      if (e.surface !== 'desktop') return button(`ver-${name}`, told, () => { if (draft || trying) tryOn($, { color: '', hat: '' }); return onPress() }, bagTab === name)
      return (
        <Box width={0} flexGrow={1} flexDirection="column" alignItems="center">
          <Button key={liveKey(`ver-${name}`)} plain label={told} onPress={touch(`ver-${name}`, () => { if (draft || trying) tryOn($, { color: '', hat: '' }); return onPress() })}>
            {pick(bagTab === name, news ? <Box flexDirection="row" columnGap={0.5} alignItems="center">{icon(picture, 22)}<Text size="caption" weight="bold" color={tint()}>{String(news)}</Text></Box> : icon(picture, 22), <Text size="caption" weight={bagTab === name ? 'semibold' : 'regular'} dimColor={bagTab !== name}>{label}</Text>)}
          </Button>
        </Box>
      )
    }
    /** An icon and a name at the left, whatever goes with them at the right end. */
    const row = (id: unknown, name: string, right: unknown, under?: unknown) => (
      <Box flexDirection="row" justifyContent="space-between" alignItems="center" columnGap={1}>
        <Box flexDirection="row" columnGap={1} alignItems="center" flexShrink={1} minWidth={0}>
          {typeof id === 'string' ? icon(id, 24) : id}
          <Box flexDirection="column" flexShrink={1} minWidth={0}>
            {told(name, { weight: 'medium' })}
            {typeof under === 'string' ? dim(under) : under}
          </Box>
        </Box>
        <Box flexShrink={0}>{right}</Box>
      </Box>
    )
    const redraw = () => $.ui.invalidate('ui.render')
    /** A row to do once, all there is, or as many times as one writes. */
    const bulk = (id: string, name: string, under: unknown, key: string, most: number, one: string, act: string, args: Record<string, unknown>, all = `×${num(most)}`) => {
      const open = amountOf === key && most > 1
      const top = row(id, name, line(
        most > 0 && button(key, most > 1 ? '×1' : one, () => trade($, act, { ...args, n: 1 })),
        most > 1 && button(`${key}-todo`, all, () => trade($, act, { ...args, n: most })),
        most > 1 && button(`${key}-elegir`, open ? 'Cerrar' : 'Elegir', () => { amountOf = open ? '' : key; amountNo.text = ''; redraw() }),
      ), under)
      // no `autoFocus`: a field that takes the focus by itself moves the scroll
      return !open ? top : stack2(top, <Input key={amountNo.n ? `${key}-n~${amountNo.n}` : `${key}-n`} label="Cantidad: " placeholder={`De 1 a ${num(most)}`} submitLabel={one} onSubmit={async (value: string) => {
        const n = Number(value.replace(/[^\d]/g, ''))
        if (n < 1 || n > most) {
          amountNo = { n: amountNo.n + 1, text: n > most ? `Alcanza para ${num(most)}` : 'Escribí un número' }
          return redraw()
        }
        amountOf = ''
        await trade($, act, { ...args, n })
        redraw()
      }} />, amountNo.text && warn(amountNo.text))
    }
    /** A card that is pressed whole. Only the desktop app draws one: elsewhere, a button with its name. */
    const press = (key: string, label: string, onPress: () => unknown, card: unknown) => e.surface === 'desktop'
      ? <Button key={liveKey(key)} plain label={label} onPress={touch(key, onPress)}>{card}</Button>
      : button(key, label, onPress)
    /** A picture over a name and a figure; the picked one lit in Clawd's colour. */
    const tile = (picture: string, name: string, under: string, lit = false) => (
      <Box flexDirection="column" alignItems="center" width="100%" paddingY="xs" borderStyle="round" borderColor={lit ? tint() : 'promptBorder'} backgroundColor={lit ? 'userMessageBackgroundHover' : undefined}>
        {icon(picture, 26)}
        <Text size="footnote" weight="semibold" wrap="truncate">{name}</Text>
        {hasMoment(under) ? told(under, { dimColor: true, size: 'caption' }) : <Text size="caption" dimColor wrap="truncate">{under}</Text>}
      </Box>
    )
    /** In rows of so many, all as wide. */
    const grid = (across: number, tiles: unknown[]) => e.surface !== 'desktop' ? line(...tiles) : (
      <Box flexDirection="column" rowGap="sm">
        {Array.from({ length: Math.ceil(tiles.length / across) }, (_, y) => (
          <Box flexDirection="row" columnGap="sm">{Array.from({ length: across }, (_, x) => <Box width={0} flexGrow={1} flexDirection="column">{tiles[y * across + x] ?? null}</Box>)}</Box>
        ))}
      </Box>
    )
    const mark = (path: string) => {
      const { Svg } = $.ui.resolve(e)
      return <Svg source={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12"><path d="${path}" fill="none" stroke="#a3a3a3" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`} alt="" width={12} height={12} />
    }
    const closer = (key: string, onPress: () => unknown) => e.surface === 'desktop'
      ? press(key, 'Cerrar', onPress, <Box paddingX="xs" paddingY="xs">{mark('M2 2l8 8M10 2l-8 8')}</Box>)
      : button(key, '✕', onPress)
    /** A button for what can be done now; when it can be done again, for what cannot. */
    const action = (what: Wait, key: string, label: string, onPress: () => unknown, main = false) => {
      const wait = waitOf(game, what, now)
      return wait > 0 ? dim(`En ${clock(wait)}`) : button(key, label, onPress, main)
    }
    /** Something asked for: a tick if it is there, how much there is if not. */
    const need = (ok: boolean, text: string, have = '') => ok ? good(`✓ ${text}`) : dim(`○ ${text}${have ? ` (${have})` : ''}`)
    const max = maxLife(game)
    /** A bar with its name at the left end and its figures at the right one. */
    const meter = (label: string, value: number, most: number, figures: string, color: string) => {
      const part = Math.max(0, Math.min(100, Math.round((value / Math.max(1, most)) * 100)))
      return e.surface === 'terminal' ? <Progress label={label} value={Math.max(0, Math.min(value, most))} max={most} valueText={figures} color={color} /> : (
        <Box flexDirection="column" rowGap={0.2}>
          <Box flexDirection="row" justifyContent="space-between" alignItems="center" columnGap={1}>
            <Text size="footnote">{label}</Text>
            <Text size="footnote" dimColor>{figures}</Text>
          </Box>
          <Box width="100%" height={0.3} backgroundColor="promptBorder">{part > 0 && <Box width={`${part}%`} height={0.3} backgroundColor={color} />}</Box>
        </Box>
      )
    }
    const lifeMeter = (label: string) => meter(label, game.life, max, `${num(game.life)}/${num(max)}`, game.life < max * 0.3 ? '#e06c5a' : '#77c3ab')
    const oddsText = (chance: number) => `${Math.round(chance * 100)}% de precisión`
    const moveText = (move: Move) => move === 'cura' ? `Recupera ${Math.round(max * 0.2)} de vida` : `${move === 'esquiva' ? 'Evita el golpe y saca' : 'Saca'} ${num(Math.round(attackOf(game) * MOVES[move].hit))} de vida`

    const fight = () => {
      const { hp, max: full, at, text, dungeon: i } = game.fight!
      const dungeon = dungeonOf(i)!
      return (
        <Box flexDirection="column" rowGap={1}>
          {card(
            row('dragon', dungeon.name, null, `Cada golpe suyo saca unos ${Math.max(0, at - defenseOf(game))} de vida`),
            meter('Vida del dragón', hp, full, `${num(hp)}/${num(full)}`, '#c46685'),
            lifeMeter(`Vida de ${nameOf()}`),
          )}
          {text !== '' && <Text>{text}</Text>}
          {title('Elegí un golpe', busyFighting(now) ? 'Peleando…' : '')}
          {card(...dungeon.moves.map((move, n) => row('', MOVES[move].label, busyFighting(now) ? null : button(move, 'Usar', () => goStrike($, move), n === 0), stack(dim(moveText(move)), dim(oddsText(MOVES[move].chance))))))}
          {partyNow(now)?.id === 'amor' && i < LOVE.flirtTop && card(row('corazon', 'Coquetearle', canFlirt(game, now) && !busyFighting(now) ? button('coquetear', `${LOVE.flirt} corazones`, () => goStrike($, 'coquetear')) : dim(`${LOVE.flirt} corazones`), '70% de que lo deje pasar, y no gasta la espera. Si no le gusta, cae'))}
          {dim(isAbyssal(i) ? 'Si pierde, queda con 1 de vida.' : 'Si pierde, queda con 1 de vida y la llave se gasta igual.')}
        </Box>
      )
    }
    /** The fight of the summit: what is seen this turn, the rule of the phase, and what can be done. */
    const summit = () => {
      const s = game.summit!
      const at = phaseOf(s.hp)
      const phase = PHASES[at]!
      const facts = [
        at === 1 && ['Viene por la', s.left ? 'izquierda' : 'derecha'],
        (at === 2 || at === 4) && ['Está', s.gap ? `a ${s.gap} ${s.gap === 1 ? 'paso' : 'pasos'}` : 'al lado'],
        at === 3 && ['Bolas de fuego', String(s.fires)],
        at === 5 && ['El golpe entra', `${Math.round(100 * lastChance(game.cool))}% de las veces`],
      ].filter(x => !!x) as [string, string][]
      const fact = (name: string, value: string) => <Box flexDirection="row" justifyContent="space-between"><Text dimColor>{name}</Text><Text weight="semibold">{value}</Text></Box>
      return stack2(
        title(dungeonOf(TOP)!.name, `Quedan ${clock(s.until - now)}`),
        card(
          meter(`Fase ${at + 1} de ${PHASES.length}: ${phase.name}`, s.hp, SUMMIT.hp, `${s.hp}/${SUMMIT.hp}`, '#c46685'),
          lifeMeter(`Vida de ${nameOf()}`),
          at === 4 && line(game.potions > 0 && button('curar', `Tomar poción (${game.potions})`, () => goHeal($)), !!game.items.pan && button('curar-pan', `Comer pan (${game.items.pan})`, () => goHeal($, 'pan'))),
        ),
        s.text !== '' && <Text size="footnote">{s.text}</Text>,
        card(
          fact('Turno', String(s.turn)),
          ...facts.map(([name, value]) => fact(name, value)),
          at === 3 && row('huella', `Mascotas afuera: ${petsOut}`, line(petsOut > 0 && button('mascota-menos', '−', () => { petsOut--; redraw() }), petsOut < SUMMIT.pets && button('mascota-mas', '+', () => { petsOut++; redraw() }))),
          dim(phase.rule),
        ),
        busyFighting(now) ? dim('Peleando…') : line(...phase.moves.map(move => button(`cumbre-${move}`, FEATS[move], () => goFace($, move)))),
        dim(at < 4 ? 'Si se equivoca, pierde.' : at === 4 ? 'Si se equivoca, pierde el turno.' : 'Si no entra, pierde.'),
      )
    }
    /** The rematch, mecha against mecha. */
    const rematch = () => {
      const r = game.rematch!
      const at = stageOf(r.hp)
      const stage = STAGES[at]!
      const can = actsOf(r)
      const step = (move: MechaAct, main = false, label = ACT_NAMES[move]) => can.includes(move) ? button(`mecha-${move}`, label, () => goMecha($, move), main) : null
      const fact = (name: string, value: string) => <Box flexDirection="row" justifyContent="space-between"><Text dimColor>{name}</Text><Text weight="semibold">{value}</Text></Box>
      const looks = rematchLooks(r)
      const field = () => {
        if (!looks) return null
        if (e.surface === 'terminal') return stack(...rematchText(r).map(text => <Text>{text}</Text>))
        const { Svg } = $.ui.resolve(e)
        const { source, ratio } = cellsSvg(looks, ICONS.mecha!, tint(), ICONS)
        const width = at === 2 ? 144 : 190
        return <Box flexDirection="row" justifyContent="center"><Svg key={`revancha-${r.turn}-${r.until}`} source={anew(source, `revancha-${r.turn}-${r.until}`)} alt={rematchText(r).join('\n')} width={width} height={Math.round(width * ratio)} /></Box>
      }
      const cross = () => {
        const slot = (child: unknown) => <Box width={0} flexGrow={1} flexDirection="column" alignItems="center">{child ?? <Text> </Text>}</Box>
        const three = (...of: unknown[]) => <Box flexDirection="row" columnGap="xs" alignItems="center">{of.map(slot)}</Box>
        const [up, left, right, down] = (['arriba', 'izquierda', 'derecha', 'abajo'] as const).map(move => step(move, false, move === 'arriba' ? 'Arriba' : move === 'abajo' ? 'Abajo' : ACT_NAMES[move]))
        return e.surface !== 'desktop' ? line(up, left, right, down) : <Box flexDirection="column" rowGap="xs">{three(null, up, null)}{three(left, null, right)}{three(null, down, null)}</Box>
      }
      return stack2(
        title(`La revancha${r.trial ? ' (práctica)' : ''}`, `Quedan ${clock(r.until - now)}`),
        card(
          meter(`Fase ${at + 1} de ${STAGES.length}: ${stage.name}`, r.hp, DUEL.hp, `${r.hp}/${DUEL.hp}`, '#c46685'),
          meter('Blindaje', r.armor, DUEL.armor, `${r.armor}/${DUEL.armor}`, r.armor === 1 ? '#e06c5a' : '#77c3ab'),
          at === 4 && meter('Carga del cañón', r.n, DUEL.heat, `${r.n}/${DUEL.heat}`, '#efb154'),
        ),
        field(),
        r.text !== '' && <Text size="footnote">{r.text}</Text>,
        card(
          at === 1 && r.n < DUEL.lasers && fact('Láseres esquivados', `${r.n} de ${DUEL.lasers}`),
          at === 2 && fact('Turno', String(r.turn)),
          at === 2 && fact('Escudo', r.shield === 'no' ? 'Ninguno' : r.shield === 'rojo' ? 'Rojo' : 'Azul'),
          at === 3 && (r.shown ? <Text weight="semibold">{r.order.map(way => ARROWS[way]).join('  ')}</Text> : fact('Paso', `${r.n + 1} de ${r.order.length}`)),
          at === 4 && fact('El rival', r.aims ? 'Está apuntando' : 'Se repara'),
          at === 5 && fact('Con este blindaje gana', `${Math.round(100 * winChance(r.armor))}% de las veces`),
          dim(stage.rule),
        ),
        busyFighting(now) ? dim('Peleando…')
          : (at === 1 && r.n < DUEL.lasers) || (at === 3 && !r.shown) ? cross()
            : line(...can.map(move => step(move, can.length === 1))),
        dim('Cada error gasta un blindaje.'),
        mechaOut && !r.trial ? card(<Text>Si se va, pierde.</Text>, line(button('dejar-mecha', 'Irse igual', () => leaveMechaNow()), button('seguir-mecha', 'Seguir', () => { mechaOut = false; redraw() }, true)))
          : line(button(r.trial ? 'dejar-mecha' : 'salir-mecha', r.trial ? 'Terminar la práctica' : 'Rendirse', () => { if (r.trial) return leaveMechaNow(); mechaOut = true; redraw() })),
      )
    }
    const leaveMechaNow = async () => { mechaOut = false; mechaOver = ''; if (await trade($, 'dejarMecha')) { bagTab = 'retos'; redraw() } }
    /** The board of a dragon 11 to 15. */
    const board = () => {
      const b = game.board!
      const kind = SOLO[b.dungeon]!
      const can = movesOf(b)
      const goal = goalOfBoard(b, attackOf(game))
      const step = (move: BoardMove, label: string = STEPS[move], main = false) => can.includes(move) ? button(`paso-${move}`, label, () => goStep($, move), main) : null
      const fact = (name: string, value: string) => <Box flexDirection="row" justifyContent="space-between"><Text dimColor>{name}</Text><Text weight="semibold">{value}</Text></Box>
      const drawn = () => {
        if (kind === 'preguntas') return null
        if (e.surface === 'terminal') return stack(...boardText(b).map(text => <Text>{text}</Text>))
        const { Svg } = $.ui.resolve(e)
        const { source, ratio } = boardSvg(b, portrait(hatOn() ?? '', colorOn()), tint(), ICONS)
        const width = kind === 'orbes' ? 192 : 288
        return <Box flexDirection="row" justifyContent="center"><Svg key={`tablero-${b.turn}-${b.until}`} source={anew(source, `${b.turn}-${b.until}`)} alt={boardText(b).join('\n')} width={width} height={Math.round(width * ratio)} /></Box>
      }
      /** The four ways laid out as they go, and what stays put in the middle. */
      const cross = () => {
        const slot = (child: unknown) => <Box width={0} flexGrow={1} flexDirection="column" alignItems="center">{child ?? <Text> </Text>}</Box>
        const three = (...of: unknown[]) => <Box flexDirection="row" columnGap="xs" alignItems="center">{of.map(slot)}</Box>
        return e.surface !== 'desktop' ? line(...(['arriba', 'izquierda', 'derecha', 'abajo', 'quedarse'] as const).map(move => step(move)))
          : <Box flexDirection="column" rowGap="xs">{three(null, step('arriba'), null)}{three(step('izquierda'), step('quedarse'), step('derecha'))}{three(null, step('abajo'), null)}</Box>
      }
      const poison = [b.n % 10, Math.floor(b.n / 10)]
      const phase = petPhase(b.hp)
      const cat = catWay(b, phase === 2)
      return stack2(
        title(`${dungeonOf(b.dungeon)!.name}${b.trial ? ' (práctica)' : ''}`, `Quedan ${clock(b.until - now)}`),
        card(
          goal && meter(goal.label, goal.value, goal.max, `${num(goal.value)}/${num(goal.max)}`, '#c46685'),
          meter(kind === 'mascotas' ? `Fuerza: fase ${phase + 1} de 4` : `Vida de ${nameOf()}`, b.hp, Math.max(b.hp, b.max), `${num(b.hp)}/${num(b.max)}`, b.hp < b.max * 0.3 ? '#e06c5a' : '#77c3ab'),
          kind === 'preguntas' && fact('Sala', String(b.at)),
          kind === 'preguntas' && fact('Distancia al dragón', b.n === 1 ? '1 sala' : `${b.n} salas`),
          kind === 'colores' && (poison[0]! > 0 || poison[1]! > 0) && fact('Veneno', [poison[0]! > 0 && `amarillo, ${poison[0]} más`, poison[1]! > 0 && `naranja, ${poison[1]} más`].filter(Boolean).join('; ')),
          kind === 'mascotas' && fact('Lleva puesta', b.n ? 'La armadura' : 'La espada'),
        ),
        drawn(),
        b.text !== '' && <Text size="footnote">{b.text}</Text>,
        busyFighting(now) ? dim('Peleando…')
          : kind === 'preguntas' && b.n > 0 ? card(<Text weight="semibold">{RIDDLES[b.cells[0]!]![0]}</Text>, ...answersOf(b).map((a, i) => row('', a.text, button(`paso-${'abc'[i]}`, 'Elegir', () => goStep($, 'abc'[i] as BoardMove)))))
            : stack2(
              step('golpe', 'Atacar', true),
              kind !== 'preguntas' && cross(),
              kind === 'mascotas' && line(step('cambiar', b.n ? 'Usar la espada' : 'Usar la armadura'), step('perro'), step('gato'), step('dragoncito')),
            ),
        kind === 'mascotas' && card(
          ...(phase === 0 ? [fact('El perro corre hacia', STEPS[dogWay(b)].toLowerCase())] : []),
          ...(phase === 0 || phase === 2 ? [fact('El gato va hacia', cat ? STEPS[cat].toLowerCase() : 'ningún lado')] : []),
          dim(PET_RULES[phase]!),
        ),
        card(...SOLO_RULES[kind].map(text => dim(text))),
        boardOut && !b.trial ? card(<Text>Si se va, pierde.</Text>, line(button('dejar-tablero', 'Irse igual', () => leaveIt()), button('seguir-tablero', 'Seguir', () => { boardOut = false; redraw() }, true)))
          : line(button(b.trial ? 'dejar-tablero' : 'salir-tablero', b.trial ? 'Terminar la práctica' : 'Rendirse', () => { if (b.trial) return leaveIt(); boardOut = true; redraw() })),
      )
    }
    const leaveIt = async () => { boardOut = false; boardOver = ''; await trade($, 'dejarTablero') }
    const lifeColor = (now: number, full: number) => now < full * 0.3 ? '#e06c5a' : '#77c3ab'
    /** Same area, a dragon ahead, and room in this player's own group. */
    const canInvite = (p: Crew['players'][number]) => {
      const group = crew!.party
      return (group?.dungeon === CANDY || ((group ? isAbyssal(group.dungeon) : depthOf(game.here) > 0) ? p.here === game.here : p.area === game.area && !!dungeonOf(game.area - 1) && !isSolo(game.area - 1))) && (!group || (group.status === 'espera' && group.host === crew!.me && group.members.length < mostIn(group.dungeon) && !group.members.some(m => m.id === p.id) && !group.invited.includes(p.id)))
    }
    const invite = (p: Crew['players'][number]) => readCrew($, 'invitar', { other: p.id, ...(crew?.party?.dungeon === CANDY ? { dungeon: CANDY } : depthOf(game.here) ? { deep: true } : {}) })
    /** The group this player is in: gathering, or fighting. */
    const partyCard = (p: PartyView) => {
      const dungeon = dungeonOf(p.dungeon)!
      const candy = p.dungeon === CANDY
      const most = mostIn(p.dungeon)
      const nameIn = (id: number) => id === crew!.me ? 'Vos' : friendOf(id)
      const leave = (label: string) => line(button('dejar', label, () => readCrew($, 'dejar')))
      const lacks = (id: number) => {
        const it = crew!.players.find(f => f.id === id)
        return !it ? '' : candy && !(id === crew!.me ? candyReady(game, now) : it.candy) ? 'Le falta la llave' : candy ? (id !== crew!.me && it.ago > 120_000 ? 'No está conectado' : '') : isAbyssal(p.dungeon) ? ((id === crew!.me ? game.here : it.here) !== AREAS.length + p.dungeon - ABYSS ? 'No está en este vacío' : !(id === crew!.me ? abyssReady(game, now) : it.deepCan) ? 'Todavía no puede entrar' : id !== crew!.me && it.ago > 120_000 ? 'No está conectado' : '') : it.area !== p.dungeon + 1 ? `Está en el área ${it.area}` : !it.key ? 'Le falta la llave' : !it.can ? 'Todavía no puede entrar' : id !== crew!.me && it.ago > 120_000 ? 'No está conectado' : ''
      }
      if (p.status === 'espera') {
        const hosting = p.host === crew!.me
        const able = p.members.filter(m => !lacks(m.id)).length
        const alone = p.members.length === 1
        const starts = Math.max(0, p.left - (clockNow() - crewReadAt))
        /** Who can still be called, the ones ready to fight first. */
        const guests = hosting ? ranking(crew!).filter(f => f.id !== crew!.me && canInvite(f)).sort((a, b) => +!!lacks(a.id) - +!!lacks(b.id)) : []
        const room = hosting && p.members.length < most
        return (
          <Box flexDirection="column" rowGap="sm">
            {title('Grupo para el dragón', `${p.members.length} de ${most}`)}
            {card(
              row(candy ? 'caramelo' : 'dragon', dungeon.name, null, candy ? 'Su fuerza depende de quienes pelean' : `${num(Math.round(dungeon.hp * PARTY.hp[p.members.length]!))} de vida, pega ${dungeon.at}`),
              ...p.members.map(m => row(friendFace(m.id, 30), nameIn(m.id), lacks(m.id) ? <Text color="warning" size="footnote">{lacks(m.id)}</Text> : good('✓ Listo'), `${m.life} de vida`)),
              !isAbyssal(p.dungeon) && (candy || game.area === p.dungeon + 1) && keyRow(candy, 'grupo'),
              ...p.invited.map(id => row(friendFace(id, 30), friendOf(id), dim('Invitado'), 'Todavía no contestó')),
              able > 1 && row('reloj', starts > 0 ? `Empieza en ${clock(starts)}` : 'Empezando…', null, 'Van los que estén listos. Si entra alguien, la cuenta vuelve a empezar'),
              hosting && !lacks(crew!.me) && able >= leastIn(p.dungeon) && (!alone || candy) && line(button('empezar', alone ? 'Pelear solo' : 'Empezar ya', () => readCrew($, 'empezar'), true)),
              able < 2 && !hosting && dim('La cuenta para empezar arranca cuando haya dos listos.'),
              dim(`La pelea dura hasta ${clockText(p.members.length * PARTY.minutes * 60_000)}. ${candy ? 'Si alguien cae, pierden, pero la llave les queda.' : isAbyssal(p.dungeon) ? 'Si pierden, cada uno queda con 1 de vida.' : 'Si pierden, cada uno queda con 1 de vida y sin la llave.'}`),
            )}
            {room && (guests.length > 0 || !p.invited.length) && title('Invitar amigos', candy ? 'En grupo, el doble de premio' : isAbyssal(p.dungeon) ? 'De este vacío' : `Del área ${p.dungeon + 1}`)}
            {guests.length > 0 ? card(...guests.map(f => row(friendFace(f.id, 30), f.nick, button(`invitar-${f.id}`, 'Invitar', () => invite(f), true), lacks(f.id) || 'Puede pelear ya')))
              : room && !p.invited.length && dim(candy ? 'Todavía no tenés amigos para invitar.' : `Ningún amigo está en ${isAbyssal(p.dungeon) ? 'este vacío' : `el área ${p.dungeon + 1}`} ahora.`)}
            {leave(hosting ? 'Cancelar' : 'Salir del grupo')}
          </Box>
        )
      }
      const mine = p.members.find(m => m.id === crew!.me)
      const turn = p.turn === crew!.me
      return (
        <Box flexDirection="column" rowGap={1}>
          {title(p.members.length === 1 ? 'Pelea' : 'Pelea en grupo', `Quedan ${clock(p.left - (clockNow() - crewReadAt))}`)}
          {card(
            row(candy ? 'caramelo' : 'dragon', dungeon.name, null, `Cada golpe suyo te saca unos ${Math.max(0, p.at - defenseOf(game))} de vida`),
            meter('Vida del dragón', p.hp, p.max, `${num(p.hp)}/${num(p.max)}`, '#c46685'),
            ...p.members.map(m => meter(`${nameIn(m.id)}${m.id === p.turn ? ' (su turno)' : ''}`.replace('Vos (su turno)', 'Vos (tu turno)'), m.gone ? 0 : m.life, m.max || 1, m.gone ? 'se fue' : m.life ? `${m.life}/${m.max}` : 'cayó', lifeColor(m.life, m.max))),
          )}
          {p.text !== '' && <Text>{p.text}</Text>}
          {mine?.gone ? dim('Te fuiste. Cuando termine la pelea podés seguir jugando.') : !mine?.life ? dim('Caíste, pero si los demás ganan vos también pasás de área.') : turn ? stack(
            title('Te toca: elegí un golpe'),
            card(...dungeon.moves.map((move, n) => row('', MOVES[move].label, button(`grupo-${move}`, 'Usar', () => readCrew($, 'golpe', { party: p.id, step: p.step, move }), n === 0), stack(dim(moveText(move)), dim(oddsText(MOVES[move].chance)))))),
          ) : <Text color="warning">{`Le toca a ${friendOf(p.turn)}.`}</Text>}
          {!mine?.gone && leave('Rendirse')}
        </Box>
      )
    }
    /** The key this player lacks for a dragon, bought right here. `where` keeps its button apart from the others on the page. */
    const keyRow = (candy: boolean, where: string) => {
      const x = xmasOf(game, now)
      if (candy) {
        if (!x || x.key) return null
        const [gold, epic, price] = [x.gifts[CANDY_KEY.tier]!, x.gifts[2]!, JOIN.copos[2]]
        if (gold) return row('llave', 'Falta la llave de caramelo', button(`llave-${where}`, 'Hacerla', () => xmasPlay('comprarNavidad', { id: CANDY_KEY.id }, 'Llave de caramelo', () => [['−1 regalo dorado', 'vida']], 'llave'), true), `Usa 1 regalo dorado (tenés ${num(gold)})`)
        const can = epic >= JOIN.n && x.copos >= price
        return row('llave', 'Falta la llave de caramelo', can ? button(`armar-llave-${where}`, `Juntar ${JOIN.n} épicos`, () => xmasPlay('armarNavidad', { tier: 2 }, 'Armó un regalo mejor', () => [['+1 regalo dorado', 'cosa']], 'regalo3')) : null, `Usa 1 regalo dorado, que sale de ${JOIN.n} épicos y ${price} copos`)
      }
      const short = keyOf(game) - game.coins
      return !hasKey(game, now) && row('llave', 'Te falta la llave', short > 0 ? null : pay(`llave-${where}`, keyOf(game), () => trade($, 'llave')), short > 0 ? `Sale ${num(keyOf(game))} monedas, te faltan ${num(short)}` : `Tenés ${num(game.coins)} monedas`)
    }
    /** Groups this player was invited to. */
    const lobbyCards = () => crew?.party ? [] : (crew?.lobbies ?? []).map(l => card(
      row(friendFace(l.host, 34), `${friendOf(l.host)} te invitó a su grupo`, null, `Contra ${dungeonOf(l.dungeon)!.name}. Van ${l.members.length} de ${mostIn(l.dungeon)}`),
      line(button(`sumarse-${l.id}`, 'Aceptar', () => readCrew($, 'sumarse', { party: l.id }), true), button(`declinar-${l.id}`, 'Rechazar', () => readCrew($, 'declinar', { party: l.id }))),
      l.dungeon === CANDY ? keyRow(true, l.id + '') : isAbyssal(l.dungeon) ? game.here !== AREAS.length + l.dungeon - ABYSS && dim(`Para sumarte hay que estar en el vacío ${l.dungeon - ABYSS}.`) : game.area === l.dungeon + 1 && !hasKey(game, now) ? keyRow(false, l.id + '') : !partyReady(game, now) && dim('Podés sumarte ya; para pelear falta que pase tu espera.'),
    ))
    const dungeonCard = () => {
      if (crew?.party && crew.party.dungeon !== CANDY) return partyCard(crew.party)
      const k = depthOf(game.here)
      if (k) {
        const it = dungeonOf(ABYSS + k)!
        const wait = waitOf(game, 'calabozo', now)
        return stack2(
          title(`Dragón del vacío ${k}`, wait > 0 ? `En ${clock(wait)}` : ''),
          card(
            row('dragon', it.name, null, `${num(it.hp)} de vida, pega ${num(it.at)}`),
            row('salto', 'Deja un salto épico', null, `También una esencia, ${20 * k} de energía oscura y ${5 * k} monedas épicas`),
            stack(<Text size="footnote" weight="semibold">Recomendado</Text>, need(attackOf(game) >= it.attack, `Ataque ${num(it.attack)}`, `tiene ${num(attackOf(game))}`), need(defenseOf(game) >= it.defense, `Defensa ${num(it.defense)}`, `tiene ${num(defenseOf(game))}`)),
            wait === 0 && stack(
              row('amigos', 'En grupo', crew ? button('juntar', 'Armar', async () => { const error = await readCrew($, 'invitar', { deep: true }); if (!error) openFriends() }, true) : button('ir-amigos', 'Ver amigos', openFriends), 'De 2 a 4 que estén en este vacío'),
              row('clawd', 'Solo', button('entrar', 'Pelear', () => goDungeon($, true))),
            ),
            crewError !== '' && crew && <Text color="warning" size="footnote">{crewError}</Text>,
          ),
          ...lobbyCards(),
        )
      }
      const dungeon = dungeonOf(game.area - 1)
      if (!dungeon) return stack(title('Último dragón', 'De a dos'), card(dim(LAST), line(button('ir-amigos', 'Ver amigos', openFriends))))
      const wait = waitOf(game, 'calabozo', now)
      const missing = dungeon.key - game.coins
      const solo = isSolo(game.area - 1)
      const advice = [
        ...(solo ? [[game.life >= max, 'Vida llena', `tiene ${num(game.life)} de ${num(max)}`] as const] : []),
        [game.level >= dungeon.level, `Nivel ${dungeon.level}`, `tiene ${game.level}`],
        [attackOf(game) >= dungeon.attack, `Ataque ${dungeon.attack}`, `tiene ${attackOf(game)}`],
        [defenseOf(game) >= dungeon.defense, `Defensa ${dungeon.defense}`, `tiene ${defenseOf(game)}`],
      ] as const
      return (
        <Box flexDirection="column" rowGap="sm">
          {title('Próximo dragón', game.area < AREAS.length ? `Abre el área ${game.area + 1}` : 'El último')}
          {card(
            row('dragon', dungeon.name, solo ? button('practicar', 'Practicar', () => goBoard($, true)) : null, solo ? 'Se pelea a solas, en un tablero. Practicar no gasta nada' : `${num(dungeon.hp)} de vida, pega ${dungeon.at}`),
            solo && boardOver !== '' && <Text size="footnote">{boardOver}</Text>,
            game.area < AREAS.length && row('mapa', `Qué hay en el área ${game.area + 1}`, button('ver-proxima', 'Ver', () => { areaSeen = 0; bagTab = 'areas'; redraw() })),
            stack(
              <Text size="footnote" weight="semibold">Para entrar</Text>,
              row('llave', 'Una llave', hasKey(game, now) ? good('✓ Ya la tiene') : missing <= 0 ? pay('llave', dungeon.key, () => trade($, 'llave')) : null, hasKey(game, now) ? undefined : missing > 0 ? `Sale ${num(dungeon.key)} monedas, faltan ${num(missing)}` : 'Se gasta al entrar'),
              wait > 0 && dim(`Puede volver a entrar en ${clock(wait)}.`),
            ),
            stack(
              <Text size="footnote" weight="semibold">Recomendado</Text>,
              ...advice.map(([ok, text, have]) => need(ok, text, have)),
              advice.every(([ok]) => ok) && good('Está listo para pelear.'),
            ),
            !solo && (wait > 0 || !hasKey(game, now)) && row('amigos', 'Solo o en grupo', null, `Con ${hasKey(game, now) ? 'la espera cumplida' : 'la llave'} vas a poder armar un grupo de 2 a 4 amigos del área ${game.area}, cada uno con su llave`),
            canSkip(game) && row('maestra', 'Llave maestra', button('saltear', 'Saltear', () => goSkip($)), 'Pasa sin pelear, una vez por viaje. No deja monedas'),
            wait === 0 && hasKey(game, now) && stack(
              !solo && row('amigos', 'En grupo', crew ? button('juntar', 'Armar', async () => { const error = await readCrew($, 'invitar'); if (!error) openFriends() }, true) : button('ir-amigos', 'Ver amigos', openFriends), crew ? `De 2 a 4 del área ${game.area}, cada uno con su llave` : 'Primero hay que estar con tus amigos'),
              row('clawd', solo ? 'Pelear en serio' : 'Solo', button('entrar', 'Pelear', () => solo ? goBoard($) : goDungeon($)), solo ? SOLO_STAKE[SOLO[game.area - 1]!] : undefined),
            ),
            crewError !== '' && crew && <Text color="warning" size="footnote">{crewError}</Text>,
            dim('Si pierde, queda con 1 de vida y la llave se gasta igual.'),
          )}
          {lobbyCards()}
        </Box>
      )
    }
    const play = () => {
      if (game.fight) return fight()
      if (game.summit) return summit()
      if (game.board) return board()
      if (game.rematch) return rematch()
      if (crew?.party?.status === 'pelea') return partyCard(crew.party)
      const hard = (kind: 'cazar' | 'aventura') => hardOn && canHard(game, kind)
      const hunting = tripRange(game, 'cazar', now, hard('cazar'))
      const venture = tripRange(game, 'aventura', now, hard('aventura'))
      const mates = matesOf()
      const active = BREW_NAMES.filter(id => brewOn(game, id, now))
      const outing = (kind: 'cazar' | 'aventura', label: string, verb: string, { lost, coins }: typeof hunting) => card(
        row(kind === 'cazar' ? 'pelea' : 'aventura', label, action(kind, kind, verb, () => goTrip($, kind)), stack(
          dim(lost[1] === 0 ? 'No pierde vida' : `Pierde de ${lost[0]} a ${lost[1]} de vida`),
          dim(`Gana de ${num(coins[0])} a ${num(coins[1])} monedas`),
        )),
        kind === 'cazar' && mates.length > 0 && row(face(mates[0]!.hat, mates[0]!.color, 24), `Con ${mates.map(p => p.nick).join(' y ')}`, action('cazar', 'cazar-juntos', 'Cazar juntos', () => goTrip($, 'cazar', true)), 'Ganás 10% más y perdés menos vida. Tu pareja cobra aparte'),
        lost[0] >= game.life ? danger('peligro', `con ${game.life} de vida no aguanta`)
          : lost[1] >= game.life ? danger('advertencia', `le quedan ${game.life} de vida y puede caer`)
            : game.life - lost[1] < max * 0.2 ? danger('precaucion', `puede quedar con ${game.life - lost[1]} de vida`) : null,
      )
      const jobWait = waitOf(game, 'trabajo', now)
      const JOB_ICONS: Record<Job, string> = { talar: 'tronco', pescar: 'pez', recoger: 'manzana', minar: 'pico' }
      const { sword, armor } = profile()
      return (
        <Box flexDirection="column" rowGap={1}>
          {card(
            lifeMeter('Vida'),
            meter(`Nivel ${game.level}`, game.xp, needOf(game.level), `${num(game.xp)}/${num(needOf(game.level))} XP`, '#d97757'),
            row('espada', `Ataque ${attackOf(game)}`, null, sword),
            row('armadura', `Defensa ${defenseOf(game)}`, null, armor),
            game.life < max && (game.potions > 0 || !!game.items.pan) && line(
              game.potions > 0 && button('curar', `Tomar poción (${game.potions})`, () => goHeal($)),
              !!game.items.pan && button('curar-pan', `Comer pan (${game.items.pan})`, () => goHeal($, 'pan')),
            ),
            game.life < max && game.potions === 0 && !game.items.pan && dim(`Para curarlo, comprá una poción en la tienda: ${POTION} monedas.`),
          )}
          {game.round > now && callCard(row('redonda', 'Carta redonda en uso', dim(`Quedan ${clock(game.round - now)}`), 'Casi sin espera, se cura solo y trae mucho más'))}
          {oddCard()}
          {title('Pelear', 'Al morir se pierde un nivel')}
          {game.area > 1 && (() => {
            const k = depthOf(game.here)
            if (k) return callCard(
              row('vacio', `Está en el vacío ${k}`, button('salir-vacio', 'Salir', () => goDeeper($, AREAS.length)), `Se cierra en ${clock((game.world[`vacio${k}`] ?? 0) - now)}`),
              stack(...DEEP[k - 1]!.contras.map(text => dim(text))),
              line(button('ver-vacio', 'Ver el vacío', () => { voidSeen = 0; bagTab = 'vacio'; redraw() })),
            )
            const places = AREAS.slice(0, game.area).map((_, i) => `Área ${i + 1}`)
            const to = (n: number, label = places[n - 1]!, lit = false) => button(`area-${n}`, label, () => trade($, 'viajar', { area: n }), lit)
            // con muchas áreas, solo la de ahora y las flechas
            return places.length < 6 ? stack(dim('Dónde pelear'), line(...places.map((_, i) => to(i + 1, places[i], game.here === i + 1)))) : (
              <Box flexDirection="row" justifyContent="space-between" alignItems="center">
                <Text weight="medium">{`Pelea en: ${places[game.here - 1]}`}</Text>
                {line(game.here > 1 && to(game.here - 1, '−'), game.here < places.length && to(game.here + 1, '+'), game.here < places.length - 1 && to(places.length, 'Última'))}
              </Box>
            )
          })()}
          {canHard(game, 'cazar') && line(button('modo-normal', 'Normal', () => { hardOn = false; redraw() }, !hardOn), button('modo-dificil', 'Difícil', () => { hardOn = true; redraw() }, hardOn), dim(`El doble de premio${canHard(game, 'aventura') ? '' : `. La aventura, desde el área ${HARD.aventura}`}`))}
          {game.galaxy?.run && callCard(row('nave', 'Calabozo en curso', button('ir-galaxia', 'Seguir', () => { bagTab = 'galaxia'; redraw() }, true), `GALAXIA, calabozo ${game.galaxy.run.level}`))}
          {game.waves && callCard(row('caballo', 'Misión épica en curso', button('ir-retos', 'Seguir', () => { bagTab = 'retos'; redraw() }, true), `Oleada ${game.waves.n}`))}
          {sipping().length > 0 && dim(sipping().map(([label, left]) => `${label}: ${clock(left)}`).join('. '))}
          {active.length > 0 && dim(active.map(id => id === 'pTiempo' ? BREWS[id].label : `${BREWS[id].label}: ${clock(game.brews[id]! - now)}`).join('. '))}
          {outing('cazar', 'Cazar', 'Cazar', hunting)}
          {outing('aventura', 'Aventura', 'Aventurarse', venture)}
          {depthOf(game.here) === 4 ? dim('Sin gravedad no se puede trabajar ni plantar.') : title('Trabajar', jobWait > 0 ? `Descansa ${clock(jobWait)}` : isSummer(party) ? 'En verano, con la mitad de espera' : 'Uno cada 5 minutos')}
          {depthOf(game.here) !== 4 && card(
            ...JOB_NAMES.filter(job => tierOf(job, reachOf(game)) >= 0).map(job => row(JOB_ICONS[job], JOBS[job].label, jobWait > 0 ? null : button(job, JOBS[job].label, () => goWork($, job)))),
            ...(['sempapa', 'semzanahoria', 'sempan'] as const).filter(seed => game.area >= 4 && game.items[seed]).map(seed => row(seed, `${nameOfItem(seed)} (${num(game.items[seed]!)})`, action('cultivar', `cultivar-${seed}`, 'Plantar', () => goFarm($, seed)), 'Da de 5 a 7, y casi siempre vuelve')),
            game.area >= 4 && row('semilla', `Plantar (${num(game.items.semilla ?? 0)})`, game.items.semilla ? action('cultivar', 'cultivar', 'Plantar', () => goFarm($)) : null, game.items.semilla ? undefined : 'Necesita semillas de la tienda'),
          )}
          {game.quiz ? card(
            title('Entrenamiento'),
            <Text>{(e.surface === 'terminal' && game.quiz.words) || game.quiz.ask}</Text>,
            e.surface !== 'terminal' && game.quiz.show && <Box flexDirection="row" columnGap={1.5} alignItems="center">{game.quiz.show.map(name => icon(name, 36))}</Box>,
            line(...game.quiz.options.map(option => button(`opcion-${option}`, option, () => answer($, option)))),
          ) : game.area >= 2 ? card(row('reloj', 'Entrenar', action('entrenar', 'entrenar', 'Entrenar', () => goTrain($)), 'Una pregunta fácil a cambio de experiencia')) : null}
          {comebackCard()}
          {offerCard()}
          {questCard()}
          {feastCard()}
          {xmasCard()}
          {account && crew && title('Con amigos', 'Los eventos se juegan solos')}
          {eventCards()}
          {account && crew && card(
            row('minijefe', 'Minijefe', action('minijefe', 'minijefe', 'Llamar', () => goCall($, 'minijefe')), `Con amigos. Hasta ${num(350 * game.area ** 3)} monedas`),
            row('copa', 'Arena', action('arena', 'arena', 'Abrir', () => goCall($, 'arena')), `El primero gana ${num(700 * game.area ** 3)} monedas`),
          )}
          {dungeonCard()}
          {travelCard()}
          {title('Además')}
          {grid(3, [
            press('ver-retos', 'Retos', () => { bagTab = 'retos'; redraw() }, tile('cima', 'Retos', game.waves ? `Oleada ${game.waves.n}` : game.horse && game.area >= WAVES_AREA && waitOf(game, 'epica', now) === 0 ? 'Listo' : 'Lo difícil', !!game.waves)),
            press('ver-banco', 'Banco', () => { bagTab = 'banco'; redraw() }, tile('banco', 'Banco', game.bank === null ? `${BANK.price} épicas` : num(game.bank))),
            press('ver-alquimia', 'Alquimia', () => { bagTab = 'alquimia'; redraw() }, tile('matraz', 'Alquimia', game.area < ALCHEMY.area ? `Área ${ALCHEMY.area}` : active.length ? `${active.length} en uso` : 'Pociones')),
            press('ver-oficios', 'Oficios', () => { bagTab = 'oficios'; redraw() }, tile('martillo', 'Oficios', `Mejor: ${Math.max(...CAREER_NAMES.map(id => careerOf(game, id).level))}`)),
            press('ver-logros', 'Logros', () => { bagTab = 'logros'; redraw() }, tile('medalla', 'Logros', cupsReady(game) ? `${cupsReady(game)} ${cupsReady(game) === 1 ? 'listo' : 'listos'}` : `${cupsWon(game)} de ${CUPS_ALL}`, cupsReady(game) > 0)),
            press('ver-apuestas', 'Apuestas', () => { bagTab = 'apuestas'; redraw() }, tile('dado', 'Apuestas', game.table ? 'Mano abierta' : crew?.lottery?.pot ? `Pozo ${num(crew.lottery.pot)}` : 'Y lotería')),
            press('ver-caballo', 'Caballo', () => { bagTab = 'caballo'; redraw() }, tile('caballo', 'Caballo', game.horse ? `Nivel ${game.horse.level}` : `${HORSE.price} monedas`)),
            press('ver-mascotas', 'Mascotas', () => { bagTab = 'mascotas'; redraw() }, tile('gato', 'Mascotas', game.stray ? 'Hay una' : petsHome() ? 'Volvieron' : `${game.pets.length} en casa`, !!game.stray || petsHome())),
            press('ver-gremio', 'Gremio', () => { bagTab = 'gremio'; redraw() }, tile('castillo', 'Gremio', crew?.guild?.name ?? (crew?.guildAsks.length ? 'Te invitaron' : 'Con amigos'), !!crew?.guildAsks.length || guildPays() > 0 || guildTasks() > 0)),
            press('ver-mejoras', 'Mejoras', () => { bagTab = 'mejoras'; redraw() }, tile('estrella', 'Mejoras', worldOn().length ? `${worldOn().length} en curso` : 'Para todos', worldOn().length > 0)),
            press('ver-coleccion', 'Cartas', () => { bagTab = 'coleccion'; redraw() }, tile('carta', 'Cartas', game.hand ? 'Mano abierta' : waitOf(game, 'mano', now) === 0 ? 'Mano lista' : `${cardsOf(game)} de ${CARDS_ALL}`, !!game.hand || waitOf(game, 'mano', now) === 0)),
            press('ver-areas', 'Áreas', () => { areaSeen = 0; bagTab = 'areas'; redraw() }, tile('mapa', 'Áreas', `Vas por la ${game.area}`)),
          ])}
          {title('Premios')}
          {card(
            row('regalo', 'Premio del día', action('diario', 'diario', 'Cobrar', () => claim($, 'diario'), true), waitOf(game, 'diario', now) > 0 ? streakText(game.streak) : streakText(nextStreak(game, now))),
            row('regalo', 'Premio de la semana', action('semanal', 'semanal', 'Cobrar', () => claim($, 'semanal'), true)),
          )}
        </Box>
      )
    }

    /** Colour, hats and name, one at a time: short enough to need little scrolling. */
    const dot = (color: string, lit: boolean) => {
      if (e.surface === 'terminal') return null
      const { Svg } = $.ui.resolve(e)
      return <Svg source={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28"><circle cx="14" cy="14" r="${lit ? 8.5 : 10}" fill="${color}"/>${lit ? `<circle cx="14" cy="14" r="12" fill="none" stroke="${color}" stroke-width="2"/>` : ''}</svg>`} alt="" width={28} height={28} />
    }
    const colorPart = () => {
      const now = game.color || SKIN
      const color = draft || now
      const cost = color === SKIN ? 0 : dyeCost(game)
      const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16))
      const paint = (next: string) => tryOn($, { color: next === now ? '' : next })
      const step = (i: number, by: number) => paint(mixed(color, i, rgb[i]! + by))
      const { Client } = $.ui.resolve(e) as { Client: any }
      return card(
        <Box flexDirection="row" flexWrap="wrap" columnGap="xs" rowGap="xs">
          {SWATCHES.map((c, i) => e.surface === 'terminal'
            ? <Button key={`muestra-${i}`} label={c} onPress={async () => { paint(c) }} />
            : <Button key={liveKey(`muestra-${i}`)} plain label={c} onPress={touch(`muestra-${i}`, () => paint(c))}>{dot(c, c === color)}</Button>)}
        </Box>,
        ...(e.surface === 'desktop'
          ? [<Client key="mezcla" module="./mixer.tsx" width="100%" height={4} props={{ color }} />]
          : (['Rojo', 'Verde', 'Azul'] as const).map((label, i) => (
            <Box flexDirection="row" columnGap={1} alignItems="center">
              {button(`${label}-menos`, '−', () => step(i, -8))}
              <Box flexGrow={1}><Progress label={label} value={rgb[i]!} max={255} valueText={String(rgb[i])} color={RGB[i]!} /></Box>
              {button(`${label}-mas`, '+', () => step(i, 8))}
            </Box>
          ))),
        <Input key="color-escrito" label="Código: " placeholder={color} submitLabel="ver" onSubmit={async (value: string) => { const typed = `#${value.trim().toLowerCase().replace(/^#/, '')}`; if (/^#[0-9a-f]{6}$/.test(typed)) paint(typed); else tell($, 'El código de un color se escribe así: #3fb27f') }} />,
        isColor(color)
          ? dim(draft ? `Probando ${color === SKIN ? 'el original' : color}` : dyeCost(game) === 0 ? 'Tocá un color para probarlo. El primer cambio es gratis.' : `Tocá un color para probarlo. Cambiarlo sale ${num(dyeCost(game))} monedas; volver al original es gratis.`)
          : warn('Muy oscuro: no se le verían los ojos.'),
        draft !== '' && line(
          isColor(color) && (cost <= game.coins ? button('pintar', cost ? `Pintarlo: ${num(cost)} monedas` : 'Pintarlo gratis', async () => { if (await trade($, 'color', { color })) { tryOn($, { color: '' }); react($, 'turning'); say($, '¡mirá mi color!') } }, true) : dim(`Te faltan ${num(cost - game.coins)} monedas`)),
          button('no-pintar', 'Cancelar', () => paint('')),
        ),
      )
    }
    const hatPart = () => {
      const hats = Object.entries(HAT_LIST)
      const own = hats.filter(([id]) => ownsHat(game, id))
      const put = worn() ?? ''
      const wear = async (id: string) => { tryOn($, { hat: '' }); await trade($, 'sombrero', { hat: id }) }
      /** Four to a row. One that is hers goes on at a touch; any other is only tried. */
      const grid = (some: typeof hats, note: (id: string) => string) => (
        <Box flexDirection="row" flexWrap="wrap" columnGap={e.surface === 'terminal' ? 1 : 0} rowGap="xs">
          {some.map(([id, { label }]) => {
            const mine = ownsHat(game, id)
            const press = async () => { await (mine ? wear(put === id && !trying ? '' : id) : tryOn($, { hat: trying === id ? '' : id })) }
            const lit = trying ? trying === id : put === id
            return e.surface === 'terminal' ? button(`sombrero-${id}`, `${label}${note(id) ? ` (${note(id)})` : ''}`, press, lit) : (
              <Box width="25%" flexDirection="column" alignItems="center">
                <Button key={liveKey(`sombrero-${id}`)} plain label={label} onPress={touch(`sombrero-${id}`, press)}>
                  {pick(lit, face(id, colorOn(), 44), note(id) !== '' && dim(note(id)))}
                </Button>
              </Box>
            )
          })}
        </Box>
      )
      const tried = trying ? HAT_LIST[trying] : undefined
      const id = trying
      return (
        <Box flexDirection="column" rowGap={1}>
          {card(
            <Text weight="medium">{tried ? `Probando: ${tried.label}` : put && HAT_LIST[put] ? `Puesto: ${HAT_LIST[put]!.label}` : 'Sin sombrero'}</Text>,
            tried ? dim(tried.goal ? `Se gana: ${tried.goal.text.toLowerCase()} (${progressOf(game, id)} de ${tried.goal.n})` : game.coins >= tried.price! ? 'Miralo arriba, en Clawd.' : `Sale ${num(tried.price!)} monedas. Te faltan ${num(tried.price! - game.coins)}.`) : dim('Tocá uno para probarlo. Si es tuyo, se lo pone.'),
            line(
              tried?.price && game.coins >= tried.price && button(`comprar-${id}`, `Comprar: ${num(tried.price)} monedas`, async () => { await celebrate($, trade($, 'comprarSombrero', { hat: id }), () => '¡mirá mi sombrero!'); tryOn($, { hat: '' }) }, true),
              tried && button('no-probar', 'Cancelar', () => tryOn($, { hat: '' })),
              !tried && put !== '' && button('sacar', 'Sacárselo', () => wear('')),
            ),
          )}
          {title('Tuyos', `${own.length} de ${hats.length}`)}
          {grid(own, () => '')}
          {title('Para comprar', 'Monedas')}
          {grid(hats.filter(([hat, h]) => h.price && !ownsHat(game, hat)), hat => num(HAT_LIST[hat]!.price!))}
          {title('Para ganar', 'Lo que llevás')}
          {grid(hats.filter(([hat, h]) => h.goal && !ownsHat(game, hat)), hat => `${progressOf(game, hat)} de ${HAT_LIST[hat]!.goal!.n}`)}
        </Box>
      )
    }
    const namePart = () => card(
      <Text>{`Se llama ${nameOf()}.`}</Text>,
      line(button('nombre', naming ? 'Cancelar' : 'Cambiar el nombre', () => { naming = !naming; $.ui.invalidate('ui.render') })),
      naming && <Input key="nombre-nuevo" label="Nombre: " placeholder="Bruno" submitLabel="guardar" autoFocus={bagRow === 0 || undefined} onSubmit={async (value: string) => { naming = false; await rename($, value); $.ui.invalidate('ui.render') }} />,
    )
    const backPart = () => card(
      row(face(hatOn() ?? '', colorOn(), 36), 'Sin fondo', game.back ? button('fondo-nada', 'Usar', () => trade($, 'fondo', { id: '' })) : good('✓ En uso')),
      ...Object.entries(BACKS).map(([id, b]) => row(face(hatOn() ?? '', colorOn(), 36, id), b.label,
        game.back === id ? good('✓ En uso') : game.backs.includes(id) ? button(`fondo-${id}`, 'Usar', () => trade($, 'fondo', { id })) : game.epic >= b.price ? pay(`comprar-fondo-${id}`, b.price, () => trade($, 'comprarFondo', { id }), 'epica') : cost(b.price, 'epica'))),
    )
    const dancePart = () => {
      const own = { hat: hatOn() ?? '', color: colorOn(), back: game.back }
      return stack2(title('Animación', 'La ven tus amigos'), card(
        row(friendly({ ...own, dance: '' }, 44), 'Quieto', game.dance ? button('animacion-nada', 'Usar', () => trade($, 'animacion', { id: '' })) : good('✓ En uso')),
        ...Object.entries(NUMBERS).map(([id, it]) => row(friendly({ ...own, dance: id }, 44), it.label,
          game.dance === id ? good('✓ En uso') : game.dances.includes(id) ? button(`animacion-${id}`, 'Usar', () => trade($, 'animacion', { id })) : game.epic >= it.price ? pay(`comprar-animacion-${id}`, it.price, () => trade($, 'comprarAnimacion', { id }), 'epica') : cost(it.price, 'epica'))),
      ))
    }
    /** Insignias en fila. Al pasar el mouse, `under`, el renglón de abajo, dice qué es cada una y cómo se gana. */
    const badgeRow = (whose: string, ids: readonly string[], size: number) => ids.map(id => <Box key={`insignia-de-${whose}-${id}`} hover={{ scope: `insignia-${whose}-${id}` }}>{icon(BADGES[id]!.icon, size)}</Box>)
    const badgeNote = (whose: string, ids: readonly string[], under: unknown) => (
      <Box position="relative">
        {under}
        {ids.map(id => (
          <Box position="absolute" top={0} left={0} width={44} display="none" hover={{ scope: `insignia-${whose}-${id}`, display: 'flex' }}>
            <Box backgroundColor="userMessageBackground" paddingX="sm"><Text size="footnote" weight="semibold">{`${BADGES[id]!.label}: ${BADGES[id]!.how.charAt(0).toLowerCase()}${BADGES[id]!.how.slice(1)}`}</Text></Box>
          </Box>
        ))}
      </Box>
    )
    const toyPart = () => {
      const box = game
      const now = toyOf(box.toy) ?? toyOf(FIRST_TOY)!
      const any = box.toy === ANY_TOY
      const art = (id: string, size: number) => {
        if (e.surface === 'terminal') return null
        const { Svg } = $.ui.resolve(e)
        return <Svg source={toySvg(id)} alt="" width={size} height={size} />
      }
      const test = (id: string) => {
        const lane = ballLane()
        if (!lane || !throwBall($, (lane[0] + lane[1]) / 2, id)) $.ui.toast('Acá Clawd no tiene lugar para jugar.')
      }
      const one = (id: string) => {
        const it = TOYS[id]!
        const mine = ownsToy(box, id)
        const used = !any && now.id === id
        const [n, coin] = it.epic ? [it.epic, 'epica' as const] : [it.coins ?? 0, 'moneda' as const]
        const can = (it.epic ? game.epic : game.coins) >= n
        return stack2(
          row(art(used ? `${id}:${now.look}` : id, 28), it.label, <Box flexDirection="row" columnGap={1} alignItems="center">
            {button(`probar-${id}`, 'Probar', () => test(used ? `${id}:${now.look}` : id))}
            {used ? good('✓ En uso') : mine ? button(`juguete-${id}`, 'Usar', () => pickToy($, 'juguete', id)) : can ? pay(`comprar-juguete-${id}`, n, () => pickToy($, 'comprarJuguete', id), coin) : cost(n, coin)}
          </Box>, it.about),
          used && <Box flexDirection="row" flexWrap="wrap" columnGap="xs">{it.looks.map((l, i) => e.surface !== 'desktop' ? button(`color-${id}-${i}`, l.label, () => pickToy($, 'juguete', `${id}:${i}`), now.look === i) : (
            <Button key={liveKey(`color-${id}-${i}`)} plain label={l.label} onPress={touch(`color-${id}-${i}`, async () => { await pickToy($, 'juguete', `${id}:${i}`); test(`${id}:${i}`) })}>{pick(now.look === i, art(`${id}:${i}`, 24))}</Button>
          ))}</Box>,
        )
      }
      const [balls, rest] = [Object.keys(TOYS).filter(id => TOYS[id]!.kind === 'pelota'), Object.keys(TOYS).filter(id => TOYS[id]!.kind !== 'pelota')]
      return stack2(
        dim('Sale al hacer clic al lado de Clawd. Se compra una vez, con todos sus colores.'),
        box.toys.length > 0 && card(row('dado', 'Al azar', any ? good('✓ En uso') : button('juguete-azar', 'Usar', () => pickToy($, 'juguete', ANY_TOY)), 'Uno distinto cada vez, de los tuyos')),
        title('Pelotas'), card(...balls.map(one)),
        title('Otros juguetes'), card(...rest.map(one)),
      )
    }
    const badgePart = () => {
      const all = Object.entries(BADGES)
      const own = all.filter(([id]) => ownsBadge(game, id))
      return (
        <Box flexDirection="column" rowGap={1}>
          {dim(`Se ven al lado del nombre, también en el menú de tus amigos. Podés usar hasta ${pinRoom(game)}${pinRoom(game) < 5 ? '; con un caballo de rango 10, 5' : ''}.`)}
          {own.length > 0 && card(...own.map(([id, b]) => row(b.icon, b.label, (worn => worn.includes(id) || worn.length < pinRoom(game) ? button(`insignia-${id}`, worn.includes(id) ? 'Sacar' : 'Usar', () => trade($, 'insignia', { id }), worn.includes(id)) : null)([game.badge, ...game.pins].filter(Boolean)))))}
          {own.length < all.length && title('Por ganar', `${own.length} de ${all.length}`)}
          {own.length < all.length && card(...all.filter(([id]) => !ownsBadge(game, id)).map(([, b]) => row(b.icon, b.label, null, b.how)))}
        </Box>
      )
    }
    const looks = () => (
      <Box flexDirection="column" rowGap={1}>
        {line(...([['color', 'Color'], ['sombreros', 'Sombreros'], ['fondo', 'Fondo'], ['animacion', 'Animación'], ['juguete', 'Juguetes'], ['insignia', 'Insignia'], ['nombre', 'Nombre']] as const).map(([part, label]) => button(`parte-${part}`, label, () => { lookPart = part; $.ui.invalidate('ui.render') }, lookPart === part)))}
        {lookPart === 'color' ? colorPart() : lookPart === 'sombreros' ? hatPart() : lookPart === 'fondo' ? backPart() : lookPart === 'animacion' ? dancePart() : lookPart === 'juguete' ? toyPart() : lookPart === 'insignia' ? badgePart() : namePart()}
      </Box>
    )

    const boxText = (box: BoxId) => `Trae entre ${BOX_LOOT[box].units[0]} y ${BOX_LOOT[box].units[1]} cosas`
    const kinds = KINDS.map(kind => ({ ...kind, items: kind.items.filter(item => game.items[item]) })).filter(kind => kind.items.length)
    const bag = () => (
      <Box flexDirection="column" rowGap={1}>
        {line(button('contar', 'Mis cosas', () => { selling = false; $.ui.invalidate('ui.render') }, !selling), button('vender', 'Vender', () => { selling = true; $.ui.invalidate('ui.render') }, selling))}
        {!selling && (game.potions > 0 || game.key) && card(
          game.potions > 0 && row('pocion', 'Poción', <Text weight="semibold">{num(game.potions)}</Text>, 'Llena toda la vida'),
          game.key && row('llave', 'Llave del dragón', <Text weight="semibold">1</Text>, 'Para entrar a pelear'),
        )}
        {kinds.length === 0 && card(<Text>Todavía no hay materiales.</Text>, dim(`Mandá a ${nameOf()} a trabajar desde Jugar.`))}
        {kinds.map(kind => (
          <Box flexDirection="column" rowGap="sm">
            {title(kind.name)}
            {card(...kind.items.map(item => {
              const n = game.items[item]!
              const box = ALL_BOXES.find(b => b === item)
              const price = `Se vende a ${num(saleOf(game, item, 1))} monedas`
              if (selling) return bulk(item, `${nameOfItem(item)} (${num(n)})`, n > 1 ? stack(dim(`A ${num(saleOf(game, item, 1))} monedas`), dim(`Todo: ${num(saleOf(game, item, n))}`)) : `${num(saleOf(game, item, 1))} monedas`, `vender-${item}`, n, 'Vender', 'vender', { item }, 'Todo')
              if (!box) return row(item, nameOfItem(item), <Text weight="semibold">{num(n)}</Text>, price)
              return row(item, `${nameOfItem(item)} (${n})`, button(`abrir-${item}`, 'Abrir', async () => {
                const out = await trade($, 'abrir', { box })
                const got = out ? listItems(out.items) : ''
                await celebrate($, Promise.resolve(out), () => `+${got}`)
                if (out && got) void jot($, 'premio', nameOfItem(item), [coinsBit(out.coins ?? 0), ...itemBits(out.items)], item)
                if (got) tell($, `En la ${nameOfItem(item).toLowerCase()} había ${got}.${out!.capsule ? ' ¡Y una cápsula del tiempo! Un viaje más, sin empezar de nuevo.' : ''}`)
              }, true), boxText(box))
            }))}
          </Box>
        ))}
      </Box>
    )

    const gearOf = (slot: Slot) => {
      const mine = pieceOf(game, slot)
      const e = ENCHANTS[game.enchant[slot] - 1]
      const better = GEAR[slot].filter(p => p.stat > (mine?.stat ?? 0) && game.travels >= (p.travels ?? 0) && game.voids >= (p.deep ?? 0))
      // the next two, and whatever it could make right now
      const shown = better.filter((p, i) => i < 2 || gearArea(p) <= game.area || canCraft(game, p)).slice(0, 4)
      const ways = WAYS.map((way, i) => ({ ...way, i })).filter(way => game.area >= way.area).slice(-2)
      const what = slot === 'espada' ? 'ataque' : 'defensa'
      // what Clawd really has with a piece, its level and the rest included: the enchantment multiplies all of it
      const total = (id = game.gear[slot], enchanted = 0) => (slot === 'espada' ? attackOf : defenseOf)({ ...game, gear: { ...game.gear, [slot]: id }, enchant: { ...game.enchant, [slot]: enchanted } })
      const [base, full] = [total(), total(game.gear[slot], game.enchant[slot])]
      return (
        <Box flexDirection="column" rowGap="sm">
          {title(slot === 'espada' ? 'Espada' : 'Armadura')}
          {card(
            row(slot, mine?.name ?? `Sin ${slot}`, null, mine ? (e ? `${num(base)} de ${what} base, ${num(full)} con encantamiento` : `${num(base)} de ${what}`) : 'Hacele la primera acá abajo'),
            mine && e ? good(`Encantamiento ${e[0].toLowerCase()}: suma ${e[1]}% de ${what}`) : null,
            mine && ways.map(({ label, i, tries }) => { const price = enchantCost(game, i); return row('', label, game.coins >= price ? pay(`${label.toLowerCase()}-${slot}`, price, () => celebrate($, trade($, 'encantar', { slot, way: i }), () => `¡${ENCHANTS[game.enchant[slot] - 1]![0].toLowerCase()}!`)) : cost(price), tries > 1 ? `Queda el mejor de ${tries} intentos` : e ? 'Sortea otro, que puede salir peor' : 'Sortea una mejora') }),
          )}
          {shown.map(p => {
            const able = canCraft(game, p)
            return card(
              row('', p.name, able ? button(`fabricar-${slot}-${p.id}`, p.id === 'basica' ? 'Comprar' : 'Fabricar', () => celebrate($, trade($, 'fabricar', { slot, id: p.id }), () => `¡${p.name.toLowerCase()}!`), true) : null, good(`${e ? 'Base: pasa' : 'Pasa'} de ${num(base)} a ${num(total(p.id))} de ${what}`)),
              e ? (total(p.id) > full ? good : warn)(`Con encantamiento: ahora ${num(full)}, la nueva arranca en ${num(total(p.id))}`) : null,
              stack(
                p.level > 1 && need(game.level >= p.level, `Nivel ${p.level}`, `tiene ${game.level}`),
                !!p.energy && need(game.abyss.energy >= p.energy, `${num(p.energy)} de energía oscura`, `tenés ${num(game.abyss.energy)}`),
                p.coins > 0 && need(game.coins >= p.coins, `${num(p.coins)} monedas`, `tenés ${num(game.coins)}`),
                ...(Object.entries(p.items) as [Item, number][]).map(([item, n]) => need((game.items[item] ?? 0) >= n, countOf(item, n, num(n)), areaOf(item) > game.area && !game.items[item] ? `sale desde el área ${areaOf(item)}` : `tenés ${num(game.items[item] ?? 0)}`)),
              ),
            )
          })}
          {better.length === 0 && good('Ya tiene la mejor que hay.')}
        </Box>
      )
    }
    const eaten = () => [game.meals.life > 0 && `+${num(game.meals.life)} de vida`, game.meals.force + game.juice > 0 && `+${num(game.meals.force + JUICE.stat * game.juice)} de ataque y defensa`].filter(Boolean).join(', ')
    const workshop = () => (
      <Box flexDirection="column" rowGap={1}>
        {gearOf('espada')}
        {gearOf('armadura')}
        {dim('Al cambiar de espada o de armadura se pierde su encantamiento.')}
        {game.area >= JUICE.area && title('Cocina', eaten())}
        {game.area >= JUICE.area && card(
          dim('Dura hasta viajar en el tiempo.'),
          ...FOOD_NAMES.map(id => {
            const food = FOODS[id]
            const full = id === 'casa' && game.juice >= JUICE.max
            const ready = canCook(game, id)
            const opened = foodOpen === id && !ready && !full
            return stack2(
              row(food.icon, food.label, full ? good('Completo') : ready ? button(`cocinar-${id}`, 'Cocinar', () => celebrate($, trade($, 'cocinar', { id }), () => '¡qué rico!'), true) : button(`receta-${id}`, opened ? 'Cerrar' : 'Ver', () => { foodOpen = opened ? '' : id; redraw() }), stack(dim(food.gives), id === 'casa' && dim(`Lleva ${game.juice} de ${JUICE.max}`), ready && dim(`Usa ${[...(food.coins ? [`${food.coins} monedas`] : []), listItems(food.items)].join(', ')}`))),
              opened && stack(...(Object.entries(food.items) as [Item, number][]).map(([item, n]) => need((game.items[item] ?? 0) >= n, countOf(item, n, num(n)), `tenés ${num(game.items[item] ?? 0)}`))),
            )
          }),
        )}
        {title('Convertir materiales')}
        {card(...(Object.entries(PARTS) as [Item, { of: Item; n: number; back: number }][]).filter(([item, part]) => areaOf(item) <= game.area && (game.items[item] || game.items[part.of])).flatMap(([item, part]) => {
          const made = Math.floor((game.items[part.of] ?? 0) / part.n)
          const own = game.items[item] ?? 0
          return [
            bulk(item, `Fabricar ${countOf(item, 1)}`, stack(dim(`Usa ${countOf(part.of, part.n)}`), made === 0 && dim(`Te faltan ${num(part.n - (game.items[part.of] ?? 0))}`)), `juntar-${item}`, made, 'Fabricar', 'juntar', { item }),
            own > 0 && bulk(part.of, `Separar ${countOf(item, 1)}`, `Da ${countOf(part.of, part.back)}`, `desarmar-${item}`, own, 'Separar', 'separar', { item }),
          ]
        }), !game.items.tronco && !game.items.pez && dim('Con troncos y peces se arman materiales mejores.'))}
        {hasRelic(game, 'galera') && (() => {
          const it = barterAt(dayNo(now))
          const left = barterLeft(game, now)
          return stack2(title('Trueque del día', left > 0 ? `Quedan ${left}` : 'Vuelve mañana'), card(bulk('galera', `Dar ${countOf(it.give, it.n)}`, `Recibir ${countOf(it.get, it.m)}`, 'trueque-dia', Math.min(left, Math.floor((game.items[it.give] ?? 0) / it.n)), 'Cambiar', 'truequeDia', {})))
        })()}
        {title('Cambiar', 'Cada área tiene otro precio')}
        {card(...dealsOf(game).map(deal => {
          const most = Math.floor((game.items[deal.give] ?? 0) / deal.giveN)
          return bulk(deal.get, `Dar ${countOf(deal.give, deal.giveN)}`, `Recibir ${countOf(deal.get, deal.getN)}`, `cambiar-${deal.give}-${deal.get}`, most, 'Cambiar', 'cambiar', { give: deal.give, get: deal.get })
        }))}
      </Box>
    )

    const buy = (key: string, price: number, onPress: () => unknown, no = '') => (no ? dim(no) : game.coins < price ? cost(price) : pay(key, price, onPress))
    const boxWait = waitOf(game, 'caja', now)
    const shop = () => (
      <Box flexDirection="column" rowGap={1}>
        {card(
          row('pocion', `Poción (${num(game.potions)})`, line(buy('pocion', POTION, () => trade($, 'pociones', { n: 1 })), game.coins >= POTION * 10 && button('pocion-10', '×10', () => trade($, 'pociones', { n: 10 }))), 'Llena la vida'),
          game.area >= 4 && row('semilla', `Semilla (${num(game.items.semilla ?? 0)})`, buy('semilla', SEED, () => trade($, 'semilla')), 'Se planta en Jugar'),
          row('llave', 'Llave del dragón', buy('comprar-llave', keyOf(game), () => trade($, 'llave'), game.key ? 'Ya la tenés' : ''), `Para pelear con ${dungeonOf(game.area - 1)?.name ?? DUO.name}`),
        )}
        {title('Tienda épica')}
        {dim('Las monedas épicas salen de los logros, los oficios y los premios.')}
        {card(...EPIC_SHOP.map(it => {
          const cookie = it.id === 'galleta' ? waitOf(game, 'galleta', now) : 0
          const left = it.id === 'mega' && game.mega > now ? `. Le quedan ${clock(game.mega - now)}` : ''
          return row(it.icon, it.label, cookie > 0 ? dim(`En ${clock(cookie)}`) : !buyEpic(game, it.id, now) ? cost(it.price, 'epica') : pay(`epica-${it.id}`, it.price, () => trade($, 'comprarEpica', { id: it.id }), 'epica'), it.about + left)
        }))}
        {title('Llamar un evento')}
        {dim('Aparece al momento y tus amigos se pueden sumar.')}
        {card(...(Object.keys(PROVOKE) as Provoked[]).map(kind => row(EVENTS[kind].icon, EVENTS[kind].label, crew?.players.some(p => p.friend && p.id !== crew!.me) && game.epic >= PROVOKE[kind] ? pay(`provocar-${kind}`, PROVOKE[kind], () => trade($, 'provocar', { kind }), 'epica') : cost(PROVOKE[kind], 'epica'))))}
        {title('Cajas', boxWait > 0 ? `Otra en ${clock(boxWait)}` : 'Una cada 3 horas')}
        {card(...BOXES.map(box => row(box, nameOfItem(box), boxWait > 0 && game.level >= BOX_LOOT[box].level ? cost(BOX_LOOT[box].price) : buy(`comprar-${box}`, BOX_LOOT[box].price, () => trade($, 'caja', { box }), game.level < BOX_LOOT[box].level ? `Desde nivel ${BOX_LOOT[box].level}` : ''), boxText(box))))}
        {title('Refuerzos', 'Uno por vez')}
        {dim('Suben la vida por encima del máximo, hasta que se la saquen peleando.')}
        {card(...BOOSTS.map(([name, extra, price], i) => row('corazon', `Refuerzo ${name}`, buy(`refuerzo-${name}`, price, () => trade($, 'refuerzo', { i }), game.life >= max + extra ? 'Activo' : ''), `Deja la vida en ${max + extra}`)))}
      </Box>
    )
    /** Whatever is going on among the friends, to join in one press. */
    const eventCards = () => (account ? crew?.events ?? [] : []).map(x => {
      const { label, join, icon: picture } = EVENTS[x.kind]
      const left = clock(Math.max(0, x.left - (clockNow() - crewReadAt)))
      const who = x.host === crew!.me ? '' : `De ${friendOf(x.host)}. `
      if (isMeet(x.kind)) return card(row(picture, label, x.joined ? dim(`En ${left}`) : button(`evento-${x.id}`, join, () => joinEvent($, x.id)), stack(
        x.joined && good('✓ Anotado: se juega solo y te aviso'),
        dim(`Para todos los que juegan. ${x.kind === 'granArena' ? `El primero gana ${num(3_000 * game.area ** 3)} monedas y 10 épicas` : `Con ${Math.max(1, x.people)} ${x.people > 1 ? 'anotados' : 'anotado'} ganan el ${Math.round(100 * meetChance(Math.max(1, x.people)))}% de las veces`}${x.joined ? '' : `. Empieza en ${left}`}`),
      )))
      const about = x.kind === 'jefe' || x.kind === 'minijefe' ? `${x.people > 1 ? `Van ${x.people}: ganan` : 'Va uno solo: gana'} el ${Math.round(100 * bossChance(x.people))}% de las veces` : x.people > 1 ? `Van ${x.people}. Con más gente, mejor premio` : 'Con más gente, mejor premio'
      if (x.kind === 'dios' && !x.joined) return callCard(
        row(picture, label, null, `Escribile «${phraseOf(x.id)}». El primero cobra el doble`),
        <Input key={`dios-${x.id}`} label="Frase: " placeholder="Tal cual" submitLabel="Decir" onSubmit={async (value: string) => { if (saidRight(x.id, value)) await joinEvent($, x.id, value); else tell($, 'No era esa la frase. Fijate cómo está escrita.') }} />,
      )
      return (x.joined ? card : callCard)(row(picture, label, x.joined ? dim(`En ${left}`) : button(`evento-${x.id}`, join, () => joinEvent($, x.id), true), x.joined ? stack(good('✓ Anotado: se juega solo y te aviso'), dim(`${who}${about}`)) : `${who}${about}. Cierra en ${left}`))
    })
    /** What the passing merchant gives and wants. */
    const offerCard = () => {
      const o = offerOf(game, now)
      if (!o) return null
      const own = game.items[o.give] ?? 0
      return callCard(row('mercader', 'Mercader de paso', own >= o.n ? button('trueque', 'Aceptar', () => goOffer($), true) : dim(`Tenés ${num(own)}`),
        `Da ${countOf(o.get, o.m, num(o.m))} por ${countOf(o.give, o.n, num(o.n))}. Se va en ${clock(o.until - now)}`))
    }
    const lotteryCard = () => {
      if (!account || !crew?.lottery) return null
      const { pot, last } = crew.lottery
      const mine = ticketsOf(game.lotto, now)
      const left = LOTTERY.most - mine
      const buyable = Math.min(left, Math.floor(game.coins / LOTTERY.price))
      return stack2(
        title('Lotería', `Se sortea en ${clock(roundEnds(now) - now)}`),
        card(
          row('boleto', pot ? `Pozo de ${num(pot)}` : 'Todavía no jugó nadie', <Text weight="semibold">{`${mine}/${LOTTERY.most}`}</Text>, `Un ganador por día. Además, ${LOTTERY.epic} monedas épicas`),
          left === 0 ? good('✓ Tenés todos los boletos de hoy') : buyable < 1 ? dim(`Cada boleto sale ${LOTTERY.price} monedas`)
            : line(button('boleto-1', `1 boleto (${LOTTERY.price})`, () => goLottery($, 1), true), buyable > 1 && button('boleto-todos', `${buyable} boletos (${num(buyable * LOTTERY.price)})`, () => goLottery($, buyable))),
          last && dim(last.people === 1 ? 'En el último sorteo jugó una sola persona' : `El último lo ${last.mine ? 'ganaste vos' : `ganó ${last.nick || 'otra persona'}`}: ${num(last.pot)} monedas`),
        ),
      )
    }
    /** Seven in a row bring a box; a weekend does not break it. */
    const streakText = (days: number) => days % 7 === 0 && days > 0 ? 'Racha 7/7: trae una caja' : `Racha ${days % 7}/7, al séptimo día trae una caja`
    const questCard = () => {
      if (!game.quest) return card(row('mision', 'Misión', action('mision', 'mision', 'Pedir', () => goQuest($)), 'Una tarea corta con buen premio'))
      const { have, n } = game.quest
      const ready = questDone(game)
      return (ready ? callCard : card)(
        row('mision', questText(), ready ? button('cobrar-mision', 'Cobrar', () => goQuest($), true) : <Text weight="semibold">{`${have}/${n}`}</Text>, questPrize()),
        !ready && line(button('dejar-mision', 'Dejarla (otra en 1 h)', () => trade($, 'dejarMision'))),
      )
    }
    /** The horse: what it gives, then what can be done with it. */
    const stable = () => {
      const { horse } = game
      if (!horse) return (
        <Box flexDirection="column" rowGap={1}>
          {title('Caballo')}
          {card(row('caballo', 'Tu primer caballo', buy('comprar-caballo', HORSE.price, () => goHorse($, 'caballo')), 'Mejora el ataque, la defensa, la vida, las monedas o la experiencia'))}
        </Box>
      )
      const cap = horseTop(game)
      const odds = BREED[horse.tier - 1]
      const mates = (crew ? ranking(crew) : []).filter(p => p.id !== crew!.me && p.horse >= horse.tier)
      const carrots = game.items.zanahoria ?? 0
      return (
        <Box flexDirection="column" rowGap={1}>
          {title('Caballo', `Rango ${horse.tier}`)}
          {card(
            row('caballo', HORSES[horse.kind].label, null, stack(dim(horseText(horse)), horse.tier >= HORSE.saves && dim('Si va a caer cazando o de aventura, lo salva'))),
            meter(`Nivel ${horse.level}`, horse.level, cap, `${horse.level}/${cap}`, '#be8433'),
            row('moneda', 'Entrenar', horse.level < cap ? buy('entrenar-caballo', trainPrice(game), () => goHorse($, 'entrenarCaballo')) : dim('Nivel máximo de su rango'), 'Sube un nivel'),
            game.area >= 4 && row('zanahoria', 'Cambiar de tipo', carrots >= HORSE.feed ? button('zanahorias', `${HORSE.feed} zanahorias`, () => goHorse($, 'zanahorias')) : dim(`${carrots}/${HORSE.feed} zanahorias`), 'Le toca otro al azar'),
          )}
          {title('Carrera', 'Cada 2 horas')}
          {card(
            row('copa', 'Correr', action('carrera', 'correr', 'Correr', () => goRace($), true), 'Contra los caballos de tus amigos'),
            ...(raced ? raced.order.map((c, i) => row('', `${i + 1}º ${c.mine ? 'Tu caballo' : c.name}`, dim(`Nivel ${c.level}`))) : []),
          )}
          {title('Cría', waitOf(game, 'criar', now) > 0 ? `En ${clock(waitOf(game, 'criar', now))}` : 'Cada 12 horas')}
          {card(
            row('cereza', 'Epicidad', <Text weight="semibold">{`${horse.epic ?? 0}/${EPICNESS.top}`}</Text>, `Tenés ${num(game.berries)} ${game.berries === 1 ? 'baya épica' : 'bayas épicas'}: ${Math.round(100 * epicChance(horse, game.berries))}% de chance de que suba al criar. Si sube, gasta la mitad`),
            dim('Mejora todo lo que da el caballo. Las bayas salen al criar, al recoger fruta y, a veces, peleando.'),
            row('ficha', `Fichas de caballo (${num(game.passes)})`, game.epic >= HORSE.pass ? button('ficha-caballo', `${HORSE.pass} épicas`, async () => { if (await trade($, 'fichaCaballo')) kick($) }) : dim(`${HORSE.pass} épicas`), game.passes ? `La próxima cría gasta una y sigue ${HORSES[horse.kind].label.toLowerCase()}` : 'Sin ficha, al criar cambia de tipo al azar. A veces sale uno especial'),
            odds && dim(`Con el caballo de un amigo, de rango ${horse.tier} o más, sube al ${horse.tier + 1}: ${Math.round(odds[0] * 100)}% de chance. Va ${horse.tries} de ${odds[1]}; en el último sale seguro.`),
            ...mates.map(p => row(friendFace(p.id, 30), p.nick, waitOf(game, 'criar', now) > 0 ? null : button(`criar-${p.id}`, 'Criar', () => goBreed($, p.id)), `Rango ${p.horse}`)),
            mates.length === 0 && dim(crew ? 'Todavía ningún amigo tiene un caballo así.' : 'Entrá con tu cuenta en Amigos para criar.'),
          )}
        </Box>
      )
    }
    /** Starting over with what lasts: shown from area 11, and asked twice. */
    const score = supremeScore(game)
    const nextSupreme = Math.min(...Object.values(SUPREME).map(it => it.price).filter(price => price > score), 2_000)
    const travelCard = () => game.area < TRAVEL_AREA ? null : (
      <Box flexDirection="column" rowGap="sm">
        {title('Viaje en el tiempo', game.travels ? `Van ${game.travels}` : '')}
        {card(
          row('reloj', 'Volver a empezar', traveling ? null : button('viaje', 'Viajar', () => { traveling = true; redraw() }), `Vuelve al nivel 1 y al área 1 con ${Math.round(100 * (travelXp({ travels: game.travels + 1 }) - 1))}% más de experiencia y ${Math.round(100 * (travelDrops({ travels: game.travels + 1 }) - 1))}% más de hallazgos`),
          traveling && danger('advertencia', 'pierde nivel, equipo, mochila y frascos'),
          traveling && dim('Quedan las pociones en uso, las monedas, el banco, el caballo, las mascotas, los oficios, los logros y la colección. Además, 10 monedas épicas.'),
          traveling && canTop(game) && line(button('viaje-comun', 'Viaje común', () => { supreme = ''; redraw() }, !supreme), button('viaje-supremo', 'Viaje supremo', () => { supreme = 'pociones50'; redraw() }, !!supreme)),
          traveling && game.area === AREAS.length && !supreme && stack(dim('Por viajar desde el área 15, elegí qué llevarte'), grid(2, (Object.keys(TRAVEL_GIFTS) as TravelGift[]).map(id => press(`llevar-${id}`, TRAVEL_GIFTS[id].label, () => { travelGift = id; redraw() }, tile(TRAVEL_GIFTS[id].icon, TRAVEL_GIFTS[id].label, '', travelGift === id))))),
          traveling && !!supreme && stack2(
            meter('Puntaje por lo que deja', score, Math.max(score, nextSupreme), `${num(score)}${nextSupreme ? `/${num(nextSupreme)}` : ''}`, '#8c6fc9'),
            dim('Suman el nivel, las cajas, los rubíes, los cultivos y lo de los monstruos. Elegí una sola cosa.'),
            grid(2, (Object.keys(SUPREME) as Supreme[]).map(id => { const it = SUPREME[id]; const drawn = tile(it.icon, it.label, score >= it.price ? `${num(it.price)} puntos` : `Faltan ${num(it.price - score)}`, supreme === id); return score >= it.price ? press(`supremo-${id}`, it.label, () => { supreme = id; redraw() }, drawn) : drawn })),
          ),
          traveling && line(button('viaje-si', 'Sí, viajar', () => goTravel($), true), button('viaje-no', 'No', () => { traveling = false; supreme = ''; redraw() })),
        )}
      </Box>
    )
    /** One playing card; the ones that are not in the own deck go dim. */
    const poker = (card: number | null, own: boolean, width: number) => {
      if (e.surface === 'terminal') return card === null ? '[ ]' : pokerText(card)
      const { Svg } = $.ui.resolve(e)
      return <Svg source={naipe(card, own)} alt={card === null ? '' : pokerText(card)} width={width} height={Math.round((width * 18) / 13)} />
    }
    const handPage = () => {
      const { hand, deck } = game
      const wait = waitOf(game, 'mano', now)
      const shown = hand?.cards ?? lastHand?.cards ?? null
      const slots = Array.from({ length: HAND.most }, (_, i) => shown?.[i] ?? null)
      const felt = (content: unknown) => e.surface === 'terminal' ? content : <Box flexDirection="column" rowGap="sm" paddingX="sm" paddingY="sm" borderStyle="round" borderColor="#2f6b3f" backgroundColor="#2f6b3f55">{content}</Box>
      const seen = (card: number | null, i: number) => {
        const drawn = <Box flexDirection="column" alignItems="center" width="100%">{poker(card, card !== null && deck.includes(card), 52)}</Box>
        return <Box width={0} flexGrow={1} flexDirection="column">{hand && card !== null && e.surface === 'desktop' ? press(`cambiar-${i}`, `Cambiar ${pokerText(card)}`, () => goCards($, 'turnoMano', { i }), drawn) : drawn}</Box>
      }
      const left = hand ? HAND.most - hand.cards.length : 0
      const now5 = shown && judge(shown)
      const won = !hand && lastHand ? lastHand.prize : null
      return stack2(
        title('Mano del día', hand ? `${left === 1 ? 'Queda' : 'Quedan'} ${left} ${left === 1 ? 'turno' : 'turnos'}` : wait > 0 ? `Otra en ${clock(wait)}` : 'Gratis'),
        felt(e.surface === 'terminal' ? <Text>{slots.map(card => poker(card, false, 0)).join('  ')}</Text> : <Box flexDirection="row" columnGap="xs">{slots.map(seen)}</Box>),
        hand && now5 && <Text weight="semibold">{`Por ahora: ${HANDS[now5.id].label.toLowerCase()}`}</Text>,
        hand && dim('Tocá una para cambiarla, o seguí sin cambiar. De las dos formas llega una más.'),
        hand && line(button('mano-seguir', 'Seguir sin cambiar', () => goCards($, 'turnoMano'), true), ...(e.surface === 'desktop' ? [] : hand.cards.map((card, i) => button(`cambiar-${i}`, `Cambiar ${pokerText(card)}`, () => goCards($, 'turnoMano', { i }))))),
        won && callCard(row('carta', HANDS[won.id].label, <Text weight="semibold">{`${Math.round(100 * won.share)}%`}</Text>, `${won.own} de ${HAND.most} son de tu baraja`), good(`+${prizeParts(won).join(', ')}`)),
        !hand && wait === 0 && (game.round > now ? dim('Con una carta redonda en uso no se juega.') : line(button('mano-empezar', 'Repartir', () => goCards($, 'mano'), true))),
        dim(`Se cobra 15% del premio, y 17% más por cada carta de la mano que esté en tu baraja: tenés ${deck.length} de 52.`),
        title('Cartas redondas', `Tenés ${num(game.rounds)}`),
        rounds(),
        cardOver !== '' && <Text size="footnote">{cardOver}</Text>,
        line(button('ver-manos', handsOpen ? 'Ocultar los premios' : 'Ver los premios', () => { handsOpen = !handsOpen; redraw() })),
        handsOpen && card(...(Object.keys(HANDS) as HandId[]).map(id => { const { prize } = HANDS[id]; const { rounds: some = 0 } = prize as { rounds?: number }; return stack(<Text weight="semibold">{HANDS[id].label}</Text>, dim(HANDS[id].how), dim(`${prizeParts({ ...prize, coins: prize.coins * HAND.coins * game.area ** 2, rounds: Math.floor(some) }).join(', ')}${some % 1 ? ' y, a veces, una carta redonda' : ''}`)) })),
      )
    }
    const rounds = () => {
      if (game.round > now) return card(row('redonda', 'En uso', dim(`Quedan ${clock(game.round - now)}`), 'Mientras dura no hay calabozos, caballo ni cartas'))
      if (!game.rounds) return card(row('redonda', 'Todavía no hay', null, 'Se ganan en la mano del día'))
      const free = !game.fight && !game.board && !game.waves && !game.hand && !game.galaxy?.run
      const jobs = JOB_NAMES.filter(job => tierOf(job, reachOf(game)) >= 0)
      return card(
        row('redonda', 'A mano, 5 minutos', free ? button('redonda-mano', 'Usar', () => goCards($, 'redonda'), true) : dim('Ahora no'), `90% menos de espera, ${ROUND.work} veces más al trabajar, muchos más hallazgos, y se cura solo`),
        row('aventura', `${ROUND.auto.aventura} aventuras juntas`, !free ? null : canAuto(game, now) ? button('redonda-aventura', 'Usar', () => goCards($, 'redonda', { how: 'aventura' })) : dim('No aguanta'), 'Sin gastar la espera'),
        row('hacha', `${ROUND.auto.trabajo} trabajos juntos`, null, 'Sin gastar la espera'),
        free && line(...jobs.map(job => button(`redonda-${job}`, JOBS[job].label, () => goCards($, 'redonda', { how: job })))),
      )
    }
    const deckPage = () => {
      const loose = looseBy(game)
      const full = game.deck.length >= 52
      return stack2(
        title('Baraja', `${game.deck.length} de 52`),
        dim('Las tuyas hacen que la mano del día pague más.'),
        e.surface === 'desktop' ? card(<Box flexDirection="column" rowGap="xs">{[0, 1, 2, 3].map(suit => <Box flexDirection="row">{Array.from({ length: 13 }, (_, rank) => rank * 4 + suit).map(c => <Box width={0} flexGrow={1} flexDirection="column" alignItems="center">{poker(c, game.deck.includes(c), 22)}</Box>)}</Box>)}</Box>)
          : game.deck.length > 0 && <Text>{game.deck.map(c => pokerText(c)).join(' ')}</Text>,
        cardOver !== '' && <Text weight="semibold">{cardOver}</Text>,
        title('Sumar una carta', full ? 'Completa' : `${FORGE} de la misma rareza`),
        !full && dim('Cuanto más raras, más alta suele salir. Las del álbum no se pierden.'),
        !full && card(...RARITIES.map((r, i) => row('carta', `${r.label} (${loose[i]})`, loose[i]! >= FORGE ? game.round > now ? dim('Ahora no') : button(`baraja-${r.id}`, 'Usar 3', () => goCards($, 'baraja', { rarity: i })) : dim(`Faltan ${FORGE - loose[i]!}`)))),
      )
    }
    const album = () => {
      const tab = (id: typeof cardTab, label: string) => button(`cartas-ver-${id}`, label, () => { cardTab = id; cardOver = ''; redraw() }, cardTab === id)
      const head = line(tab('mano', 'Mano'), tab('baraja', 'Baraja'), tab('album', 'Álbum'), tab('artefactos', 'Artefactos'))
      if (cardTab === 'mano') return stack2(head, handPage())
      if (cardTab === 'baraja') return stack2(head, deckPage())
      if (cardTab === 'artefactos') {
        const pieces = (id: RelicId) => {
          const { label, gives, parts } = RELICS[id]
          const have = partsOf(game, id)
          const open = relicOpen === id
          return card(
            row(id, label, line(have === parts.length ? good('Armado') : <Text weight="semibold">{`${have}/${parts.length}`}</Text>, button(`pieza-${id}`, open ? 'Cerrar' : 'Ver', () => { relicOpen = open ? '' : id; redraw() })), gives),
            open && stack(...parts.map((how, i) => need(!!game.parts[partKey(id, i)], how))),
          )
        }
        const festive = RELIC_NAMES.filter(id => 'feast' in RELICS[id])
        return stack2(
          head,
          title('Artefactos', `${ARTIFACT_NAMES.filter(id => (game.parts[id] ?? 0) >= PIECES).length + RELIC_NAMES.filter(id => hasRelic(game, id)).length} de ${ARTIFACT_NAMES.length + RELIC_NAMES.length}`),
          dim('Las piezas de estos salen en la aventura, las misiones y los dragones.'),
          card(...ARTIFACT_NAMES.map(id => {
            const have = Math.min(PIECES, game.parts[id] ?? 0)
            return row(id, ARTIFACTS[id].label, have === PIECES ? good('Armado') : <Text weight="semibold">{`${have}/${PIECES}`}</Text>, ARTIFACTS[id].gives)
          })),
          title('De los viajeros', game.travels ? '' : 'Desde el primer viaje en el tiempo'),
          dim('Cada pieza sale en un lugar distinto.'),
          ...RELIC_NAMES.filter(id => !festive.includes(id)).map(pieces),
          title('De las fiestas'),
          dim('Las piezas salen solo en su fiesta, y quedan de un año al otro.'),
          ...festive.map(pieces),
        )
      }
      const boost = Math.round(100 * cardBoost(game))
      const group = (picture: string, name: string, set: readonly string[], under?: string) => {
        const have = set.filter(id => game.cards[id]).length
        const kinds = [...new Set(set.map(rarityOf))]
        return card(
          row(picture, name, have === set.length ? good('Completa') : <Text weight="semibold">{`${have}/${set.length}`}</Text>, under ?? (kinds.length === 1 ? `Cartas ${RARITIES[kinds[0]!]!.many}` : undefined)),
          stack(...set.map(id => need(!!game.cards[id], under ? `${cardName(id)}, ${RARITIES[rarityOf(id)]!.label.toLowerCase()}` : cardName(id), game.cards[id] ? `×${game.cards[id]}` : 'falta'))),
        )
      }
      return stack2(
        head,
        title('Cartas', `${cardsOf(game)} de ${CARDS_ALL}`),
        dim(boost ? `Suman ${boost}% de monedas al pelear.` : 'Cada área completa suma 2% de monedas al pelear.'),
        ...SETS.slice(0, game.travels ? SETS.length : game.area).map((set, i) => group('carta', `Área ${i + 1}`, set)),
        ...EXTRAS.filter(set => (set.label !== 'Otro mundo' || !!game.galaxy) && (set.label !== 'El vacío' || game.voids > 0) && (set.label !== 'Eternas' || !!game.eternal || !!game.galaxy)).map(set => group(set.icon, set.label, set.cards.map(([id]) => id), set.how)),
      )
    }
    const petsHome = () => game.pets.some(p => p.back > 0 && p.back <= now)
    /** What each area opens: all of them as numbers, and the one picked below. */
    const areasPage = () => {
      const seen = areaSeen || Math.min(AREAS.length, game.area + 1)
      const { ways, things, gear } = unlocksOf(seen, game.travels)
      const open = seen <= game.area
      const dungeon = seen < AREAS.length ? dungeonOf(seen - 1) : undefined
      const pick = (n: number) => { areaSeen = n; redraw() }
      const chip = (n: number) => (
        <Box flexDirection="column" alignItems="center" width="100%" paddingY="xs" borderStyle="round" borderColor={n === seen ? tint() : 'promptBorder'} backgroundColor={n === seen ? 'userMessageBackgroundHover' : undefined}>
          <Text weight="semibold" dimColor={n > game.area}>{String(n)}</Text>
        </Box>
      )
      const tiles = (list: Unlock[]) => grid(2, list.map(it => tile(it.icon, it.label, it.note)))
      return stack2(
        title('Áreas', `Vas por la ${game.area} de ${AREAS.length}`),
        grid(5, AREAS.map((_, i) => press(`area-ver-${i + 1}`, i + 1 === seen ? `Área ${i + 1} (abierta)` : `Área ${i + 1}`, () => pick(i + 1), chip(i + 1)))),
        title(`Área ${seen}`, seen === game.area ? 'Estás acá' : open ? '✓ Desbloqueada' : seen === game.area + 1 ? 'La próxima' : 'Bloqueada'),
        ways.length > 0 && stack2(dim('Para hacer'), tiles(ways)),
        things.length > 0 && stack2(dim('Materiales'), tiles(things)),
        gear.length > 0 && stack2(dim('Equipo'), card(...gear.map(({ slot, piece }) => row(slot, piece.name, dim(`+${piece.stat} de ${slot === 'espada' ? 'ataque' : 'defensa'}`), piece.level > 1 ? `Desde el nivel ${piece.level}` : undefined)))),
        dungeon && seen >= game.area && stack2(dim('Para pasar'), card(row('dragon', dungeon.name, null, isSolo(seen - 1) ? `Un tablero, a solas. Nivel ${dungeon.level}, ${num(dungeon.attack)} de ataque y ${num(dungeon.defense)} de defensa` : `Nivel ${dungeon.level}, ${num(dungeon.attack)} de ataque y ${num(dungeon.defense)} de defensa`))),
      )
    }
    const AWAY = { cavar: 'Cavando', buscar: 'Buscando', aprender: 'Aprendiendo' } as const
    const petPage = () => {
      const { stray } = game
      const pets = [...game.pets].sort((a, b) => scoreOf(b) - scoreOf(a))
      const full = isFull(game)
      const contestIn = waitOf(game, 'torneo', now)
      const marks = (p: Critter) => SKILL_NAMES.filter(id => p.skills[id]).map(id => `${SKILLS[id].label} ${MARKS[p.skills[id]! - 1]}`)
      const homely = pets.filter(p => !p.back)
      const common = pets.filter(p => !isSpecial(p.kind)) // the ones that take up room
      const trips: [Way, string, string][] = [['cavar', 'moneda', 'Monedas'], ['buscar', 'caja1', 'Cosas'], ['aprender', 'tomo', 'Habilidades']]
      const one = (p: Critter) => {
        const { label, gift, gives } = infoOf(p.kind)
        const open = petOpen === p.id
        const mates = pets.filter(q => canFuse(p, q))
        const kin = [gift, p.best ? 'Perfecta' : p.up && 'Ascendida', ...marks(p)].filter(Boolean).join(', ')
        const state = p.back > now ? dim(`${p.way ? AWAY[p.way] : 'De paseo'}, ${clock(p.back - now)}`) : p.back ? good('Volvió') : null
        return card(
          row(p.kind, `${label} (rango ${p.tier})`, line(state, button(`mascota-${p.id}`, open ? 'Cerrar' : 'Ver', () => { petOpen = open ? 0 : p.id; petLeaving = 0; redraw() })), kin || 'Sin habilidades'),
          open && stack(
            gift && dim(`${gift}: ${gives}`),
            p.best ? dim('Perfecta: a veces vuelve con varias mascotas') : p.up && dim(`Ascendida: ${Math.min(100, Math.round(100 * ASCEND.per * p.tier))}% de volver con otra mascota`),
            ...SKILL_NAMES.filter(id => p.skills[id]).map(id => dim(`${SKILLS[id].label} ${MARKS[p.skills[id]! - 1]}: ${SKILLS[id].about(p.skills[id]!)}`)),
            dim(`Puntaje ${num(scoreOf(p))}. Su paseo dura ${clockText(tripMs(p))}`),
          ),
          open && !p.back && stack2(
            <Text size="footnote" weight="semibold">Mandar sola</Text>,
            grid(3, trips.map(([way, picture, under]) => press(`pasear-${p.id}-${way}`, `Mandar sola: ${TRIPS[way].toLowerCase()}`, () => { petOpen = 0; return goPets($, 'pasear', { way, id: p.id }) }, tile(picture, TRIPS[way], under)))),
          ),
          open && mates.length > 0 && stack2(
            <Text size="footnote" weight="semibold">Fusionar con</Text>,
            grid(2, mates.slice(0, 8).map(q => press(`fusionar-${p.id}-${q.id}`, `Fusionar con ${PETS[q.kind].label.toLowerCase()}`, () => goPets($, 'fusionar', { a: p.id, b: q.id }), tile(q.kind, PETS[q.kind].label, `${Math.round(100 * fuseChance(p.tier, fuseBonus(p, q, game.travels)))}% de subir`)))),
            dim('Si falla, queda una del mismo rango. Las habilidades de nivel bajo se pueden perder.'),
          ),
          open && !p.back && (petLeaving === p.id
            ? line(button(`soltar-${p.id}`, 'Sí, soltarla', () => { petLeaving = petOpen = 0; return trade($, 'soltar', { id: p.id }) }), button('soltar-no', 'No', () => { petLeaving = 0; redraw() }))
            : line(canAscendPet(game, p) && button(`ascender-${p.id}`, 'Ascender', () => goPets($, 'ascenderMascota', { id: p.id })), button(`dejar-${p.id}`, 'Soltar', () => { petLeaving = p.id; redraw() }))),
          open && canAscendPet(game, p) && dim('Al ascender pierde las habilidades, pero a veces vuelve con otra mascota.'),
        )
      }
      return stack2(
        title('Mascotas', `${common.length} de ${roomOf(game)}`),
        stray && callCard(
          row(stray.kind, `Apareció ${PETS[stray.kind].one}`, null, `Rango ${stray.tier}. ${stray.left > 0 ? `Quedan ${stray.left} ${stray.left === 1 ? 'mimo' : 'mimos'}` : 'Ya no quedan mimos'}`),
          meter('Cariño', stray.love, 100, `${stray.love}/100`, '#e0484d'),
          meter('Panza llena', stray.food, 100, `${stray.food}/100`, '#d9a13b'),
          stray.left > 0 && line(button('acariciar', 'Acariciar', () => goPets($, 'mimar', { how: 'acariciar' })), button('alimentar', 'Dar de comer', () => goPets($, 'mimar', { how: 'alimentar' }))),
          full ? dim('No hay lugar: fusioná dos o soltá una.') : line(button('adoptar', `Adoptar (${Math.round(100 * befriendChance(stray))}%)`, () => goPets($, 'adoptar'), true)),
          !full && dim(`${Math.round(100 * skillChance(stray.left))}% de que venga con una habilidad: cuantos menos mimos, mejor.`),
        ),
        !stray && common.length === 0 && card(row('gato', 'Todavía no hay ninguna', null, game.area < 2 ? 'Aparecen al entrenar, desde el área 2' : 'Aparecen al contestar bien cuando entrena')),
        petsHome() && callCard(row('huella', 'Volvieron del paseo', button('recibir', 'Recibir', () => goPets($, 'recibir'), true))),
        homely.length > 0 && card(
          row('huella', homely.length === 1 ? 'Mandar de paseo' : `Mandar a las ${homely.length} de paseo`, null, homely.length === 1 ? 'Casi siempre trae lo que elijas' : 'Con Ver, mandás a cada una a lo suyo'),
          grid(3, trips.map(([way, picture, under]) => press(`pasear-${way}`, TRIPS[way], () => goPets($, 'pasear', { way }), tile(picture, TRIPS[way], under)))),
        ),
        ...common.map(one),
        title('Especiales', `${SPECIALS.filter(kind => pets.some(p => p.kind === kind)).length} de ${SPECIALS.length}`),
        ...pets.filter(p => isSpecial(p.kind)).map(one),
        card(
          row('conejito', 'De las fiestas y otros lados', button('especiales', specialsOpen ? 'Cerrar' : 'Ver', () => { specialsOpen = !specialsOpen; redraw() }), 'Cada una sabe algo que las demás no. No ocupan lugar'),
          ...(specialsOpen ? SPECIALS.map(kind => row(kind, PETS[kind].label, pets.some(p => p.kind === kind) ? good('✓') : null, stack(dim(`${infoOf(kind).gift}: ${infoOf(kind).gives}`), dim(infoOf(kind).from!)))) : []),
        ),
        pets.length > 0 && title('Torneo', 'Cada 12 horas'),
        pets.length > 0 && card(
          row('copa', 'Competir', contestIn > 0 ? dim(`En ${clock(contestIn)}`) : button('torneo', 'Competir', () => goContest($), true), 'Va la de mejor puntaje, contra las de tus amigos'),
          ...(contested ?? []).map((c, i) => row('', `${i + 1}º ${c.mine ? 'Tu mascota' : c.name}`, dim(`Fuerza ${String(c.tier).replace('.', ',')}`))),
        ),
      )
    }
    /** How many of the guild's prizes of this week wait to be claimed. */
    const guildPays = () => {
      const g = crew?.guild
      return g ? goalsMet(g.points, g.members.length) - (game.guild.week === weekOf(now) ? game.guild.met : 0) : 0
    }
    const guildTasks = () => {
      const paid = game.deeds?.week === weekOf(now) ? game.deeds.paid : []
      return (crew?.guild?.tasks ?? []).filter(t => t.n >= t.goal && !paid.includes(t.id) && deedOf(game, t.id, now) > 0).length
    }
    const guildPage = () => {
      const warn = crewError !== '' && <Text color="warning">{crewError}</Text>
      if (!account || !crew) return <Box flexDirection="column" rowGap={1}>{title('Gremio')}{card(row('castillo', 'Hace falta tu cuenta', button('ir-amigos', 'Entrar', () => { bagTab = 'amigos'; redraw() }, true), 'El gremio es con tus amigos'))}</Box>
      const g = crew.guild
      const field = (label: string, onSubmit: (value: string) => unknown) => <Input key="fundar" label={label} placeholder="El nombre" submitLabel="Fundar" onSubmit={async (value: string) => { if (value.trim()) { await onSubmit(value.trim()); redraw() } }} />
      if (!g) return (
        <Box flexDirection="column" rowGap={1}>
          {title('Gremio')}
          {warn}
          {crew.guildAsks.map(a => callCard(row('castillo', a.name, null, 'Te invitaron a este gremio'), line(button(`gremio-si-${a.id}`, 'Aceptar', () => goGuild($, 'aceptar', { guild: a.id }), true), button(`gremio-no-${a.id}`, 'Rechazar', () => goGuild($, 'rechazar', { guild: a.id })))))}
          {card(
            row('castillo', 'Fundar un gremio', dim(`${num(GUILD.cost)} monedas`), `Hasta ${GUILD.most} amigos. Asaltan, suman puntos y cobran juntos cada semana`),
            game.area < GUILD.area ? dim(`Desde el área ${GUILD.area}`) : game.coins < GUILD.cost ? dim(`Faltan ${num(GUILD.cost - game.coins)} monedas`) : field('Nombre: ', name => goGuild($, 'crear', { name })),
          )}
        </Box>
      )
      const size = g.members.length
      const met = goalsMet(g.points, size)
      const goal = GOALS[met] ? goalOf(met, size) : goalOf(GOALS.length - 1, size)
      const pays = guildPays()
      const wait = waitOf(game, 'asalto', now)
      const free = crew.players.filter(p => p.friend && p.id !== crew!.me && !g.members.some(m => m.id === p.id))
      return (
        <Box flexDirection="column" rowGap={1}>
          {title(g.name, `Nivel ${guildLevel(g.total)}`)}
          {warn}
          {pays > 0 && callCard(row('copa', pays === 1 ? 'Un premio listo' : `${pays} premios listos`, button('gremio-cobrar', 'Cobrar', () => goGuild($, 'cobrar'), true), 'Monedas y monedas épicas'))}
          {card(
            row('castillo', 'Asalto', wait > 0 ? dim(`En ${clock(wait)}`) : button('asaltar', 'Asaltar', () => goGuild($, 'asaltar'), true), 'De 8 a 20 puntos; el asaltado pierde algunos'),
            row('escudo', `Sigilo ${g.sigil}%`, wait > 0 ? null : g.sigil >= SIGIL_TOP ? good('Al máximo') : button('reforzar', 'Reforzar', () => goGuild($, 'reforzar')), 'Lo que se salva cuando los asaltan'),
            dim('Asaltar o reforzar, uno de los dos cada 2 horas.'),
            meter(met < GOALS.length ? `Premio ${met + 1} de ${GOALS.length}` : 'Los tres premios', g.points, goal, `${num(g.points)}/${num(goal)}`, '#77c3ab'),
            dim(`La semana termina en ${clock(weekEnds(now) - now)}. Lo que no se cobra antes se pierde.`),
            guildLevel(g.total) > 0 && dim(`Por el nivel del gremio, los duelos pagan ${2 * guildLevel(g.total)}% más.`),
          )}
          {!!g.tasks?.length && title('Tareas de la semana', `${TASK.rings} anillos cada una`)}
          {!!g.tasks?.length && card(...g.tasks.map(t => {
            const it = ERRANDS[t.id]
            const paid = game.deeds?.week === weekOf(now) && game.deeds.paid.includes(t.id)
            const mine = deedOf(game, t.id, now)
            return stack(
              row(it.icon, it.label, paid ? good('✓ Cobrada') : t.n >= t.goal && mine > 0 ? button(`tarea-${t.id}`, 'Cobrar', () => goGuild($, 'tarea', { task: t.id }), true) : null, `Vos: ${num(mine)}`),
              meter('Entre todos', Math.min(t.n, t.goal), t.goal, `${num(t.n)}/${num(t.goal)}`, '#77c3ab'),
            )
          }))}
          {title('Tienda del gremio', `Tenés ${game.rings} ${game.rings === 1 ? 'anillo' : 'anillos'}`)}
          {dim('Los anillos salen de asaltar, reforzar, las tareas y los premios de la semana.')}
          {card(...RING_SHOP.map(it => row(it.icon, it.label, buyRing(game, it.id, now, () => 0) ? button(`anillo-${it.id}`, `${it.price} anillos`, () => goRing($, it.id, it.label)) : dim(`${it.price} anillos`), it.about)))}
          {title('Integrantes', `${size} de ${GUILD.most}`)}
          {card(...g.members.map(m => row(friendFace(m.id, 30), m.nick, <Text weight="semibold">{num(m.points)}</Text>)))}
          {free.length > 0 && size < GUILD.most && title('Invitar')}
          {free.length > 0 && size < GUILD.most && card(...free.map(p => row(friendFace(p.id, 30), p.nick, g.invited.includes(p.id) ? dim('Invitado') : button(`gremio-invitar-${p.id}`, 'Invitar', () => goGuild($, 'invitar', { other: p.id })))))}
          {g.rivals.length > 1 && title('Esta semana')}
          {g.rivals.length > 1 && card(...g.rivals.map((x, i) => row('', `${i + 1}º ${x.name}`, <Text weight={x.mine ? 'semibold' : 'regular'}>{num(x.points)}</Text>)))}
          {leaving
            ? line(button('gremio-irse-si', 'Sí, irme', () => goGuild($, 'irse')), button('gremio-irse-no', 'No', () => { leaving = false; redraw() }))
            : line(button('gremio-irse', 'Irme del gremio', () => { leaving = true; redraw() }))}
        </Box>
      )
    }
    const bankPage = () => {
      if (game.bank === null) return stack2(title('Banco'), card(row('banco', 'Abrir una cuenta', game.epic >= BANK.price ? pay('abrir-banco', BANK.price, () => trade($, 'abrirBanco'), 'epica') : cost(BANK.price, 'epica'), 'Lo que se guarda da más experiencia al pelear, y se puede sacar cuando quieras')))
      const { bank } = game
      const part = (key: string, label: string, n: number) => button(key, label, () => goBank($, n))
      const wanted = (value: string) => Number(value.replace(/[^\d]/g, ''))
      const other = (key: string, submitLabel: string, onSubmit: (value: string) => unknown) => <Input key={key} label="Otra cantidad: " placeholder="Cuántas" submitLabel={submitLabel} onSubmit={async (value: string) => { await onSubmit(value) }} />
      return stack2(
        title('Banco'),
        card(
          row('banco', 'Guardado', <Text weight="semibold">{num(bank)}</Text>, `Suma ${(100 * bankBoost(game)).toFixed(1).replace('.0', '').replace('.', ',')}% de experiencia al pelear`),
          meter(`Para llegar al ${Math.round(100 * bankTop(game))}%`, bank, bankGoal(game.area), `${num(Math.min(bank, bankGoal(game.area)))}/${num(bankGoal(game.area))}`, '#efb154'),
          dim('La meta crece con cada área.'),
        ),
        card(
          row('moneda', 'Guardar', game.coins > 0 ? line(part('guardar-mitad', 'La mitad', Math.ceil(game.coins / 2)), part('guardar-todo', 'Todo', game.coins)) : dim('Sin monedas')),
          game.coins > 0 && other('banco-n', 'Guardar', value => { const n = wanted(value); return n > 0 && n <= game.coins ? goBank($, n) : tell($, n > 0 ? `Tenés ${num(game.coins)} monedas.` : 'Escribí cuántas monedas querés guardar.') }),
        ),
        bank > 0 && card(
          bank > 0 && row('moneda', 'Sacar', line(part('sacar-mitad', 'La mitad', -Math.ceil(bank / 2)), part('sacar-todo', 'Todo', -bank))),
          bank > 0 && other('sacar-n', 'Sacar', value => { const n = wanted(value); return n > 0 && n <= game.bank! ? goBank($, -n) : tell($, n > 0 ? `En el banco hay ${num(game.bank!)}.` : 'Escribí cuántas monedas querés sacar.') }),
        ),
      )
    }
    /** What a brew asks for, one tick each. */
    const brewNeeds = (id: Brew) => {
      const { items = {}, coins = 0, epic = 0, potions: vials = 0, berries = 0, life = 0 }: BrewCost = BREWS[id].cost
      const ask = (n: number, own: number, text: string) => n > 0 && need(own >= n, text, `tenés ${num(own)}`)
      const flasks = flasksFor(id)
      return stack(
        ask(flasks, game.flasks, `${flasks} ${flasks === 1 ? 'frasco' : 'frascos'}`),
        ...(Object.entries(items) as [Item, number][]).map(([item, n]) => ask(n, game.items[item] ?? 0, countOf(item, n, num(n)))),
        ask(coins, game.coins, `${num(coins)} monedas`), ask(epic, game.epic, `${epic} monedas épicas`), ask(vials, game.potions, `${vials} ${vials === 1 ? 'poción' : 'pociones'} de vida`), ask(berries, game.berries, `${berries} ${berries === 1 ? 'baya épica' : 'bayas épicas'}`),
        life > 0 && need(game.life > life, `Le saca ${life} de vida`, `tiene ${num(game.life)}`),
        'voids' in BREWS[id] && need(game.voids > 0, 'Haber entrado al vacío'),
      )
    }
    const potions = () => {
      const using = BREW_NAMES.filter(id => brewOn(game, id, now))
      return stack2(
        title('Alquimia', game.area < ALCHEMY.area ? `Desde el área ${ALCHEMY.area}` : ''),
        card(row('frasco', `Frascos: ${game.flasks}`, null, 'Salen de los premios del día y de la semana, la mano de cartas y la Tienda épica. Al viajar en el tiempo se pierden')),
        using.length > 0 && card(
          title('En uso'),
          ...using.map(id => row(BREWS[id].icon, BREWS[id].label, dim(id === 'pTiempo' ? 'Hasta viajar' : clock(game.brews[id]! - now)), BREWS[id].about)),
          hasRelic(game, 'sarten') && row('sarten', 'Renovar todas', canRenew(game, now) ? button('renovar', 'Renovar', () => trade($, 'renovar')) : dim('Mañana'), 'Vuelven a durar lo del principio'),
        ),
        grid(2, BREW_TIERS.map((label, i) => press(`estante-${i}`, label, () => { brewTier = i; brewOpen = ''; redraw() }, tile(['pOro', 'pPocion', 'pEpica', 'pReal'][i]!, label, '', brewTier === i)))),
        ...BREW_NAMES.filter(id => BREWS[id].tier === brewTier).map(id => {
          const open = brewOpen === id
          const ready = canBrew(game, id)
          return card(
            row(BREWS[id].icon, BREWS[id].label, line(ready && !open && good('✓'), button(`ver-${id}`, open ? 'Cerrar' : 'Ver', () => { brewOpen = open ? '' : id; redraw() })), BREWS[id].about),
            open && id !== 'pTiempo' && dim(`Dura ${String(brewTime(game, id) / 3_600_000).replace('.', ',')} horas`),
            open && brewNeeds(id),
            open && ready && line(button(`preparar-${id}`, brewOn(game, id, now) ? 'Sumar más tiempo' : 'Preparar', () => goBrew($, id), true)),
          )
        }),
      )
    }
    const feats = () => {
      const later: [string, string, string][] = []
      const { waves, horse } = game
      const wavesWait = waitOf(game, 'epica', now)
      if (game.area < ULTRA.area) later.push(['reloj', 'Ultraentrenamiento', `Área ${ULTRA.area}`])
      if (!canTop(game)) later.push(['cima', 'La cima', 'Vencer al Dragón del Tiempo'], ['vacio', 'El vacío', 'Vencer al Dragón del Tiempo'])
      const top = dungeonOf(TOP)!
      const ready = summitNeeds(game)
      const topWait = waitOf(game, 'calabozo', now)
      const left = leftToAscend(game)
      const levels = CAREER_NAMES.reduce((sum, id) => sum + Math.min(CAREER_TOP, careerOf(game, id).level), 0)
      return (
        <Box flexDirection="column" rowGap={1}>
          {title('Misión épica', horse ? `Hasta la oleada ${lastWave(horse.tier, horse.kind)}` : '')}
          {game.area < WAVES_AREA || !horse ? card(row('caballo', 'Oleadas de monstruos', null, `Hace falta ${[game.area < WAVES_AREA && `el área ${WAVES_AREA}`, !horse && 'un caballo'].filter(Boolean).join(' y ')}`)) : card(
            row('caballo', waves ? `Oleada ${waves.n} superada` : 'Oleadas de monstruos', waves || wavesWait ? !waves && dim(`En ${clock(wavesWait)}`) : button('oleada', 'Empezar', () => goWave($), true), waves ? waves.text : 'Cada una es más dura y paga más. No se puede tomar pociones en el medio'),
            waves && lifeMeter('Vida'),
            waves && dim(`Juntó ${num(waves.coins)} monedas y ${num(waves.xp)} de experiencia. Si cae, se lleva la mitad`),
            waves && (busyFighting(now) ? dim('Peleando…') : line(button('oleada', `Ir a la ${waves.n + 1}`, () => goWave($), true), button('retirarse', 'Retirarse', () => goWave($, 'retirarse')))),
            !waves && horse.tier < WAVES.tier && dim(`Con un caballo de rango ${WAVES.tier} llega hasta la ${WAVES.long}.`),
            waveOver !== '' && !waves && <Text size="footnote">{waveOver}</Text>,
          )}
          {game.area >= ULTRA.area && title('Ultraentrenamiento', `Onda: ${num(game.cool)}`)}
          {game.area >= ULTRA.area && card(
            dim(`La onda suma ${(100 * coolBoost(game)).toFixed(1).replace('.0', '').replace('.', ',')}% de monedas al pelear, hasta el 20%. Usa la misma espera que Entrenar.`),
            ...(Object.keys(ULTRA.moves) as UltraMove[]).map(move => row('', ULTRA.moves[move].label, game.quiz ? null : action('entrenar', `ultra-${move}`, 'Probar', () => goUltra($, move)), `Sale ${Math.round(100 * ULTRA.moves[move].chance)}% de las veces: +${ULTRA.moves[move].cool} de onda`)),
            game.quiz && dim('Primero contestá la pregunta de Entrenar, en Jugar.'),
            row('estilo', 'Tienda de estilo', button('ver-estilo', 'Entrar', () => { bagTab = 'estilo'; redraw() }), `Tenés ${num(game.swag?.n ?? 0)} de estilo`),
          )}
          {canTop(game) && title('La cima', game.done.calabozo16 ? `Vencido ${game.done.calabozo16} ${game.done.calabozo16 === 1 ? 'vez' : 'veces'}` : '')}
          {canTop(game) && card(
            row('cima', top.name, Object.values(ready).every(Boolean) && !topWait && !waves && !game.fight && !game.board ? button('cima', 'Pelear', () => goSummit($), true) : topWait ? dim(`En ${clock(topWait)}`) : null, `Una pelea en ${PHASES.length} fases. Deja un salto épico y ${game.done.calabozo16 ? 10 : 50} monedas épicas`),
            stack(
              need(ready.essence, `${SUMMIT.essence} esencias del tiempo`, `tenés ${num(game.abyss.essence)}, las deja el Dragón del Tiempo`),
              need(ready.pets, `${SUMMIT.pets} mascotas`, `tiene ${game.pets.length}`),
              need(ready.horse, `Caballo de rango ${SUMMIT.tier}`, `tiene ${horse?.tier ?? 0}`),
              need(ready.cool, `Más de ${SUMMIT.cool} de onda`, `tiene ${num(game.cool)}`),
            ),
            ready.cool && dim(`Con ${num(game.cool)} de onda, el último golpe entra ${Math.round(100 * lastChance(game.cool))}% de las veces.`),
            summitOver !== '' && <Text size="footnote">{summitOver}</Text>,
          )}
          {canTop(game) && title('La revancha', game.done.revancha ? `Ganada ${game.done.revancha} ${game.done.revancha === 1 ? 'vez' : 'veces'}` : 'Mecha contra mecha')}
          {canTop(game) && (() => {
            const busyNow = !!(waves || game.fight || game.board || game.hand || game.galaxy?.run)
            const has = mechaNeeds(game)
            return card(
              row('mecharival', top.name, !game.mecha || busyNow ? null : topWait ? dim(`En ${clock(topWait)}`) : button('revancha', 'Pelear', () => goRematch($), true), `Seis fases. Deja un salto épico, ${game.done.revancha ? REMATCH_PAY.epic : REMATCH_PAY.first} monedas épicas y una caja ${game.done.revancha ? 'ultra' : 'del vacío'}`),
              row('mecha', game.mecha ? 'Tu mecha' : 'Armar el mecha', !game.mecha && Object.values(has).every(Boolean) ? button('armar-mecha', 'Armar', () => buildIt($), true) : game.mecha ? good('✓ Listo') : null, game.mecha ? '' : 'Es para siempre'),
              !game.mecha && stack(
                need(has.top, 'Vencer en la cima', ''),
                need(has.voids, `Llegar al vacío ${MECHA.voids}`, `llegó al ${game.voids}`),
                need(has.energy, `${num(MECHA.energy)} de energía oscura`, `tenés ${num(game.abyss.energy)}`),
                need(has.items, `${MECHA.items.ultra} troncos ultra y ${MECHA.items.chip} chips`, `tenés ${num(game.items.ultra ?? 0)} y ${num(game.items.chip ?? 0)}`),
              ),
              !busyNow && line(button('practicar-mecha', 'Practicar', () => goRematch($, true))),
              mechaOver !== '' && <Text size="footnote">{mechaOver}</Text>,
            )
          })()}
          {canTop(game) && title('El vacío', `Llegó al ${game.voids} de ${VOIDS}`)}
          {canTop(game) && card(row('vacio', 'Más allá del área 15', button('ver-vacio', 'Entrar', () => { voidSeen = 0; bagTab = 'vacio'; redraw() }, true), 'Se abre entre todos los que juegan, por unos días'))}
          {title('GALAXIA')}
          {card(row('nave', 'Mapa de planetas', game.galaxy ? button('ver-galaxia', 'Entrar', () => { bagTab = 'galaxia'; redraw() }, true) : null, game.galaxy ? `Calabozo ${game.galaxy.level} de ${GALAXY.most}` : game.travels < GALAXY.travels ? `Se abre con ${GALAXY.travels} viajes en el tiempo (lleva ${game.travels})` : `Hace falta la nave: ${Math.round(100 * shipChance(game.travels))}% de chance al criar el caballo`))}
          {title('ETERNIDAD')}
          {card(row('llama', 'Dragones eternos', eternalOf(game) ? button('ver-eternidad', 'Entrar', () => { bagTab = 'eternidad'; redraw() }, true) : null, eternalOf(game) ? `Venció ${eternalOf(game)!.n} de ${ETERNAL.top}` : `Vencer ${ETERNAL_WINS} veces en la cima`))}
          {title('Ascender', game.ascended ? 'Listo' : '')}
          {card(
            row('estrella', game.ascended ? 'Ya ascendió' : 'Las mejores herramientas, siempre', !game.ascended && game.travels > 0 && !left.length ? button('ascender', 'Ascender', () => goAscend($), true) : null, game.ascended ? 'Trabaja en cualquier área como en la 15, y a veces trae el doble' : 'Trabaja en cualquier área como en la 15. Además, 50 monedas épicas'),
            !game.ascended && meter('Todos los oficios al máximo', levels, CAREER_TOP * CAREER_NAMES.length, `${levels}/${CAREER_TOP * CAREER_NAMES.length}`, '#d97757'),
            !game.ascended && need(game.travels > 0, 'Un viaje en el tiempo'),
          )}
          {later.length > 0 && title('Más adelante')}
          {later.length > 0 && card(...later.map(([picture, name, when]) => row(picture, name, null, when)))}
        </Box>
      )
    }
    /** The board of a dungeon of the GALAXY: what falls, who stands where, and what can be done. */
    const spaceBoard = (s: Space, role: 'ataca' | 'defiende', other: number, picked: boolean, go: (step: SpaceStep) => unknown) => {
      const at = (list: readonly (readonly [number, number])[], x: number, y: number) => list.some(p => p[0] === x && p[1] === y)
      const them = role === 'ataca' ? 'defiende' : 'ataca'
      const cell = (x: number, y: number) => {
        const mine = s.life[role] > 0 && at([s.pos[role]], x, y)
        const theirs = !s.solo && s.life[them] > 0 && at([s.pos[them]], x, y)
        const what = x === 2 && y === 0 ? 'dragon' : s.hole === x && y === 0 ? 'vacio' : at(s.rocks, x, y) ? 'meteorito' : at(s.fires, x, y) ? 'fuego' : ''
        if (e.surface === 'terminal') return mine ? 'Yo' : theirs ? 'Él' : ({ dragon: '██', vacio: '()', meteorito: 'OO', fuego: '^^' } as Record<string, string>)[what] ?? '· '
        const { Svg } = $.ui.resolve(e)
        return (
          <Box width={0} flexGrow={1} flexDirection="column" alignItems="center" paddingY="xs" borderStyle="round" borderColor={mine ? tint() : 'promptBorder'} backgroundColor={what === 'fuego' || what === 'meteorito' ? '#e06c5a22' : undefined}>
            {mine ? face(hatOn() ?? '', colorOn(), 34) : theirs ? friendFace(other, 34) : what ? icon(what, 34) : <Svg source={SPACE_DOT} alt="" width={34} height={34} />}
          </Box>
        )
      }
      const rows = Array.from({ length: BOARD }, (_, y) => Array.from({ length: BOARD }, (_, x) => cell(x, y)))
      const can = (step: SpaceStep) => !picked && canStep(s, role, step)
      const way = (step: SpaceStep, label: string, main = false) => can(step) ? button(`paso-${step}`, label, () => go(step), main) : null
      const bar = (r: 'ataca' | 'defiende') => meter(r === role ? 'Tu vida' : `Vida de ${friendOf(other)}`, s.life[r], s.max[r], `${s.life[r]}/${s.max[r]}`, r === role ? '#77c3ab' : '#6a9bcc')
      return stack2(
        meter('Dragón', s.foe, dragonLife(s.level), `${s.foe}/${dragonLife(s.level)}`, '#8c6fc9'),
        bar(role),
        !s.solo && bar(them),
        e.surface === 'terminal' ? stack(...rows.map(r => <Text>{r.join(' ')}</Text>)) : <Box flexDirection="column" rowGap="xs">{rows.map(r => <Box flexDirection="row" columnGap="xs">{r}</Box>)}</Box>,
        s.text !== '' && <Text size="footnote">{s.text}</Text>,
        s.life[role] <= 0 ? dim(`Caíste. Ahora depende de ${friendOf(other)}.`) : picked ? <Text color="warning">{`Listo. Esperando a ${friendOf(other)}.`}</Text> : stack2(
          line(way('atacar', `Atacar: saca ${role === 'ataca' ? 50 : 25}`, true), way('izquierda', 'Izquierda'), way('arriba', 'Arriba'), way('abajo', 'Abajo'), way('derecha', 'Derecha'), way('esperar', 'Esperar')),
          dim(`Te movés y después cae todo un lugar. El fuego saca ${Math.round(fireHit(s.level) * (role === 'ataca' ? 1 : 0.5))}; el meteorito, la mitad de tu vida. Se ataca al lado del dragón.`),
        ),
      )
    }
    const galaxyPage = () => {
      const g = game.galaxy
      if (!g) return stack2(title('GALAXIA'), card(row('nave', 'Hace falta la nave', null, 'A veces la trae la cría del caballo'), need(game.travels >= GALAXY.travels, `${GALAXY.travels} viajes en el tiempo`, `lleva ${game.travels}`), game.travels >= GALAXY.travels && dim(`Con ${game.travels} viajes, ${Math.round(100 * shipChance(game.travels))}% de chance en cada cría.`)))
      const over = spaceOver !== '' && <Text size="footnote">{spaceOver}</Text>
      if (g.run) return stack2(title(`GALAXIA: calabozo ${g.run.level}`, `Ronda ${g.run.round}`), spaceBoard(g.run, 'ataca', 0, false, step => goSpace($, 'pasoGalaxia', { step })), line(button('salir-galaxia', 'Rendirse', () => goSpace($, 'pasoGalaxia', { step: 'salir' }))))
      const here = worldAt(g.at, now)
      const spots = Array.from({ length: GALAXY.size ** 2 }, (_, i): Place => [i % GALAXY.size, Math.floor(i / GALAXY.size)])
      const isAt = (a: Place, b: Place) => a[0] === b[0] && a[1] === b[1]
      const look = (p: Place) => { aim = isAt(p, g.at) ? null : p; redraw() }
      const cell = (p: Place) => {
        const world = worldAt(p, now)
        const { Svg } = $.ui.resolve(e)
        const lit = isAt(p, g.at) || (aim && isAt(p, aim))
        const seen = (
          <Box flexDirection="column" alignItems="center" width="100%" paddingY="xs" backgroundColor={lit ? `${tint()}55` : undefined}>
            {isAt(p, g.at) ? icon('nave', 24) : world ? icon(WORLDS[world].icon, 24) : <Svg source={SPACE_DOT} alt="" width={24} height={24} />}
          </Box>
        )
        return <Box width={0} flexGrow={1} flexDirection="column">{world && !isAt(p, g.at) ? press(`lugar-${p[0]}-${p[1]}`, WORLDS[world].label, () => look(p), seen) : seen}</Box>
      }
      const nearest = spots.filter(p => worldAt(p, now) && !isAt(p, g.at)).sort((a, b) => farFrom(g.at, a) - farFrom(g.at, b)).slice(0, 8)
      const map = e.surface === 'desktop'
        ? card(<Box flexDirection="column">{Array.from({ length: GALAXY.size }, (_, y) => <Box flexDirection="row">{spots.slice(y * GALAXY.size, (y + 1) * GALAXY.size).map(cell)}</Box>)}</Box>)
        : card(line(...nearest.map(p => button(`lugar-${p[0]}-${p[1]}`, `${WORLDS[worldAt(p, now)!].label} (a ${farFrom(g.at, p)})`, () => look(p), !!aim && isAt(p, aim)))))
      const target = aim && worldAt(aim, now) ? aim : null
      const gives = (world: keyof typeof WORLDS) => world === 'sol' ? `Tiene el calabozo ${GALAXY.most}` : `Da de ${WORLDS[world].haul[0]} a ${WORLDS[world].haul[1]} cápsulas`
      const level = soloSpace(game, now)
      const quantum = quantumAt(now)
      const slots = slotsOf(g)
      const ship = g.mods.filter(m => m.fit).length
      const wait = waitOf(game, 'galaxia', now)
      const modWait = waitOf(game, 'modulo', now)
      const sum = fitted(g)
      const friends = crew ? ranking(crew).filter(p => p.id !== crew!.me && p.spaceCan && spaceHere(game, nextSpace([g.level, p.space]), now)) : []
      const busy = crew?.fight?.status === 'espera' || crew?.fight?.status === 'pelea'
      const tab = (id: typeof spaceTab, label: string) => button(`galaxia-ver-${id}`, label, () => { spaceTab = id; spaceOver = ''; redraw() }, spaceTab === id)
      const head = stack2(title('GALAXIA', `Calabozo ${g.level} de ${g.level < GALAXY.most ? GALAXY.most : GALAXY.deep}`), line(tab('mapa', 'Mapa'), tab('modulos', 'Módulos'), tab('recetas', 'Recetas')))
      const madeThere = (world: keyof typeof WORLDS) => WORLDS[world].mods ? `Casi siempre, ${WORLDS[world].mods!.map(m => MODS[m].label.toLowerCase()).join(' o ')}` : 'De cualquier tipo'
      if (spaceTab === 'modulos') {
        const m = g.mods.find(x => x.id === tuning)
        const list = [...g.mods].sort((a, b) => Number(b.fit) - Number(a.fit) || b.n / MODS[b.kind].top - a.n / MODS[a.kind].top)
        const short = (kind: keyof typeof MODS) => { const text = MODS[kind].label.replace(/^Módulo (de )?/, ''); return text.charAt(0).toUpperCase() + text.slice(1) }
        const modRow = (it: Fitting) => row(MODS[it.kind].icon, `${short(it.kind)} (${comma(it.n)}/${MODS[it.kind].top})`, line(
          (it.fit || ship < slots) && button(`modulo-${it.id}`, it.fit ? 'Sacar' : 'Poner', () => goSpace($, 'ponerModulo', { id: it.id }), !it.fit),
          button(`mejorar-${it.id}`, it.id === tuning ? 'Cerrar' : 'Mejorar', () => { tuning = it.id === tuning ? 0 : it.id; spaceOver = ''; redraw() }),
        ), it.extra ? stack(dim(modText(it.kind, it.n)), dim(modText(it.extra.kind, extraOf(it.extra)))) : modText(it.kind, it.n))
        const improve = (how: Polish, label: string, under: string) => {
          const price = polishCost(g, m!, how)
          const spent = how === 'ampliar' || fodder(g, m!, how)
          return row('perla', label, price === null ? null : !spent ? dim('Falta un módulo') : g.pearls >= price ? button(`mejorar-${how}`, pearlText(price), () => goSpace($, 'mejorarModulo', { id: m!.id, how })) : dim(pearlText(price)), spent && spent !== true ? `${under}. Gasta un ${MODS[spent.kind].label.toLowerCase()} de ${comma(spent.n)}` : under)
        }
        return stack2(
          head,
          title('Recolectora'),
          card(...RIG_PARTS.map(part => row(RIG[part].icon, RIG[part].label, <Text weight="semibold">{`${g.rig[part]}/${RIG[part].top}`}</Text>, `${g.rig[part]}${part === 'escudo' ? '' : '%'} ${RIG[part].gives}`))),
          dim('Se mejora en los planetas: cada uno tiene la suya, y cambian todos los días.'),
          title('Módulos', `${ship} de ${slots} puestos, ${pearlText(g.pearls)}`),
          dim(g.mods.length ? `Con la recolectora suman ${Math.round(100 * sum.haul)}% al juntar, ${Math.round(100 * sum.luck)}% de no gastar la visita y ${sum.life} de vida en los calabozos.` : 'Se arman en los planetas, uno cada 2 horas.'),
          !m && over,
          ...(m ? [list.slice(0, list.indexOf(m)), [m], list.slice(list.indexOf(m) + 1)] : [list]).filter(part => part.length).map(part => part[0] !== m ? card(...part.map(modRow)) : callCard(
            modRow(m!),
            over,
            improve('afinar', 'Afinar', m!.n >= MODS[m!.kind].top * 1.1 - 0.05 ? 'Ya está al máximo' : nearTop(m!) ? `Sube hasta ${comma(Math.round(MODS[m!.kind].top * 11) / 10)}` : `Desde ${comma(Math.round(MODS[m!.kind].top * 8) / 10)}, y gasta otro igual`),
            improve('rehacer', m!.extra ? 'Cambiar el segundo dato' : 'Sumar un segundo dato', 'Sale al azar'),
            m!.extra && improve('ampliar', 'Ampliar el segundo dato', m!.extra.up >= WIDE ? 'Ya está al máximo' : `${m!.extra.up} de ${WIDE} veces: con todas, vale el triple`),
            !m!.fit && row('lingote', 'Fundir', button(`romper-${m!.id}`, 'Fundir', () => goSpace($, 'ponerModulo', { id: m!.id, romper: true })), 'Se pierde, y da 1 de oro'),
          )),
        )
      }
      if (spaceTab === 'recetas') return stack2(
        head,
        card(
          row('babaalien', `Baba alienígena (${num(g.goo)})`, null, 'De cazar extraterrestres'),
          row('cacaalien', `Caca alienígena (${num(g.dung)})`, null, 'De los extraterrestres de las aventuras'),
          row('comprimido', `Material comprimido (${num(g.press)})`, (game.items.hiper ?? 0) >= PRESS.hiper! ? button('comprimir', 'Hacer 1', () => goSpace($, 'comprimir')) : null, `Con ${countOf('hiper', 1, '1')}, ${game.items.hiper ? `y tenés ${num(game.items.hiper)}` : 'que no tenés'}`),
          row('perla', `Perlas (${num(g.pearls)})`, null, 'De juntar, de los calabozos y de la caja galáctica'),
          row('cajagalactica', `Caja galáctica (${num(g.boxes)})`, g.boxes > 0 ? button('abrir-galactica', 'Abrir', () => goSpace($, 'cajaGalaxia'), true) : null, 'Trae baba, cápsulas y a veces perlas'),
        ),
        dim('Con la nave en un planeta, uno de cada tres monstruos es extraterrestre.'),
        over,
        title('Recetas', 'Duran para siempre'),
        ...RECIPE_NAMES.map(id => {
          const it = RECIPES[id]
          const have = g.made[id]
          if (have >= it.top) return card(row(it.icon, it.label, good('✓ Completa'), it.gives))
          const { goo = 0, dung = 0, press = 0, items = {} } = it.needs(have)
          return card(
            row(it.icon, it.top > 1 && it.top < 100 ? `${it.label} (${have}/${it.top})` : it.label, canCookSpace(game, id) ? button(`receta-${id}`, 'Hacer', () => goSpace($, 'recetaGalaxia', { id }), true) : null, it.gives),
            stack(
              goo > 0 && need(g.goo >= goo, `${goo} de baba`, `tenés ${num(g.goo)}`), dung > 0 && need(g.dung >= dung, `${dung} de caca`, `tenés ${num(g.dung)}`), press > 0 && need(g.press >= press, press === 1 ? '1 material comprimido' : `${press} materiales comprimidos`, `tenés ${num(g.press)}`),
              ...(Object.entries(items) as [Item, number][]).map(([item, n]) => need((game.items[item] ?? 0) >= n, countOf(item, n, num(n)), `tenés ${num(game.items[item] ?? 0)}`)),
            ),
          )
        }),
      )
      const rig = rigAt(g.at, now)
      const better = rig ? RIG_PARTS.filter(part => rig[part] > g.rig[part]) : []
      const pays = g.swaps + 1 >= GALAXY.swaps
      return stack2(
        head,
        card(
          row('combustible', 'Combustible', <Text weight="semibold">{`${g.fuel}/${GALAXY.fuel}`}</Text>, 'Uno por casillero. Sale al cazar y en las aventuras'),
          row('nave', 'Visitas', <Text weight="semibold">{`${g.points}/${pointsTop(g)}`}</Text>, `El premio diario suma ${GALAXY.daily + Math.floor(g.level / 10)}`),
          row('cuantico', 'Planeta cuántico', quantum.from > now ? dim(`En ${clock(quantum.from - now)}`) : dim(`Se va en ${clock(quantum.to - now)}`), g.level < GALAXY.most ? `Tiene los calabozos del ${GALAXY.most + 1} al ${GALAXY.deep}` : quantum.from > now ? 'Aparece por media hora' : `Está a ${farFrom(g.at, quantum.at)} casilleros`),
        ),
        map,
        target && callCard(row(WORLDS[worldAt(target, now)!].icon, WORLDS[worldAt(target, now)!].label, g.fuel >= farFrom(g.at, target) ? button('volar', `Volar (${farFrom(g.at, target)})`, () => goSpace($, 'volar', { x: target[0], y: target[1] }), true) : dim(`Faltan ${farFrom(g.at, target) - g.fuel} de combustible`), WORLDS[worldAt(target, now)!].perk ? stack(dim(gives(worldAt(target, now)!)), dim(WORLDS[worldAt(target, now)!].perk!)) : gives(worldAt(target, now)!))),
        title(here ? WORLDS[here].label : 'En el espacio', 'Estás acá'),
        here && WORLDS[here].perk && good(WORLDS[here].perk!),
        here ? card(
          here !== 'sol' && row('capsula', 'Juntar', tookToday(g, g.at, now) ? good('✓ Hoy ya está') : g.points > 0 ? button('juntar-galaxia', 'Juntar', () => goSpace($, 'juntarGalaxia'), true) : dim('Sin visitas'), `${gives(here)}. Gasta una visita`),
          isPlanet(here) && row('modulo', 'Armar un módulo', g.mods.length >= GALAXY.bag ? dim('Sin lugar') : modWait > 0 ? dim(`En ${clock(modWait)}`) : button('armar-modulo', 'Armar', () => goSpace($, 'modulo')), madeThere(here)),
          (isPlanet(here) || here === 'sol') && row('dragon', `Calabozo ${level}`, wait > 0 ? dim(`En ${clock(wait)}`) : spaceHere(game, level, now) && !busy ? button('entrar-galaxia', 'Entrar solo', () => goSpace($, 'entrarGalaxia')) : null, here === 'sol' && level < GALAXY.most ? `El Sol solo tiene el ${GALAXY.most}` : isPlanet(here) && level === GALAXY.most ? 'Está en el Sol' : level > GALAXY.most ? here === 'cuantico' ? 'Los cuánticos se juegan solo' : 'Está en el planeta cuántico' : 'Solo, la mitad del premio'),
          spaceReady(game, now) && !busy && friends.map(p => row(friendFace(p.id, 30), p.nick, button(`galaxia-${p.id}`, 'Invitar', async () => { const error = await readCrew($, 'galaxia', { other: p.id }); if (!error) openFriends() }, true), `Calabozo ${nextSpace([g.level, p.space])}, de a dos`)),
          busy && dim('Hay una pelea de a dos abierta, en Amigos.'),
        ) : dim('Elegí un lugar del mapa para volar.'),
        over,
        rig && title('Recolectora de acá', pays ? 'Cambiar gasta una visita' : undefined),
        rig && (better.length ? card(...better.map(part => row(RIG[part].icon, RIG[part].label, pays && g.points < 1 ? dim('Sin visitas') : button(`recolectora-${part}`, 'Cambiar', () => goSpace($, 'recolectora', { part })), `Pasa de ${g.rig[part]} a ${rig[part]}${part === 'escudo' ? '' : '%'} ${RIG[part].gives}`))) : dim('La tuya es igual o mejor en todo.')),
        title('Cápsulas y oro'),
        card(
          row('capsula', `${num(g.capsules)} cápsulas`, g.capsules >= GALAXY.capsules ? button('usar-capsulas', 'Usar 100', () => goSpace($, 'capsulas'), true) : dim(`${num(g.capsules)}/${GALAXY.capsules}`), '100 suman un viaje en el tiempo, sin empezar de nuevo'),
          row('lingote', `${num(g.gold)} de oro`, null),
          ...(Object.keys(GOLD_SHOP) as GoldId[]).map(id => row(GOLD_SHOP[id].icon, GOLD_SHOP[id].label, g.gold >= GOLD_SHOP[id].price && !(id === 'visita' && g.points >= pointsTop(g)) && !(id === 'combustible' && g.fuel >= GALAXY.fuel) ? button(`oro-${id}`, `${GOLD_SHOP[id].price} de oro`, () => goSpace($, 'comprarOro', { id })) : dim(`${GOLD_SHOP[id].price} de oro`))),
        ),
      )
    }
    /** The voids: what there is of it, what each asks for or has against, and the way in. */
    const abyssPage = () => {
      const { energy, essence, jumps, won } = game.abyss
      if (!canTop(game)) return stack2(title('El vacío'), card(row('vacio', 'Todavía cerrado', null, 'Se llega después de vencer al Dragón del Tiempo')))
      const here = depthOf(game.here)
      const openOne = DEEP.findIndex((_, i) => isUnsealed(game, i + 1, now) && canGive(game, i + 1)) + 1
      const k = voidSeen || here || openOne || Math.min(VOIDS, game.voids + 1)
      const { days, contras } = DEEP[k - 1]!
      const isOpen = isUnsealed(game, k, now)
      const boss = dungeonOf(ABYSS + k)!
      const pool = crew?.voids[k] ?? {}
      const wants = Object.entries(needsOf(k, pool.veces ?? 0)) as [Gift, number][]
      const chip = (n: number) => (
        <Box flexDirection="column" alignItems="center" width="100%" paddingY="xs" borderStyle="round" borderColor={n === k ? tint() : 'promptBorder'} backgroundColor={n === k ? 'userMessageBackgroundHover' : undefined}>
          <Text weight="semibold" dimColor={!isUnsealed(game, n, now)}>{String(n)}</Text>
        </Box>
      )
      return stack2(
        title('El vacío', `Llegó al ${game.voids} de ${VOIDS}`),
        grid(3, [tile('esencia', 'Esencias', num(essence)), tile('energia', 'Energía', num(energy)), tile('salto', 'Saltos', num(jumps))]),
        card(
          dim('Las esencias las deja el Dragón del Tiempo; la energía oscura, los monstruos del vacío.'),
          row('salto', 'Un salto épico', game.done.calabozo16 && essence >= JUMP ? button('salto', 'Comprar', () => trade($, 'salto')) : null, game.done.calabozo16 ? `Ganando en la cima, o por ${JUMP} esencias` : 'Ganando en la cima. Después se compran con esencias'),
        ),
        grid(5, DEEP.map((_, i) => press(`vacio-ver-${i + 1}`, i + 1 === k ? `Vacío ${i + 1} (a la vista)` : `Vacío ${i + 1}`, () => { voidSeen = i + 1; redraw() }, chip(i + 1)))),
        title(`Vacío ${k}`, here === k ? 'Estás acá' : isOpen ? 'Abierto' : 'Cerrado'),
        isOpen ? card(
          good(`✓ Abierto para todos: quedan ${clock(game.world[`vacio${k}`]! - now)}`),
          here === k ? row('vacio', 'Salir', button('salir-vacio', 'Salir', () => goDeeper($, AREAS.length)), 'Volver a entrar cuesta otro salto')
            : here > k ? row('vacio', 'Bajar', button('bajar-vacio', 'Bajar', () => goDeeper($, AREAS.length + k)), 'No cuesta nada')
              : here === k - 1 ? row('salto', 'Entrar', jumps > 0 && game.area === AREAS.length ? button('entrar-vacio', 'Entrar', () => goDeeper($, AREAS.length + k), true) : null, game.area < AREAS.length ? `Desde el área ${AREAS.length}` : jumps > 0 ? 'Gasta un salto' : 'Hace falta un salto')
                : dim(`Se entra desde el vacío ${k - 1}.`),
        ) : card(
          row('amigos', 'Se abre entre todos', null, `Juntando esto queda abierto ${days} días para todos los que juegan`),
          ...wants.map(([what, most]) => {
            const had = Math.min(most, pool[what] ?? 0)
            const able = crew && canGive(game, k) ? Math.min(most - had, ownGift(game, what)) : 0
            return stack2(
              meter(GIFTS[what].label, had, most, `${num(had)}/${num(most)}`, '#8c6fc9'),
              had < most && (able > 0 ? line(button(`aportar-${what}`, 'Aportar 1', () => goGive($, k, what, 1)), able > 1 && button(`aportar-${what}-todo`, `Aportar ${num(able)}`, () => goGive($, k, what, able))) : dim(`Tenés ${num(ownGift(game, what))}`)),
              what === 'caja4' && had < most && crew && canGive(game, k) && ownGift(game, 'caja7') > 0 && row('caja7', `Caja del vacío (${num(ownGift(game, 'caja7'))})`, button('aportar-caja7', 'Aportar 1', () => goGive($, k, 'caja7', 1)), `Vale por ${VOID_WORTH} extremas`),
            )
          }),
          !crew ? dim('Hace falta entrar con tu cuenta, en Amigos.') : !canGive(game, k) && dim(`Para aportar hay que haber llegado al vacío ${k - 1}.`),
          crewError !== '' && crew && <Text color="warning" size="footnote">{crewError}</Text>,
        ),
        card(
          <Text size="footnote" weight="semibold">Lo que tiene en contra</Text>,
          stack(...contras.map(text => dim(text)), dim(`El nivel suma fuerza solo hasta ${DEEP[k - 1]!.aura}`)),
        ),
        card(
          row('dragon', boss.name, here === k ? button('ver-dragon-vacio', 'Ver', () => { bagTab = 'jugar'; redraw() }) : null, `${num(boss.hp)} de vida, pega ${num(boss.at)}`),
          won >= k ? good(`✓ Vencido: un viaje en el tiempo de regalo ${bonusEvery(k) === 1 ? 'en cada viaje' : `cada ${bonusEvery(k)}`}`) : dim(`La primera vez que lo venza: un viaje en el tiempo de regalo ${bonusEvery(k) === 1 ? 'en cada viaje' : `cada ${bonusEvery(k)}`}`),
        ),
      )
    }
    const eternalPage = () => {
      const it = eternalOf(game)
      if (!it) return stack2(title('ETERNIDAD'), card(row('llama', 'Todavía cerrada', null, 'Se llega venciendo dos veces al dragón de la cima'), need(false, `Vencer en la cima ${ETERNAL_WINS} veces`, `lleva ${game.done.calabozo16 ?? 0}`)))
      const isOpen = it.until > now
      const { hp, hit } = beast(it.n)
      const price = openCost(it)
      const wait = waitOf(game, 'eterno', now)
      const foe = it.fight
      const piece = (slot: 'espada' | 'armadura') => {
        const step = it[slot]
        const { tier, level } = tierOfStep(step)
        const { up, down } = forgeOdds(step)
        const able = !foe && canForge(step) && it.flames >= forgeCost(step)
        return card(
          row(slot, `${slot === 'espada' ? 'Espada eterna' : 'Armadura eterna'}, rango ${tier}`, null, slot === 'espada' ? `Pega ${num(eternalHit(it))}` : `Aguanta ${num(eternalLife(it))}`),
          meter(`Nivel ${level}`, level, ETERNAL.levels, `${level}/${ETERNAL.levels}`, '#8c6fc9'),
          canForge(step) ? dim(`Cada intento cuesta ${tier} ${tier === 1 ? 'llama' : 'llamas'}: sube ${Math.round(100 * up)}% de las veces${down ? ` y baja ${Math.round(100 * down)}%` : ''}`) : good('Al máximo'),
          able && line(button(`forjar-${slot}`, 'Mejorar', () => goEternal($, 'forjar', { slot, n: 1 }), true), it.flames >= 2 * tier && button(`forjar10-${slot}`, 'Hasta 10 veces', () => goEternal($, 'forjar', { slot, n: 10 }))),
        )
      }
      return stack2(
        title('ETERNIDAD', `${it.n} de ${ETERNAL.top} dragones`),
        card(
          row('llama', 'Llamas eternas', <Text weight="semibold">{num(it.flames)}</Text>, `Las sueltan los monstruos al cazar y en las aventuras${isOpen ? '. Ahora, el doble' : ''}`),
          isOpen ? good(`✓ Abierta: quedan ${clock(it.until - now)}`) : row('vacio', 'Abrirla 3 días', it.flames >= price ? button('abrir-eterno', 'Abrir', () => goEternal($, 'abrirEterno'), true) : null, `Cuesta ${price} llamas. Abierta, se pelea y caen más llamas`),
        ),
        (isOpen || foe) && it.n < ETERNAL.top && title(`Dragón eterno ${it.n + 1}`, foe ? '' : 'Cada 2 horas'),
        foe ? card(
          meter('Dragón', foe.hp, hp, `${num(foe.hp)}/${num(hp)}`, '#8c6fc9'),
          meter(nameOf(), foe.life, eternalLife(it), `${num(foe.life)}/${num(eternalLife(it))}`, foe.life < eternalLife(it) * 0.3 ? '#e06c5a' : '#77c3ab'),
          foe.text !== '' && dim(foe.text),
          ...(Object.keys(BLOWS) as Blow[]).map((move, i) => row('', BLOWS[move].label, button(`eterno-${move}`, 'Usar', () => goEternal($, 'golpeEterno', { move }), i === 0), `${oddsText(BLOWS[move].chance)}, saca ${num(Math.round(eternalHit(it) * BLOWS[move].times))}`)),
        ) : isOpen && it.n < ETERNAL.top && card(
          row('dragon', `${num(hp)} de vida, pega ${num(hit)}`, wait > 0 ? dim(`En ${clock(wait)}`) : button('pelear-eterno', 'Pelear', () => goEternal($, 'pelearEterno'), true), `Cada uno es más fuerte. Cada ${MILESTONE.each}, ${MILESTONE.epic} monedas épicas`),
        ),
        !foe && eternalOver !== '' && <Text size="footnote">{eternalOver}</Text>,
        it.n >= ETERNAL.top && good('✓ Venció a todos los dragones eternos'),
        title('Equipo eterno', `Conjunto de rango ${setTier(it)}`),
        dim(`Solo sirve acá. El conjunto suma ${Math.round(100 * eternalBoost({ eternal: it }))}% de monedas y experiencia en todas las peleas; manda la pieza de menor rango.`),
        piece('espada'),
        piece('armadura'),
        forged !== '' && <Text size="footnote">{forged}</Text>,
      )
    }
    const sentence = (text: string) => `${text[0]!.toUpperCase()}${text.slice(1)}`
    const careers = () => (
      <Box flexDirection="column" rowGap={1}>
        {title('Oficios')}
        {CAREER_NAMES.map(id => {
          const { label, icon: picture, how, gives } = CAREERS[id]
          const { level, into, need } = careerOf(game, id)
          const mark = nextMark(level)
          const percent = (100 * perkOf(game, id)).toFixed(1).replace('.0', '').replace('.', ',')
          return card(
            row(picture, label, id === careerOfWeek(now) ? good('+10% esta semana') : null, how),
            meter(`Nivel ${level}`, level === CAREER_MOST ? 1 : into, level === CAREER_MOST ? 1 : need, level === CAREER_MOST ? 'Completo' : `${num(into)}/${num(need)} XP`, '#d97757'),
            dim(level ? `${percent}% ${gives}` : `Por nivel, ${String(CAREERS[id].per).replace('.', ',')}% ${gives}`),
            mark && dim(`Nivel ${mark[0]}: +${mark[1]} monedas épicas`),
            pastTop(game, id) > 0 ? good(sentence(PAST[id].text(pastValue(game, id)))) : level >= 50 && dim(`Pasado el ${CAREER_TOP}: ${PAST[id].text(PAST[id].value(1))}, y sube con cada nivel`),
          )
        })}
      </Box>
    )
    const cups = () => {
      const waiting = cupsReady(game)
      const mine = Object.keys(CUPS).filter(id => ownsTitle(game, id))
      return (
        <Box flexDirection="column" rowGap={1}>
          {title('Logros', `${cupsWon(game)} de ${CUPS_ALL}`)}
          {waiting > 0 && callCard(row('medalla', waiting === 1 ? 'Un logro listo' : `${waiting} logros listos`, button('cobrar-logros', 'Cobrar', () => goCups($), true), 'Pagan monedas épicas'))}
          {title('Título', titleText(game.title) || 'Ninguno')}
          {card(mine.length
            ? line(...mine.map(id => button(`titulo-${id}`, CUPS[id]!.title, () => trade($, 'titulo', { id: game.title === id ? '' : id }), game.title === id)))
            : dim('Cada logro completo deja un título, que tus amigos ven en tu ficha.'))}
          {line(...CUP_KINDS.map(kind => { const n = Object.keys(CUPS).filter(id => CUPS[id]!.kind === kind && stepsDone(game, id) > (game.won[id] ?? 0)).length; return button(`logros-${kind.toLowerCase()}`, n ? `${kind} (${n})` : kind, () => { cupKind = kind; redraw() }, cupKind === kind) }))}
          {CUP_KINDS.filter(kind => kind === cupKind).map(kind => (
            <Box flexDirection="column" rowGap="sm">
              {card(...Object.keys(CUPS).filter(id => CUPS[id]!.kind === kind).map(id => {
                const { label, icon: picture, steps, title: name } = CUPS[id]!
                const to = stepsDone(game, id)
                const goal = steps[to]
                return row(picture, label, goal === undefined ? good('Completo') : <Text weight="semibold">{`${num(cupAt(game, id))}/${num(goal)}`}</Text>, goal === undefined ? `Título: ${name}` : `Escalón ${to + 1} de ${steps.length}: +${CUP_PAY[to]} ${CUP_PAY[to] === 1 ? 'épica' : 'épicas'}`)
              }))}
            </Box>
          ))}
        </Box>
      )
    }
    const casino = () => {
      const sizes = betSizes(game.area)
      const bet = sizes.includes(betSize) ? betSize : sizes[0]!
      const wait = waitOf(game, 'apuesta', now)
      const poor = game.coins < bet
      const closed = wait > 0 ? `En ${clock(wait)}` : poor ? 'No alcanza' : ''
      const tone = () => (betLast!.gain > 0 ? 'success' : betLast!.gain < 0 ? 'error' : 'warning')
      const verdict = () => `${betLast!.text}. ${betLast!.gain > 0 ? `Ganó ${num(betLast!.gain)}` : betLast!.gain < 0 ? `Perdió ${num(-betLast!.gain)}` : 'Recupera la apuesta'}.`
      const outcome = (kind: string) => betLast?.kind === kind && <Text color={tone()}>{verdict()}</Text>
      const wheel = () => {
        const { Client } = $.ui.resolve(e) as { Client: any }
        const mine = betLast?.kind === 'suerte' ? betLast : null
        return <Client key="ruleta" module="./wheel.tsx" width="100%" height={5} props={{ at: mine?.at ?? 0, spot: mine?.spot ?? 0, text: mine ? verdict() : '', tone: mine ? tone() : '', colors: WHEEL.map(w => w.color) }} />
      }
      const giant = () => {
        if (!account || !crew?.giant) return null
        const sides = giantSides(crew.giant, bet)
        const rolled = betLast?.kind === 'gigante' ? betLast : null
        const { Client } = $.ui.resolve(e) as { Client: any }
        return stack2(
          title('Dado gigante', `Pozo de ${num(crew.giant)}`),
          card(
            row('dado', `Un dado de ${num(sides)} caras`, null, `Del 1 al ${GIANT.wins} se lleva el pozo de todos. Si no, la mitad de la apuesta se suma. Con más apuesta, menos caras`),
            game.area < GIANT.area ? dim(`Desde el área ${GIANT.area}`) : closed || hand ? shut() : line(button('gigante', `Tirar por ${num(bet)}`, () => goGiant($, bet), true)),
            crewError !== '' && !rolled && <Text color="warning">{crewError}</Text>,
            e.surface === 'desktop' ? game.area >= GIANT.area && <Client key="gigante-rueda" module="./roll.tsx" width="100%" height={2} props={{ at: rolled?.at ?? 0, face: rolled?.spot ?? sides, sides: rolled?.sides ?? sides, text: rolled ? verdict() : '', tone: rolled ? tone() : '' }} /> : outcome('gigante'),
          ),
        )
      }
      const shut = () => <Box height={e.surface === 'desktop' ? 1.6 : 1} alignItems="center">{dim(closed || 'Primero terminá la mano')}</Box>
      const cards = (name: string, list: readonly number[]) => row('', name, <Text weight="semibold">{`${list.map(cardText).join('  ')}  (${handOf(list)})`}</Text>)
      const hand = game.table
      const last = betLast?.kind === 'veintiuno' ? betLast.table : undefined
      return (
        <Box flexDirection="column" rowGap={1}>
          {lotteryCard()}
          {title('Apuesta', `Tenés ${num(game.coins)} monedas`)}
          {card(line(...sizes.map(n => button(`apuesta-${n}`, num(n), () => { betSize = n; redraw() }, n === bet))))}
          {title('Veintiuno', 'Gana lo apostado')}
          {card(
            hand ? cards('Tu mano', hand.mine) : last ? cards('Tu mano', last.mine) : null,
            hand ? cards('La casa', hand.house) : last ? cards('La casa', last.house) : null,
            hand ? line(button('carta', 'Otra carta', () => goBet($, 'veintiuno', { stand: false }), true), button('plantarse', 'Plantarse', () => goBet($, 'veintiuno', { stand: true })))
              : row('mision', 'Nueva mano', closed ? dim(closed) : button('veintiuno', 'Repartir', () => goBet($, 'veintiuno', { bet })), 'Acercarse a 21 sin pasarse'),
            outcome('veintiuno'),
          )}
          {title('Rápidas')}
          {(Object.keys(BETS) as Bet[]).map(kind => {
            const { label, icon: picture, about, pick } = BETS[kind]
            return card(
              row(picture, label, null, about),
              closed || hand ? shut() : line(...pick.map((name, choice) => button(`${kind}-${choice}`, name, () => goBet($, kind, { bet, choice })))),
              kind === 'suerte' && e.surface === 'desktop' ? wheel() : outcome(kind),
            )
          })}
          {giant()}
        </Box>
      )
    }
    /** Christmas: what to do is on top, what for right under it. */
    const x = xmasOf(game, now)
    const daysText = () => daysLeft(now) === 1 ? 'Termina hoy' : `Quedan ${daysLeft(now)} días`
    const treeSvg = (size: number) => {
      if (e.surface === 'terminal') return null
      const { Svg } = $.ui.resolve(e)
      return <Svg source={treeArt(x!)} alt={`Árbol de Navidad, ${treeOf(x!)}%`} width={Math.round((size * 20) / 21)} height={size} />
    }
    /** Opens the way in from Jugar, and says if there is something to claim. */
    const oddCard = () => {
      if (oddOver) return card(
        <Box flexDirection="row" justifyContent="space-between" alignItems="center"><Text weight="semibold">{oddOver.label}</Text>{closer('cerrar-rareza', () => { oddOver = null; redraw() })}</Box>,
        <Text color={oddOver.won ? 'success' : undefined}>{oddOver.text}</Text>,
        oddOver.bits.length > 0 && dim(oddOver.bits.map(b => b[0]).join(', ')),
      )
      if (!game.odd || game.odd.until <= now) return null
      const { label, icon: picture, text, choices } = ODDITIES[game.odd.kind]
      return callCard(row(picture, label, dim(`Se va en ${clock(game.odd.until - now)}`), text), line(...choices.map((c, i) => button(`rareza-${i}`, c.label, () => goOdd($, i)))))
    }
    const worldOn = () => (Object.keys(WORLD) as Boon[]).filter(kind => (game.world[kind] ?? 0) > now)
    const boons = () => stack2(
      title('Mejoras para todos'),
      dim('Las paga uno y las aprovechan todos los que juegan. Duran 2 horas, y se pueden alargar.'),
      crewError !== '' && <Text color="warning">{crewError}</Text>,
      card(...(Object.keys(WORLD) as Boon[]).map(kind => {
        const { label, icon: picture, about } = WORLD[kind]
        const left = (game.world[kind] ?? 0) - now
        return row(picture, label, crew && game.epic >= BOON.price && left <= BOON.most - BOON.ms ? pay(`mejora-${kind}`, BOON.price, () => readCrew($, 'mejorar', { kind }), 'epica') : cost(BOON.price, 'epica'), left > 0 ? `${about}. Quedan ${clock(left)}` : about)
      })),
      !crew && dim('Hace falta entrar con tu cuenta, en Amigos.'),
      title('Gratis para todos'),
      card(
        row('calendario', `Monstruo del día: ${foeOfDay(game.here, now).name}`, null, 'Al cazarlo da 25% más de monedas y experiencia. Cambia cada día y en cada área'),
        row(CAREERS[careerOfWeek(now)].icon, `Oficio de la semana: ${CAREERS[careerOfWeek(now)].label}`, null, 'Aprende 10% más rápido, hasta el lunes'),
      ),
    )
    /** What a player who had been away finds, one present a day. */
    const comebackCard = () => {
      if (!game.comeback || game.comeback.until <= now) return null
      const it = comebackGift(game, now)
      return callCard(row('regalo', '¡Qué bueno que volviste!', it ? button('bienvenida', 'Abrir', () => goWelcome($), true) : good('✓ Hoy ya está'), `${it ? `Hoy: ${it.label}. ` : ''}Quedan ${clock(game.comeback.until - now)}`), row('monedita', `${num(game.comeback.coins)} moneditas`, button('ver-vuelta', 'Tienda', () => { bagTab = 'vuelta'; redraw() }), cashBack(game, now) ? 'La misión está lista' : 'Se juntan peleando y trabajando'))
    }
    const comebackPage = () => {
      const back = game.comeback
      if (!back || back.until <= now) return stack2(title('Semana de bienvenida'), dim('Ya terminó.'))
      const { items, epic, rings, coins } = BACK_QUEST.prize
      const step = (label: string, n: number, goal: number) => need(n >= goal, label, `${num(Math.min(n, goal))} de ${goal}`)
      return stack2(
        title('Semana de bienvenida', `Quedan ${clock(back.until - now)}`),
        dim('Esperas más cortas, el doble de hallazgos y dragones sin llave.'),
        comebackGift(game, now) && callCard(row('regalo', comebackGift(game, now)!.label, button('bienvenida', 'Abrir', () => goWelcome($), true), 'El premio de hoy')),
        title('Misión'),
        card(
          row('mision', back.paid ? '¡Cumplida!' : 'De vuelta al juego', cashBack(game, now) ? button('mision-vuelta', 'Cobrar', () => celebrate($, trade($, 'misionVuelta'), () => '¡qué bueno volver!'), true) : null, `${listItems(items)}, ${epic} épicas, ${rings} anillos y ${coins} moneditas`),
          !back.paid && stack(step('Juntar moneditas', back.all, BACK_QUEST.coins), step('Comprar en la tienda', buysOf(back), BACK_QUEST.buys), step('Abrir premios del día', back.got, BACK_QUEST.gifts)),
        ),
        title('Tienda', `Tenés ${num(back.coins)} moneditas`),
        card(...BACK_SHOP.map(it => {
          const left = it.most - (back.bought[it.id] ?? 0)
          return row(it.icon, it.id === 'monedas' ? `${num(smolWorth(game.area))} monedas` : it.label, left <= 0 ? dim('Agotado') : buySmol(game, it.id, now, () => 0) ? pay(`vuelta-${it.id}`, it.price, () => goSmol($, it.id), 'monedita') : cost(it.price, 'monedita'), [it.about, Number.isFinite(left) && left > 0 && `${left === 1 ? 'Queda' : 'Quedan'} ${left}`].filter(Boolean).join('. '))
        })),
      )
    }
    const coolPage = () => {
      const n = game.swag?.n ?? 0
      const month = monthOf(now) + 1
      return stack2(
        title('Tienda de estilo', `Tenés ${num(n)}`),
        dim(`El 1 de ${MONTHS[month % 12]} suma ${num(game.cool)} de estilo, uno por cada punto de onda.`),
        card(...COOL_SHOP.map(it => row(it.icon, it.label, buyCool(game, it.id, now, () => 0) ? button(`estilo-${it.id}`, `${num(it.price)} de estilo`, () => goCool($, it.id, it.label)) : dim(n >= it.price ? 'Ahora no hace falta' : `${num(it.price)} de estilo`), it.about))),
      )
    }
    /** The wishes: from the daily prize on some days of the year, asked for on any. */
    const wishCards = () => !game.wishes && !wishing(now) ? null : stack2(
      title('Deseos', `Tenés ${num(game.wishes)}`),
      dim(`${wishing(now) ? `Estos días, el premio diario trae ${WISH.daily}. ` : ''}Cada deseo es un intento, y podés repetir el mismo. Si no se cumple, ganás ${WISH.potions} pociones.`),
      card(...WISHES.map(w => row(w.icon, w.label, game.wishes ? button(`deseo-${w.id}`, 'Pedir', () => goWish($, w.id)) : null, `${String(Math.round(1000 * w.chance) / 10).replace('.', ',')}% de chance`))),
    )
    const party = partyNow(now)
    const relicRow = () => { const id = party && feastRelic(party.id); return id && card(row(id, RELICS[id].label, hasRelic(game, id) ? good('Armado') : <Text weight="semibold">{`${partsOf(game, id)}/${RELICS[id].parts.length}`}</Text>, `${RELICS[id].gives}. ${summer ? 'Las piezas salen al pasar las tres olas y con los tragos de colores' : `Las piezas: ${RELICS[id].parts.map(p => p[0]!.toLowerCase() + p.slice(1)).join(', ')}`}`)) }
    const feastShop = () => {
      const feast = feastOf(game, party!)
      const many = party!.token[1]
      return stack2(title('Cambiar'), card(...FEAST_SHOP.filter(it => !((summer || isFair(party!.id)) && it.pet)).map(it => row(it.badge ? party!.icon : it.pet ? party!.pet : it.icon, it.pet ? PETS[party!.pet].label : it.label, (it.badge && game.parties.includes(party!.id)) || (feast.got[it.id] ?? 0) >= it.most ? good('✓ Listo') : buyFeast(game, it.id, now) ? button(`fiesta-${it.id}`, `${feastPrice(game, it.price, now)} ${many}`, () => goFeast($, it.id, it.pet ? PETS[party!.pet].label : it.label)) : dim(`${feastPrice(game, it.price, now)} ${many}`), it.pet ? `${infoOf(party!.pet).gift}: ${infoOf(party!.pet).gives}` : it.most > 1 ? `${feast.got[it.id] ?? 0} de ${it.most}` : 'Una sola vez'))))
    }
    const summer = summerOf(game, now)
    /** Drinks in use, and how long each has left. */
    const sipping = (): [string, number][] => [...SIP_NAMES.map(id => [SIPS[id].label, (game.brews[sipKey(id)] ?? 0) - now] as [string, number]), ['Fiesta de playa', (game.brews['sol-playa'] ?? 0) - now] as [string, number]].filter(([, left]) => left > 0)
    const teamCard = () => {
      const due = teamDue(game.summer, now)
      if (!due || !crew) return null
      const won = crew.topTeam === due.team
      return callCard(row(`trago${due.team}`, won ? '¡Ganó tu equipo!' : 'Torneo de colores', button('cobrar-colores', 'Cobrar', () => goBeach($, 'colores', {}, won ? 'Ganó el torneo de colores' : 'Torneo de colores', `trago${due.team}`, out => [[`+${out.megas} MEGA`, 'cosa'], [`+${out.epic} épicas`, 'cosa']]), true), `El de la semana pasada, con el equipo ${due.team}`))
    }
    const summerPage = () => {
      const { s, cocos } = summer!
      const mine = teamOf(s, now)
      const c = sunsOf(s, now)
      const ready = sunsReady(s, now)
      const price = (n: number) => inCocos(game, n, now)
      const tasks = (span: 'd' | 'w') => Object.entries(SUNS).filter(([, it]) => it.span === span).map(([id, it]) => row('mision', it.text,
        c.paid.includes(id) ? good('✓ Cobrada') : <Text weight="semibold">{`${sunAt(c, id)}/${it.n}`}</Text>, `${it.cocos * (mine === 'amarillo' ? 2 : 1)} cocos${it.megas ? ' y una palmera MEGA' : ''}`))
      const friends = !!crew?.players.some(p => p.friend && p.id !== crew!.me)
      return stack2(
        title('El verano', `Termina en ${clock(party!.ends - now)}`),
        card(
          row('coco', `Cocos (${num(cocos)})`, null, 'Salen jugando, y más surfeando'),
          row('palmera', `Palmeras (${num(s.palmas)})`, null, 'Talando y pescando'),
          row('palmeramega', `Palmeras MEGA (${num(s.megas)})`, s.megas >= MEGA_BOX.megas ? button('caja-verano', 'Cambiar', () => goBeach($, 'cajaVerano', {}, 'Cambió palmeras MEGA', 'caja4', () => itemBits({ caja4: 1 }))) : null, `Por pasar las tres olas. ${MEGA_BOX.megas} se cambian por una caja extrema`),
        ),
        title('Surf', 'Tres olas, cada 3 horas'),
        s.surf ? callCard(
          row('ola', `Ola ${s.surf.round + 1} de ${SURF.rounds}`, null, 'Lo más arriesgado paga más'),
          ...s.surf.ways.map(id => { const pay = wavePay(id, s.surf!.round, game.area); return row('', STUNTS[id].label, button(`ola-${id}`, `${Math.round(100 * trickChance(s, id))}%`, () => goSurf($, id)), `${pay.cocos * (mine === 'verde' ? 2 : 1)} cocos y ${num(pay.coins)} monedas`) }),
        ) : card(row('ola', 'Salir a surfear', action('surf', 'surfear', 'Surfear', () => goSurf($, null), true), 'Si se cae, conserva lo de las olas que pasó')),
        seaSaid !== '' && dim(seaSaid),
        ready.length > 0 && callCard(row('mision', ready.length === 1 ? 'Una tarea lista' : `${ready.length} tareas listas`, button('cobrar-verano', 'Cobrar', () => goBeach($, 'tareasVerano', {}, 'Tareas del verano', 'mision', out => [[`+${out.cocos} cocos`, 'xp'], out.megas > 0 && [`+${out.megas} MEGA`, 'cosa']]), true))),
        title('Tareas de hoy'),
        card(...tasks('d')),
        title('Tareas de la semana'),
        card(...tasks('w')),
        title('Tragos', sipping().length ? '' : 'Tomar otro igual suma tiempo'),
        sipping().length > 0 && dim(sipping().map(([label, left]) => `${label}: ${clock(left)}`).join('. ')),
        card(...SIP_NAMES.map(id => {
          const it = SIPS[id] as { label: string; icon: string; about: string; cocos: number; epic?: number; items?: Record<string, number> }
          const more = [...Object.entries(it.items ?? {}).map(([item, n]) => countOf(item as Item, n)), it.epic && `${it.epic} épica`].filter(Boolean).join(' y ')
          const text = `${price(it.cocos)} ${price(it.cocos) === 1 ? 'coco' : 'cocos'}`
          return row(it.icon, it.label, canSip(game, id, now) ? button(`trago-${id}`, text, () => goBeach($, 'trago', { id }, it.label, it.icon)) : dim(text), `${it.about}${more ? `. Lleva ${more}` : ''}`)
        })),
        title('Torneo de colores', mine ? `Equipo ${mine}` : 'Cada semana'),
        teamCard(),
        card(
          dim(mine ? `Gana el equipo que menos se cae surfeando. Esta semana ${PERKS[mine as Color]}.` : 'El primer trago de color de la semana elige tu equipo. Gana el que menos se cae surfeando.'),
          ...(crew ? COLORS.map(id => { const t = crew!.tides[id]; const all = (t?.olas ?? 0) + (t?.caidas ?? 0); return row(`trago${id}`, `Equipo ${id}`, all ? <Text weight="semibold">{`${Math.round((100 * t!.olas) / all)}% de olas`}</Text> : dim('Sin olas'), `${PERKS[id][0]!.toUpperCase()}${PERKS[id].slice(1)}`) }) : [dim('Se juega con cuenta, entre todos los amigos.')]),
          dim(`El que gana se lleva ${TEAM_PRIZE.won.megas} palmeras MEGA, ${TEAM_PRIZE.won.epic} épicas y una insignia.`),
        ),
        title('Tablas', 'Ayudan a no caerse'),
        card(...Object.entries(SURFBOARDS).map(([id, it]) => row(it.icon, it.label, s.tables.includes(id) ? good('✓ Tuya') : s.palmas >= it.palmas && s.megas >= it.megas ? button(`tabla-${id}`, 'Fabricar', () => goBeach($, 'tabla', { id }, it.label, it.icon)) : null,
          `+${Math.round(100 * it.plus)}% ${it.trick ? `en «${STUNTS[it.trick].label}»` : 'en todas las olas'}${s.tables.includes(id) ? '' : `. ${it.palmas} palmeras${it.megas ? ` y ${it.megas} MEGA` : ''}`}`))),
        title('La tortuga', s.turtle ? 'Ya es tuya' : 'Por completar todo'),
        card(
          row('tortuga', PETS.tortuga.label, s.turtle ? good('✓ Listo') : turtleReady(s) ? button('tortuga', 'Adoptar', () => goBeach($, 'tortuga', {}, 'Adoptó una tortuga', 'tortuga'), true) : null, `${infoOf('tortuga').gift}: ${infoOf('tortuga').gives}`),
          ...(s.turtle ? [] : GOAL_NAMES.map(id => { const { n, text } = TURTLE[id]; return row('', text, s.made[id] >= n ? good('✓ Listo') : <Text weight="semibold">{`${num(s.made[id])}/${n}`}</Text>) })),
        ),
        account && title('Fiesta de playa', 'Con amigos'),
        account && card(row('sombrilla', 'Armar una fiesta', friends && cocos >= price(BEACH.cocos) && s.palmas >= BEACH.palmas ? button('fiesta-playa', 'Armar', () => goBeach($, 'provocar', { kind: 'playa' }, 'Armó una fiesta de playa', 'sombrilla')) : dim(`${price(BEACH.cocos)} cocos y ${BEACH.palmas} palmeras`), `10% más de todo para los que vayan: ${BEACH.hours[0]} horas solo, ${BEACH.hours.at(-1)} si son cuatro`)),
        relicRow(),
        feastShop(),
        wishCards(),
      )
    }
    const fair = fairOf(game, now)
    /** Valentine's, Easter and Halloween: each with its own game first, then what the three share. */
    const fairPage = () => {
      const { f, tokens } = fair!
      const many = party!.token[1]
      const has = (what: string) => f.n[what] ?? 0
      const said = (...acts: string[]) => fairSaid.text !== '' && acts.includes(fairSaid.at) ? <Text>{fairSaid.text}</Text> : null
      const pays = (n: number): Bit | false => n > 0 && [`+${num(n)} ${party!.token[n === 1 ? 0 : 1]}`, 'xp']
      const part = (at: string, n: number) => <Text weight="semibold">{`${at}/${n}`}</Text>
      const mates = crew ? ranking(crew).filter(p => p.id !== crew!.me) : []
      const c = tasksOf(f, now)
      const ready = tasksReady(f, now)
      const tasks = (span: 'd' | 'w') => Object.entries(CHORES_OF[f.id]).filter(([, t]) => t.span === span).map(([id, t]) => row('mision', t.text, c.paid.includes(id) ? good('✓ Cobrada') : part(num(taskAt(c, t)), t.n), `${t.pay} ${many}`))
      const up = UPS[f.id]
      const left = (id: UpId) => (game.brews[upKey(id)] ?? 0) - now

      const love = () => stack2(
        title('Compartir amor', 'Pide una poción'),
        said('compartirAmor', 'fichaAmor'),
        card(
          ...mates.map(p => row(friendFace(p.id, 30), p.nick, game.potions ? action('compartir', `amor-${p.id}`, 'Compartir', () => goFair($, 'compartirAmor', { other: p.id }, 'corazon', out => ({ text: `Compartió amor con ${p.nick}`, bits: [pays(out.hearts)], note: `+${out.hearts} corazones, y ${LOVE.other} para ${p.nick}.` })), true) : dim('Falta una poción'), p.wed === 'si' ? `${LOVE.spouse} corazones, por ser tu pareja` : `${LOVE.friend} corazones`)),
          row('corazon', 'Mimarse un rato', game.potions ? action('compartir', 'amor-solo', 'Compartir', () => goFair($, 'compartirAmor', {}, 'corazon', out => ({ text: 'Se mimó un rato', bits: [pays(out.hearts)], note: `+${out.hearts} corazones.` }))) : dim('Falta una poción'), `${LOVE.alone} corazones, sin compañía`),
        ),
        has('ficha') > 0 && callCard(row('fichaamor', 'Ficha de amor', null, 'Se abre con un amigo: 15 épicas, 80 galletitas, 3 cajas extremas, y deja listos la arena, el calabozo y el caballo'),
          mates.length ? line(...mates.slice(0, 6).map(p => button(`ficha-${p.id}`, p.nick, () => goFair($, 'fichaAmor', { other: p.id }, 'fichaamor', () => ({ text: `Abrió la ficha de amor con ${p.nick}`, bits: [['+15 épicas', 'cosa'], ...itemBits({ caja4: 3 })], note: `La abrió con ${p.nick}, que también se lleva algo.` }))))) : dim('Agregá a un amigo para abrirla.')),
        reels(),
        dim(`Cazando puede aparecer un lobo rosa, que deja ${LOVE.wolfPay} corazones. Y a los primeros nueve dragones se les puede coquetear, en plena pelea.`),
      )
      const reels = () => stack2(
        title('La máquina', 'Tres dibujos'),
        said('maquina'),
        card(row('maquina', 'Tirar de la palanca', tokens >= REEL.cost ? action('maquina', 'maquina', `${REEL.cost} ${many}`, () => goFair($, 'maquina', {}, 'maquina', out => ({ text: out.pay ? 'Ganó en la máquina' : 'Perdió en la máquina', bits: [pays(out.pay), out.best && ['+1 caja épica', 'cosa']], good: out.pay > 0, note: out.best ? `¡Tres iguales! +${out.pay} ${many} y una caja épica.` : out.pay ? `Salieron dos iguales: +${out.pay} ${many}.` : 'No salió nada.' }))) : dim(`${REEL.cost} ${many}`), `Tres iguales pagan ${REEL.odds[0][1]} ${many} y una caja épica`)),
      )
      const eggs = () => {
        const b = f.bunny
        const pet = (how: string) => () => goFair($, 'conejo', { how }, 'conejo', out => out.tamed === undefined ? { text: '' } : out.tamed ? { text: 'Domó un conejo', bits: [pays(out.tokens), ['+1 huevo dorado', 'cosa'], ['+2 huevos rosas', 'cosa'], out.horn && ['+1 invocador', 'cosa']], note: `¡Se hizo amigo! +${out.tokens} huevos, un huevo dorado y dos rosas.${out.horn ? ' Era un falso conejo dorado: dejó un invocador.' : ''}` } : { text: 'Se le escapó un conejo', good: false, note: 'Se asustó y se fue. Ya va a aparecer otro.' })
        return stack2(
          title('El conejo', b ? `Le ${b.left === 1 ? 'queda' : 'quedan'} ${b.left} ${b.left === 1 ? 'mimo' : 'mimos'} de paciencia` : ''),
          said('conejo'),
          b ? callCard(row('conejo', 'Un conejo te mira', null, `Se deja ${Math.round(100 * tameChance(b))}% de las veces`), meter('Hambre', b.hunger, 100, `${b.hunger}/100`, '#efb154'), meter('Felicidad', b.joy, 100, `${b.joy}/100`, '#c46685'),
            line(b.left > 0 && button('conejo-comer', 'Alimentar', pet('alimentar')), b.left > 0 && button('conejo-mimar', 'Acariciar', pet('acariciar')), button('conejo-domar', 'Domar', pet('domar'), true)), dim(`Cada mimo que sobra suma ${BUNNY.spare} huevos.`))
            : card(row('conejo', 'No hay ninguno cerca', null, 'Aparecen al cazar'), row('arcoiris', `Zanahorias arcoíris (${has('zanahorias')}/${BUNNY.carrots})`, null, 'Salen de la huerta, y hacen que aparezca más seguido')),
          title('El dios conejo', has('redondos') < ROUND_EGGS.need ? `${has('redondos')} de ${ROUND_EGGS.need} huevos redondos` : 'Elegí un deseo'),
          said('dios'),
          card(...(has('redondos') >= ROUND_EGGS.need ? BLESSINGS.map((w, i) => row(w.icon, w.label, button(`dios-${i}`, 'Pedir', () => goFair($, 'dios', { i }, 'huevoredondo', () => ({ text: `El dios conejo le dio ${w.label}`, note: 'Deseo cumplido, y una semana de bendición.' })), true))) : [row('huevoredondo', 'Se lo llama con siete', null, 'Salen al cazar. Cumple un deseo')]),
            row(UPS.bendicion.icon, UPS.bendicion.label, left('bendicion') > 0 ? good(clock(left('bendicion'))) : null, `${UPS.bendicion.about}, por 7 días`)),
          has('cuadrados') > 0 && stack2(title('Huevo cuadrado', 'Elegí la yema'), card(...YOLKS.map(id => row(UPS[id].icon, UPS[id].label, button(`yema-${id}`, 'Comer', () => goFair($, 'huevoCuadrado', { id }, 'huevocuadrado', () => ({ text: UPS[id].label }))), `${UPS[id].about}, por ${UPS[id].ms / 3_600_000} horas`)))),
          account && title('El jefe conejo', 'Con amigos'),
          account && card(row('invocador', `Invocadores (${has('invocadores')})`, has('invocadores') && mates.length ? button('invocar-conejo', 'Llamarlo', () => goFair($, 'provocar', { kind: 'conejo' }, 'conejogigante', () => ({ text: 'Llamó al jefe conejo' })), true) : null, 'Los dejan los falsos conejos dorados. Cuantos más vayan, más fácil: hasta 2 huevos dorados para cada uno')),
          reels(),
        )
      }
      const witch = () => stack2(
        title('Asustar', 'Cada 2 horas'),
        said('bu'),
        card(row('alma', 'Decir ¡bú!', action('bu', 'bu', '¡Bú!', () => goFair($, 'bu', {}, 'alma', out => out.scared ? { text: 'Asustó a alguien', bits: [pays(out.tokens), out.potion && ['+1 poción dormilona', 'cosa'], out.broom && ['+1 escoba sospechosa', 'cosa']], note: `¡Qué susto! +${out.tokens} calabazas${out.potion ? ', una poción dormilona' : ''}${out.broom ? ', una escoba sospechosa' : ''}.` } : { text: 'No asustó a nadie', good: false, note: 'Se rieron de él.' }), true), 'Siete de cada diez veces sale bien')),
        title('El murciélago calabaza', f.bat ? `Vuelo ${f.bat.step + 1} de ${BAT.rounds}` : ''),
        said('frenar'),
        f.bat ? callCard(row('murcielago', FROM_SIDE[f.bat.side], null), line(...SIDES.map(side => button(`frenar-${side}`, REPLIES[side], () => goFair($, 'frenar', { side }, 'murcielago', out => out.over ? { text: `Frenó ${out.hits} de ${BAT.rounds} vuelos del murciélago`, bits: [pays(out.tokens), out.box && ['+1 caja épica', 'cosa']], good: out.hits > 0, note: `${out.hit ? '¡Frenado!' : 'Le dio.'} En total, ${out.hits} de ${BAT.rounds}: +${out.tokens} calabazas${out.box ? ' y una caja épica' : ''}.` } : { text: '', good: out.hit, note: out.hit ? '¡Frenado!' : 'Por ahí no era: le dio.' })))))
          : card(row('orbe', `Orbes (${has('orbes')})`, has('orbes') >= ORBS.need ? button('pergamino', 'Hacer pergamino', () => goFair($, 'pergamino', {}, 'pergamino', () => ({ text: 'Leyó un pergamino', note: '' })), true) : <Text weight="semibold">{`${has('orbes')}/${ORBS.need}`}</Text>, 'Salen en la aventura. Un pergamino llama al murciélago'), row('campana', `Campanas de caramelo (${has('campanas')}/${ORBS.bells})`, null, 'Salen trabajando. Cada una suma 1% de chance de orbe')),
        f.bat && dim('De frente, bazuca. Por la izquierda, calabaza. Por la derecha, atacar. Por atrás, esquivar.'),
        title('Cosas raras'),
        said('dormilona', 'escoba', 'disfrazCaballo'),
        card(
          row('dormilona', `Poción dormilona (${has('dormilonas')})`, has('dormilonas') ? button('dormilona', 'Tomar', () => goFair($, 'dormilona', {}, 'dormilona', () => ({ text: 'Durmió una siesta', note: 'Todas las esperas se adelantaron una hora.' }))) : null, 'Adelanta una hora todas las esperas'),
          row('escoba', `Escoba sospechosa (${has('escobas')})`, has('escobas') && canRide(game) ? button('escoba', 'Volar', () => goFair($, 'escoba', {}, 'escoba', out => ({ text: out.up ? `Voló al área ${game.area}` : 'La escoba se rompió', good: out.up > 0, note: out.up ? `¡Voló hasta el área ${game.area}!` : 'Se rompió al despegar.' }))) : null, `Casi siempre lo lleva al área siguiente, sin dragón. Hasta el área ${BROOM.top}`),
          row('poni', 'Disfrazar el caballo de fantasma', has('fantasma') ? good('✓ Listo') : game.horse && tokens >= GHOST ? button('fantasma', `${GHOST} calabazas`, () => goFair($, 'disfrazCaballo', {}, 'poni', () => ({ text: 'Disfrazó el caballo de fantasma' }))) : dim(game.horse ? `${GHOST} calabazas` : 'Falta un caballo'), 'Los sustos dan 30% más, y hay más orbes'),
        ),
      )
      const boss = FOES[f.id]
      const foeCard = () => {
        if (!boss || !crew || !account) return null
        const at = foeAt(boss.life, crew.foe)
        const due = foeDue(f, crew.foe)
        const mine = has(boss.shot)
        return stack2(
          title(boss.label, 'Entre todos'),
          due > 0 && callCard(row(boss.icon, due === 1 ? '¡Cayó!' : `¡Cayó ${due} veces!`, button('cobrar-jefe', 'Cobrar', () => goFair($, 'cobrarJefe', {}, boss.icon, out => ({ text: `Venció a ${boss.label.replace(/^El /, 'el ').replace(/^La /, 'la ')}`, bits: [pays(out.tokens), [`+${out.epic} épicas`, 'cosa'], ...itemBits({ caja3: out.boxes })] })), true), `${due * FOE_PAY.tokens} ${many}, ${due * FOE_PAY.epic} épicas y ${due === 1 ? 'una caja épica' : `${due} cajas épicas`}`)),
          card(row(boss.icon, `Vuelta ${at.round + 1}`, null, 'Le tiran todos los que juegan. Cada vez que cae, vuelve'), meter('Vida', at.hp, boss.life, `${at.hp}/${boss.life}`, '#c46685'),
            row(boss.shot === 'almas' ? 'alma' : 'huevorosa', `Tenés ${num(mine)} ${boss.ammo[mine === 1 ? 0 : 1]}`, mine ? button('tirar', 'Tirar todo', async () => { await goFair($, 'tirar', {}, boss.icon, out => ({ text: `Le tiró ${out.hit} ${boss.ammo[out.hit === 1 ? 0 : 1]} al jefe` })); void readCrew($) }, true) : null, f.id === 'pascua' ? 'Salen en la aventura, entrenando y domando conejos' : 'Salen al cazar, pescar y entrenar')),
        )
      }
      return stack2(
        title(party!.label, `Termina en ${clock(party!.ends - now)}`),
        card(row(party!.icon, `Tenés ${num(tokens)} ${party!.token[tokens === 1 ? 0 : 1]}`, null, 'Salen jugando a todo')),
        ready.length > 0 && callCard(row('mision', ready.length === 1 ? 'Una tarea lista' : `${ready.length} tareas listas`, button('cobrar-tareas', 'Cobrar', () => goFair($, 'tareasFiesta', {}, 'mision', out => ({ text: 'Tareas de la fiesta', bits: [pays(out.tokens), out.square && ['+1 huevo cuadrado', 'cosa']] })), true))),
        f.id === 'amor' ? love() : f.id === 'pascua' ? eggs() : witch(),
        foeCard(),
        title(up.label, left(f.id) > 0 ? `Le quedan ${clock(left(f.id))}` : ''),
        card(row(up.icon, `Por ${up.ms / 3_600_000} horas`, tokens >= UP_PRICE ? button('refuerzo-fiesta', `${UP_PRICE} ${many}`, () => goFair($, 'refuerzoFiesta', {}, up.icon, () => ({ text: up.label }))) : dim(`${UP_PRICE} ${many}`), up.about)),
        title('Tareas de hoy'),
        card(...tasks('d')),
        title('Tareas de la semana'),
        card(...tasks('w')),
        title(PETS[party!.pet].label, f.pet ? 'Ya es tu mascota' : 'Por completar la misión'),
        card(
          row(party!.pet, PETS[party!.pet].label, f.pet ? good('✓ Listo') : questReady(f) ? button('mascota-fiesta', 'Adoptar', () => goFair($, 'mascotaFiesta', {}, party!.pet, () => ({ text: `Adoptó ${PETS[party!.pet].one}` })), true) : null, `${infoOf(party!.pet).gift}: ${infoOf(party!.pet).gives}${f.id === 'amor' && !f.pet ? '. Viene con una ficha de amor' : ''}`),
          ...(f.pet ? [] : Object.entries(QUESTS[f.id]).map(([what, it]) => row('', it.text, (f.made[what] ?? 0) >= it.n ? good('✓ Listo') : part(num(f.made[what] ?? 0), it.n)))),
        ),
        relicRow(),
        feastShop(),
        wishCards(),
      )
    }
    const feastCard = () => {
      if (!party) return game.wishes || wishing(now) ? callCard(row('estrella', 'Deseos', button('ver-fiesta', 'Entrar', () => { bagTab = 'fiesta'; redraw() }, true), game.wishes ? `Tenés ${num(game.wishes)} para pedir` : 'Vienen con el premio diario')) : null
      const { n } = feastOf(game, party)
      if (summer) {
        const news = [summer.s.surf ? `Ola ${summer.s.surf.round + 1} de ${SURF.rounds}` : waitOf(game, 'surf', now) === 0 && 'Se puede surfear', sunsReady(summer.s, now).length > 0 && 'tareas para cobrar', turtleReady(summer.s) && 'la tortuga te espera'].filter(Boolean).join(', ')
        return callCard(row(party.icon, party.label, button('ver-fiesta', 'Entrar', () => { bagTab = 'fiesta'; redraw() }, true), news || `${num(n)} cocos`))
      }
      const { id, bunny, bat } = fair?.f ?? {}
      const news = !fair ? '' : [bunny && 'Hay un conejo', bat && 'El murciélago está atacando', id === 'amor' && waitOf(game, 'compartir', now) === 0 && 'se puede compartir amor', id === 'brujas' && waitOf(game, 'bu', now) === 0 && 'se puede asustar', tasksReady(fair.f, now).length > 0 && 'tareas para cobrar', questReady(fair.f) && 'la mascota te espera'].filter(Boolean).join(', ')
      return callCard(row(party.icon, party.label, button('ver-fiesta', 'Entrar', () => { bagTab = 'fiesta'; redraw() }, true), news ? news[0]!.toUpperCase() + news.slice(1) : `${num(n)} ${party.token[n === 1 ? 0 : 1]}`))
    }
    const feastPage = () => {
      if (!party) return stack2(teamCard(), wishCards(), title('Fiestas'), dim('Ahora no hay ninguna. Son El verano en enero, Los enamorados en febrero, El aniversario en marzo, Pascua, La amistad en julio, Festival del caballo en agosto, La primavera en septiembre, Noche de brujas en octubre y Navidad.'))
      const feast = feastOf(game, party)
      if (summer) return summerPage()
      if (fair) return fairPage()
      return stack2(
        wishCards(),
        title(party.label, `Termina en ${clock(party.ends - now)}`),
        card(row(party.icon, `Tenés ${num(feast.n)} ${party.token[feast.n === 1 ? 0 : 1]}`, null, 'Aparecen al cazar, aventurarse, trabajar, cultivar, entrenar y cobrar misiones')),
        relicRow(),
        feastShop(),
      )
    }
    const xmasCard = () => {
      if (!x) return null
      const closed = x.gifts.reduce((a, b) => a + b)
      const news = [choresReady(x, now).length > 0 && 'Tareas para cobrar', crew?.boss && !crew.boss.back && waitOf(game, 'santevil', now) === 0 && 'Santevil anda suelto', calendarReady(x, now) && 'Calendario listo', closed > 0 && `${closed} ${closed === 1 ? 'regalo' : 'regalos'} para abrir`].filter(Boolean).join(', ')
      return callCard(row(treeSvg(44) ?? 'adorno', 'Navidad', button('ver-navidad', 'Entrar', () => { bagTab = 'navidad'; redraw() }, true), news || `Árbol al ${treeOf(x)}%`))
    }
    const xmasPlay = async (kind: string, args: Record<string, unknown>, text: string, bits: (out: Done) => (Bit | false)[], picture: string) => {
      const out = await trade($, kind, args)
      if (!out) return
      void jot($, 'navidad', text, bits(out), picture)
      say($, bits(out).filter(b => b !== false).map(b => (b as Bit)[0]).join(' '), '#77c3ab', 5000)
      react($, kind === 'premioArbol' ? or('confettiCine', 'startHop') : 'startHop')
      kick($)
    }
    const coposBit = (n: number): Bit | false => n > 0 && [`+${num(n)} copos`, 'xp']
    const adornosBit = (n: number): Bit | false => n > 0 && [`+${num(n)} ${n === 1 ? 'adorno' : 'adornos'}`, 'cosa']
    const santevil = () => {
      const b = crew?.boss
      if (!b) return null
      return stack2(
        title('Santevil', 'Cobran todos los que le peguen'),
        card(
          row('santevil', b.back ? 'Cayó, pero vuelve' : 'Quiere arruinar la Navidad', b.back ? dim(`En ${clock(b.back)}`) : action('santevil', 'santevil', 'Pegarle', () => goBoss($), true), `${num(BOSS.coins * game.area ** 3)} monedas, copos y un regalo épico`),
          !b.back && meter('Vida', b.hp, b.max, `${num(b.hp)}/${num(b.max)}`, '#c8503f'),
          b.mine > 0 && dim(`${nameOf()} le sacó ${num(b.mine)}`),
        ),
      )
    }
    const chores = () => {
      const c = choresOf(x!, now)
      const ready = choresReady(x!, now)
      const list = (span: 'd' | 'w') => Object.entries(CHORES).filter(([, it]) => it.span === span).map(([id, it]) => row('mision', it.text,
        c.paid.includes(id) ? good('✓ Cobrada') : <Text weight="semibold">{`${choreAt(c, id)}/${it.n}`}</Text>, `${it.copos} copos${it.gift === null ? '' : ` y un ${PRESENTS[it.gift]!.toLowerCase()}`}`))
      return stack2(
        title('Tareas de hoy'),
        ready.length > 0 && callCard(row('regalo1', ready.length === 1 ? 'Una tarea lista' : `${ready.length} tareas listas`, button('cobrar-tareas', 'Cobrar', () => xmasPlay('tareasNavidad', {}, 'Tareas de Navidad', out => [coposBit(out.copos), ...out.gifts.map((g: number): Bit => [`+1 ${PRESENTS[g]!.toLowerCase()}`, 'cosa'])], 'mision'), true))),
        card(...list('d')),
        title('Tareas de la semana'),
        card(...list('w')),
      )
    }
    const christmas = () => {
      if (!x) return dim('La Navidad ya terminó. Vuelve el 1 de diciembre.')
      const percent = treeOf(x)
      const logs = game.items.tronco ?? 0
      const fits = Math.min(x.adornos, TREE.adornos - x.tree.adornos) + Math.min(logs, TREE.troncos - x.tree.troncos)
      const prize = treePrize(game.area)
      return (
        <Box flexDirection="column" rowGap={1}>
          {title('Navidad', daysText())}
          {card(
            <Box flexDirection="row" columnGap={1.5} alignItems="center">
              <Box flexShrink={0}>{treeSvg(96)}</Box>
              <Box flexDirection="column" rowGap={0.5} flexGrow={1} flexShrink={1} minWidth={0}>
                {meter('Tu árbol', percent, 100, `${percent}%`, '#7fa650')}
                {dim(`Adornos ${x.tree.adornos}/${TREE.adornos}`)}
                {dim(`Troncos ${x.tree.troncos}/${TREE.troncos}`)}
                {dim(`Estrella ${starOf(x)}/${TASKS.length}`)}
                {fits > 0 && line(button('adornar', `Adornar (${num(fits)})`, () => xmasPlay('adornar', {}, 'Adornó el árbol', out => [out.adornos > 0 && [`−${out.adornos} adornos`, 'cosa'], out.troncos > 0 && [`−${out.troncos} troncos`, 'cosa']], 'adorno'), true))}
              </Box>
            </Box>,
            x.prize ? stack(good('✓ Árbol completo, premio cobrado'), !x.pets.includes('nieve') && row('nieve', 'La mascota del árbol', button('mascota-arbol', 'Adoptar', () => trade($, 'mascotaArbol'), true), `${infoOf('nieve').gift}: ${infoOf('nieve').gives}`))
              : row(face('navidad', colorOn(), 28) ?? 'navidad', 'Premio del árbol', percent >= 100 ? button('premio-arbol', 'Cobrar', () => xmasPlay('premioArbol', {}, 'Completó el árbol', out => [coinsBit(out.coins), ...itemBits(out.items)], 'estrella'), true) : null, `${num(prize.coins)} monedas, ${countOf(prize.box, 2)}, el gorro de Navidad y una mascota: la bola de nieve`),
          )}
          {card(
            row('calendario', 'Calendario', calendarReady(x, now) ? button('calendario', `Abrir día ${x.days + 1}`, () => xmasPlay('calendario', {}, `Día ${x.days + 1} del calendario`, out => [coposBit(out.copos), [`+1 ${PRESENTS[out.gift]!.toLowerCase()}`, 'cosa']], 'calendario'), true) : good('✓ Mañana hay otro'), 'Un premio por día'),
            row('copo', `Copos (${num(x.copos)})`, null, 'Copos y regalos salen al jugar'),
          )}
          {santevil()}
          {chores()}
          {title('Dragón de Caramelo', 'Solo o hasta de a 3')}
          {crew?.party ? (crew.party.dungeon === CANDY ? partyCard(crew.party) : dim('Primero hay que terminar con el otro grupo.')) : card(
            row('caramelo', 'Ganan si nadie cae', x.key && crew ? button('grupo-caramelo', 'Armar grupo', () => readCrew($, 'invitar', { dungeon: CANDY }).then(error => { if (!error) openFriends() }), true) : null, `Lo que trae un regalo dorado y, además, ${num(1000 * game.area ** 3)} monedas, ${CANDY_PRIZE.group.copos} copos y ${CANDY_PRIZE.group.gifts} regalos épicos. Solo, la mitad`),
            keyRow(true, 'caramelo'),
            !crew && line(button('ir-amigos', 'Ver amigos', openFriends)),
          )}
          {title('Regalos', 'Juntando 5 se arma uno mejor')}
          {card(
            ...PRESENTS.map((name, tier) => {
              const own = x.gifts[tier]!
              const n = Math.min(own, 50)
              const unwrapped = (much: number) => xmasPlay('abrirNavidad', { tier, n: much }, much === 1 ? `Abrió 1 ${name.toLowerCase()}` : `Abrió ${much} regalos`, out => [adornosBit(out.adornos), coinsBit(out.coins), coposBit(out.copos), ...itemBits(out.items)], `regalo${tier}`)
              return row(`regalo${tier}`, `${name} (${num(own)})`, line(own > 0 && button(`navidad-${tier}`, 'Abrir', () => unwrapped(1)), own > 1 && button(`navidad-${tier}-todo`, `×${n}`, () => unwrapped(n))),
                tier < 3 && own >= JOIN.n ? line(button(`armar-${tier}`, `Juntar ${JOIN.n} (${JOIN.copos[tier]} copos)`, () => x.copos >= JOIN.copos[tier]! ? xmasPlay('armarNavidad', { tier }, 'Armó un regalo mejor', () => [[`+1 ${PRESENTS[tier + 1]!.toLowerCase()}`, 'cosa']], `regalo${tier + 1}`) : tell($, `Faltan ${JOIN.copos[tier]! - x.copos} copos para armarlo.`))) : undefined)
            }),
          )}
          {title('La estrella', 'Una punta por tarea')}
          {card(...TASKS.map((t, i) => row('estrella', t.text, taskDone(x, i) >= t.n ? good('✓ Lista') : dim(`${taskDone(x, i)}/${t.n}`))))}
          {title('Tienda de copos', `Tenés ${num(x.copos)}`)}
          {card(...XMAS_SHOP.map(it => {
            const picture = { adornos: 'adorno', pocion: 'pocion', raro: 'regalo1', caja2: 'caja2', reno: 'reno', muneco: 'muneco' }[it.id]
            const mine = it.id === 'reno' ? ownsHat(game, 'reno') : it.id === 'muneco' ? x.pets.includes('muneco') : false
            return row(it.id === 'reno' ? face('reno', colorOn(), 24) ?? 'reno' : picture, it.label, mine ? good(it.id === 'reno' ? '✓ Ya los tenés' : '✓ Ya la tenés') : x.copos < it.copos ? dim(`${it.copos} copos`) : button(`copos-${it.id}`, `${it.copos} copos`, () => xmasPlay('comprarNavidad', { id: it.id }, it.label, () => [[`−${it.copos} copos`, 'xp']], it.id === 'reno' ? 'copo' : picture)), it.id === 'reno' ? 'Un sombrero, queda para siempre' : it.id === 'muneco' ? 'Trae un muñeco de nieve de mascota' : undefined)
          }))}
          {dim('Los regalos y los copos se pierden cuando termina. Los sombreros quedan.')}
        </Box>
      )
    }
    /** What happened, the latest first, a card for each day. */
    const history = () => {
      const tone = { vida: 'error', xp: '#5b9bd5', monedas: '#d9a13b', cosa: 'success' }
      const days: [string, Tale[]][] = []
      for (const t of [...diary].reverse()) {
        const day = dayLabel(t.at, now)
        if (days.at(-1)?.[0] === day) days.at(-1)![1].push(t)
        else days.push([day, [t]])
      }
      return (
        <Box flexDirection="column" rowGap={1}>
          {days.length === 0 && dim(`Todavía no hay nada. Acá queda anotado lo que hace ${nameOf()}: batallas, duelos, regalos y premios.`)}
          {days.map(([day, tales]) => (
            <Box flexDirection="column" rowGap={0.5}>
              {title(day)}
              {card(...tales.map(t => (
                <Box flexDirection="row" columnGap={1} alignItems="flex-start">
                  <Box flexShrink={0}>{icon(t.icon || TALES[t.kind].icon, 24)}</Box>
                  <Box flexDirection="column" flexGrow={1} flexShrink={1} minWidth={0}>
                    <Box flexDirection="row" justifyContent="space-between" columnGap={1}>
                      <Text size="caption" weight="semibold" color={TALES[t.kind].color}>{TALES[t.kind].label}</Text>
                      <Text size="caption" dimColor tabular>{hourOf(t.at)}</Text>
                    </Box>
                    <Text size="footnote" weight="medium">{t.text}</Text>
                    {t.bits.length > 0 && <Box flexDirection="row" flexWrap="wrap" columnGap={1}>{t.bits.map(([text, kind]) => <Text size="caption" weight="medium" color={tone[kind]}>{text}</Text>)}</Box>}
                  </Box>
                </Box>
              )))}
            </Box>
          ))}
        </Box>
      )
    }
    const openFriends = () => { bagTab = 'amigos'; friendOn = giftFor = dropFor = 0; crewSeenAt = crewMovedAt = clockNow(); $.ui.invalidate('ui.render'); void readCrew($) }
    const friends = () => {
      crewSeenAt = now
      const trouble = crewError !== '' && <Text color="warning">{crewError}</Text>
      const field = (key: string, label: string, placeholder: string, submitLabel: string, onSubmit: (value: string) => unknown) => <Input key={key} label={label} placeholder={placeholder} submitLabel={submitLabel} onSubmit={async (value: string) => { if (value.trim()) { await onSubmit(value.trim()); $.ui.invalidate('ui.render') } }} />
      if (login) return (
        <Box flexDirection="column" rowGap={1}>
          {title('Entrar con Google')}
          {card(
            <Text>{copied ? 'Pegá este código en la página de Google que se abrió. Ya está copiado.' : 'Escribí este código en la página de Google que se abrió:'}</Text>,
            <Text weight="bold" size="heading" color={tint()}>{login.code}</Text>,
            <Link href={GOOGLE_URL} label="¿No se abrió? Abrila acá" />,
            dim(`Cuando aceptes, seguimos solos. Vence en ${clock(Math.max(0, login.until - now))}.`),
          )}
          {line(button('cancelar-cuenta', 'Cancelar', () => endLogin($)))}
        </Box>
      )
      if (!account) return (
        <Box flexDirection="column" rowGap={1}>
          {title('Jugar con amigos')}
          {trouble}
          {card(
            <Text>Entrá con Google, elegí tu apodo y agregá a tus amigos.</Text>,
            line(button('entrar-cuenta', 'Entrar con Google', () => startLogin($), true)),
            dim('Si ya entraste en otra computadora, seguís con el mismo Clawd.'),
          )}
          {dim('Google solo confirma que sos vos: no nos dice tu nombre ni tu email. La cuenta tiene su propia partida: la de esta computadora queda guardada acá.')}
        </Box>
      )
      if (!crew) return (
        <Box flexDirection="column" rowGap={1}>
          {title('Elegí tu apodo')}
          {trouble}
          {card(<Text>Así te van a ver tus amigos.</Text>, field('apodo', 'Apodo: ', 'Vata', 'listo', nick => readCrew($, 'entrar', { nick })))}
          {dim('Tus amigos ven tu apodo, tu Clawd, tu nivel, tu equipo y qué está haciendo. Nunca tus chats ni tu código.')}
        </Box>
      )
      const f = crew.fight
      const friend = f ? friendOf(f.other) : ''
      const open = f?.status === 'espera' || f?.status === 'pelea'
      const ready = duoReady(game, now)
      const fightCard = () => {
        if (!f || !open) return null
        if (f.status === 'espera') return (
          <Box flexDirection="column" rowGap={1}>
            {title(f.space ? `GALAXIA: calabozo ${f.space.level}` : DUO.name)}
            <Text>{f.mine ? `Esperando a ${friend}.` : `${friend} te invitó a pelear.`}</Text>
            {dim(f.role === 'ataca' ? 'A vos te toca atacar.' : 'A vos te toca defender.')}
            {line(!f.mine && button('aceptar', 'Aceptar', () => readCrew($, 'aceptar'), true), button('irse', f.mine ? 'Cancelar' : 'Rechazar', () => readCrew($, 'irse')))}
          </Box>
        )
        if (f.space) return (
          <Box flexDirection="column" rowGap={1}>
            {title(`GALAXIA: calabozo ${f.space.level}`, `Ronda ${f.space.round}`)}
            {spaceBoard(f.space, f.role, f.other, f.picked, step => readCrew($, 'jugar', { round: f.space!.round, move: step }))}
            {f.space.life[f.role] > 0 && !f.picked && !f.waiting && dim(`${friend} ya eligió.`)}
            {line(button('irse', 'Rendirse', () => readCrew($, 'irse')))}
          </Box>
        )
        const moves = Object.entries(DUO_MOVES[f.role]) as [DuoMove, { label: string; about: string }][]
        const bar = (role: Role) => meter(role === f.role ? 'Tu vida' : `Vida de ${friend}`, f.life[role], DUO.life[role], `${f.life[role]}/${DUO.life[role]}`, role === f.role ? '#77c3ab' : '#6a9bcc')
        const down = f.life[f.role] <= 0
        return (
          <Box flexDirection="column" rowGap={1}>
            {title(`${DUO.name} · Ronda ${f.round}`)}
            {meter('Espada', f.charge, 100, `${f.charge}%`, '#efb154')}
            {bar(f.role)}
            {bar(f.role === 'ataca' ? 'defiende' : 'ataca')}
            {f.text !== '' && <Text>{f.text}</Text>}
            {down ? dim(`Caíste protegiendo. Ahora depende de ${friend}.`) : f.picked ? <Text color="warning">{`Listo. Esperando a ${friend}.`}</Text> : card(...moves.filter(([move]) => move !== 'invulnerable' || !f.shielded).map(([move, { label, about }], i) => row('', label, button(`duo-${move}`, 'Elegir', () => readCrew($, 'jugar', { round: f.round, move }), i === 0), `${about[0]!.toUpperCase()}${about.slice(1)}`)))}
            {!down && !f.picked && !f.waiting && dim(`${friend} ya eligió.`)}
            {line(button('irse', 'Rendirse', () => readCrew($, 'irse')))}
          </Box>
        )
      }
      const me = crew.players.find(p => p.id === crew!.me)
      const corner = (p: Crew['players'][number] | undefined, name: string, under: string, color?: string, hit?: number) => (
        <Box flexDirection="column" alignItems="center" width={e.surface === 'terminal' ? 20 : '40%'}>
          {p && hit === undefined && face(p.hat, p.color, 64)}
          <Text size="footnote" weight="semibold" wrap="truncate">{name}</Text>
          {hit !== undefined && <Text size="title" weight="bold" color={color}>{String(hit)}</Text>}
          <Text size="caption" color={color} dimColor={!color} wrap="truncate">{under}</Text>
        </Box>
      )
      const myName = crew.nick
      /** One of Clawd's clips, large, played once; only its lowest `rows`, for the sky is empty. */
      const scene = (clip: string, key: string, width: number, rows: number, source = svg(clip, false)) => {
        if (e.surface === 'terminal') return null
        const { Svg } = $.ui.resolve(e)
        return <Box flexDirection="row" justifyContent="center"><Svg key={key} source={anew(source, key).replace(/width="\d+" height="\d+" viewBox="[^"]*"/, `width="${CW}" height="${rows}" viewBox="0 ${CH - rows} ${CW} ${rows}"`)} alt="" width={width} height={Math.round((width * rows) / CW)} /></Box>
      }
      /** The gifts still closed, one card for each friend who sent some, and the one just opened. */
      const presents = (from = 0) => {
        const closed = game.boxes.filter(b => !from || b.giver === from)
        const it = opened && (!from || opened.giver === from) ? opened : null
        return [
          it && card(
            <Box flexDirection="row" justifyContent="space-between" alignItems="center">
              <Text weight="semibold">{`${giverOf(it.giver)} te regaló`}</Text>
              {closer('cerrar-regalo', () => { opened = null; redraw() })}
            </Box>,
            scene(lootOf(it.what), `regalo-${it.id}`, 150, 32),
            <Box flexDirection="row" justifyContent="center" alignItems="center" columnGap={1}>{icon(it.what === 'monedas' ? 'moneda' : it.what, 24)}<Text weight="bold">{giftText(it.what, it.n)}</Text></Box>,
          ),
          ...[...new Set(closed.map(b => b.giver))].map(giver => {
            const theirs = closed.filter(b => b.giver === giver)
            return callCard(row('regalo', `${giverOf(giver)} te mandó ${theirs.length > 1 ? `${theirs.length} regalos` : 'un regalo'}`, button(`abrir-regalo-${theirs[0]!.id}`, 'Abrir', () => openGift($, theirs[0]!.id), true)))
          }),
        ]
      }
      const versus = (a: unknown, b: unknown) => (
        <Box flexDirection="row" justifyContent="space-between" alignItems="center">{a}<Text weight="bold" dimColor>VS</Text>{b}</Box>
      )
      const rivalOf = (id: number) => crew!.players.find(p => p.id === id)
      /** Dice against a friend: waiting to be rolled, or how the last ones came out. */
      const diceCard = () => {
        const d = crew!.dice
        if (d) return callCard(
          row('dado', d.mine ? `Dados con ${friendOf(d.other)}` : `${friendOf(d.other)} te desafía a los dados`, null, `Por ${num(d.bet)} monedas cada uno${d.mine ? '. Falta que acepte' : ''}`),
          line(!d.mine && button('dados-tirar', 'Tirar', () => readCrew($, 'dados', { what: 'tirar', dice: d.id }), true), button('dados-no', d.mine ? 'Cancelar' : 'Rechazar', () => readCrew($, 'dados', { what: 'cerrar', dice: d.id }))),
        )
        const o = diceOver
        if (!o) return null
        const [mine, theirs] = [o.own, o.theirs].map(r => r.reduce((a, b) => a + b, 0)) as [number, number]
        return card(
          <Box flexDirection="row" justifyContent="space-between" alignItems="center"><Text weight="bold" color={mine > theirs ? 'success' : 'error'}>{mine > theirs ? `Ganaste ${num(o.bet)} monedas` : `Perdiste ${num(o.bet)} monedas`}</Text>{closer('cerrar-dados', () => { diceOver = null; redraw() })}</Box>,
          row('dado', myName, <Text weight="semibold">{`${o.own.join(' y ')}: ${mine}`}</Text>),
          row('dado', friendOf(o.other), <Text weight="semibold">{`${o.theirs.join(' y ')}: ${theirs}`}</Text>),
        )
      }
      const duelCard = () => {
        const d = crew!.duel
        if (!d) {
          const over = duelOver
          if (!over) return null
          const arm = (w: Weapon | '') => (w ? WEAPONS[w].label : 'No eligió arma')
          const won = over.hit > over.back
          const lost = over.hit < over.back
          const winner = rivalOf(over.other)
          return card(
            <Box flexDirection="row" justifyContent="space-between" alignItems="center">
              <Text weight="bold" color={won ? 'success' : lost ? 'error' : undefined}>{won ? 'Ganaste el duelo' : lost ? 'Perdiste el duelo' : 'Empate'}</Text>
              {closer('cerrar-duelo', () => { duelOver = null; redraw() })}
            </Box>,
            scene(won ? 'Win_rival' : lost ? 'Fight_rival' : 'Guard_rival', `duelo-${over.id}`, 240, 40, won ? encore('Win_rival') : lost && winner ? encore('Fight_rival', winner) : undefined),
            versus(corner(me, myName, arm(over.weapon), won ? 'success' : undefined, over.hit), corner(rivalOf(over.other), friendOf(over.other), arm(over.against), lost ? 'success' : undefined, over.back)),
            won && <Box flexDirection="row" justifyContent="center" alignItems="center" columnGap={1}>{icon('moneda', 18)}<Text size="footnote" weight="semibold">{`+${num(over.coins)}`}</Text><Text size="footnote" weight="semibold">{`+${num(over.xp)} XP`}</Text></Box>,
          )
        }
        const rival = friendOf(d.other)
        const stats = profileOf(game, now)
        if (d.status === 'espera') return d.mine
          ? card(title('Duelo'), versus(corner(me, myName, 'Listo', 'success'), corner(rivalOf(d.other), rival, 'Falta que acepte')), line(button('rechazar', 'Cancelar', () => readCrew($, 'rechazar'))))
          : callCard(row(friendFace(d.other, 34), `${rival} te desafía a un duelo`, null, 'Gana el golpe más fuerte'), line(button('batirse', 'Aceptar', () => readCrew($, 'batirse'), true), button('rechazar', 'Rechazar', () => readCrew($, 'rechazar'))))
        return card(
          title('Duelo', clock(d.left - (clockNow() - crewReadAt))),
          versus(corner(me, myName, d.picked ? 'Listo' : 'Elegí un arma', d.picked ? 'success' : undefined), corner(rivalOf(d.other), rival, d.chosen ? 'Listo' : 'Está eligiendo', d.chosen ? 'success' : undefined)),
          d.picked
            ? row(d.picked, WEAPONS[d.picked].label, null, `Falta que elija ${rival}`)
            : grid(3, d.weapons.map(w => {
              const reach = `${duelHit(w, stats, () => 0)} a ${duelHit(w, stats, () => 1)}`
              return press(`arma-${w}`, `${WEAPONS[w].label}: ${reach}`, () => readCrew($, 'arma', { duel: d.id, weapon: w }), tile(w, WEAPONS[w].label, reach))
            })),
          !d.picked && dim('Es el golpe de cada arma. Gana el más fuerte.'),
        )
      }
      const myWait = crew.players.find(p => p.id === crew!.me)?.duelWait ?? 0
      const giftCard = (p: Crew['players'][number]) => {
        const cap = giftCap(p.area)
        const kinds: [GiftKind, string, number][] = [
          ['monedas', 'Monedas', game.coins] as [GiftKind, string, number],
          ...KINDS.flatMap(kind => kind.items).filter(item => areaOf(item) <= p.area).map((item): [GiftKind, string, number] => [item, nameOfItem(item), game.items[item] ?? 0]),
        ].filter(([what, , have]) => Math.min(have, Math.floor(cap / worthOf(what, 1))) >= (what === 'monedas' ? 100 : 1))
        const picked = kinds.find(([what]) => what === gift?.what)
        const most = picked ? Math.min(picked[2], Math.floor(cap / worthOf(picked[0], 1))) : 0
        const n = gift ? Math.max(1, Math.min(most, gift.n)) : 0
        const change = (next: number) => { amountOf = ''; gift = { what: picked![0], n: Math.max(picked![0] === 'monedas' ? 100 : 1, Math.min(most, next)) }; redraw() }
        const writing = amountOf === 'regalo'
        const close = () => { giftFor = 0; gift = null; amountOf = ''; redraw() }
        return card(
          <Box flexDirection="row" justifyContent="space-between" alignItems="center">
            <Box flexDirection="row" columnGap={1} alignItems="center">{face(p.hat, p.color, 30)}<Text weight="semibold">{`Regalar a ${p.nick}`}</Text></Box>
            {closer('regalar-cerrar', close)}
          </Box>,
          kinds.length ? grid(3, kinds.map(([what, name, have]) => press(`dar-${what}`, `${name} (${num(have)})`, () => { amountOf = ''; gift = { what, n: what === 'monedas' ? 100 : 1 }; redraw() }, tile(what === 'monedas' ? 'moneda' : what, num(have), name, picked?.[0] === what)))) : dim(`No tenés nada que ${p.nick} pueda recibir.`),
          picked && (
            <Box flexDirection="row" justifyContent="space-between" alignItems="center">
              <Box flexDirection="row" columnGap={1} alignItems="center">
                {button('dar-menos', '−', () => change(n - giftStep(picked[0], n - 1)))}
                <Text weight="bold" tabular>{num(n)}</Text>
                {button('dar-mas', '+', () => change(n + giftStep(picked[0], n)))}
                {button('dar-todo', 'Todo', () => change(most))}
                {button('dar-elegir', writing ? 'Cerrar' : 'Elegir', () => { amountOf = writing ? '' : 'regalo'; amountNo.text = ''; redraw() })}
              </Box>
              {picked[0] !== 'monedas' && dim(`Vale ${num(worthOf(picked[0], n))}`)}
            </Box>
          ),
          picked && writing && <Input key={amountNo.n ? `dar-n~${amountNo.n}` : 'dar-n'} label="Cantidad: " placeholder={`Hasta ${num(most)}`} submitLabel="listo" onSubmit={(value: string) => {
            const wanted = Number(value.replace(/[^\d]/g, ''))
            const least = picked[0] === 'monedas' ? 100 : 1
            if (wanted >= least && wanted <= most) return change(wanted)
            amountNo = { n: amountNo.n + 1, text: wanted > most ? `Se puede hasta ${num(most)}` : `Desde ${num(least)}` }
            redraw()
          }} />,
          picked && writing && amountNo.text && warn(amountNo.text),
          picked && line(button('dar-si', `Regalar ${giftText(picked[0], n)}`, async () => { const text = await goGift($, p.id, picked[0], n); close(); tell($, text) }, true)),
          kinds.length > 0 && dim(`Puede recibir ${num(cap)} monedas por día`),
        )
      }
      const wedding = async (other: number, what: 'pedir' | 'separarse') => { wedFor = 0; await readCrew($, 'casarse', { other, what }); redraw() }
      const near = (p: Crew['players'][number]) => p.ago < 15 * 60_000
      const status = (p: Crew['players'][number]) => (
        <Box flexDirection="row" columnGap={1} alignItems="center">
          {game.boxes.some(b => b.giver === p.id) && icon('regalo', 18)}
          {p.wed === 'si' && icon('anillo', 16)}
          {near(p) && <Text size="caption" color="success">●</Text>}
          <Text size="caption" dimColor>{near(p) ? p.doing || 'Conectado' : agoText(p.ago).replace('h', 'H')}</Text>
        </Box>
      )
      const mates = ranking(crew).filter(p => p.id !== crew!.me)
      const shownFriend = mates.find(p => p.id === friendOn)
      /** One friend: who they are and what can be done with them. */
      const friendPage = (p: Crew['players'][number]) => {
        const rest = Math.max(myWait, p.duelWait)
        const both = ready && p.ready && !open
        const deeds = [
          !crew!.duel && (rest ? tile('pelea', 'Duelo', `En ${clock(rest)}`) : press(`duelo-${p.id}`, 'Duelo', async () => { duelOver = null; const error = await readCrew($, 'duelo', { other: p.id }); if (!error) { friendOn = 0; redraw() } }, tile('pelea', 'Duelo', 'Desafiar'))),
          !crew!.dice && !p.bot && press(`dados-${p.id}`, 'Dados', () => { diceFor = diceFor === p.id ? 0 : p.id; redraw() }, tile('dado', 'Dados', 'Apostar', diceFor === p.id)),
          press(`regalar-${p.id}`, 'Regalar', () => { giftFor = p.id; gift = null; amountOf = ''; redraw() }, tile('regalo', 'Regalar', 'Elegir qué')),
          canInvite(p) && press(`invitar-${p.id}`, 'Invitar al grupo', async () => { const error = await invite(p); if (!error) { friendOn = 0; redraw() } }, tile('dragon', 'Invitar', crew!.party ? 'A tu grupo' : 'Al dragón')),
          p.wed === 'si' ? press(`casados-${p.id}`, 'Tu pareja', () => { wedFor = p.id; redraw() }, tile('anillo', 'Tu pareja', 'Cazan juntos', true))
            : p.wed === 'pedido' ? press(`casados-${p.id}`, 'Pedido de casamiento', () => { wedFor = p.id; redraw() }, tile('anillo', 'Casamiento', 'Sin respuesta'))
              : p.wed === '' && !p.bot && matesOf().length < crew!.mates && press(`casarse-${p.id}`, 'Casarse', () => { wedFor = p.id; redraw() }, tile('anillo', 'Casarse', 'Pedírselo')),
          both && press(`retar-ataca-${p.id}`, 'Dragón: atacar yo', () => { friendOn = 0; return readCrew($, 'retar', { other: p.id, role: 'ataca' }) }, tile('espada', 'Dragón', 'Atacar yo')),
          both && press(`retar-defiende-${p.id}`, 'Dragón: defender yo', () => { friendOn = 0; return readCrew($, 'retar', { other: p.id, role: 'defiende' }) }, tile('escudo', 'Dragón', 'Defender yo')),
        ].filter(Boolean)
        const stat = (picture: string, n: number, name: string) => (
          <Box flexDirection="column" alignItems="center" width="100%" paddingY="xs">{icon(picture, 20)}<Text size="footnote" weight="semibold">{num(n)}</Text><Text size="caption" dimColor>{name}</Text></Box>
        )
        return (
          <Box flexDirection="column" rowGap={1}>
            <Box flexDirection="row" justifyContent="space-between" alignItems="center">
              {press('volver-amigos', 'Volver a Amigos', () => { friendOn = giftFor = dropFor = 0; gift = null; amountOf = ''; redraw() }, <Box flexDirection="row" columnGap={1} alignItems="center" paddingX="xs" paddingY="xs">{e.surface === 'desktop' && mark('M8 1.5L3.5 6L8 10.5')}<Text size="footnote">Amigos</Text></Box>)}
              {status(p)}
            </Box>
            {giftFor !== p.id && crew!.duel && duelCard()}
            {giftFor !== p.id && crew!.dice?.other === p.id && diceCard()}
            {giftFor !== p.id && presents(p.id)}
            {crewError !== '' && <Text color="warning">{crewError}</Text>}
            {giftFor === p.id ? giftCard(p) : [
              <Box flexDirection="column" alignItems="center" rowGap="xs">
                {friendly(p, 88)}
                <Box flexDirection="row" columnGap={1} alignItems="center">{badgeRow('amigo', [p.badge, ...p.pins].filter(Boolean), 24)}<Text size="heading" weight="bold">{p.nick}</Text></Box>
                {p.badge && badgeNote('amigo', [p.badge, ...p.pins], dim(`${p.pins.length ? 'Insignias' : 'Insignia'}: ${[p.badge, ...p.pins].map(id => BADGES[id]!.label).join(', ')}`))}
                <Text size="footnote" dimColor>{`${p.title ? `${p.title}. ` : ''}Nivel ${p.level}, área ${p.area}${p.travels ? `, ${p.travels} ${p.travels === 1 ? 'viaje' : 'viajes'}` : ''}`}</Text>
                {p.petTier > 0 && Object.hasOwn(PETS, p.pet) && <Box flexDirection="row" columnGap={1} alignItems="center">{icon(p.pet, 20)}<Text size="footnote" dimColor>{`${PETS[p.pet as PetKind].label} de rango ${p.petTier}`}</Text></Box>}
              </Box>,
              e.surface === 'terminal' ? dim(`Vida ${p.max}, ataque ${p.attack}, defensa ${p.defense}`) : card(<Box flexDirection="row">{[stat('corazon', p.max, 'Vida'), stat('espada', p.attack, 'Ataque'), stat('armadura', p.defense, 'Defensa')].map(it => <Box width={0} flexGrow={1} flexDirection="column">{it}</Box>)}</Box>),
              p.wed === 'pide' && callCard(row('anillo', `${p.nick} te pidió casamiento`, null, 'Casados pueden cazar en pareja: pegan más fuerte y ganan los dos'), line(button('boda-si', 'Aceptar', () => wedding(p.id, 'pedir'), true), button('boda-no', 'Rechazar', () => wedding(p.id, 'separarse')))),
              wedFor === p.id && card(
                row('anillo', p.wed === 'si' ? `Separarse de ${p.nick}` : p.wed === 'pedido' ? 'Retirar el pedido' : `Pedirle casamiento a ${p.nick}`, null, p.wed === 'si' ? 'Dejan de cazar en pareja. El anillo no vuelve' : p.wed === 'pedido' ? 'El anillo no vuelve' : `El anillo sale ${num(WED.price)} monedas y no se devuelve. Casados cazan en pareja: pegan más fuerte y ganan los dos`),
                line(p.wed === '' && game.coins < WED.price ? dim(`Te faltan ${num(WED.price - game.coins)} monedas`) : button('boda', p.wed === 'si' ? 'Sí, separarme' : p.wed === 'pedido' ? 'Sí, retirarlo' : 'Pedírselo', () => wedding(p.id, p.wed === '' ? 'pedir' : 'separarse'), p.wed === ''), button('boda-cerrar', 'Cancelar', () => { wedFor = 0; redraw() })),
              ),
              diceFor === p.id && !crew!.dice && card(
                row('dado', `Dados contra ${p.nick}`, null, 'Dos dados cada uno. Los dos ponen lo mismo y el que suma más se lleva todo'),
                line(...betSizes(Math.min(game.area, p.area)).map(bet => game.coins >= bet && button(`dados-por-${bet}`, num(bet), async () => { diceOver = null; const error = await readCrew($, 'dados', { what: 'pedir', other: p.id, bet }); if (!error) { diceFor = friendOn = 0; redraw() } }))),
              ),
              grid(3, deeds),
              !p.bot && <Box flexDirection="row" justifyContent="center">
                {dropFor === p.id
                  ? line(button(`quitar-si-${p.id}`, `Sí, quitar a ${p.nick}`, async () => { dropFor = friendOn = 0; await readCrew($, 'quitarAmigo', { other: p.id }) }), button(`quitar-no-${p.id}`, 'No', () => { dropFor = 0; redraw() }))
                  : press(`quitar-${p.id}`, 'Quitar de mis amigos', () => { dropFor = p.id; redraw() }, <Box paddingX="xs" paddingY="xs"><Text size="caption" dimColor>Quitar de mis amigos</Text></Box>)}
              </Box>,
            ]}
          </Box>
        )
      }
      if (shownFriend) return friendPage(shownFriend)
      const friendRow = (p: Crew['players'][number]) => press(`amigo-${p.id}`, `${p.nick}, nivel ${p.level}, área ${p.area}`, () => { friendOn = p.id; giftFor = dropFor = 0; redraw() }, (
        <Box flexDirection="column" width="100%" paddingX="sm" paddingY="xs" borderStyle="round" borderColor="promptBorder">
          {row(friendly(p, 44), p.nick, status(p), `Nivel ${p.level}, área ${p.area}`)}
        </Box>
      ))
      return (
        <Box flexDirection="column" rowGap={1}>
          {eventCards()}
          {presents()}
          {diceCard()}
          {duelCard()}
          {fightCard()}
          {crew.party ? partyCard(crew.party) : lobbyCards()}
          {crew.asks.filter(a => !a.mine).map(a => callCard(row('amigos', `${a.nick} quiere ser tu amigo`, null), line(button(`aceptar-amigo-${a.id}`, 'Aceptar', () => readCrew($, 'aceptarAmigo', { other: a.id }), true), button(`rechazar-amigo-${a.id}`, 'Rechazar', () => readCrew($, 'quitarAmigo', { other: a.id })))))}
          {title('Amigos', `Tu apodo: ${crew.nick}`)}
          {crewError !== '' && <Text color="warning">{crewError}</Text>}
          <Box flexDirection="column" rowGap="sm">
            {mates.map(friendRow)}
            {crew.asks.filter(a => a.mine).map(a => card(row('amigos', a.nick, button(`cancelar-pedido-${a.id}`, 'Cancelar', () => readCrew($, 'quitarAmigo', { other: a.id })), 'Falta que acepte')))}
            {mates.length + crew.asks.length === 0 && dim('Todavía no tenés amigos acá. Pasales tu apodo o agregalos con el suyo.')}
          </Box>
          {field('agregar', 'Agregar: ', 'Su apodo', 'Agregar', nick => readCrew($, 'agregar', { nick }))}
          {mates.length > 0 && stack2(
            title('Tabla', 'Entre tus amigos'),
            card(
              line(...(Object.keys(TABLES) as TableName[]).map(by => button(`tabla-${by}`, TABLES[by].label, () => { tableBy = by; redraw() }, by === tableBy))),
              ...tableOf(crew, tableBy).map((p, i) => row(i < 3 ? 'copa' : '', `${i + 1}º ${p.id === crew!.me ? 'Vos' : p.nick}`, <Text weight={p.id === crew!.me ? 'semibold' : undefined}>{TABLES[tableBy].text(p)}</Text>)),
            ),
          )}
          {!open && game.area === 10 && title(DUO.name, 'De a dos')}
          {!open && game.area === 10 && (ready ? good('Estás listo. Tocá a un amigo para invitarlo.') : stack(dim('Cada uno necesita la espada y la armadura extremas, y una llave.'), keyRow(false, 'duo')))}
        </Box>
      )
    }
    const shownPins = [game.badge, ...game.pins].filter(id => ownsBadge(game, id))
    const inside = (
      <Box flexDirection="column" rowGap={1} paddingX={1} width="100%">
        <Box flexDirection="row" justifyContent="space-between" alignItems="center">
          <Box flexDirection="row" columnGap={1} alignItems="center">
            {twin()}
            <Box flexDirection="column">
              <Box flexDirection="row" columnGap={1} alignItems="center"><Text weight="bold" size="heading" color={tint()}>{nameOf()}</Text>{badgeRow('mia', shownPins, 20)}</Box>
              {badgeNote('mia', shownPins, dim(`Nivel ${game.level}, área ${game.area}`))}
              <Box flexDirection="row" columnGap={1} alignItems="center">
                {button('ver-look', 'Personalizar', () => { bagTab = 'look'; $.ui.invalidate('ui.render') }, bagTab === 'look')}
                {e.surface === 'desktop' ? button('ver-wiki', 'Wiki', () => { void openWiki($) }) : <Link href={wikiOf(bagTab)} label="Wiki" />}
              </Box>
            </Box>
          </Box>
          <Box flexDirection="row" columnGap={1} alignItems="center">
            {icon('moneda', 20)}
            <Text weight="semibold">{brief(game.coins)}{e.surface === 'terminal' ? ' monedas' : ''}</Text>
            {icon('epica', 20)}
            <Text weight="semibold">{num(game.epic)}{e.surface === 'terminal' ? ' épicas' : ''}</Text>
          </Box>
        </Box>
        <Box flexDirection="row" flexWrap={e.surface === 'desktop' ? 'nowrap' : 'wrap'} columnGap={e.surface === 'desktop' ? 0 : 1}>
          {tab('jugar', myTurn() ? 'Jugar (1)' : 'Jugar', 'pelea')}
          {tab('mochila', 'Mochila', 'mochila')}
          {tab('taller', 'Taller', 'taller')}
          {tab('tienda', 'Tienda', 'tienda')}
          {tab('amigos', 'Amigos', 'amigos', openFriends, calls())}
          {tab('historial', 'Historial', 'historial', () => { bagTab = 'historial'; void loadDiary($) })}
        </Box>
        {newBuild && (
          <Box flexDirection="column" rowGap="sm" paddingX="sm" paddingY="sm" borderStyle="round" borderColor="#efb154" backgroundColor={e.surface === 'terminal' ? undefined : '#efb15433'}>
            <Box flexDirection="row" columnGap={1} alignItems="center">
              {signIcon('precaucion', 2)}
              {stack(<Text weight="bold" color="#efb154">{fetched ? 'Ya se instaló. Falta un paso' : 'Hay una versión nueva'}</Text>, <Text size="footnote">{fetched ? `${typed ? 'Pegá' : 'Escribí'} /reload-plugins en el chat${typed ? ' (ya está copiado)' : ''}. Si no lo acepta, abrí una sesión nueva.` : updating ? 'Actualizando, tarda unos segundos…' : 'Tu partida sigue igual.'}</Text>)}
            </Box>
            {!updating && !fetched && line(button('actualizar-clawd', 'Actualizar ahora', () => { void updateSelf($) }, true))}
            {updateError !== '' && <Text size="footnote">{updateError}</Text>}
          </Box>
        )}
        {{ look: looks, jugar: play, mochila: bag, taller: workshop, tienda: shop, amigos: friends, historial: history, navidad: christmas, caballo: stable, oficios: careers, logros: cups, apuestas: casino, mascotas: petPage, gremio: guildPage, coleccion: album, banco: bankPage, alquimia: potions, retos: feats, eternidad: eternalPage, vacio: abyssPage, galaxia: galaxyPage, mejoras: boons, fiesta: feastPage, areas: areasPage, estilo: coolPage, vuelta: comebackPage }[bagTab]()}
      </Box>
    )
    // A click on nothing would give the focus to the root of the drawing, and the app hands it back at every
    // redraw, which moves the scroll. A root that scrolls sideways does not take it; what it holds always fits.
    const tree = e.surface === 'desktop' ? <Box flexDirection="column" width="100%" overflowX="scroll">{inside}</Box> : inside
    bagDrawn = { sign, tree, until: firstDue }
    if (e.surface === 'desktop') drawWhenDue(firstDue)
    return tree
  })
}
