import { Bell, Search, UserCircle2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left */}
        <div>
          <h1 className="text-lg font-semibold tracking-wide text-white">
            Merchant Admin Panel
          </h1>
          <p className="text-xs text-zinc-400">
            Payment orchestration dashboard
          </p>
        </div>

        {/* Right */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="hidden md:flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
            <Search size={16} className="text-zinc-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="bg-transparent text-sm text-white placeholder:text-zinc-500 outline-none"
            />
          </div>

          {/* Notification */}
          <button className="rounded-2xl border border-white/10 bg-white/5 p-3 text-zinc-300 hover:bg-white/10 transition">
            <Bell size={18} />
          </button>

          {/* Profile */}
          <button className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 transition">
            <UserCircle2 size={20} className="text-zinc-300" />
            <span className="hidden md:block text-sm text-white">
              Admin
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}