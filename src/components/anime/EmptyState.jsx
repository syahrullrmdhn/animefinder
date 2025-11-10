import React from "react";

export function EmptyState() {
  return (
    <p className="mt-1 text-[10px] text-slate-500">
      Belum ada hasil. Coba cari{" "}
      <span className="font-semibold text-slate-300">"One Piece"</span>,
      <span className="font-semibold text-slate-300"> "Bleach"</span>, atau
      <span className="font-semibold text-slate-300"> "Jujutsu Kaisen"</span>.
    </p>
  );
}
