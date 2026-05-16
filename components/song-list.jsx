import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Music2 } from "lucide-react";
import { SongCard } from "@/components/song-card";
export function SongList({ songs }) {
  if (songs.length === 0) {
    return _jsxs("div", {
      className:
        "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-16 text-center",
      children: [
        _jsx("div", {
          className:
            "grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground",
          children: _jsx(Music2, {
            className: "h-6 w-6",
            "aria-hidden": "true",
          }),
        }),
        _jsx("h3", {
          className: "text-base font-semibold",
          children: "No songs found",
        }),
        _jsx("p", {
          className: "max-w-sm text-sm text-muted-foreground text-pretty",
          children:
            "Try adjusting your search or filters to find what you're looking for.",
        }),
      ],
    });
  }
  return _jsx("div", {
    className:
      "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
    children: songs.map((song) => _jsx(SongCard, { song: song }, song.id)),
  });
}
