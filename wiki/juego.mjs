// Las reglas y los dibujos salen del juego mismo: si cambia un número allá, acá cambia al volver a armar la wiki.
const H = new URL('../clawd-pet/hooks/', import.meta.url).href
const get = name => import(`${H}${name}.ts`)
const names = ['world', 'game', 'dragons', 'kitchen', 'extras', 'horse', 'duel', 'lottery', 'events', 'turns', 'odd', 'relics', 'finds', 'cards', 'pets', 'careers', 'guild', 'galaxy', 'eternity', 'abyss', 'summit', 'rematch', 'boards', 'feasts', 'fairs', 'summer', 'xmas', 'cups', 'flair', 'looks', 'bets', 'crew', 'unlocks', 'scenery', 'hats', 'wardrobe', 'version', 'duo', 'toys', 'tumble']
export const G = Object.assign({}, ...(await Promise.all(names.map(async n => ({ [n]: await get(n) })))))
export const { ICONS } = await get('icons')
export const { GAME_SPRITES } = await get('game-sprites')
export const { SPRITES, CLIPS } = await get('sprites')
