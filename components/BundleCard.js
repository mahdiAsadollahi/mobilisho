"use client";

import Img from "./Img";
import { useStore } from "./StoreProvider";
import { btnSignal } from "./ui";
import { fa } from "@/lib/format";

export default function BundleCard({ bundle }) {
  const { add, notify } = useStore();
  const total = bundle.items.reduce((s, p) => s + p.price, 0);
  const price = Math.round((total * (100 - bundle.off)) / 100 / 1000) * 1000;

  return (
    <article className="flex flex-col rounded-[28px] border border-line p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold">{bundle.title}</h3>
        <span className="rounded-full bg-signal-soft px-3 py-1 text-xs font-bold text-signal-dark">
          {fa(bundle.off)}٪ ارزان‌تر
        </span>
      </div>
      <p className="mt-1 text-sm text-mute">{bundle.sub}</p>

      <div className="my-6 flex items-center justify-center">
        {bundle.items.map((p, i) => (
          <Img
            key={p.id}
            src={p.images[0]}
            alt={p.name}
            className={`size-24 rounded-full border-4 border-white bg-fog object-cover shadow-[0_8px_24px_-12px_rgba(15,27,45,0.4)] ${
              i ? "-ms-6" : ""
            }`}
          />
        ))}
      </div>

      <ul className="mb-6 space-y-2 border-t border-line pt-4 text-[13.5px] text-ink-2">
        {bundle.items.map((p) => (
          <li key={p.id} className="flex justify-between gap-3">
            <span className="line-clamp-1">{p.name}</span>
            <span className="shrink-0 text-mute">{fa(p.price)}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <div className="text-xs text-mute line-through">{fa(total)}</div>
          <div className="text-xl font-extrabold">
            {fa(price)}{" "}
            <span className="text-xs font-normal text-mute">تومان</span>
          </div>
        </div>
        <button
          type="button"
          className={`${btnSignal} px-5! py-2.5! text-sm`}
          onClick={() => {
            bundle.items.forEach((p) => add(p));
            notify("پک به سبد خرید اضافه شد");
          }}
        >
          افزودن پک
        </button>
      </div>
    </article>
  );
}
