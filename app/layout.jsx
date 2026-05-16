import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import { MusicProvider } from '@/lib/music-context';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
const _geist = Geist({ subsets: ['latin'] });
const _geistMono = Geist_Mono({ subsets: ['latin'] });
export const metadata = {
    title: 'TuneBox — Discover & Curate Your Music',
    description: 'TuneBox is a music album showcase app to browse songs, search and filter by genre or artist, like your favorites, and build a personal playlist.',
    icons: {
        icon: '/music-icon.png',
        apple: '/music-icon.png',
    },
};
export default function RootLayout({ children, }) {
    return (_jsx("html", { lang: "en", className: "bg-background", children: _jsxs("body", { className: "font-sans antialiased", children: [_jsx(MusicProvider, { children: _jsxs("div", { className: "flex min-h-screen flex-col", children: [_jsx(Header, {}), _jsx("main", { className: "flex-1", children: children }), _jsx(Footer, {})] }) }), process.env.NODE_ENV === 'production' && _jsx(Analytics, {})] }) }));
}
