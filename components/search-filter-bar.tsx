"use client"

import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Props = {
  query: string
  onQueryChange: (q: string) => void
  genre: string
  onGenreChange: (g: string) => void
  artist: string
  onArtistChange: (a: string) => void
  genres: string[]
  artists: string[]
  resultCount: number
  totalCount: number
  isSearching?: boolean
}

export function SearchFilterBar({
  query,
  onQueryChange,
  genre,
  onGenreChange,
  artist,
  onArtistChange,
  genres,
  artists,
  resultCount,
  totalCount,
  isSearching = false,
}: Props) {
  const hasFilters = query || genre !== "all" || artist !== "all"

  function reset() {
    onQueryChange("")
    onGenreChange("all")
    onArtistChange("all")
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by title, artist, or album..."
            aria-label="Search songs"
            className="h-11 w-full rounded-full border border-border bg-background pl-11 pr-10 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/50 focus:ring-2 focus:ring-primary/20"
          />
          {isSearching ? (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-primary" />
            </div>
          ) : query ? (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-2 gap-2 md:flex md:flex-none md:gap-2">
          <FilterSelect
            label="Genre"
            value={genre}
            onChange={onGenreChange}
            options={[{ value: "all", label: "All genres" }, ...genres.map((g) => ({ value: g, label: g }))]}
          />
          <FilterSelect
            label="Artist"
            value={artist}
            onChange={onArtistChange}
            options={[{ value: "all", label: "All artists" }, ...artists.map((a) => ({ value: a, label: a }))]}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          Showing <span className="font-semibold text-foreground">{resultCount}</span> of {totalCount} songs
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="rounded-full px-3 py-1 text-xs font-medium text-primary hover:bg-primary/10"
          >
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: { value: string; label: string }[]
}) {
  const active = value !== "all"
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-11 w-full appearance-none rounded-full border bg-background pl-4 pr-9 text-sm font-medium outline-none transition-colors focus:ring-2 focus:ring-primary/20 md:w-44",
          active
            ? "border-primary/40 bg-primary/5 text-primary"
            : "border-border text-foreground hover:border-primary/30",
        )}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.value === "all" ? opt.label : `${label}: ${opt.label}`}
          </option>
        ))}
      </select>
      <svg
        className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.39a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z"
          clipRule="evenodd"
        />
      </svg>
    </label>
  )
}
