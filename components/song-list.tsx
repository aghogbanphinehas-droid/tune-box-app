import { Music2 } from "lucide-react"
import type { Song } from "@/lib/songs"
import { SongCard } from "@/components/song-card"

export function SongList({ songs }: { songs: Song[] }) {
  if (songs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
          <Music2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-base font-semibold">No songs found</h3>
        <p className="max-w-sm text-sm text-muted-foreground text-pretty">
          Try adjusting your search or filters to find what you&apos;re looking for.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {songs.map((song) => (
        <SongCard key={song.id} song={song} />
      ))}
    </div>
  )
}
