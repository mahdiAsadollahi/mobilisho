"use client";

import { useEffect, useState } from "react";

const pad = (n) => String(n).padStart(2, "0");

export default function Countdown({ hours = 9, className = "" }) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const end = Date.now() + hours * 3600 * 1000 + 24 * 60 * 1000;
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [hours]);

  const total = left == null ? 0 : Math.floor(left / 1000);
  const parts = [
    { v: Math.floor(total / 3600), l: "ساعت" },
    { v: Math.floor((total % 3600) / 60), l: "دقیقه" },
    { v: total % 60, l: "ثانیه" },
  ];

  return (
    <div className={`flex items-center gap-2 ${className}`} role="timer" aria-label="زمان باقی‌مانده">
      {parts.map((p, i) => (
        <div key={p.l} className="flex items-center gap-2">
          <div className="min-w-[56px] rounded-xl bg-white/10 px-3 py-2 text-center">
            <div className="text-xl font-extrabold tabular-nums text-white">
              {left == null ? "--" : Number(pad(p.v)).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
            </div>
            <div className="text-[10px] text-white/55">{p.l}</div>
          </div>
          {i < 2 ? <span className="text-white/40">:</span> : null}
        </div>
      ))}
    </div>
  );
}
