import { getPopularSongs, getAllGenres, getAllArtists, setCachedSongs } from "@/lib/songs"
import { BrowseClient } from "@/components/browse-client"

export default async function HomePage() {
  // Fetch popular songs from Deezer
  const songs = await getPopularSongs()
  setCachedSongs(songs)

  const genres = getAllGenres()
  const artists = getAllArtists()

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <section className="mb-8 md:mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
          Featured catalog
        </span>
        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl">
          Discover music. <span className="text-primary">Save your sound.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground text-pretty md:text-lg">
          Explore 302127 tracks from Deezer across genres. Search, filter,
          like your favorites, and build a playlist that's uniquely yours.
        </p>
      </section>

      <BrowseClient initialSongs={songs} genres={genres} artists={artists} />
    </div>
  )
}
