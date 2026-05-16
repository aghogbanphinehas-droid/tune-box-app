import { getPopularPlaylists } from "@/lib/deezer";
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get("limit") || "50";
    try {
        const tracks = await getPopularPlaylists(parseInt(limit));
        return Response.json({ success: true, data: tracks });
    }
    catch (error) {
        console.error("Popular playlists API error:", error);
        return Response.json({ error: "Failed to fetch popular playlists", success: false }, { status: 500 });
    }
}
