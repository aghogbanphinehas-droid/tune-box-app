"use client"

import { useMemo, useState, useEffect } from "react"
import type { Song } from "@/lib/songs"
import { searchSongs } from "@/lib/songs"
import { SearchFilterBar } from "@/components/search-filter-bar"
import { SongList } from "@/components/song-list"
import { Spinner } from "@/components/ui/spinner"

export function BrowseClient({
  initialSongs,
  genres,
  artists,
}: {
  initialSongs: Song[]
  genres: string[]
  artists: string[]
}) {
  const [query, setQuery] = useState("")
  const [genre, setGenre] = useState("all")
  const [artist, setArtist] = useState("all")
  const [songs, setSongs] = useState(initialSongs)
  const [isSearching, setIsSearching] = useState(false)

  // Search in Deezer when query changes
  useEffect(() => {
    const searchTimer = setTimeout(async () => {
      if (query.trim().length < 2) {
        setSongs(initialSongs)
        setIsSearching(false)
        return
      }

      setIsSearching(true)
      try {
        const results = await searchSongs(query)
        setSongs(results)
      } catch (error) {
        console.error("Search error:", error)
        setSongs([])
      } finally {
        setIsSearching(false)
      }
    }, 500) // Debounce search

    return () => clearTimeout(searchTimer)
  }, [query, initialSongs])

  const filtered = useMemo(() => {
    return songs.filter((song) => {
      if (genre !== "all" && song.genre !== genre) return false
      if (artist !== "all" && song.artist !== artist) return false
      return true
    })
  }, [songs, genre, artist])

  return (
    <div className="flex flex-col gap-6">
      <SearchFilterBar
        query={query}
        onQueryChange={setQuery}
        genre={genre}
        onGenreChange={setGenre}
        artist={artist}
        onArtistChange={setArtist}
        genres={genres}
        artists={artists}
        resultCount={filtered.length}
        totalCount={songs.length}
        isSearching={isSearching}
      />
      {isSearching ? (
        <div className="flex items-center justify-center py-12">
          <Spinner className="h-8 w-8" />
        </div>
      ) : (
        <SongList songs={filtered} />
      )}
    </div>
  )
}
