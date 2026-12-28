// Lo que suena en los reproductores de la compu (Spotify, el navegador, VLC…), leído con playerctl.
export type Song = { player: string; title: string; artist: string; playing: boolean }

export const MUSIC_COMMANDS = { pausa: 'play-pause', siguiente: 'next', anterior: 'previous' } as const
export type MusicAction = keyof typeof MUSIC_COMMANDS
export const READ_SONG = ['playerctl', '-a', 'metadata', '--format', '{{playerInstance}}\t{{status}}\t{{artist}}\t{{title}}']

/** El reproductor que está sonando; si ninguno suena, el primero en pausa. */
export function parseSong(stdout: string): Song | null {
  const songs = stdout.split('\n').map(line => line.split('\t')).filter(p => p.length === 4 && p[0] && p[3]!.trim())
    .filter(p => p[1] === 'Playing' || p[1] === 'Paused')
    .map(([player, status, artist, title]) => ({ player: player!, title: title!.trim(), artist: artist!.trim(), playing: status === 'Playing' }))
  return songs.find(s => s.playing) ?? songs[0] ?? null
}

const cut = (text: string, max: number) => ([...text].length > max ? `${[...text].slice(0, max - 1).join('').trimEnd()}…` : text)

/** "♪ El Perdón · Nicky Jam": sin los "(feat. …)" del título, y sin el artista donde no hay lugar. */
export function songLine(song: Song, columns: number): string {
  const title = song.title.replace(/\s*[([](feat|ft|with|con)\b[^)\]]*[)\]]/gi, '').trim() || song.title
  if (columns < 100) return `♪ ${cut(title, 18)}`
  return `♪ ${cut(title, 28)}${song.artist ? ` · ${cut(song.artist, 20)}` : ''}`
}
