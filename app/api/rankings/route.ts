import { NextResponse } from "next/server";
import { TEAMS, RATINGS_SOURCE, type Confederation } from "@/lib/teams";

// Output depends only on bundled ratings, so let the CDN cache each URL
// (query string included) for a day and serve stale for a week while it refreshes.
const CACHE = {
  "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
};

// GET /api/rankings?confederation=UEFA&limit=50
export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const confederation = searchParams.get("confederation") as Confederation | null;
  const limit = Number(searchParams.get("limit") ?? "0");

  let teams = TEAMS;
  if (confederation) {
    teams = teams.filter((t) => t.confederation === confederation);
  }
  if (limit > 0) {
    teams = teams.slice(0, limit);
  }

  return NextResponse.json({
    updated: RATINGS_SOURCE.asOf,
    count: teams.length,
    source: "World Football Elo Ratings",
    teams: teams.map((t) => ({
      rank: t.rank,
      name: t.name,
      code: t.code,
      elo: t.rating,
      peak: t.peakRating ?? t.rating,
      confederation: t.confederation,
      host: !!t.host,
      worldCupTitles: t.wcTitles ?? 0,
    })),
  }, { headers: CACHE });
}
