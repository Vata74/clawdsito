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
  if (!spot) return <Box width={surface.columns || 1} height={surface.rows || 1} />
  if (!props?.pixels) {
    const rows = surface.rows || 1
    return (
      <Box width={surface.columns || 1} height={rows}>
        <Box position="absolute" left={Math.max(0, Math.min(surface.columns - 1, Math.round(spot.x)))} top={Math.round((1 - spot.h) * (rows - 1))}><Text color={TONES.r}>●</Text></Box>
      </Box>
    )
  }
  const wide = Math.max(SIDE, surface.columns * CELL)
  const left = Math.max(0, Math.min(wide - SIDE, spot.x * CELL - SIDE / 2))
  const tall = Math.max(2, surface.rows) * LINE
  const under = spot.h * (tall - SIDE)
  // it rolls: a quarter turn every so many cells
  const turn = ((Math.floor(spot.x / 1.2) % 4) + 4) % 4
  const last = ART.length - 1
  const at = (r: number, c: number) => (turn === 0 ? ART[r]![c]! : turn === 1 ? ART[last - c]![r]! : turn === 2 ? ART[last - r]![last - c]! : ART[c]![last - r]!)
  return (
    <Box width={surface.columns || 1} height={surface.rows || 1} flexDirection="column">
      <Box height={0} flexGrow={tall - SIDE - under} />
      <Box height={0} flexGrow={SIDE} width="100%" flexDirection="row">
        <Box width={0} flexGrow={left} />
        <Box width={0} flexGrow={SIDE} height="100%" flexDirection="column">
          {ART.map((_, r) => (
            <Box height={0} flexGrow={1} width="100%" flexDirection="row">
              {ART.map((_, c) => <Box width={0} flexGrow={1} height="100%" backgroundColor={TONES[at(r, c)]} />)}
            </Box>
          ))}
        </Box>
        <Box width={0} flexGrow={wide - SIDE - left} />
      </Box>
      <Box height={0} flexGrow={under} />
    </Box>
  )
}

export default Touch
