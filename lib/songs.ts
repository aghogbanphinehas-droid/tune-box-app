import type { DeezerTrack } from "./deezer"
import { searchTracks as deezerSearch, getPopularPlaylists } from "./deezer"

export type Song = {
  id: number
  title: string
  artist: string
  album: string
  genre: string
  releaseYear: number
  coverImage: string
  audioPreview: string
  duration: string
  rating: number
  keywords: string[]
}

/**
 * Map Deezer genre IDs to genre names
 */
const GENRE_MAP: Record<number, string> = {
  0: "All",
  1: "Pop",
  2: "Rock",
  3: "Hip Hop",
  4: "R&B",
  5: "Jazz",
  6: "Electronic",
  7: "Classical",
  8: "Country",
  9: "Alternative",
  10: "Indie",
  11: "Soul",
  12: "Funk",
  13: "Metal",
  14: "Reggae",
  15: "Folk",
  16: "Latin",
  17: "Dance",
  18: "Blues",
  19: "Soundtrack",
  20: "Comedy",
  21: "World",
}

/**
 * Get genre name from ID or return a default
 */
function getGenreNameFromId(genreId?: number): string {
  if (!genreId) return "Pop"
  return GENRE_MAP[genreId] || "Pop"
}

/**
 * Convert Deezer track to Song format
 */
export function convertDeezerTrackToSong(track: DeezerTrack): Song {
  const releaseDate = new Date(track.album.release_date)
  const releaseYear = isNaN(releaseDate.getTime())
    ? new Date().getFullYear()
    : releaseDate.getFullYear()

  const minutes = Math.floor(track.duration / 60)
  const seconds = track.duration % 60
  const duration = `${minutes}:${seconds.toString().padStart(2, "0")}`

  // Prefer track genre_id over album genre_id
  const genreId = track.genre_id || track.album.genre_id
  const genre = getGenreNameFromId(genreId)

  return {
    id: track.id,
    title: track.title,
    artist: track.artist.name,
    album: track.album.title,
    genre,
    releaseYear,
    coverImage: track.album.cover_medium,
    audioPreview: track.preview || "",
    duration,
    rating: 4.5,
    keywords: [
      track.title.toLowerCase(),
      track.artist.name.toLowerCase(),
      track.album.title.toLowerCase(),
      genre.toLowerCase(),
    ],
  }
}

/**
 * Search for songs using the API route (client-side)
 */
export async function searchSongs(query: string): Promise<Song[]> {
  try {
    const params = new URLSearchParams({ q: query, limit: "50" })
    const response = await fetch(`/api/search?${params.toString()}`)
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }
    
    const data = await response.json()
    return data.data?.map(convertDeezerTrackToSong) || []
  } catch (error) {
    console.error("Error searching songs:", error)
    return []
  }
}

/**
 * Get popular songs from Deezer (server-side, used during page generation)
 */
export async function getPopularSongs(): Promise<Song[]> {
  try {
    const tracks = await getPopularPlaylists(50)
    return tracks.map(convertDeezerTrackToSong)
  } catch (error) {
    console.error("Error fetching popular songs:", error)
    return []
  }
}

// Mock song data cache for local operations
let cachedSongs: Song[] = []

export function setCachedSongs(songs: Song[]): void {
  cachedSongs = songs
}

export function getCachedSongs(): Song[] {
  return cachedSongs
}

export function getSongById(id: number): Song | undefined {
  return cachedSongs.find((song) => song.id === id)
}

export function getAllGenres(): string[] {
  return Array.from(new Set(cachedSongs.map((s) => s.genre))).sort()
}

export function getAllArtists(): string[] {
  return Array.from(new Set(cachedSongs.map((s) => s.artist))).sort()
}
