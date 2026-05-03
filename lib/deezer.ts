const DEEZER_API_BASE = "https://api.deezer.com"

export interface DeezerTrack {
  id: number
  title: string
  duration: number
  preview: string
  artist: {
    id: number
    name: string
  }
  album: {
    id: number
    title: string
    cover_medium: string
    release_date: string
    genre_id?: number
  }
  genre_id?: number
}

export interface DeezerArtist {
  id: number
  name: string
  picture_medium: string
}

export interface DeezerAlbum {
  id: number
  title: string
  cover_medium: string
  release_date: string
}

export interface DeezerSearchResponse {
  data: DeezerTrack[]
  total: number
  next?: string
}

/**
 * Search for tracks on Deezer
 * @param query - Search query (song title, artist, album)
 * @param limit - Number of results (default: 30)
 */
export async function searchTracks(
  query: string,
  limit: number = 30
): Promise<DeezerTrack[]> {
  try {
    const params = new URLSearchParams({
      q: query,
      limit: limit.toString(),
      index: "0",
    })

    const response = await fetch(
      `${DEEZER_API_BASE}/search/track?${params.toString()}`
    )

    if (!response.ok) {
      throw new Error(`Deezer API error: ${response.statusText}`)
    }

    const data: DeezerSearchResponse = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error searching tracks:", error)
    return []
  }
}

/**
 * Get an artist's top tracks
 * @param artistId - Deezer artist ID
 * @param limit - Number of results (default: 30)
 */
export async function getArtistTopTracks(
  artistId: number,
  limit: number = 30
): Promise<DeezerTrack[]> {
  try {
    const params = new URLSearchParams({
      limit: limit.toString(),
    })

    const response = await fetch(
      `${DEEZER_API_BASE}/artist/${artistId}/top?${params.toString()}`
    )

    if (!response.ok) {
      throw new Error(`Deezer API error: ${response.statusText}`)
    }

    const data: { data: DeezerTrack[] } = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching artist top tracks:", error)
    return []
  }
}

/**
 * Get an album's tracks
 * @param albumId - Deezer album ID
 */
export async function getAlbumTracks(albumId: number): Promise<DeezerTrack[]> {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/album/${albumId}/tracks`)

    if (!response.ok) {
      throw new Error(`Deezer API error: ${response.statusText}`)
    }

    const data: { data: DeezerTrack[] } = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching album tracks:", error)
    return []
  }
}

/**
 * Get artist information
 * @param artistId - Deezer artist ID
 */
export async function getArtist(artistId: number): Promise<DeezerArtist | null> {
  try {
    const response = await fetch(`${DEEZER_API_BASE}/artist/${artistId}`)

    if (!response.ok) {
      throw new Error(`Deezer API error: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching artist:", error)
    return null
  }
}

/**
 * Get popular playlists
 * @param limit - Number of results (default: 30)
 */
export async function getPopularPlaylists(
  limit: number = 30
): Promise<DeezerTrack[]> {
  try {
    const params = new URLSearchParams({
      limit: limit.toString(),
    })

    const response = await fetch(
      `${DEEZER_API_BASE}/playlist/908622912/tracks?${params.toString()}`
    )

    if (!response.ok) {
      throw new Error(`Deezer API error: ${response.statusText}`)
    }

    const data: { data: DeezerTrack[] } = await response.json()
    return data.data || []
  } catch (error) {
    console.error("Error fetching popular playlists:", error)
    return []
  }
}
