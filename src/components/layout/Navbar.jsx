import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const NAV_ITEMS = [
  { id: "season", label: "Season Now" },
  { id: "top-airing", label: "Top Airing" },
  { id: "top-anime", label: "Top Anime" },
  { id: "upcoming", label: "Top Upcoming" },
  { id: "search", label: "Search" },
];

export function Navbar({ query, onQueryChange, onSearch, onNavClick }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#050816]/95 backdrop-blur-xl">
      {/* Top bar */}
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500 text-xs font-extrabold text-white">
            AF
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-slate-50">
              AnimeFinder
            </div>
            <div className="text-[9px] text-slate-400">
              Jikan API • Inspired by MyAnimeList
            </div>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden flex-1 items-center gap-3 text-[10px] text-slate-300 md:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavClick && onNavClick(item.id)}
              className={
                "rounded-md px-3 py-1 transition " +
                (item.id === "season"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-slate-900 hover:text-slate-50")
              }
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Desktop search */}
        <form
          onSubmit={handleSubmit}
          className="hidden items-center gap-2 md:flex"
        >
          <div className="relative w-64">
            <span className="pointer-events-none absolute left-2.5 top-2 text-slate-500">
              <Search size={14} />
            </span>
            <Input
              className="pl-8"
              placeholder="Cari anime..."
              value={query}
              onChange={(e) => onQueryChange && onQueryChange(e.target.value)}
            />
          </div>
          <Button className="h-9 px-4">Cari</Button>
        </form>
      </div>

      {/* Mobile nav strip */}
      <div className="flex items-center gap-2 overflow-x-auto px-4 pb-2 text-[9px] text-slate-300 md:hidden">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavClick && onNavClick(item.id)}
            className="whitespace-nowrap rounded-md bg-slate-900 px-2 py-1 hover:bg-blue-600 hover:text-white"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Mobile search */}
      <div className="px-4 pb-3 md:hidden">
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1.5"
        >
          <Search size={12} className="text-slate-500" />
          <input
            className="flex-1 bg-transparent text-[10px] text-slate-100 outline-none placeholder:text-slate-500"
            placeholder="Cari anime..."
            value={query}
            onChange={(e) => onQueryChange && onQueryChange(e.target.value)}
          />
          <button
            type="submit"
            className="rounded-full bg-blue-500 px-3 py-1 text-[9px] font-semibold text-white"
          >
            Cari
          </button>
        </form>
      </div>
    </header>
  );
}
