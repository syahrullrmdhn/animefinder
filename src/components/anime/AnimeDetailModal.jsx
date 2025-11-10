import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getAnimeDetails } from "@/hooks/useAnimeApi";
import {
  X,
  Star,
  Calendar,
  Clock,
  Film,
  Play,
} from "lucide-react";

export function AnimeDetailModal({ open, anime, onClose }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !anime) return;
    let cancel = false;
    setLoading(true);
    setDetails(null);

    getAnimeDetails(anime.mal_id)
      .then((d) => {
        if (!cancel) setDetails(d);
      })
      .catch(() => {
        if (!cancel) setDetails(null);
      })
      .finally(() => {
        if (!cancel) setLoading(false);
      });

    return () => {
      cancel = true;
    };
  }, [open, anime?.mal_id]);

  if (!open || !anime) return null;
  const d = details || anime;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-slate-950/95 border border-slate-800 shadow-[0_30px_90px_rgba(0,0,0,0.9)]">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-slate-900 p-1.5 text-slate-200 hover:bg-black"
        >
          <X size={14} />
        </button>

        <div className="flex flex-col gap-4 p-4 md:flex-row">
          {/* Poster */}
          <div className="w-full md:w-1/3">
            {loading ? (
              <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
            ) : (
              <div className="overflow-hidden rounded-2xl bg-slate-900">
                <img
                  src={
                    d.images?.jpg?.large_image_url ||
                    d.images?.jpg?.image_url
                  }
                  alt={d.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1 space-y-2 text-xs text-slate-100 md:text-[11px]">
            {loading ? (
              <>
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-1/2" />
                <Skeleton className="h-3 w-full" />
              </>
            ) : (
              <>
                <h3 className="text-base font-semibold">
                  {d.title}
                </h3>
                {d.title_english && (
                  <p className="text-[9px] text-slate-400">
                    {d.title_english}
                  </p>
                )}

                <div className="mt-1 flex flex-wrap items-center gap-2 text-[9px] text-slate-300">
                  <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5">
                    <Star
                      size={10}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    {d.score || "N/A"}
                  </span>
                  {d.type && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5">
                      <Film size={9} />
                      {d.type}
                    </span>
                  )}
                  {d.episodes && (
                    <span className="rounded-md bg-slate-900 px-2 py-0.5">
                      {d.episodes} eps
                    </span>
                  )}
                  {d.year && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5">
                      <Calendar size={9} />
                      {d.year}
                    </span>
                  )}
                  {d.duration && (
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-900 px-2 py-0.5">
                      <Clock size={9} />
                      {d.duration}
                    </span>
                  )}
                  {d.rating && (
                    <span className="rounded-md bg-slate-900 px-2 py-0.5">
                      {d.rating}
                    </span>
                  )}
                </div>

                {d.genres && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {d.genres.slice(0, 8).map((g) => (
                      <span
                        key={g.mal_id}
                        className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[8px] font-semibold text-blue-400"
                      >
                        {g.name}
                      </span>
                    ))}
                  </div>
                )}

                <p className="mt-2 line-clamp-[9] whitespace-pre-line text-[10px] leading-relaxed text-slate-200">
                  {d.synopsis || "Tidak ada sinopsis."}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    onClick={() => window.open(d.url, "_blank")}
                    className="inline-flex items-center gap-1 px-4"
                  >
                    <Play size={12} />
                    Buka di MyAnimeList
                  </Button>
                  {d.trailer?.url && (
                    <Button
                      variant="outline"
                      onClick={() => window.open(d.trailer.url, "_blank")}
                      className="inline-flex items-center gap-1 px-4"
                    >
                      <Play size={12} />
                      Trailer
                    </Button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
