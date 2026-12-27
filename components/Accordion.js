"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-start text-[16px] font-semibold text-ink"
            >
              {item.q}
              <Plus className={`size-5 shrink-0 text-mute transition-transform ${isOpen ? "rotate-45" : ""}`} />
            </button>
            {isOpen ? (
              <p className="fade-enter pb-5 pe-8 text-[15px] leading-8 text-ink-2">{item.a}</p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
