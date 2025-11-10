import React from "react";

export function SectionHeader({ title, subtitle, right }) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-slate-50">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-[10px] text-slate-400">
            {subtitle}
          </p>
        )}
      </div>
      {right && (
        <div className="text-[9px] text-blue-400">
          {right}
        </div>
      )}
    </div>
  );
}
