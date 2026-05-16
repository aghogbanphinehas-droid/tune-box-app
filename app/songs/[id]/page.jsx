import { jsx as _jsx } from "react/jsx-runtime";
import { notFound } from "next/navigation";
import { getSongById, getSongByIdFromApi } from "@/lib/songs";
import { SongDetailView } from "@/components/song-detail-view";
export const dynamic = "force-dynamic";
export function generateStaticParams() {
    return [];
}
export async function generateMetadata({ params, }) {
    const { id } = await params;
    const song = getSongById(Number(id)) || (await getSongByIdFromApi(Number(id)));
    if (!song)
        return { title: "Song not found — TuneBox" };
    return {
        title: `${song.title} — ${song.artist} | TuneBox`,
        description: `Listen to ${song.title} by ${song.artist} from the album ${song.album}.`,
    };
}
export default async function SongPage({ params, }) {
    const { id } = await params;
    const song = getSongById(Number(id)) || (await getSongByIdFromApi(Number(id)));
    if (!song)
        notFound();
    return (_jsx("div", { className: "mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12", children: _jsx(SongDetailView, { song: song }) }));
}
