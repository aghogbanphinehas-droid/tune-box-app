"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { searchSongs } from "@/lib/songs";
import { SearchFilterBar } from "@/components/search-filter-bar";
import { SongList } from "@/components/song-list";
import { Spinner } from "@/components/ui/spinner";
export function BrowseClient({ initialSongs, genres, artists, }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
    const [genre, setGenre] = useState(() => searchParams.get("genre") ?? "all");
    const [artist, setArtist] = useState(() => searchParams.get("artist") ?? "all");
    const [songs, setSongs] = useState(initialSongs);
    const [isSearching, setIsSearching] = useState(false);
    useEffect(() => {
        const urlQuery = searchParams.get("q") ?? "";
        const urlGenre = searchParams.get("genre") ?? "all";
        const urlArtist = searchParams.get("artist") ?? "all";
        if (urlQuery !== query)
            setQuery(urlQuery);
        if (urlGenre !== genre)
            setGenre(urlGenre);
        if (urlArtist !== artist)
            setArtist(urlArtist);
    }, [searchParams]);
    useEffect(() => {
        const params = new URLSearchParams();
        if (query.trim())
            params.set("q", query);
        if (genre !== "all")
            params.set("genre", genre);
        if (artist !== "all")
            params.set("artist", artist);
        const href = params.toString() ? `/?${params.toString()}` : "/";
        if (window.location.search !== `?${params.toString()}`) {
            router.replace(href, { scroll: false });
        }
    }, [query, genre, artist, router]);
    // Search in Deezer when query changes
    useEffect(() => {
        const searchTimer = setTimeout(async () => {
            if (query.trim().length < 2) {
                setSongs(initialSongs);
                setIsSearching(false);
                return;
            }
            setIsSearching(true);
            try {
                const results = await searchSongs(query);
                setSongs(results);
            }
            catch (error) {
                console.error("Search error:", error);
                setSongs([]);
            }
            finally {
                setIsSearching(false);
            }
        }, 500); // Debounce search
        return () => clearTimeout(searchTimer);
    }, [query, initialSongs]);
    const filtered = useMemo(() => {
        return songs.filter((song) => {
            if (genre !== "all" && song.genre !== genre)
                return false;
            if (artist !== "all" && song.artist !== artist)
                return false;
            return true;
        });
    }, [songs, genre, artist]);
    return (_jsxs("div", { className: "flex flex-col gap-6", children: [_jsx(SearchFilterBar, { query: query, onQueryChange: setQuery, genre: genre, onGenreChange: setGenre, artist: artist, onArtistChange: setArtist, genres: genres, artists: artists, resultCount: filtered.length, totalCount: songs.length, isSearching: isSearching }), isSearching ? (_jsx("div", { className: "flex items-center justify-center py-12", children: _jsx(Spinner, { className: "h-8 w-8" }) })) : (_jsx(SongList, { songs: filtered }))] }));
}
