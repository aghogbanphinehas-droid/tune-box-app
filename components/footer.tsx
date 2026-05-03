import Image from "next/image"

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Image src="/music-icon.png" alt="TuneBox" width={16} height={16} className="h-4 w-4" />
          <span>
            <span className="font-semibold text-foreground">TuneBox</span> &middot; A music
            showcase built with Next.js
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          Audio previews provided by Deezer API &middot; {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
