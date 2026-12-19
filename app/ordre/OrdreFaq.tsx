"use client";

import React from "react";

export default function OrdreFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="rounded-2xl bg-white/65 overflow-hidden">
      {items.map((item, i) => (
        <FaqItem key={item.q} q={item.q} a={item.a} first={i === 0} />
      ))}
    </div>
  );
}

function FaqItem({ q, a, first }: { q: string; a: string; first: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className={first ? "" : "border-t border-[#2B2A52]/10"}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
        aria-expanded={open}
      >
        <h3 className="text-[17px] font-semibold text-[#2B2A52]">{q}</h3>
        <span
          className="shrink-0 text-[#6E6880] transition-transform duration-200"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
          aria-hidden
        >
          ›
        </span>
      </button>
      {open && <p className="px-5 pb-4 text-[15px] leading-relaxed text-[#2B2A52]/75">{a}</p>}
    </div>
  );
}
