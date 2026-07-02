import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { getDashboardStats } from "@/services/spotify";

export async function GET(req: NextRequest) {
  const session = await auth();

  if (!session || !session.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  let timeRange = searchParams.get("time_range") || "medium_term";
  if (
    timeRange !== "short_term" &&
    timeRange !== "medium_term" &&
    timeRange !== "long_term"
  ) {
    timeRange = "medium_term";
  }

  try {
    const stats = await getDashboardStats(session.accessToken, timeRange as any);
    return NextResponse.json(stats);
  } catch (error: any) {
    console.error("Dashboard stats API route error:", error);
    if (
      error?.message === "SpotifyTokenExpired" ||
      session.error === "RefreshTokenError"
    ) {
      return NextResponse.json({ error: "TokenExpired" }, { status: 401 });
    }
    return NextResponse.json(
      { error: "Failed to fetch Spotify data" },
      { status: 500 }
    );
  }
}
