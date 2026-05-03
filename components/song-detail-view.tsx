"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, Check, Disc, Heart, ListPlus, Star } from "lucide-react"
import type { Song } from "@/lib/songs"
import { useMusic } from "@/lib/music-context"
import { cn } from "@/lib/utils"

export function SongDetailView({ song }: { song: Song }) {
  const { isLiked, toggleLike, inPlaylist, addToPlaylist, removeFromPlaylist } = useMusic()
  const liked = isLiked(song.id)
  const added = inPlaylist(song.id)

  return (
    <div className="flex flex-col gap-6">
      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to browse
      </Link>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <div className="grid gap-6 p-5 md:grid-cols-[minmax(0,320px)_1fr] md:gap-8 md:p-8">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
            <Image
              src={song.coverImage || "/placeholder.svg"}
              alt={`${song.album} album cover`}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {song.genre}
              </span>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl">
                {song.title}
              </h1>
              <p className="text-lg text-muted-foreground">
                by <span className="font-medium text-foreground">{song.artist}</span>
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-sm md:grid-cols-3">
              <DetailItem icon={Disc} label="Album" value={song.album} />
              <DetailItem icon={Calendar} label="Released" value={String(song.releaseYear)} />
              <DetailItem
                icon={Star}
                label="Rating"
                value={`${song.rating.toFixed(1)} / 5.0`}
                iconClass="fill-primary text-primary"
              />
            </dl>

            <div className="flex flex-wrap gap-1.5">
              {song.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
                >
                  #{kw}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Audio preview &middot; {song.duration}
              </p>
              <audio
                controls
                src={song.audioPreview}
                preload="none"
                className="w-full"
                aria-label={`Audio preview of ${song.title}`}
              >
                Your browser does not support the audio element.
              </audio>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <button
                type="button"
                onClick={() => toggleLike(song.id)}
                aria-pressed={liked}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors",
                  liked
                    ? "border-(--like)/30 bg-(--like)/10 text-like)"
                    : "border-border bg-card text-foreground hover:border-(--like)/40 hover:bg-(--like)]/5 hover:text-like)",
                )}
              >
                <Heart className={cn("h-4 w-4", liked && "fill-current")} aria-hidden="true" />
                {liked ? "Liked" : "Like song"}
              </button>
              <button
                type="button"
                onClick={() => (added ? removeFromPlaylist(song.id) : addToPlaylist(song))}
                aria-pressed={added}
                className={cn(
                  "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors",
                  added
                    ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    : "bg-primary text-primary-foreground hover:bg-primary/90",
                )}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added to playlist
                  </>
                ) : (
                  <>
                    <ListPlus className="h-4 w-4" aria-hidden="true" />
                    Add to playlist
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function DetailItem({
  icon: Icon,
  label,
  value,
  iconClass,
}: {
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
  label: string
  value: string
  iconClass?: string
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-3">
      <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <Icon className={cn("h-3.5 w-3.5", iconClass)} aria-hidden />
        {label}
      </dt>
      <dd className="mt-1 truncate text-sm font-semibold text-foreground">{value}</dd>
    </div>
  )
}
