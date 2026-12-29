/** "4:09", "2 h 15 min" o "3 días". Aparte de las reglas: también lo usa el reloj del menú. */
export const clockText = (ms: number) => {
  const s = Math.ceil(ms / 1000)
  if (s >= 48 * 3600) return `${Math.ceil(s / 86_400)} días`
  if (s >= 3600) return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
