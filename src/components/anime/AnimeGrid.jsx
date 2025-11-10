import React from "react";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

function getPoster(images) {
  return (
    images?.webp?.large_image_url ||
    images?.jpg?.large_image_url ||
    images?.webp?.image_url ||
    images?.jpg?.image_url
  );
}

export function AnimeGrid({ data, onSelect }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="mt-2 grid gap-3 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {data.map((item) => (
        <Card
          key={item.mal_id}
          onClick={() => onSelect && onSelect(item)}
          className="group cursor-pointer overflow-hidden border-slate-700/80 bg-slate-900/95 transition hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(15,23,42,0.85)]"
        >
          <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
            <img
              src={getPoster(item.images)}
              alt={item.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
            <div className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-md bg-slate-950/95 px-1.5 py-0.5 text-[8px] text-slate-100">
              <Star
                size={9}
                className="fill-yellow-400 text-yellow-400"
              />
              <span>{item.score || "N/A"}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1 p-2.5">
            <h3 className="line-clamp-1 text-xs font-semibold text-slate-50">
              {item.title}
            </h3>
            <p className="text-[9px] text-slate-400">
              {item.type} • {item.episodes || "?"} eps
            </p>
            <p className="line-clamp-3 text-[9px] text-slate-400">
              {item.synopsis
                ? item.synopsis.slice(0, 110) + "..."
                : "Tidak ada sinopsis."}
            </p>
            <p className="mt-1 text-[8px] font-semibold text-blue-400">
              Tap untuk lihat detail →
            </p>
          </div>
        </Card>
      ))}
    </div>
  );
}
