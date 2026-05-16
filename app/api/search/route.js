import { searchTracks } from "@/lib/deezer";
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const limit = searchParams.get("limit") || "30";
    if (!query) {
        return Response.json({ error: "Query parameter is required" }, { status: 400 });
    }
    try {
        const tracks = await searchTracks(query, parseInt(limit));
        return Response.json({ success: true, data: tracks });
    }
    catch (error) {
        console.error("Search API error:", error);
        return Response.json({ error: "Failed to search tracks", success: false }, { status: 500 });
    }
}
