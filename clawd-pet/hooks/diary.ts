/** El historial: lo último que le pasó a Clawd, para leerlo en el menú. Se guarda en esta computadora. */
export type Bit = [text: string, tone: 'vida' | 'xp' | 'monedas' | 'cosa']
export const TALES = {
  batalla: { label: 'Batalla', color: '#e06c5a', icon: 'pelea' },
  aventura: { label: 'Aventura', color: '#e08a4b', icon: 'aventura' },
  dragon: { label: 'Dragón', color: '#4fa88a', icon: 'dragon' },
  duelo: { label: 'Duelo', color: '#a583d6', icon: 'espada' },
  regalo: { label: 'Regalo', color: '#d9a13b', icon: 'regalo' },
  trabajo: { label: 'Trabajo', color: '#7fa650', icon: 'hacha' },
  evento: { label: 'Evento', color: '#d4699b', icon: 'estrella' },
  caballo: { label: 'Caballo', color: '#be8433', icon: 'caballo' },
  mascota: { label: 'Mascotas', color: '#e08a3c', icon: 'gato' },
  gremio: { label: 'Gremio', color: '#8d939e', icon: 'castillo' },
  coleccion: { label: 'Colección', color: '#8a5fb0', icon: 'carta' },
  premio: { label: 'Premio', color: '#d9a13b', icon: 'moneda' },
  nivel: { label: 'Nivel', color: '#5b9bd5', icon: 'clawd' },
  navidad: { label: 'Navidad', color: '#c8503f', icon: 'regalo0' },
  amigo: { label: 'Amigos', color: '#5b9bd5', icon: 'amigos' },
} as const
export type Tale = { at: number; id: string; kind: keyof typeof TALES; text: string; icon: string; bits: Bit[] }
export const MOST = 80
const TONES = ['vida', 'xp', 'monedas', 'cosa']
/** Lo guardado, sin lo que no tenga la forma esperada. */
export const asTales = (raw: unknown): Tale[] => (Array.isArray(raw) ? raw : [])
  .filter(t => t && typeof t.at === 'number' && typeof t.text === 'string' && Object.hasOwn(TALES, t.kind))
  .map(t => ({
    at: t.at, id: String(t.id ?? ''), kind: t.kind, text: t.text, icon: typeof t.icon === 'string' ? t.icon : '',
    bits: (Array.isArray(t.bits) ? t.bits : []).filter((b: any) => Array.isArray(b) && typeof b[0] === 'string' && TONES.includes(b[1])),
  })).slice(-MOST)
/** Agrega algo; lo que ya está anotado, por otra sesión abierta, no se repite. */
export const addTale = (old: Tale[], tale: Tale): Tale[] => (tale.id && old.some(t => t.id === tale.id) ? old : [...old, tale].slice(-MOST))
const midnight = (at: number) => new Date(at).setHours(0, 0, 0, 0)
export function dayLabel(at: number, now: number): string {
  const days = Math.round((midnight(now) - midnight(at)) / 86_400_000)
  const d = new Date(at)
  return days <= 0 ? 'Hoy' : days === 1 ? 'Ayer' : `${d.getDate()}/${d.getMonth() + 1}`
}
export const hourOf = (at: number) => `${new Date(at).getHours()}:${String(new Date(at).getMinutes()).padStart(2, '0')}`
