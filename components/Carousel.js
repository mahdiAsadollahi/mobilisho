"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ children, itemClass = "w-[200px] sm:w-[250px]", dark = false }) {
  const ref = useRef(null);

  const move = (dir) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const btn = `hidden size-11 place-items-center rounded-full border transition sm:grid ${
    dark
      ? "border-white/20 text-white hover:bg-white hover:text-ink"
      : "border-line bg-white text-ink hover:border-ink"
  }`;

  return (
    <div className="relative">
      <div
        ref={ref}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:gap-5 sm:px-6"
      >
        {Array.isArray(children)
          ? children.map((child, i) => (
              <div key={i} className={`shrink-0 snap-start ${itemClass}`}>
                {child}
              </div>
            ))
          : children}
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={() => move(1)} className={btn} aria-label="قبلی">
          <ChevronRight className="size-5" />
        </button>
        <button type="button" onClick={() => move(-1)} className={btn} aria-label="بعدی">
          <ChevronLeft className="size-5" />
        </button>
      </div>
    </div>
  );
}
