"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
const LIKES_KEY = "tunebox-likes";
const PLAYLIST_KEY = "tunebox-playlist";
const MusicContext = createContext(null);
function parseJSON(value, fallback) {
    if (!value)
        return fallback;
    try {
        return JSON.parse(value);
    }
    catch {
        return fallback;
    }
}
function loadLikes() {
    if (typeof window === "undefined")
        return [];
    return parseJSON(window.localStorage.getItem(LIKES_KEY), []);
}
function loadPlaylist() {
    if (typeof window === "undefined")
        return [];
    return parseJSON(window.localStorage.getItem(PLAYLIST_KEY), []);
}
export function MusicProvider({ children }) {
    const [likes, setLikes] = useState([]);
    const [playlist, setPlaylist] = useState([]);
    useEffect(() => {
        setLikes(loadLikes());
        setPlaylist(loadPlaylist());
    }, []);
    useEffect(() => {
        if (typeof window === "undefined")
            return;
        window.localStorage.setItem(LIKES_KEY, JSON.stringify(likes));
    }, [likes]);
    useEffect(() => {
        if (typeof window === "undefined")
            return;
        window.localStorage.setItem(PLAYLIST_KEY, JSON.stringify(playlist));
    }, [playlist]);
    const value = useMemo(() => ({
        likes,
        playlist,
        toggleLike: (id) => setLikes((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
        addToPlaylist: (song) => setPlaylist((prev) => (prev.some((s) => s.id === song.id) ? prev : [...prev, song])),
        removeFromPlaylist: (id) => setPlaylist((prev) => prev.filter((s) => s.id !== id)),
        isLiked: (id) => likes.includes(id),
        inPlaylist: (id) => playlist.some((s) => s.id === id),
    }), [likes, playlist]);
    return _jsx(MusicContext.Provider, { value: value, children: children });
}
export function useMusic() {
    const ctx = useContext(MusicContext);
    if (!ctx)
        throw new Error("useMusic must be used within a MusicProvider");
    return ctx;
}
