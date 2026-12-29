import type { ClientModule } from 'claude-code'

/** How long the giant die rolls, in milliseconds. */
export const ROLL = 2_200
type Props = { at: number; face: number; sides: number; text: string; tone: string }
type Turn = { at: number; ms: number }
const STEP = 40

/** The giant die: numbers go by, slower and slower, up to the one that came out. Like the wheel, with no new drawing of the menu. */
const Roll: ClientModule<Props, Turn> = ({ at, face, sides, text, tone }, surface) => {
  let turn = surface.state ?? { at, ms: Date.now() - at < 1_000 ? 0 : ROLL }
  if (!surface.state) surface.every(STEP, () => { if (surface.state && surface.state.ms < ROLL) surface.setState({ ...surface.state, ms: surface.state.ms + STEP }) })
  if (turn.at !== at) turn = { at, ms: surface.isMotionReduced ? ROLL : 0 }
  if (turn !== surface.state) surface.setState(turn)
  const still = turn.ms >= ROLL
  // how many numbers went by: many at first, a few at the end
  const passed = Math.floor(24 * (1 - (1 - Math.min(1, turn.ms / ROLL)) ** 2))
  const shown = still ? face : 1 + ((face + (passed + 1) * 7919) % sides)
  const { Box, Text } = surface.elements
  return (
    <Box flexDirection="row" alignItems="center" columnGap={2} width="100%" height="100%">
      <Box flexShrink={0} minWidth={7} height={2} paddingX={1} alignItems="center" justifyContent="center" backgroundColor="#f2efe6">
        <Text bold color="#2b2420">{String(shown)}</Text>
      </Box>
      <Box flexShrink={1} minWidth={0}><Text color={still && tone ? tone : undefined} dimColor={!still}>{still ? text : 'Rodando…'}</Text></Box>
    </Box>
  )
}
export default Roll
