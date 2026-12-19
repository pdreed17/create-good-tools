"use client";

import React from "react";

export default function OrdreFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-[#2B2A52]/15">
      {items.map((item, i) => (
        <FaqItem key={item.q} q={item.q} a={item.a} first={i === 0} />
      ))}
    </div>
  );
}

function FaqItem({ q, a, first }: { q: string; a: string; first: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border-b border-[#2B2A52]/15" data-first={first}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
        aria-expanded={open}
      >
        <h3 className="text-[18px] font-medium text-[#2B2A52]">{q}</h3>
        <span
          className="shrink-0 text-[22px] leading-none font-light text-[#504C96] transition-transform duration-200"
          style={{ transform: open ? "rotate(45deg)" : "rotate(0deg)" }}
          aria-hidden
        >
          +
        </span>
      </button>
      {open && <p className="pb-5 pr-8 text-[16px] leading-relaxed text-[#2B2A52]/75">{a}</p>}
    </div>
  );
}
