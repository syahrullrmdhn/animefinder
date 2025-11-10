import React from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-700/70 bg-slate-900/95 shadow-[0_10px_35px_rgba(15,23,42,0.55)]",
        className
      )}
      {...props}
    />
  );
}
