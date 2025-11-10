import React from "react";
import { cn } from "@/lib/utils";

export function Button({ className, variant = "primary", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full text-xs font-semibold transition " +
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 disabled:opacity-60 active:scale-[0.97]";

  const variants = {
    primary:
      "bg-blue-500 text-white hover:bg-blue-600 shadow-sm hover:shadow-blue-500/30",
    outline:
      "border border-slate-600 bg-transparent text-slate-100 hover:bg-slate-800/80",
    ghost:
      "text-slate-200 hover:bg-slate-800/80",
  };

  return (
    <button
      className={cn(base, variants[variant] || variants.primary, className)}
      {...props}
    />
  );
}
