"use client"

import { createContext, useContext, useMemo, useState, type ReactNode } from "react"
import type { Song } from "./songs"

type MusicContextValue = {
  likes: number[]
  playlist: Song[]
  toggleLike: (id: number) => void
  addToPlaylist: (song: Song) => void
  removeFromPlaylist: (id: number) => void
  isLiked: (id: number) => boolean
  inPlaylist: (id: number) => boolean
}

const MusicContext = createContext<MusicContextValue | null>(null)

export function MusicProvider({ children }: { children: ReactNode }) {
  const [likes, setLikes] = useState<number[]>([])
  const [playlist, setPlaylist] = useState<Song[]>([])

  const value = useMemo<MusicContextValue>(
    () => ({
      likes,
      playlist,
      toggleLike: (id) =>
        setLikes((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
      addToPlaylist: (song) =>
        setPlaylist((prev) => (prev.some((s) => s.id === song.id) ? prev : [...prev, song])),
      removeFromPlaylist: (id) => setPlaylist((prev) => prev.filter((s) => s.id !== id)),
      isLiked: (id) => likes.includes(id),
      inPlaylist: (id) => playlist.some((s) => s.id === id),
    }),
    [likes, playlist],
  )

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>
}

export function useMusic() {
  const ctx = useContext(MusicContext)
  if (!ctx) throw new Error("useMusic must be used within a MusicProvider")
  return ctx
}
