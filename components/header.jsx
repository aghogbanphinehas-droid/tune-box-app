"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, ListMusic } from "lucide-react";
import { useMusic } from "@/lib/music-context";
import { cn } from "@/lib/utils";
export function Header() {
    const pathname = usePathname();
    const { likes, playlist } = useMusic();
    const navItems = [
        { href: "/", label: "Browse", icon: ListMusic },
        { href: "/playlist", label: "Playlist", icon: ListMusic, count: playlist.length },
    ];
    return (_jsx("header", {
        className: "sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md", children: _jsxs("div", {
            className: "mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6", children: [_jsxs(Link, { href: "/", className: "flex items-center gap-2 font-semibold", children: [_jsx("span", { className: "grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground overflow-hidden", children: _jsx(Image, { src: "/music-icon.png", alt: "TuneBox", width: 36, height: 36, className: "w-full h-full object-cover" }) }), _jsxs("span", { className: "text-lg tracking-tight", children: ["Tune", _jsx("span", { className: "text-primary", children: "Box" })] })] }), _jsxs("nav", {
                className: "flex items-center gap-1", "aria-label": "Main navigation", children: [navItems.map(({ href, label, icon: Icon, count }) => {
                    const active = pathname === href;
                    return (_jsxs(Link, {
                        href: href, className: cn("flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors", active
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground hover:bg-secondary"), children: [_jsx(Icon, { className: "h-4 w-4", "aria-hidden": "true" }), _jsx("span", { className: "hidden sm:inline", children: label }), typeof count === "number" && count > 0 && (_jsx("span", {
                                className: cn("ml-1 rounded-full px-1.5 py-0.5 text-xs font-semibold tabular-nums", active
                                    ? "bg-primary-foreground/20 text-primary-foreground"
                                    : "bg-primary/15 text-primary"), children: count
                            }))]
                    }, href));
                }), _jsxs("div", { className: "ml-1 flex items-center gap-1 rounded-full bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground", title: `${likes.length} liked songs`, children: [_jsx(Heart, { className: cn("h-4 w-4", likes.length > 0 && "fill-like text-like"), "aria-hidden": "true" }), _jsx("span", { className: "tabular-nums", children: likes.length }), _jsx("span", { className: "sr-only", children: "liked songs" })] })]
            })]
        })
    }));
}
