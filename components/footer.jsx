import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Image from "next/image";
export function Footer() {
    return (_jsx("footer", { className: "mt-16 border-t border-border bg-card", children: _jsxs("div", { className: "mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 md:flex-row md:items-center md:px-6", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Image, { src: "/music-icon.png", alt: "TuneBox", width: 16, height: 16, className: "h-4 w-4" }), _jsxs("span", { children: [_jsx("span", { className: "font-semibold text-foreground", children: "TuneBox" }), " \u00B7 @ 2026 Aghogban Phinehas. All rights reserved."] })] }), _jsxs("p", { className: "text-xs text-muted-foreground", children: ["Audio previews provided by Deezer API \u00B7 ", new Date().getFullYear()] })] }) }));
}
