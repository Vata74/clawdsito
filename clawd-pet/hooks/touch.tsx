import type { ClientModule } from 'claude-code'
import { BALL_STEP, flight, type Spot, type Throw } from './ball.ts'
import { FIRST_TOY, TOYS } from './toys.ts'

/**
 * clawdsito's touch layer: an empty region over the band that tells the hooks module which
 * column was clicked; the module decides whether that was Clawd. The ball Clawd plays with is
 * drawn here, or the toy picked instead, so it bounces with no redraw of the band.
 */
type Props = { ball?: Throw | null; from?: number; to?: number; pixels?: boolean } | undefined
type Play = { n: number; path: Spot[]; at: number }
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
  const [cols, rows] = [surface.columns || 1, surface.rows || 1]
  if (!ball || !spot) return <Box width={cols} height={rows} />
  const toy = TOYS[ball.toy ?? FIRST_TOY] ?? TOYS[FIRST_TOY]!
  const tones = (toy.looks[ball.look ?? 0] ?? toy.looks[0]!).tones
  const all = spot.bits ?? [{ x: spot.x, h: spot.h, size: spot.size ?? 1, tone: undefined }]
  if (!props?.pixels) {
    // on its way out: past the ends there is nothing to draw
    const seen = all.filter(it => it.h <= 1 && it.h >= 0 && it.x >= 0 && it.x <= cols - 1)
    const main = Object.values(tones)[0]!.slice(0, 7)
    return (
      <Box width={cols} height={rows}>
        {seen.map(it => (
          <Box position="absolute" left={Math.max(0, Math.min(cols - 1, Math.round(it.x)))} top={Math.round((1 - it.h) * (rows - 1))}><Text color={it.tone ? tones[it.tone] : main}>{!spot.bits && it.size < 0.6 ? '•' : toy.glyph}</Text></Box>
        ))}
      </Box>
    )
  }
  const wide = Math.max(toy.side, cols * CELL)
  const tall = Math.max(2, rows) * LINE
  const before = play!.path[play!.at - 1] ?? spot
  const back = toy.kind === 'avion' && (spot.back ?? (spot.x < before.x || (spot.x === before.x && ball.vx < 0)))
  const whole = toy.arts[spot.art ?? 0]!
  const last = whole.length - 1
  // a ball rolls: a quarter turn every so many cells
  const turn = toy.kind === 'pelota' ? ((Math.floor(spot.x / 1.2) % 4) + 4) % 4 : 0
  const at = (r: number, c: number) => (turn === 0 ? whole[r]![back ? last - c : c]! : turn === 1 ? whole[last - c]![r]! : turn === 2 ? whole[last - r]![last - c]! : whole[c]![last - r]!)
  const art = whole.map((_, r) => [...whole].map((__, c) => tones[at(r, c)]))
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
  /** One piece in its place. The lane's edges cut it: each part of it is as big as what still shows. */
  const piece = (it: (typeof all)[number]) => {
    const size = toy.side * it.size
    const free = it.x * CELL - size / 2
    const left = ball.out ? free : Math.max(0, Math.min(wide - size, free))
    const top = tall - size - it.h * (tall - toy.side)
    const cells = it.tone ? [[tones[it.tone]]] : art
    const part = size / cells.length
    const shown = (start: number, end: number) => cells.map((_, i) => Math.max(0, Math.min(end, start + (i + 1) * part) - Math.max(0, start + i * part)))
    const [across, down] = [shown(left, wide), shown(top, tall)]
    if (!sum(across) || !sum(down)) return null
    // neighbours of one colour go as one
    const runs = (line: (string | undefined)[]) => line.reduce<{ color: string | undefined; broad: number }[]>((out, color, c) => {
      const end = out.at(-1)
      if (end && end.color === color) end.broad += across[c]!
      else out.push({ color, broad: across[c]! })
      return out
    }, [])
    return (
      <Box position="absolute" top={0} left={0} width={cols} height={rows} flexDirection="column">
        <Box height={0} flexGrow={Math.max(0, top)} />
        <Box height={0} flexGrow={sum(down)} width="100%" flexDirection="row">
          <Box width={0} flexGrow={Math.max(0, left)} />
          <Box width={0} flexGrow={sum(across)} height="100%" flexDirection="column">
            {down.map((high, r) => (
              <Box height={0} flexGrow={high} width="100%" flexDirection="row">
                {runs(cells[r]!).map(({ color, broad }) => <Box width={0} flexGrow={broad} height="100%" backgroundColor={color} />)}
              </Box>
            ))}
          </Box>
          <Box width={0} flexGrow={Math.max(0, wide - size - left)} />
        </Box>
        <Box height={0} flexGrow={Math.max(0, tall - size - top)} />
      </Box>
    )
  }
  return <Box width={cols} height={rows} position="relative">{all.map(piece)}</Box>
}

export default Touch
