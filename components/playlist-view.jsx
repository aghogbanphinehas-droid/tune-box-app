"use client";
import {
  jsx as _jsx,
  Fragment as _Fragment,
  jsxs as _jsxs,
} from "react/jsx-runtime";
import Link from "next/link";
import Image from "next/image";
import { ListMusic, Trash2, Music2 } from "lucide-react";
import { useMusic } from "@/lib/music-context";
export function PlaylistView() {
  const { playlist, removeFromPlaylist } = useMusic();
  const items = playlist;
  const totalSeconds = items.reduce((acc, s) => {
    const [m, sec] = s.duration.split(":").map(Number);
    return acc + (m * 60 + sec);
  }, 0);
  function formatTotal(sec) {
    if (sec === 0) return "0 min";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    if (m < 60) return `${m} min ${s ? `${s}s` : ""}`.trim();
    const h = Math.floor(m / 60);
    const mm = m % 60;
    return `${h}h ${mm}m`;
  }
  return _jsxs("div", {
    className: "flex flex-col gap-6",
    children: [
      _jsx("div", {
        className:
          "rounded-2xl border border-border bg-linear-to-br from-primary/10 via-card to-card p-6 md:p-8",
        children: _jsxs("div", {
          className: "flex items-start gap-4",
          children: [
            _jsx("div", {
              className:
                "grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm",
              children: _jsx(ListMusic, {
                className: "h-7 w-7",
                "aria-hidden": "true",
              }),
            }),
            _jsxs("div", {
              className: "flex-1",
              children: [
                _jsx("p", {
                  className:
                    "text-xs font-semibold uppercase tracking-wider text-muted-foreground",
                  children: "Your playlist",
                }),
                _jsx("h1", {
                  className:
                    "mt-1 text-3xl font-bold tracking-tight text-balance md:text-4xl",
                  children: "My TuneBox Mix",
                }),
                _jsxs("p", {
                  className: "mt-2 text-sm text-muted-foreground",
                  children: [
                    _jsx("span", {
                      className: "font-medium text-foreground tabular-nums",
                      children: items.length,
                    }),
                    " ",
                    items.length === 1 ? "song" : "songs",
                    items.length > 0 &&
                      _jsxs(_Fragment, {
                        children: [
                          " ",
                          "\u00B7",
                          " ",
                          _jsx("span", {
                            className: "font-medium text-foreground",
                            children: formatTotal(totalSeconds),
                          }),
                          " ",
                          "total",
                        ],
                      }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      items.length === 0
        ? _jsxs("div", {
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
                children: "Your playlist is empty",
              }),
              _jsx("p", {
                className: "max-w-sm text-sm text-muted-foreground text-pretty",
                children:
                  "Browse the catalog and tap the playlist button on any song to start building your mix.",
              }),
              _jsx(Link, {
                href: "/",
                className:
                  "mt-2 inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90",
                children: "Browse songs",
              }),
            ],
          })
        : _jsx("ul", {
            className:
              "overflow-hidden rounded-2xl border border-border bg-card",
            children: items.map((song, idx) =>
              _jsxs(
                "li",
                {
                  className:
                    "flex items-center gap-3 border-b border-border p-3 last:border-b-0 sm:gap-4 sm:p-4",
                  children: [
                    _jsx("span", {
                      className:
                        "w-6 shrink-0 text-center text-sm font-medium text-muted-foreground tabular-nums",
                      children: idx + 1,
                    }),
                    _jsx(Link, {
                      href: `/songs/${song.id}`,
                      className:
                        "relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-muted sm:h-14 sm:w-14",
                      "aria-label": `View ${song.title}`,
                      children: _jsx(Image, {
                        src: song.coverImage || "/placeholder.svg",
                        alt: "",
                        fill: true,
                        sizes: "56px",
                        className: "object-cover",
                      }),
                    }),
                    _jsxs("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        _jsx(Link, {
                          href: `/songs/${song.id}`,
                          children: _jsx("p", {
                            className:
                              "truncate text-sm font-semibold hover:text-primary",
                            children: song.title,
                          }),
                        }),
                        _jsxs("p", {
                          className: "truncate text-xs text-muted-foreground",
                          children: [song.artist, " \u00B7 ", song.album],
                        }),
                      ],
                    }),
                    _jsx("span", {
                      className:
                        "hidden rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground md:inline-block",
                      children: song.genre,
                    }),
                    _jsx("span", {
                      className:
                        "shrink-0 text-xs text-muted-foreground tabular-nums sm:text-sm",
                      children: song.duration,
                    }),
                    _jsx("button", {
                      type: "button",
                      onClick: () => removeFromPlaylist(song.id),
                      "aria-label": `Remove ${song.title} from playlist`,
                      className:
                        "grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
                      children: _jsx(Trash2, {
                        className: "h-4 w-4",
                        "aria-hidden": "true",
                      }),
                    }),
                  ],
                },
                song.id,
              ),
            ),
          }),
    ],
  });
}
