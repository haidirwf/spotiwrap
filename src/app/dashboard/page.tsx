"use client";

import * as React from "react";
import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import LeaderboardSection from "@/components/LeaderboardSection";
import { Button } from "@/components/ui/button";
import { DashboardStats } from "@/types/spotify";
import { AlertCircle, RotateCcw, Music } from "lucide-react";
import { signIn } from "next-auth/react";

const RANGES = [
  { label: "Last 4 Weeks", value: "short_term" as const },
  { label: "Last 6 Months", value: "medium_term" as const },
  { label: "All Time", value: "long_term" as const },
];

export default function Dashboard() {
  const [timeRange, setTimeRange] = React.useState<"short_term" | "medium_term" | "long_term">("medium_term");
  const [stats, setStats] = React.useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isRefreshing, setIsRefreshing] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [lastSynced, setLastSynced] = React.useState<Date | null>(null);

  const fetchStats = React.useCallback(async (range: typeof timeRange, isManual: boolean = false) => {
    if (isManual) {
      setIsRefreshing(true);
    } else {
      setIsLoading(true);
    }
    setError(null);

    try {
      const response = await fetch(`/api/spotify/stats?time_range=${range}`);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("TokenExpired");
        }
        throw new Error("Failed to fetch listening statistics. Please try again.");
      }

      const data: DashboardStats = await response.json();
      setStats(data);
      setLastSynced(new Date());
    } catch (err: any) {
      console.error("Dashboard data fetch error:", err);
      setError(err.message || "Failed to load dashboard stats.");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Fetch stats on mount and whenever timeRange changes
  React.useEffect(() => {
    fetchStats(timeRange, false);
  }, [timeRange, fetchStats]);

  const handleManualRefresh = () => {
    fetchStats(timeRange, true);
  };

  const handleReconnect = () => {
    signIn("spotify", { callbackUrl: "/dashboard" });
  };

  const renderDashboardContent = () => {
    if (error) {
      const isTokenExpired = error === "TokenExpired";

      return (
        <div className="flex min-h-[400px] flex-col items-center justify-center text-center p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#18181B] border border-[#27272A] mb-4">
            <AlertCircle className="h-6 w-6 text-red-500" />
          </div>
          <h3 className="text-lg font-bold mb-2">
            {isTokenExpired ? "Spotify Session Expired" : "Failed to Load Dashboard"}
          </h3>
          <p className="text-sm text-[#A1A1AA] max-w-sm mb-6">
            {isTokenExpired
              ? "Your Spotify authorization token has expired or was revoked. Please reconnect your account."
              : error}
          </p>
          {isTokenExpired ? (
            <Button onClick={handleReconnect} className="flex items-center gap-2">
              <Music className="h-4 w-4" />
              <span>Reconnect Spotify</span>
            </Button>
          ) : (
            <Button onClick={() => fetchStats(timeRange, false)} className="flex items-center gap-2">
              <RotateCcw className="h-4 w-4" />
              <span>Retry Sync</span>
            </Button>
          )}
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Time Range Selector */}
        <div className="flex justify-center border-b border-[#27272A] pb-4">
          <div className="inline-flex rounded-xl bg-[#18181B] p-1 border border-[#27272A]">
            {RANGES.map((range) => {
              const isActive = timeRange === range.value;
              return (
                <button
                  key={range.value}
                  onClick={() => setTimeRange(range.value)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#27272A] text-[#1DB954]"
                      : "text-[#A1A1AA] hover:text-white hover:bg-[#27272A]/50"
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Leaderboards Grid */}
        <div className="space-y-6">
          {/* Row 1: Top Artists & Top Tracks */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <LeaderboardSection
              title="Top Artists"
              type="artists"
              data={stats?.topArtists}
              isLoading={isLoading}
            />
            <LeaderboardSection
              title="Top Tracks"
              type="tracks"
              data={stats?.topTracks}
              isLoading={isLoading}
            />
          </div>

          {/* Row 2: Top Albums & Top Genres */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <LeaderboardSection
              title="Top Albums"
              type="albums"
              data={stats?.topAlbums}
              isLoading={isLoading}
            />
            <LeaderboardSection
              title="Top Genres"
              type="genres"
              data={stats?.topGenres}
              isLoading={isLoading}
            />
          </div>

          {/* Row 3: Recently Played */}
          <div>
            <LeaderboardSection
              title="Recently Played"
              type="recent"
              data={stats?.recentlyPlayed}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-white">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <ProfileCard
          user={stats?.user}
          isLoading={isLoading && !stats}
          lastSynced={lastSynced}
          onRefresh={handleManualRefresh}
          isRefreshing={isRefreshing}
        />

        {renderDashboardContent()}
      </main>

      <footer className="border-t border-[#27272A] bg-[#09090B] py-8 text-center text-xs text-[#A1A1AA]">
        <p>© {new Date().getFullYear()} SpotiWrap. Not affiliated with Spotify AB.</p>
      </footer>
    </div>
  );
}
