"use client";

import { SpotifyUser } from "@/types/spotify";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Users, Shield } from "lucide-react";

interface ProfileCardProps {
  user?: SpotifyUser;
  isLoading: boolean;
  lastSynced: Date | null;
  onRefresh: () => void;
  isRefreshing: boolean;
}

export default function ProfileCard({
  user,
  isLoading,
  lastSynced,
  onRefresh,
  isRefreshing,
}: ProfileCardProps) {
  if (isLoading || !user) {
    return (
      <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 shadow-sm">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 rounded-full animate-pulse" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-36 animate-pulse" />
              <div className="flex gap-2">
                <Skeleton className="h-4 w-20 animate-pulse" />
                <Skeleton className="h-4 w-24 animate-pulse" />
              </div>
            </div>
          </div>
          <Skeleton className="h-10 w-28 rounded-lg animate-pulse" />
        </div>
      </div>
    );
  }

  const formattedSyncedTime = lastSynced
    ? lastSynced.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })
    : "Never";

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#18181B] p-6 shadow-sm">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar
            src={user.images?.[0]?.url}
            alt={user.display_name}
            className="h-14 w-14"
          />
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              {user.display_name}
            </h2>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#A1A1AA]">
              {user.product && (
                <span className="flex items-center gap-1">
                  <Shield className="h-3.5 w-3.5 text-[#1DB954]" />
                  <span className="capitalize">{user.product} Account</span>
                </span>
              )}
              {user.followers && (
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  <span>{user.followers.total.toLocaleString()} Followers</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <Button
            onClick={onRefresh}
            disabled={isRefreshing}
            variant="outline"
            size="sm"
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Syncing..." : "Sync Stats"}</span>
          </Button>
          <span className="text-[10px] text-[#A1A1AA]">
            Last Synced: {formattedSyncedTime}
          </span>
        </div>
      </div>
    </div>
  );
}
