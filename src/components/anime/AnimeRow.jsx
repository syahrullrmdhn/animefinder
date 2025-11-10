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

export function AnimeRow({ data, onSelect, showIndex = false }) {
  if (!data || data.length === 0) return null;

  return (
    <div
      className={
        "flex gap-4 overflow-x-auto pb-2 " +
        "scroll-smooth " +
        "[&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-slate-700"
      }
    >
      {data.map((item, idx) => (
        <div
          key={item.mal_id}
          onClick={() => onSelect && onSelect(item)}
          className="group relative min-w-[150px] max-w-[170px] cursor-pointer sm:min-w-[170px] sm:max-w-[180px]"
        >
          <Card className="overflow-hidden border-slate-700/80 bg-slate-900 transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_50px_rgba(15,23,42,0.9)]">
            <div className="relative aspect-[3/4] overflow-hidden bg-slate-800">
              <img
                src={getPoster(item.images)}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded-md bg-slate-950/90 px-1.5 py-0.5 text-[8px] text-slate-100">
                {showIndex && (
                  <span className="font-semibold text-slate-300">
                    #{idx + 1}
                  </span>
                )}
                <Star
                  size={9}
                  className="fill-yellow-400 text-yellow-400"
                />
                <span>{item.score || "N/A"}</span>
              </div>
            </div>
            <div className="flex flex-col gap-0.5 p-2">
              <p className="line-clamp-1 text-[10px] font-semibold text-slate-50">
                {item.title}
              </p>
              <p className="text-[9px] text-slate-400">
                {item.type} • {item.episodes || "?"} eps
              </p>
              <p className="mt-0.5 text-[8px] text-blue-400">
                Tap untuk detail →
              </p>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}
