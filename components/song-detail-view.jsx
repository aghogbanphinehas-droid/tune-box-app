"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { ArrowLeft, Calendar, Check, Disc, Heart, ListPlus, Music, Star } from "lucide-react";
import { useMusic } from "@/lib/music-context"; //like and playlist context
import { cn } from "@/lib/utils"; //tailwind classnames utility
import { DEFAULT_COVER_IMAGE, DEFAULT_AUDIO_PREVIEW } from "@/lib/songs";
export function SongDetailView({ song }) {
    const router = useRouter();
    const { isLiked, toggleLike, inPlaylist, addToPlaylist, removeFromPlaylist } = useMusic();
    const liked = isLiked(song.id);
    const added = inPlaylist(song.id);
    const coverSrc = song.coverImage || DEFAULT_COVER_IMAGE;
    const audioSrc = song.audioPreview || DEFAULT_AUDIO_PREVIEW;
    const hasOriginalPreview = Boolean(song.audioPreview);
    const handleBack = () => {
        if (window.history.length > 1) {
            router.back();
        }
        else {
            router.push("/");
        }
    };
    return (_jsxs("div", { className: "flex flex-col gap-6", children: [_jsxs("button", { type: "button", onClick: handleBack, className: "inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground", children: [_jsx(ArrowLeft, { className: "h-4 w-4", "aria-hidden": "true" }), "Back to browse"] }), _jsx("div", { className: "overflow-hidden rounded-2xl border border-border bg-card shadow-sm", children: _jsxs("div", { className: "grid gap-6 p-5 md:grid-cols-[minmax(0,320px)_1fr] md:gap-8 md:p-8", children: [_jsx("div", { className: "relative aspect-square overflow-hidden rounded-xl bg-muted", children: _jsx(Image, { src: coverSrc, alt: `${song.album} album cover`, fill: true, sizes: "(max-width: 768px) 100vw, 320px", className: "object-cover", priority: true }) }), _jsxs("div", { className: "flex flex-col gap-5", children: [_jsxs("div", { className: "flex flex-col gap-2", children: [_jsx("span", { className: "inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary", children: song.genre }), _jsx("h1", { className: "text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl", children: song.title }), _jsxs("p", { className: "text-lg text-muted-foreground", children: ["by ", _jsx("span", { className: "font-medium text-foreground", children: song.artist })] })] }), _jsxs("dl", { className: "grid grid-cols-2 gap-3 text-sm md:grid-cols-3", children: [_jsx(DetailItem, { icon: Disc, label: "Album", value: song.album }), _jsx(DetailItem, { icon: Calendar, label: "Released", value: String(song.releaseYear) }), _jsx(DetailItem, { icon: Star, label: "Rating", value: `${song.rating.toFixed(1)} / 5.0`, iconClass: "fill-primary text-primary" })] }), _jsx("div", { className: "flex flex-wrap gap-1.5", children: song.keywords.map((kw, index) => (_jsxs("span", { className: "rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground", children: ["#", kw] }, `${kw}-${index}`))) }), _jsxs("div", { className: "flex flex-col gap-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsxs("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: ["Audio preview \u00B7 ", song.duration] }), !hasOriginalPreview && _jsx("span", { className: "inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground", children: _jsxs(_Fragment, { children: [_jsx(Music, { className: "h-3 w-3", "aria-hidden": "true" }), "Sample track"] }) })] }), _jsx("audio", { controls: true, src: audioSrc, preload: "none", className: "w-full", "aria-label": `Audio preview of ${song.title}`, children: "Your browser does not support the audio element." })] }), _jsxs("div", { className: "flex flex-col gap-2 sm:flex-row", children: [_jsxs("button", { type: "button", onClick: () => toggleLike(song.id), "aria-pressed": liked, className: cn("inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors", liked
                                                ? "border-(--like)/30 bg-(--like)/10 text-like)"
                                                : "border-border bg-card text-foreground hover:border-(--like)/40 hover:bg-(--like)]/5 hover:text-like)"), children: [_jsx(Heart, { className: cn("h-4 w-4", liked && "fill-current"), "aria-hidden": "true" }), liked ? "Liked" : "Like song"] }), _jsx("button", { type: "button", onClick: () => (added ? removeFromPlaylist(song.id) : addToPlaylist(song)), "aria-pressed": added, className: cn("inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors", added
                                                ? "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                                : "bg-primary text-primary-foreground hover:bg-primary/90"), children: added ? (_jsxs(_Fragment, { children: [_jsx(Check, { className: "h-4 w-4", "aria-hidden": "true" }), "Added to playlist"] })) : (_jsxs(_Fragment, { children: [_jsx(ListPlus, { className: "h-4 w-4", "aria-hidden": "true" }), "Add to playlist"] })) })] })] })] }) })] }));
}
function DetailItem({ icon: Icon, label, value, iconClass, }) {
    return (_jsxs("div", { className: "rounded-lg border border-border bg-background p-3", children: [_jsxs("dt", { className: "flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground", children: [_jsx(Icon, { className: cn("h-3.5 w-3.5", iconClass), "aria-hidden": true }), label] }), _jsx("dd", { className: "mt-1 truncate text-sm font-semibold text-foreground", children: value })] }));
}
