"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Heart, ListMusic } from "lucide-react"
import { useMusic } from "@/lib/music-context"
import { cn } from "@/lib/utils"

export function Header() {
  const pathname = usePathname()
  const { likes, playlist } = useMusic()

  const navItems = [
    { href: "/", label: "Browse", icon: ListMusic },
    { href: "/playlist", label: "Playlist", icon: ListMusic, count: playlist.length },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground overflow-hidden">
            <Image src="/music-icon.png" alt="TuneBox" width={36} height={36} className="w-full h-full object-cover" />
          </span>
          <span className="text-lg tracking-tight">
            Tune<span className="text-primary">Box</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1" aria-label="Main navigation">
          {navItems.map(({ href, label, icon: Icon, count }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-secondary",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{label}</span>
                {typeof count === "number" && count > 0 && (
                  <span
                    className={cn(
                      "ml-1 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums",
                      active
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-primary/15 text-primary",
                    )}
                  >
                    {count}
                  </span>
                )}
              </Link>
            )
          })}
          <div
            className="ml-1 flex items-center gap-1 rounded-full bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground"
            title={`${likes.length} liked songs`}
          >
            <Heart
              className={cn("h-4 w-4", likes.length > 0 && "fill-like text-like")}
              aria-hidden="true"
            />
            <span className="tabular-nums">{likes.length}</span>
            <span className="sr-only">liked songs</span>
          </div>
        </nav>
      </div>
    </header>
  )
}
