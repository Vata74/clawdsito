import type { ClientModule } from 'claude-code'

/** How long the wheel turns, in milliseconds. */
export const SPIN = 3_000
const TICK = 40
const WIDE = 25 // the wheel's own pixels, four on screen for each
const TURNS = 5
const FULL = 2 * Math.PI
type Props = { at: number; spot: number; text: string; tone: string; colors: string[] }
type Turn = { at: number; ms: number; from: number }

/** The angle that leaves that place under the arrow, at the top. */
const restAt = (spot: number, places: number) => FULL - ((spot + 0.5) * FULL) / places
/** From where it was, some turns and on to its place, slower and slower. */
function angleOf({ ms, from }: Turn, to: number): number {
  const left = (1 - Math.min(1, ms / SPIN)) ** 3
  const way = ((((to - from) % FULL) + FULL) % FULL) + TURNS * FULL
  return to - way * left
}

/** The wheel of fortune: it turns in here, with no new drawing of the menu, and only tells what came out when it stops. */
const Wheel: ClientModule<Props, Turn> = ({ at, spot, text, tone, colors }, surface) => {
  const to = restAt(spot, colors.length)
  // one that was already still when the menu opened does not turn again
  let turn = surface.state ?? { at, ms: Date.now() - at < 1_000 ? 0 : SPIN, from: 0 }
  if (!surface.state) surface.every(TICK, () => { if (surface.state && surface.state.ms < SPIN) surface.setState({ ...surface.state, ms: surface.state.ms + TICK }) })
  if (turn.at !== at) turn = { at, ms: surface.isMotionReduced ? SPIN : 0, from: turnedTo }
  if (turn !== surface.state) surface.setState(turn)
  const still = turn.ms >= SPIN
  const angle = angleOf(turn, to)
  if (still) turnedTo = to
  const mid = (WIDE - 1) / 2
  const tint = (x: number, y: number) => {
    const [dx, dy] = [x - mid, y - mid]
    const far = Math.hypot(dx, dy)
    // the arrow
    if (y < 4 && Math.abs(dx) <= 3 - y) return '#f2efe6'
    if (far > mid + 0.3) return ''
    if (far > mid - 1) return '#5b4636'
    if (far < 2.6) return '#f2efe6'
    const turned = (((Math.atan2(dx, -dy) - angle) % FULL) + FULL) % FULL
    return colors[Math.floor((turned / FULL) * colors.length) % colors.length]!
  }
  const { Box, Text } = surface.elements
  const rows = Array.from({ length: WIDE }, (_, y) => {
    const row: [string, number][] = []
    for (let x = 0; x < WIDE; x++) {
      const c = tint(x, y)
      if (row.at(-1)?.[0] === c) row.at(-1)![1]++
      else row.push([c, 1])
    }
    return row
  })
  return (
    <Box flexDirection="row" alignItems="center" columnGap={2} width="100%" height="100%">
      <Box flexDirection="column" flexShrink={0} width={11.9} height="100%">
        {rows.map(row => (
          <Box flexDirection="row" width="100%" height={0} flexGrow={1}>
            {row.map(([c, run]) => <Box width={0} flexGrow={run} height="100%" backgroundColor={c || undefined} />)}
          </Box>
        ))}
      </Box>
      <Box flexShrink={1} minWidth={0}><Text color={still && tone ? tone : undefined} dimColor={!still}>{still ? text : 'Girando…'}</Text></Box>
    </Box>
  )
}
let turnedTo = 0
export default Wheel
