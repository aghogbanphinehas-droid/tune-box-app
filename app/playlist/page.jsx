import { jsx as _jsx } from "react/jsx-runtime";
import { PlaylistView } from "@/components/playlist-view";
export const metadata = {
    title: "Your Playlist — TuneBox",
    description: "Manage the songs you’ve added to your personal TuneBox playlist.",
};
export default function PlaylistPage() {
    return (_jsx("div", { className: "mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12", children: _jsx(PlaylistView, {}) }));
}
