"use client";

import Link from "next/link";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { btnSignal } from "./ui";
import { fa } from "@/lib/format";

export default function EditorPickCard({ product, reason }) {
  const { add, notify } = useStore();

  return (
    <article className="flex flex-col rounded-[28px] border border-line p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-extrabold line-clamp-1">{product.name}</h3>
        <span className="shrink-0 rounded-full bg-signal-soft px-3 py-1 text-xs font-bold text-signal-dark">
          انتخاب سردبیر
        </span>
      </div>
      <p className="mt-1 line-clamp-2 text-sm text-mute">{reason}</p>

      <Link
        href={`/product/${product.slug}`}
        className="my-6 block overflow-hidden rounded-2xl bg-fog"
      >
        <Img
          src={product.images[0]}
          alt={product.name}
          className="aspect-4/3 w-full object-cover transition duration-500 hover:scale-105"
        />
      </Link>

      <ul className="mb-6 space-y-2 border-t border-line pt-4 text-[13.5px] text-ink-2">
        <li className="flex justify-between gap-3">
          <span className="text-mute">برند</span>
          <span className="font-semibold">{product.brand}</span>
        </li>
        <li className="flex justify-between gap-3">
          <span className="text-mute">دسته‌بندی</span>
          <span className="font-semibold">{product.category}</span>
        </li>
        <li className="flex justify-between gap-3">
          <span className="text-mute">امتیاز</span>
          <span className="font-semibold">{fa(product.rating)} از ۵</span>
        </li>
      </ul>

      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          {product.oldPrice ? (
            <div className="text-xs text-mute line-through">
              {fa(product.oldPrice)}
            </div>
          ) : null}
          <div className="text-xl font-extrabold">
            {fa(product.price)}{" "}
            <span className="text-xs font-normal text-mute">تومان</span>
          </div>
        </div>
        <button
          type="button"
          className={`${btnSignal} px-5! py-2.5! text-sm`}
          onClick={() => {
            add(product);
            notify("به سبد خرید اضافه شد");
          }}
        >
          افزودن به سبد
        </button>
      </div>
    </article>
  );
}
