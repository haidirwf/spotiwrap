"use client";

import {
  SpotifyArtist,
  SpotifyTrack,
  AggregatedAlbum,
  AggregatedGenre,
  SpotifyRecentlyPlayed,
} from "@/types/spotify";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Music, Users, Disc, BarChart3, History } from "lucide-react";

type SectionType = "artists" | "tracks" | "albums" | "genres" | "recent";

interface LeaderboardSectionProps {
  title: string;
  type: SectionType;
  data?: any[];
  isLoading: boolean;
}

function formatPlayedAt(dateStr: string) {
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${diffDays}d ago`;
}

export default function LeaderboardSection({
  title,
  type,
  data = [],
  isLoading,
}: LeaderboardSectionProps) {
  const getIcon = () => {
    switch (type) {
      case "artists":
        return <Users className="h-4 w-4 text-[#1DB954]" />;
      case "tracks":
        return <Music className="h-4 w-4 text-[#1DB954]" />;
      case "albums":
        return <Disc className="h-4 w-4 text-[#1DB954]" />;
      case "genres":
        return <BarChart3 className="h-4 w-4 text-[#1DB954]" />;
      case "recent":
        return <History className="h-4 w-4 text-[#1DB954]" />;
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              {type !== "recent" && <Skeleton className="h-4 w-4 rounded" />}
              <Skeleton className={`h-10 w-10 ${type === "artists" ? "rounded-full" : "rounded-lg"}`} />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-28" />
                {type !== "genres" && <Skeleton className="h-3 w-20" />}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (data.length === 0) {
      return (
        <div className="flex h-40 flex-col items-center justify-center text-center">
          <p className="text-sm text-[#A1A1AA]">No statistics available.</p>
        </div>
      );
    }

    return (
      <div className="space-y-3.5">
        {data.map((item, index) => {
          const rank = index + 1;

          if (type === "artists") {
            const artist = item as SpotifyArtist;
            return (
              <div
                key={artist.id}
                className="group flex items-center gap-3 rounded-lg p-1.5 transition-all duration-150 hover:bg-[#27272A]/30"
              >
                <span className="w-5 text-sm font-medium text-[#A1A1AA] group-hover:text-white">
                  {rank}
                </span>
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#27272A] bg-zinc-800">
                  {artist.images?.[0]?.url ? (
                    <img
                      src={artist.images[0].url}
                      alt={artist.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[#A1A1AA]">
                      No Image
                    </div>
                  )}
                </div>
                <span className="truncate text-sm font-medium text-white transition-colors duration-150 group-hover:text-[#1ED760]">
                  {artist.name}
                </span>
              </div>
            );
          }

          if (type === "tracks") {
            const track = item as SpotifyTrack;
            return (
              <div
                key={track.id}
                className="group flex items-center gap-3 rounded-lg p-1.5 transition-all duration-150 hover:bg-[#27272A]/30"
              >
                <span className="w-5 text-sm font-medium text-[#A1A1AA] group-hover:text-white">
                  {rank}
                </span>
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#27272A] bg-zinc-800">
                  {track.album?.images?.[0]?.url ? (
                    <img
                      src={track.album.images[0].url}
                      alt={track.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[#A1A1AA]">
                      No Cover
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium text-white transition-colors duration-150 group-hover:text-[#1ED760]">
                    {track.name}
                  </span>
                  <span className="truncate text-xs text-[#A1A1AA]">
                    {track.artists?.map((a) => a.name).join(", ") || "Unknown Artist"}
                  </span>
                </div>
              </div>
            );
          }

          if (type === "albums") {
            const album = item as AggregatedAlbum;
            return (
              <div
                key={album.id}
                className="group flex items-center gap-3 rounded-lg p-1.5 transition-all duration-150 hover:bg-[#27272A]/30"
              >
                <span className="w-5 text-sm font-medium text-[#A1A1AA] group-hover:text-white">
                  {rank}
                </span>
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#27272A] bg-zinc-800">
                  {album.image ? (
                    <img
                      src={album.image}
                      alt={album.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[#A1A1AA]">
                      No Cover
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium text-white transition-colors duration-150 group-hover:text-[#1ED760]">
                    {album.name}
                  </span>
                  <span className="truncate text-xs text-[#A1A1AA]">{album.artist}</span>
                </div>
              </div>
            );
          }

          if (type === "genres") {
            const genre = item as AggregatedGenre;
            return (
              <div
                key={genre.name}
                className="group flex items-center gap-3 rounded-lg p-1.5 transition-all duration-150 hover:bg-[#27272A]/30"
              >
                <span className="w-5 text-sm font-medium text-[#A1A1AA] group-hover:text-white">
                  {rank}
                </span>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                  <span className="truncate text-sm font-medium text-white transition-colors duration-150 group-hover:text-[#1ED760]">
                    {genre.name}
                  </span>
                  <span className="text-[10px] font-semibold text-[#A1A1AA] bg-[#27272A] px-2 py-0.5 rounded-full shrink-0">
                    {genre.count} {genre.count === 1 ? "artist" : "artists"}
                  </span>
                </div>
              </div>
            );
          }

          if (type === "recent") {
            const recent = item as SpotifyRecentlyPlayed;
            const uniqueKey = `${recent.track.id}-${recent.played_at}`;
            return (
              <div
                key={uniqueKey}
                className="group flex items-center gap-3 rounded-lg p-1.5 transition-all duration-150 hover:bg-[#27272A]/30"
              >
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#27272A] bg-zinc-800">
                  {recent.track.album?.images?.[0]?.url ? (
                    <img
                      src={recent.track.album.images[0].url}
                      alt={recent.track.name}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[10px] text-[#A1A1AA]">
                      No Cover
                    </div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 items-center justify-between gap-4">
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium text-white transition-colors duration-150 group-hover:text-[#1ED760]">
                      {recent.track.name}
                    </span>
                    <span className="truncate text-xs text-[#A1A1AA]">
                      {recent.track.artists?.map((a) => a.name).join(", ") || "Unknown Artist"}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#A1A1AA] shrink-0">
                    {formatPlayedAt(recent.played_at)}
                  </span>
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>
    );
  };

  return (
    <Card className="flex flex-col border border-[#27272A] bg-[#18181B] min-h-[460px]">
      <CardHeader className="flex flex-row items-center gap-2 border-b border-[#27272A]/50 pb-3">
        {getIcon()}
        <CardTitle className="text-sm font-bold uppercase tracking-wider text-[#A1A1AA]">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-4">{renderContent()}</CardContent>
    </Card>
  );
}
