const DEEZER_API_BASE = "https://api.deezer.com";
/**
 * Search for tracks on Deezer
 * @param query - Search query (song title, artist, album)
 * @param limit - Number of results (default: 30)
 */
export async function searchTracks(query, limit = 30) {
    try {
        const params = new URLSearchParams({
            q: query,
            limit: limit.toString(),
            index: "0",
        });
        const response = await fetch(`${DEEZER_API_BASE}/search/track?${params.toString()}`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        const data = await response.json();
        return data.data || [];
    }
    catch (error) {
        console.error("Error searching tracks:", error);
        return [];
    }
}
/**
 * Get an artist's top tracks
 * @param artistId - Deezer artist ID
 * @param limit - Number of results (default: 30)
 */
export async function getArtistTopTracks(artistId, limit = 30) {
    try {
        const params = new URLSearchParams({
            limit: limit.toString(),
        });
        const response = await fetch(`${DEEZER_API_BASE}/artist/${artistId}/top?${params.toString()}`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        const data = await response.json();
        return data.data || [];
    }
    catch (error) {
        console.error("Error fetching artist top tracks:", error);
        return [];
    }
}
/**
 * Get an album's tracks
 * @param albumId - Deezer album ID
 */
export async function getAlbumTracks(albumId) {
    try {
        const response = await fetch(`${DEEZER_API_BASE}/album/${albumId}/tracks`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        const data = await response.json();
        return data.data || [];
    }
    catch (error) {
        console.error("Error fetching album tracks:", error);
        return [];
    }
}
/**
 * Get artist information
 * @param artistId - Deezer artist ID
 */
export async function getArtist(artistId) {
    try {
        const response = await fetch(`${DEEZER_API_BASE}/artist/${artistId}`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        return await response.json();
    }
    catch (error) {
        console.error("Error fetching artist:", error);
        return null;
    }
}
/**
 * Get a track by its Deezer ID
 * @param trackId - Deezer track ID
 */
export async function getTrackById(trackId) {
    try {
        const response = await fetch(`${DEEZER_API_BASE}/track/${trackId}`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        return await response.json();
    }
    catch (error) {
        console.error("Error fetching track by id:", error);
        return null;
    }
}
/**
 * Get popular playlists
 * @param limit - Number of results (default: 30)
 */
export async function getPopularPlaylists(limit = 30) {
    try {
        const params = new URLSearchParams({
            limit: limit.toString(),
        });
        const response = await fetch(`${DEEZER_API_BASE}/playlist/908622912/tracks?${params.toString()}`);
        if (!response.ok) {
            throw new Error(`Deezer API error: ${response.statusText}`);
        }
        const data = await response.json();
        return data.data || [];
    }
    catch (error) {
        console.error("Error fetching popular playlists:", error);
        return [];
    }
}
