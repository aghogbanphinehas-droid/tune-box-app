"use client"

import Link from "next/link"
import Image from "next/image"
import { ListMusic, Trash2, Music2 } from "lucide-react"
import { useMusic } from "@/lib/music-context"

export function PlaylistView() {
  const { playlist, removeFromPlaylist } = useMusic()
  const items = playlist

  const totalSeconds = items.reduce((acc, s) => {
    const [m, sec] = s.duration.split(":").map(Number)
    return acc + (m * 60 + sec)
  }, 0)

  function formatTotal(sec: number) {
    if (sec === 0) return "0 min"
    const m = Math.floor(sec / 60)
    const s = sec % 60
    if (m < 60) return `${m} min ${s ? `${s}s` : ""}`.trim()
    const h = Math.floor(m / 60)
    const mm = m % 60
    return `${h}h ${mm}m`
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="rounded-2xl border border-border bg-linear-to-br from-primary/10 via-card to-card p-6 md:p-8">
        <div className="flex items-start gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm">
            <ListMusic className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Your playlist
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-balance md:text-4xl">
              My TuneBox Mix
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground tabular-nums">{items.length}</span>{" "}
              {items.length === 1 ? "song" : "songs"}
              {items.length > 0 && (
                <>
                  {" "}
                  &middot;{" "}
                  <span className="font-medium text-foreground">{formatTotal(totalSeconds)}</span>{" "}
                  total
                </>
              )}
            </p>
          </div>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
            <Music2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold">Your playlist is empty</h3>
          <p className="max-w-sm text-sm text-muted-foreground text-pretty">
            Browse the catalog and tap the playlist button on any song to start building your mix.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            Browse songs
          </Link>
        </div>
      ) : (
        <ul className="overflow-hidden rounded-2xl border border-border bg-card">
          {items.map((song, idx) => (
            <li
              key={song.id}
              className="flex items-center gap-3 border-b border-border p-3 last:border-b-0 sm:gap-4 sm:p-4"
            >
              <span className="w-6 shrink-0 text-center text-sm font-medium text-muted-foreground tabular-nums">
                {idx + 1}
              </span>
              <Link
                href={`/songs/${song.id}`}
                className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-muted sm:h-14 sm:w-14"
                aria-label={`View ${song.title}`}
              >
                <Image
                  src={song.coverImage || "/placeholder.svg"}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <Link href={`/songs/${song.id}`}>
                  <p className="truncate text-sm font-semibold hover:text-primary">
                    {song.title}
                  </p>
                </Link>
                <p className="truncate text-xs text-muted-foreground">
                  {song.artist} &middot; {song.album}
                </p>
              </div>
              <span className="hidden rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground md:inline-block">
                {song.genre}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground tabular-nums sm:text-sm">
                {song.duration}
              </span>
              <button
                type="button"
                onClick={() => removeFromPlaylist(song.id)}
                aria-label={`Remove ${song.title} from playlist`}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
