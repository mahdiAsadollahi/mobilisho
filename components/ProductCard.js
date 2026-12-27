"use client";

import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { OffBadge, Price, Rating } from "./ui";

export default function ProductCard({ product, dark = false, className = "" }) {
  const { add, toggleWish, wishlist } = useStore();
  const liked = wishlist.includes(product.id);
  const href = `/product/${product.slug}`;
  const second = product.images[1];

  return (
    <article className={`group relative flex min-w-0 flex-col ${className}`}>
      <Link
        href={href}
        className="relative block aspect-4/5 overflow-hidden rounded-[26px] bg-fog"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Img
          src={product.images[0]}
          alt=""
          className={`absolute inset-0 size-full object-cover transition duration-500 ${
            second ? "group-hover:opacity-0" : "group-hover:scale-105"
          }`}
        />
        {second ? (
          <Img
            src={second}
            alt=""
            className="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        ) : null}
      </Link>

      <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
        <div className="flex flex-col items-start gap-1.5">
          <OffBadge price={product.price} oldPrice={product.oldPrice} />
          {product.badges?.slice(0, 1).map((b) => (
            <span
              key={b}
              className="rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-ink backdrop-blur"
            >
              {b}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={() => toggleWish(product.id)}
          aria-label={
            liked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"
          }
          aria-pressed={liked}
          className="pointer-events-auto grid size-9 place-items-center rounded-full bg-white/90 text-ink backdrop-blur transition hover:bg-white"
        >
          <Heart
            className={`size-4.5 ${liked ? "fill-coral text-coral" : ""}`}
            strokeWidth={1.8}
          />
        </button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col px-0.5">
        <div
          className={`flex items-center justify-between gap-2 text-xs ${
            dark ? "text-white/55" : "text-mute"
          }`}
        >
          <span dir="ltr" className="font-medium">
            {product.brand}
          </span>
          <Rating value={product.rating} dark={dark} />
        </div>
        <h3
          className={`mt-1 line-clamp-2 min-h-12 text-[15px] font-semibold leading-6 ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          <Link href={href} className="hover:text-signal">
            {product.name}
          </Link>
        </h3>
        <p
          className={`mt-0.5 line-clamp-1 text-xs ${
            dark ? "text-white/50" : "text-mute"
          }`}
        >
          {product.tagline}
        </p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <Price
            price={product.price}
            oldPrice={product.oldPrice}
            dark={dark}
          />
          <button
            type="button"
            onClick={() => add(product)}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className={`grid size-10 shrink-0 place-items-center rounded-full transition active:scale-95 ${
              dark
                ? "bg-white text-ink hover:bg-signal hover:text-white"
                : "bg-ink text-white hover:bg-signal"
            }`}
          >
            <Plus className="size-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
