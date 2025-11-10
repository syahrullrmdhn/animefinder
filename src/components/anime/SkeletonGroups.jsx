import React from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function AnimeRowSkeleton() {
  return (
    <div className="flex gap-4 overflow-x-hidden pb-2">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card
          key={i}
          className="min-w-[170px] max-w-[180px] border-slate-800 bg-slate-900/95"
        >
          <Skeleton className="aspect-[3/4] w-full rounded-2xl" />
          <div className="mt-2 space-y-1 px-2">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-2 w-1/2" />
          </div>
        </Card>
      ))}
    </div>
  );
}

export function AnimeGridSkeleton() {
  return (
    <div className="mt-2 grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <Card
          key={i}
          className="border-slate-800 bg-slate-900/95"
        >
          <Skeleton className="aspect-[3/4] w-full" />
          <div className="space-y-1 p-2.5">
            <Skeleton className="h-3 w-3/4" />
            <Skeleton className="h-2 w-1/2" />
            <Skeleton className="h-2 w-full" />
          </div>
        </Card>
      ))}
    </div>
  );
}
