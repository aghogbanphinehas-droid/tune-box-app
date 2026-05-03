import type { Metadata } from "next"
import { PlaylistView } from "@/components/playlist-view"

export const metadata: Metadata = {
  title: "Your Playlist — TuneBox",
  description: "Manage the songs you’ve added to your personal TuneBox playlist.",
}

export default function PlaylistPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <PlaylistView />
    </div>
  )
}
