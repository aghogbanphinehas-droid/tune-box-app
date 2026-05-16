import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Suspense } from "react";
import {
  getPopularSongs,
  getAllGenres,
  getAllArtists,
  setCachedSongs,
  DEFAULT_SONGS,
} from "@/lib/songs";
import { BrowseClient } from "@/components/browse-client";
export default async function HomePage() {
  // Fetch popular songs from Deezer
  const fetchedSongs = await getPopularSongs();
  const songs = fetchedSongs.length ? fetchedSongs : DEFAULT_SONGS;
  setCachedSongs(songs);
  const genres = getAllGenres();
  const artists = getAllArtists();
  return _jsxs("div", {
    className: "mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12",
    children: [
      _jsxs("section", {
        className: "mb-8 md:mb-10",
        children: [
          _jsxs("span", {
            className:
              "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
            children: [
              _jsx("span", {
                className: "h-1.5 w-1.5 rounded-full bg-primary",
                "aria-hidden": "true",
              }),
              "Featured catalog",
            ],
          }),
          _jsxs("h1", {
            className:
              "mt-4 text-4xl font-bold leading-tight tracking-tight text-balance md:text-5xl",
            children: [
              "Discover music. ",
              _jsx("span", {
                className: "text-primary",
                children: "Save your sound.",
              }),
            ],
          }),
          _jsx("p", {
            className:
              "mt-3 max-w-2xl text-base text-muted-foreground text-pretty md:text-lg",
            children:
              "Explore 302127 tracks from Deezer across genres. Search, filter, like your favorites, and build a playlist that's uniquely yours.",
          }),
        ],
      }),
      _jsx(Suspense, {
        fallback: _jsx("div", {
          className: "py-12 text-center text-sm text-muted-foreground",
          children: "Loading browse...",
        }),
        children: _jsx(BrowseClient, {
          initialSongs: songs,
          genres: genres,
          artists: artists,
        }),
      }),
    ],
  });
}
