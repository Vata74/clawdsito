import type { ClientModule } from 'claude-code'
import { clockText } from './clocktext.ts'

/** Around the moment something ends, in a text of the menu: this module writes there how long is left. */
export const moment = (at: number) => `⟦${Math.round(at)}⟧`
export const hasMoment = (text: string) => text.includes('⟦')
export type Look = { dimColor?: boolean; color?: string; size?: 'footnote' | 'caption'; weight?: 'medium' }

/**
 * A line of the menu that counts down by itself. The app swaps the whole menu for each new drawing, and one that
 * is scrolled down jumps up: so there the menu holds still, and what counts does it in here.
 */
const latest = new WeakMap<object, string>()
const Clock: ClientModule<{ text: string; look: Look }, string> = ({ text, look }, surface) => {
  latest.set(surface, text)
  const told = () => latest.get(surface)!.replace(/⟦(\d+)⟧/g, (_, at) => clockText(Math.max(0, +at - Date.now())))
  // one timer for as long as it lives, on whatever text it was last given
  if (surface.state === undefined) surface.every(500, () => {
    const now = told()
    if (now !== surface.state) surface.setState(now)
  })
  const { Text } = surface.elements
  return <Text {...look}>{told()}</Text>
}
export default Clock
