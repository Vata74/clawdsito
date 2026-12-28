import type { ClientModule } from 'claude-code'

type Props = { value: number; color: string }
type Drag = { value: number; held: boolean; seen: number }

/** A bar from 0 to 255 that is clicked or dragged, and moved one by one with the arrow keys. */
const Slider: ClientModule<Props, Drag> = ({ value, color }, surface) => {
  const drag = surface.state
  // what the hand just chose, until the module's answer to it arrives
  const shown = drag && (drag.held || drag.seen === value) ? drag.value : value
  const put = (next: number, held: boolean) => {
    const to = Math.max(0, Math.min(255, Math.round(next)))
    surface.setState({ value: to, held, seen: value })
    if (to !== shown) surface.post({ value: to })
  }
  surface.onPointer(e => {
    if (e.type === 'enter' || e.type === 'leave' || (e.type === 'move' && !drag?.held)) return
    put(((e.fine?.x ?? e.x + 0.5) / Math.max(1, surface.columns)) * 255, e.type !== 'up')
  })
  surface.onKey(({ key, shift }) => {
    const by = key === 'left' || key === 'down' ? -1 : key === 'right' || key === 'up' ? 1 : 0
    if (by) put(shown + by * (shift ? 10 : 1), false)
  })
  const { Box } = surface.elements
  const part = Math.round((shown / 255) * 96)
  return (
    <Box flexDirection="row" alignItems="center" width="100%" height={1}>
      {part > 0 && <Box width={`${part}%`} height={0.4} backgroundColor={color} />}
      <Box width="4%" height={0.9} backgroundColor="text" />
      {part < 96 && <Box width={`${96 - part}%`} height={0.4} backgroundColor="promptBorder" />}
    </Box>
  )
}

export default Slider
