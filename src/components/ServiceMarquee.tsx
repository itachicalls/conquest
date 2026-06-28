"use client";

import { MARQUEE_ITEMS } from "@/lib/constants";

export function ServiceMarquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative overflow-hidden border-y border-white/5 bg-smoke/80 py-4 backdrop-blur-sm">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 flex items-center gap-6 text-sm font-bold uppercase tracking-[0.2em] text-white/40"
          >
            {item}
            <span className="text-gold">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
