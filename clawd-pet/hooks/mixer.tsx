import type { ClientModule } from 'claude-code'
import { mixed, shadeOf } from './looks.ts'

/** Clawd as rows of runs, `[colour, length]`: 'skin' and 'shade' take the colour being mixed, '' is nothing. */
export type Art = [string, number][][]
type Props = { color: string; art: Art }
type Mix = { color: string; part: number; held: boolean; seen: string }

const PARTS = [['Rojo', '#e0484d'], ['Verde', '#3fb27f'], ['Azul', '#4f9be8']] as const
// where the bars start and end across the region, in hundredths
const [LEFT, RIGHT] = [42, 88]

/**
 * Clawd and three bars that paint it. The app holds a panel still while the mouse is down on it, all but the
 * control itself: so what has to move with the hand, Clawd and the figures too, is drawn in here.
 */
const Mixer: ClientModule<Props, Mix> = ({ color, art }, surface) => {
  const mix = surface.state
  // what the hand just chose, until the module's answer to it arrives
  const shown = mix && (mix.held || mix.seen === color) ? mix.color : color
  const part = mix?.part ?? 0
  const rgb = [1, 3, 5].map(at => parseInt(shown.slice(at, at + 2), 16))
  const put = (which: number, value: number, held: boolean) => {
    const next = mixed(shown, which, value)
    surface.setState({ color: next, part: which, held, seen: color })
    if (next !== shown) surface.post({ color: next })
  }
  surface.onPointer(e => {
    if (e.type === 'enter' || e.type === 'leave' || (e.type !== 'down' && !mix?.held)) return
    const across = ((e.fine?.x ?? e.x + 0.5) / Math.max(1, surface.columns)) * 100
    const down = (e.fine?.y ?? e.y + 0.5) / Math.max(1, surface.rows)
    if (e.type === 'down' && across < LEFT - 3) return
    const which = e.type === 'down' ? Math.max(0, Math.min(2, Math.floor(down * 3))) : part
    put(which, ((across - LEFT) / (RIGHT - LEFT)) * 255, e.type !== 'up')
  })
  surface.onKey(({ key, shift }) => {
    if (key === 'up' || key === 'down') return surface.setState({ color: shown, part: (part + (key === 'up' ? 2 : 1)) % 3, held: false, seen: color })
    const by = key === 'left' ? -1 : key === 'right' ? 1 : 0
    if (by) put(part, rgb[part]! + by * (shift ? 10 : 1), false)
  })
  const { Box, Text } = surface.elements
  const paint = (c: string) => (c === 'skin' ? shown : c === 'shade' ? shadeOf(shown) : c)
  return (
    <Box flexDirection="row" width="100%" height="100%" alignItems="center">
      <Box width="24%" flexDirection="column">
        {art.map(row => (
          <Box flexDirection="row" width="100%" height={0.15}>
            {row.map(([c, run]) => <Box width={0} flexGrow={run} height={0.15} backgroundColor={c ? paint(c) : undefined} />)}
          </Box>
        ))}
      </Box>
      <Box width="4%" />
      <Box width="72%" height="100%" flexDirection="column" justifyContent="space-around">
        {PARTS.map(([label, tone], i) => (
          <Box flexDirection="row" alignItems="center" width="100%" height={1}>
            <Box width={0} flexGrow={LEFT - 28}><Text dimColor={i !== part}>{label}</Text></Box>
            <Box width={0} flexGrow={RIGHT - LEFT} flexDirection="row" alignItems="center">
              <Box width={0} flexGrow={rgb[i]!} height={0.4} backgroundColor={tone} />
              <Box width="5%" height={0.9} backgroundColor="text" />
              <Box width={0} flexGrow={255 - rgb[i]!} height={0.4} backgroundColor="promptBorder" />
            </Box>
            <Box width={0} flexGrow={100 - RIGHT} justifyContent="flex-end"><Text dimColor>{String(rgb[i])}</Text></Box>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

export default Mixer
