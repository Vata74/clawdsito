import type { ClientModule } from 'claude-code'
import { mixed, shadeOf } from './looks.ts'

/**
 * A clip of Clawd to play here: each frame a string of pairs, colour and length, that fill its rows from
 * left to right. The colours 'skin' and 'shade' take the one being mixed; a blank shows what is behind.
 */
export type Film = { key: string; fps: number; loop: boolean; wide: number; floor: number; sky: string; ground: string; colors: string[]; frames: string[] }
type Bars = { color: string }
type Mix = { part: number }
type Reel = { film: Film; ms: number; at: number; color: string | undefined }
const CODE = 48
/** One pair of a frame: `colour` -1 is nothing. */
export const pair = (colour: number, run: number) => (colour < 0 ? ' ' : String.fromCharCode(CODE + colour)) + String.fromCharCode(CODE + run)

/**
 * What the hand is choosing. The app holds the panel still while the mouse is down on it, all but its
 * controls, and these share this module: so the bars tell the Clawd at the top of the menu through here.
 * It counts until the panel is drawn with another colour than the one it had.
 */
let live: { color: string; held: boolean; seen: string } | null = null
const shownOver = (color: string) => {
  if (live && !live.held && live.seen !== color) live = null
  return live?.color ?? color
}

const PARTS = [['Rojo', '#e0484d'], ['Verde', '#3fb27f'], ['Azul', '#4f9be8']] as const
// where the bars start and end across the region, in hundredths
const [LEFT, RIGHT] = [14, 86]

/** Three bars that paint Clawd. */
const Mixer: ClientModule<Bars, Mix> = ({ color }, surface) => {
  const shown = shownOver(color)
  const part = surface.state?.part ?? 0
  const rgb = [1, 3, 5].map(at => parseInt(shown.slice(at, at + 2), 16))
  const put = (which: number, value: number, held: boolean) => {
    const next = mixed(shown, which, value)
    live = { color: next, held, seen: color }
    surface.setState({ part: which })
    if (next !== shown) surface.post({ color: next })
  }
  surface.onPointer(e => {
    if (e.type === 'enter' || e.type === 'leave' || (e.type !== 'down' && !live?.held)) return
    const across = ((e.fine?.x ?? e.x + 0.5) / Math.max(1, surface.columns)) * 100
    const down = (e.fine?.y ?? e.y + 0.5) / Math.max(1, surface.rows)
    if (e.type === 'down' && across < LEFT - 3) return
    const which = e.type === 'down' ? Math.max(0, Math.min(2, Math.floor(down * 3))) : part
    put(which, ((across - LEFT) / (RIGHT - LEFT)) * 255, e.type !== 'up')
  })
  surface.onKey(({ key, shift }) => {
    if (key === 'up' || key === 'down') return surface.setState({ part: (part + (key === 'up' ? 2 : 1)) % 3 })
    const by = key === 'left' ? -1 : key === 'right' ? 1 : 0
    if (by) put(part, rgb[part]! + by * (shift ? 10 : 1), false)
  })
  const { Box, Text } = surface.elements
  return (
    <Box width="100%" height="100%" flexDirection="column" justifyContent="space-around">
      {PARTS.map(([label, tone], i) => (
        <Box flexDirection="row" alignItems="center" width="100%" height={1}>
          <Box width={0} flexGrow={LEFT}><Text dimColor={i !== part}>{label}</Text></Box>
          <Box width={0} flexGrow={RIGHT - LEFT} flexDirection="row" alignItems="center">
            <Box width={0} flexGrow={rgb[i]!} height={0.4} backgroundColor={tone} />
            <Box width="4%" height={0.9} backgroundColor="text" />
            <Box width={0} flexGrow={255 - rgb[i]!} height={0.4} backgroundColor="promptBorder" />
          </Box>
          <Box width={0} flexGrow={100 - RIGHT} justifyContent="flex-end"><Text dimColor>{String(rgb[i])}</Text></Box>
        </Box>
      ))}
    </Box>
  )
}

const TICK = 40
const frameAt = ({ film, ms }: Reel) => {
  const n = Math.floor((ms * film.fps) / 1000)
  return film.loop ? n % film.frames.length : Math.min(n, film.frames.length - 1)
}
/** Clawd at the top of the menu, playing its clip in the colour the bars are on. */
const Twin: ClientModule<Bars & { film: Film }, Reel> = ({ color, film }, surface) => {
  const { Box } = surface.elements
  const shown = shownOver(color)
  if (!surface.state) surface.every(TICK, () => {
    const was = surface.state
    if (!was) return
    was.ms += TICK
    const at = frameAt(was)
    if (at !== was.at || live?.color !== was.color) surface.setState({ ...was, at, color: live?.color })
  })
  if (surface.state?.film.key !== film.key) surface.setState({ film, ms: 0, at: 0, color: live?.color })
  const frame = film.frames[surface.state?.film.key === film.key ? surface.state.at : 0]!
  const paint = (c: string) => (c === 'skin' ? shown : c === 'shade' ? shadeOf(shown) : c)
  const rows: [string, number][][] = [[]]
  let x = 0
  for (let i = 0; i < frame.length; i += 2) {
    const run = frame.charCodeAt(i + 1) - CODE
    const behind = rows.length <= film.floor ? film.sky : film.ground
    rows.at(-1)!.push([frame[i] === ' ' ? behind : paint(film.colors[frame.charCodeAt(i) - CODE]!), run])
    x += run
    if (x >= film.wide && i + 2 < frame.length) { rows.push([]); x = 0 }
  }
  return (
    <Box flexDirection="column" width="100%" height="100%">
      {rows.map(row => (
        <Box flexDirection="row" width="100%" height={0} flexGrow={1}>
          {row.map(([c, run]) => <Box width={0} flexGrow={run} height="100%" backgroundColor={c || undefined} />)}
        </Box>
      ))}
    </Box>
  )
}

const Painter: ClientModule<Bars & { film?: Film }, any> = (props, surface) => (props.film ? Twin(props as Bars & { film: Film }, surface) : Mixer(props, surface))
export default Painter
