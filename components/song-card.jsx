"use client";
import {
  jsx as _jsx,
  jsxs as _jsxs,
  Fragment as _Fragment,
} from "react/jsx-runtime";
import Link from "next/link";
import Image from "next/image";
import { Heart, ListPlus, Check, Star } from "lucide-react";
import { useMusic } from "@/lib/music-context";
import { cn } from "@/lib/utils";
export function SongCard({ song }) {
  const { isLiked, toggleLike, inPlaylist, addToPlaylist, removeFromPlaylist } =
    useMusic();
  const liked = isLiked(song.id);
  const added = inPlaylist(song.id);
  return _jsxs("article", {
    className:
      "group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg",
    children: [
      _jsxs(Link, {
        href: `/songs/${song.id}`,
        className:
          "relative block aspect-square overflow-hidden bg-muted cursor-pointer",
        "aria-label": `View details for ${song.title}`,
        children: [
          _jsx(Image, {
            src: song.coverImage || "/placeholder.svg",
            alt: `${song.album} album cover`,
            fill: true,
            sizes: "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
            className:
              "object-cover transition-transform duration-300 group-hover:scale-105",
          }),
          _jsxs("div", {
            className:
              "absolute left-3 top-3 flex items-center gap-1 rounded-full bg-background/90 px-2 py-1 text-xs font-semibold backdrop-blur",
            children: [
              _jsx(Star, {
                className: "h-3 w-3 fill-primary text-primary",
                "aria-hidden": "true",
              }),
              _jsx("span", {
                className: "tabular-nums",
                children: song.rating.toFixed(1),
              }),
            ],
          }),
          _jsx("span", {
            className:
              "absolute right-3 top-3 rounded-full bg-background/90 px-2 py-1 text-xs font-medium tabular-nums backdrop-blur",
            children: song.duration,
          }),
        ],
      }),
      _jsxs("div", {
        className: "flex flex-1 flex-col gap-3 p-4",
        children: [
          _jsxs("div", {
            className: "flex-1",
            children: [
              _jsx(Link, {
                href: `/songs/${song.id}`,
                className: "block",
                children: _jsx("h3", {
                  className:
                    "truncate text-base font-semibold leading-tight text-pretty hover:text-primary",
                  children: song.title,
                }),
              }),
              _jsx("p", {
                className: "mt-1 truncate text-sm text-muted-foreground",
                children: song.artist,
              }),
              _jsxs("div", {
                className: "mt-2 flex flex-wrap items-center gap-1.5",
                children: [
                  _jsx("span", {
                    className:
                      "rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground",
                    children: song.genre,
                  }),
                  _jsx("span", {
                    className: "text-xs text-muted-foreground tabular-nums",
                    children: song.releaseYear,
                  }),
                ],
              }),
            ],
          }),
          _jsxs("div", {
            className: "flex items-center gap-2 border-t border-border pt-3",
            children: [
              _jsx("button", {
                type: "button",
                onClick: () => toggleLike(song.id),
                "aria-pressed": liked,
                "aria-label": liked
                  ? `Unlike ${song.title}`
                  : `Like ${song.title}`,
                className: cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border transition-colors",
                  liked
                    ? "border-(--like)/30 bg-(--like)/10 text-(--like)/30"
                    : "border-border text-muted-foreground hover:border-(--like)/40 hover:text-(--like)/40]",
                ),
                children: _jsx(Heart, {
                  className: cn("h-4 w-4", liked && "fill-current"),
                  "aria-hidden": "true",
                }),
              }),
              _jsx("button", {
                type: "button",
                onClick: () =>
                  added ? removeFromPlaylist(song.id) : addToPlaylist(song),
                className: cn(
                  "flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full border text-sm font-medium transition-colors",
                  added
                    ? "border-primary/30 bg-primary/10 text-primary"
                    : "border-border text-foreground hover:border-primary/40 hover:bg-primary/5",
                ),
                "aria-pressed": added,
                children: added
                  ? _jsxs(_Fragment, {
                      children: [
                        _jsx(Check, {
                          className: "h-4 w-4",
                          "aria-hidden": "true",
                        }),
                        "Added",
                      ],
                    })
                  : _jsxs(_Fragment, {
                      children: [
                        _jsx(ListPlus, {
                          className: "h-4 w-4",
                          "aria-hidden": "true",
                        }),
                        "Playlist",
                      ],
                    }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
