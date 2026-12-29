import type { ClientModule } from 'claude-code'
import { BALL_STEP, flight, type Spot, type Throw } from './ball.ts'

/**
 * clawdsito's touch layer: an empty region over the band that tells the hooks module which
 * column was clicked; the module decides whether that was Clawd. The ball Clawd plays with is
 * drawn here, so it bounces with no redraw of the band.
 */
type Props = { ball?: Throw | null; from?: number; to?: number; pixels?: boolean } | undefined
type Play = { n: number; path: Spot[]; at: number }
const ART = ['..rrww..', '.rrrwwb.', 'yrrrwbbb', 'yyrrwbbb', 'yyyWWbbB', 'yyWwrrBB', '.Wwwrrr.', '..wwrr..']
const TONES: Record<string, string> = { r: '#e0484d', w: '#f7f4ea', W: '#d9d3c0', b: '#4f9be8', B: '#2f6fb5', y: '#efb154' }
const SIDE = 15 // the ball's side in pixels, on a lane of CELL-wide cells
const CELL = 8
const LINE = 20

const Touch: ClientModule<any, Play> = (props: Props, surface) => {
  const ball = props?.ball ?? null
  const [from, to] = [props?.from ?? 0, props?.to ?? surface.columns]
  if (surface.state === undefined) {
    surface.setState({ n: 0, path: [], at: 0 })
    surface.every(BALL_STEP, () => {
      const was = surface.state
      if (was && was.at < was.path.length - 1) surface.setState({ ...was, at: was.at + 1 })
    })
  } else if (ball && surface.state.n !== ball.n) {
    const path = flight(ball, from, to)
    surface.setState({ n: ball.n, path, at: surface.isMotionReduced ? path.length - 1 : 0 })
  }
  surface.onPointer(e => {
    if (e.type === 'down') surface.post({ x: Math.floor(e.fine?.x ?? e.x), y: e.y })
  })
  const { Box, Text } = surface.elements
  const play = surface.state
  const spot = ball && play?.n === ball.n ? play.path[play.at] : undefined
  // on its way out: past the ends there is nothing to draw
  if (!spot || (!props?.pixels && (spot.h > 1 || spot.x < 0 || spot.x > surface.columns - 1))) return <Box width={surface.columns || 1} height={surface.rows || 1} />
  if (!props?.pixels) {
    const rows = surface.rows || 1
    return (
      <Box width={surface.columns || 1} height={rows}>
        <Box position="absolute" left={Math.max(0, Math.min(surface.columns - 1, Math.round(spot.x)))} top={Math.round((1 - spot.h) * (rows - 1))}><Text color={TONES.r}>{(spot.size ?? 1) < 0.6 ? '•' : '●'}</Text></Box>
      </Box>
    )
  }
  const size = SIDE * (spot.size ?? 1)
  const wide = Math.max(SIDE, surface.columns * CELL)
  const tall = Math.max(2, surface.rows) * LINE
  const free = spot.x * CELL - size / 2
  const left = ball?.out ? free : Math.max(0, Math.min(wide - size, free))
  const top = tall - size - spot.h * (tall - SIDE)
  // leaving, the lane's edges cut it: each piece of the ball is as big as what still shows of it
  const piece = size / ART.length
  const shown = (start: number, end: number) => ART.map((_, i) => Math.max(0, Math.min(end, start + (i + 1) * piece) - Math.max(0, start + i * piece)))
  const [across, down] = [shown(left, wide), shown(top, tall)]
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
  const nothing = <Box width={surface.columns || 1} height={surface.rows || 1} />
  if (!sum(across) || !sum(down)) return nothing
  // it rolls: a quarter turn every so many cells
  const turn = ((Math.floor(spot.x / 1.2) % 4) + 4) % 4
  const last = ART.length - 1
  const at = (r: number, c: number) => (turn === 0 ? ART[r]![c]! : turn === 1 ? ART[last - c]![r]! : turn === 2 ? ART[last - r]![last - c]! : ART[c]![last - r]!)
  return (
    <Box width={surface.columns || 1} height={surface.rows || 1} flexDirection="column">
      <Box height={0} flexGrow={Math.max(0, top)} />
      <Box height={0} flexGrow={sum(down)} width="100%" flexDirection="row">
        <Box width={0} flexGrow={Math.max(0, left)} />
        <Box width={0} flexGrow={sum(across)} height="100%" flexDirection="column">
          {down.map((high, r) => (
            <Box height={0} flexGrow={high} width="100%" flexDirection="row">
              {across.map((broad, c) => <Box width={0} flexGrow={broad} height="100%" backgroundColor={TONES[at(r, c)]} />)}
            </Box>
          ))}
        </Box>
        <Box width={0} flexGrow={Math.max(0, wide - size - left)} />
      </Box>
      <Box height={0} flexGrow={Math.max(0, tall - size - top)} />
    </Box>
  )
}

export default Touch
