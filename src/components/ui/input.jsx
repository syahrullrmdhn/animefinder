import React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "flex h-9 w-full rounded-full border border-slate-700 bg-slate-900/90 px-3 text-[10px] text-slate-100 " +
        "placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
