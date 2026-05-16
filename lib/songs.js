import { getPopularPlaylists, getTrackById } from "./deezer";

export const DEFAULT_COVER_IMAGE = "/music-icon.png";
export const DEFAULT_AUDIO_PREVIEW = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export const DEFAULT_SONGS = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "Pop",
    releaseYear: 2020,
    coverImage: "https://cdn-images.dzcdn.net/images/cover/a38ef87aa2917be1fe62866357f8ade1/500x500-000000-80-0-0.jpg",
    audioPreview: "https://wee-amber-pgnbz8lzxo.edgeone.app/1b27825bf63c36edcdc7fac9f920214e.mp3",
    duration: "0:29",
    rating: 4.7,
    keywords: ["pop", "synthwave", "hit", "2020"],
  },
  {
    id: 2,
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    genre: "Pop",
    releaseYear: 2020,
    coverImage: "https://cdn-images.dzcdn.net/images/cover/dcacd1ec05df9b16b85f0d2b71816b55/500x500-000000-80-0-0.jpg",
    audioPreview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "3:23",
    rating: 4.8,
    keywords: ["pop", "disco", "dance", "2020"],
  },
  {
    id: 3,
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    genre: "Pop",
    releaseYear: 2022,
    coverImage: "https://cdn-images.dzcdn.net/images/cover/b0e936124f59e669ddba02ebe5893f95/500x500-000000-80-0-0.jpg",
    audioPreview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "2:47",
    rating: 4.6,
    keywords: ["pop", "indie pop", "2022", "nostalgic"],
  },
  {
    id: 4,
    title: "Flowers",
    artist: "Miley Cyrus",
    album: "Endless Summer Vacation",
    genre: "Pop",
    releaseYear: 2023,
    coverImage: "https://upload.wikimedia.org/wikipedia/en/0/00/Miley_Cyrus_-_Flowers_%28digital_single%29.png",
    audioPreview: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    duration: "3:20",
    rating: 4.5,
    keywords: ["pop", "disco", "empowerment", "2023"],
  },
];
/**
 * Map Deezer genre IDs to genre names
 */
const GENRE_MAP = {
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
};
/**
 * Get genre name from ID or return a default
 */
function getGenreNameFromId(genreId) {
    if (!genreId)
        return "Pop";
    return GENRE_MAP[genreId] || "Pop";
}
/**
 * Convert Deezer track to Song format
 */
export function convertDeezerTrackToSong(track) {
    const releaseDate = new Date(track.album?.release_date ?? Date.now());
    const releaseYear = isNaN(releaseDate.getTime())
        ? new Date().getFullYear()
        : releaseDate.getFullYear();
    const minutes = Math.floor((track.duration || 0) / 60);
    const seconds = (track.duration || 0) % 60;
    const duration = `${minutes}:${seconds.toString().padStart(2, "0")}`;
    // Prefer track genre_id over album genre_id
    const genreId = track.genre_id || track.album?.genre_id;
    const genre = getGenreNameFromId(genreId);
    const artistName = track.artist?.name || "Unknown Artist";
    const albumTitle = track.album?.title || "Unknown Album";
    return {
        id: track.id,
        title: track.title || "Untitled",
        artist: artistName,
        album: albumTitle,
        genre,
        releaseYear,
        coverImage: track.album?.cover_medium || DEFAULT_COVER_IMAGE,
        audioPreview: track.preview || "",
        duration,
        rating: 4.5,
        keywords: [
            (track.title || "").toLowerCase(),
            artistName.toLowerCase(),
            albumTitle.toLowerCase(),
            genre.toLowerCase(),
        ],
    };
}
/**
 * Search for songs using the API route (client-side)
 */
export async function searchSongs(query) {
    try {
        const params = new URLSearchParams({ q: query, limit: "50" });
        const response = await fetch(`/api/search?${params.toString()}`);
        if (!response.ok) {
            throw new Error(`API error: ${response.statusText}`);
        }
        const data = await response.json();
        const results = data.data?.map(convertDeezerTrackToSong) || [];
        return results.length ? results : filterDefaultSongs(query);
    }
    catch (error) {
        console.warn("Search API unavailable, using local songs:", error.message);
        return filterDefaultSongs(query);
    }
}
/**
 * Filter DEFAULT_SONGS locally by query (fallback when API is unavailable)
 */
function filterDefaultSongs(query) {
    const q = query.toLowerCase();
    return DEFAULT_SONGS.filter((song) =>
        song.title.toLowerCase().includes(q) ||
        song.artist.toLowerCase().includes(q) ||
        song.album.toLowerCase().includes(q) ||
        song.genre.toLowerCase().includes(q) ||
        song.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
}
/**
 * Get popular songs from Deezer (server-side, used during page generation)
 */
export async function getPopularSongs() {
    try {
        const tracks = await getPopularPlaylists(50);
        const songs = tracks.map(convertDeezerTrackToSong);
        return songs.length ? songs : DEFAULT_SONGS;
    }
    catch (error) {
        console.error("Error fetching popular songs:", error);
        return DEFAULT_SONGS;
    }
}
// Mock song data cache for local operations
let cachedSongs = [];
export function setCachedSongs(songs) {
    cachedSongs = songs;
}
export function getCachedSongs() {
    return cachedSongs;
}
export async function getSongByIdFromApi(id) {
    // Check DEFAULT_SONGS first for local IDs that aren't real Deezer IDs
    const defaultSong = DEFAULT_SONGS.find((song) => song.id === id);
    if (defaultSong)
        return defaultSong;
    const track = await getTrackById(id);
    if (!track)
        return undefined;
    return convertDeezerTrackToSong(track);
}
export function getSongById(id) {
    return cachedSongs.find((song) => song.id === id)
        || DEFAULT_SONGS.find((song) => song.id === id);
}
export function getAllGenres() {
    return Array.from(new Set(cachedSongs.map((s) => s.genre))).sort();
}
export function getAllArtists() {
    return Array.from(new Set(cachedSongs.map((s) => s.artist))).sort();
}
