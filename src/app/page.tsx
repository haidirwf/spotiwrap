import { Button } from "@/components/ui/button";
import { Music, BarChart3, Disc, History, ShieldCheck } from "lucide-react";
import { login } from "@/app/actions";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090B] text-white">
      {/* Navigation */}
      <header className="border-b border-[#27272A] bg-[#09090B]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1DB954]">
              <Music className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">SpotiWrap</span>
          </div>

          <form action={login}>
            <Button type="submit" variant="outline" size="sm">
              Log In
            </Button>
          </form>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-7xl px-4 pt-20 pb-16 text-center sm:px-6 lg:px-8 lg:pt-32">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
              Your Spotify. <br />
              <span className="text-[#1DB954]">Simplified.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-lg text-lg text-[#A1A1AA] leading-relaxed">
              SpotiWrap is a minimalist leaderboard dashboard for your favorite Spotify tracks, artists, albums, and genres. No noise, just the music that defines you.
            </p>
            <div className="mt-10 flex justify-center">
              <form action={login}>
                <Button type="submit" size="lg" className="h-12 px-8 flex items-center gap-2">
                  <Music className="h-5 w-5" />
                  Connect with Spotify
                </Button>
              </form>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-[#A1A1AA]">
              <ShieldCheck className="h-4 w-4 text-[#1DB954]" />
              <span>Secure authentication via Spotify. We do not store your data.</span>
            </div>
          </div>
        </section>

        {/* Dashboard Preview / Mockup */}
        <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl border border-[#27272A] bg-[#18181B] p-4 sm:p-6 shadow-2xl overflow-hidden">
            {/* Header Mockup */}
            <div className="flex flex-col gap-4 border-b border-[#27272A] pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-zinc-800 animate-pulse border border-[#27272A]" />
                <div>
                  <div className="h-5 w-32 rounded bg-zinc-800 animate-pulse mb-2" />
                  <div className="h-3.5 w-20 rounded bg-zinc-800 animate-pulse" />
                </div>
              </div>
              <div className="flex gap-2">
                <div className="h-9 w-20 rounded-lg bg-zinc-800 animate-pulse" />
                <div className="h-9 w-24 rounded-lg bg-zinc-800 animate-pulse" />
              </div>
            </div>

            {/* Content Mockup Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
              {/* Top Artists Mockup */}
              <div className="space-y-4 rounded-xl border border-[#27272A]/50 bg-[#09090B]/50 p-4">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                  <div className="h-4 w-20 rounded bg-zinc-800" />
                  <BarChart3 className="h-4 w-4 text-[#1DB954]/60" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-zinc-600">#{i}</span>
                    <div className="h-8 w-8 rounded-full bg-zinc-800" />
                    <div className="h-3 w-16 rounded bg-zinc-800" />
                  </div>
                ))}
              </div>

              {/* Top Tracks Mockup */}
              <div className="space-y-4 rounded-xl border border-[#27272A]/50 bg-[#09090B]/50 p-4">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                  <div className="h-4 w-20 rounded bg-zinc-800" />
                  <Music className="h-4 w-4 text-[#1DB954]/60" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-zinc-600">#{i}</span>
                    <div className="h-8 w-8 rounded bg-zinc-800" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-20 rounded bg-zinc-800" />
                      <div className="h-2 w-12 rounded bg-zinc-800" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Top Albums Mockup */}
              <div className="space-y-4 rounded-xl border border-[#27272A]/50 bg-[#09090B]/50 p-4">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                  <div className="h-4 w-20 rounded bg-zinc-800" />
                  <Disc className="h-4 w-4 text-[#1DB954]/60" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-zinc-600">#{i}</span>
                    <div className="h-8 w-8 rounded bg-zinc-800" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-20 rounded bg-zinc-800" />
                      <div className="h-2 w-12 rounded bg-zinc-800" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Top Genres Mockup */}
              <div className="space-y-4 rounded-xl border border-[#27272A]/50 bg-[#09090B]/50 p-4">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                  <div className="h-4 w-20 rounded bg-zinc-800" />
                  <BarChart3 className="h-4 w-4 text-[#1DB954]/60" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-zinc-600">#{i}</span>
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-24 rounded bg-zinc-800" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recently Played Mockup */}
              <div className="space-y-4 rounded-xl border border-[#27272A]/50 bg-[#09090B]/50 p-4">
                <div className="flex items-center justify-between border-b border-[#27272A] pb-2">
                  <div className="h-4 w-24 rounded bg-zinc-800" />
                  <History className="h-4 w-4 text-[#1DB954]/60" />
                </div>
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-zinc-800" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-3 w-20 rounded bg-zinc-800" />
                      <div className="h-2 w-12 rounded bg-zinc-800" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Beautiful Overlay to blur mock content */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#18181B] via-transparent to-[#18181B]/10 pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
              <div className="rounded-xl border border-[#27272A] bg-[#09090B]/90 px-6 py-4 text-center shadow-lg max-w-sm mx-4">
                <h3 className="text-lg font-semibold mb-1">Connect to View Your Leaderboard</h3>
                <p className="text-xs text-[#A1A1AA] mb-4">Log in securely with your Spotify account to see your real-time analytics.</p>
                <form action={login}>
                  <Button type="submit" size="sm" className="w-full">
                    Connect Account
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#27272A] bg-[#09090B] py-8 text-center text-xs text-[#A1A1AA]">
        <p>© {new Date().getFullYear()} SpotiWrap. Not affiliated with Spotify AB.</p>
      </footer>
    </div>
  );
}
