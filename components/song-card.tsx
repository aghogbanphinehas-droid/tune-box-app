"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, ListPlus, Check, Star } from "lucide-react"
import type { Song } from "@/lib/songs"
import { useMusic } from "@/lib/music-context"
import { cn } from "@/lib/utils"

export function SongCard({ song }: { song: Song }) {
  const { isLiked, toggleLike, inPlaylist, addToPlaylist, removeFromPlaylist } = useMusic()
  const liked = isLiked(song.id)
  const added = inPlaylist(song.id)

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg">
      <Link
        href={`/songs/${song.id}`}
        className="relative block aspect-square overflow-hidden bg-muted"
        aria-label={`View details for ${song.title}`}
      >
        <Image
          src={song.coverImage || "/placeholder.svg"}
          alt={`${song.album} album cover`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-semibold backdrop-blur">
          <Star className="h-3 w-3 fill-primary text-primary" aria-hidden="true" />
          <span className="tabular-nums">{song.rating.toFixed(1)}</span>
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-background/90 px-2 py-1 text-xs font-medium tabular-nums backdrop-blur">
          {song.duration}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <Link href={`/songs/${song.id}`} className="block">
            <h3 className="truncate text-base font-semibold leading-tight text-pretty hover:text-primary">
              {song.title}
            </h3>
          </Link>
          <p className="mt-1 truncate text-sm text-muted-foreground">{song.artist}</p>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
              {song.genre}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">{song.releaseYear}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-border pt-3">
          <button
            type="button"
            onClick={() => toggleLike(song.id)}
            aria-pressed={liked}
            aria-label={liked ? `Unlike ${song.title}` : `Like ${song.title}`}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
              liked
                ? "border-(--like)/30 bg-(--like)/10 text-(--like)/30"
                : "border-border text-muted-foreground hover:border-(--like)/40 hover:text-(--like)/40]",
            )}
          >
            <Heart className={cn("h-4 w-4", liked && "fill-current")} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => (added ? removeFromPlaylist(song.id) : addToPlaylist(song))}
            className={cn(
              "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border text-sm font-medium transition-colors",
              added
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
            )}
            aria-pressed={added}
          >
            {added ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added
              </>
            ) : (
              <>
                <ListPlus className="h-4 w-4" aria-hidden="true" />
                Playlist
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
