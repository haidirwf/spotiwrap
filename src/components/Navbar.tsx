import { Button } from "@/components/ui/button";
import { Music, LogOut } from "lucide-react";
import { logout } from "@/app/actions";

export default function Navbar() {
  return (
    <header className="border-b border-[#27272A] bg-[#09090B] sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#1DB954]">
            <Music className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">SpotiWrap</span>
        </div>

        <form action={logout}>
          <Button type="submit" variant="ghost" size="sm" className="flex items-center gap-2">
            <LogOut className="h-4 w-4" />
            <span>Log Out</span>
          </Button>
        </form>
      </div>
    </header>
  );
}
