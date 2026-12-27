"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  Heart,
  Minus,
  PackageCheck,
  Plus,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import {
  OffBadge,
  Price,
  Rating,
  btnGhost,
  btnPrimary,
  btnSignal,
  inputCls,
} from "./ui";
import { fa } from "@/lib/format";
import { reviewsSample } from "@/data/misc";
import { categoryName } from "@/data/products";

function Gallery({ product }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(null);
  const box = useRef(null);

  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    setZoom({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  return (
    <div className="flex w-full max-w-160 flex-col-reverse gap-4 sm:flex-row lg:justify-self-center">
      <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col sm:overflow-visible">
        {product.images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`تصویر ${fa(i + 1)}`}
            aria-current={active === i}
            className={`size-18 shrink-0 overflow-hidden rounded-2xl bg-fog ring-2 ring-offset-2 transition ${
              active === i ? "ring-ink" : "ring-transparent hover:ring-line"
            }`}
          >
            <Img src={src} alt="" className="size-full object-cover" />
          </button>
        ))}
      </div>
      <div
        ref={box}
        onMouseMove={move}
        onMouseLeave={() => setZoom(null)}
        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-4xl bg-fog"
      >
        <Img
          src={product.images[active]}
          alt={product.name}
          className="size-full object-cover transition-transform duration-200"
          style={
            zoom
              ? {
                  transform: "scale(1.7)",
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                }
              : undefined
          }
        />
        <div className="absolute inset-s-4 top-4 flex flex-col items-start gap-1.5">
          <OffBadge price={product.price} oldPrice={product.oldPrice} />
          {product.badges.map((b) => (
            <span
              key={b}
              className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-bold backdrop-blur"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Stars({ value, size = "size-4" }) {
  return (
    <span className="inline-flex" aria-label={`امتیاز ${value} از ۵`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${size} ${
            n <= Math.round(value)
              ? "fill-amber-400 text-amber-400"
              : "fill-line text-line"
          }`}
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

function Reviews({ product }) {
  const [list, setList] = useState(reviewsSample);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const dist = [78, 14, 5, 2, 1];

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setList([
      { name: "شما", date: "امروز", rating, text, verified: false },
      ...list,
    ]);
    setText("");
  };

  return (
    <div className="grid gap-12 lg:grid-cols-[320px_1fr]">
      <div>
        <div className="flex items-end gap-3">
          <span className="text-6xl font-extrabold leading-none">
            {product.rating.toLocaleString("fa-IR")}
          </span>
          <span className="pb-1 text-sm text-mute">
            از ۵ · {fa(product.reviews)} نظر
          </span>
        </div>
        <div className="mt-2">
          <Stars value={product.rating} size="size-5" />
        </div>
        <ul className="mt-6 space-y-2.5">
          {dist.map((d, i) => (
            <li key={i} className="flex items-center gap-3 text-xs text-mute">
              <span className="w-3 text-center">{fa(5 - i)}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-fog">
                <span
                  className="block h-full rounded-full bg-amber-400"
                  style={{ width: `${d}%` }}
                />
              </span>
              <span className="w-8 text-end">{fa(d)}٪</span>
            </li>
          ))}
        </ul>
        <form
          onSubmit={submit}
          className="mt-8 space-y-3 border-t border-line pt-6"
        >
          <h3 className="font-bold">نظر خودتان را بنویسید</h3>
          <div className="flex gap-1" role="radiogroup" aria-label="امتیاز">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${fa(n)} ستاره`}
                onClick={() => setRating(n)}
              >
                <Star
                  className={`size-7 ${
                    n <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "fill-line text-line"
                  }`}
                  strokeWidth={0}
                />
              </button>
            ))}
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            placeholder="تجربه استفاده شما از این کالا…"
            className={inputCls}
          />
          <button type="submit" className={btnPrimary}>
            ثبت نظر
          </button>
        </form>
      </div>

      <ul className="divide-y divide-line">
        {list.map((r, i) => (
          <li key={i} className="py-6 first:pt-0">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-full bg-signal-soft font-bold text-signal-dark">
                {r.name[0]}
              </span>
              <div>
                <div className="flex items-center gap-2 text-[15px] font-bold">
                  {r.name}
                  {r.verified ? (
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                      خریدار کالا
                    </span>
                  ) : null}
                </div>
                <div className="text-xs text-mute">{r.date}</div>
              </div>
              <span className="ms-auto">
                <Stars value={r.rating} />
              </span>
            </div>
            <p className="mt-3 text-[15px] leading-8 text-ink-2">{r.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProductView({ product }) {
  const router = useRouter();
  const { add, toggleWish, wishlist } = useStore();
  const [color, setColor] = useState(product.colors?.[0]?.name || "");
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");
  const liked = wishlist.includes(product.id);
  const inStock = product.stock > 0;
  const tabs = [
    { id: "desc", label: "معرفی" },
    { id: "specs", label: "مشخصات فنی" },
    { id: "reviews", label: `نظرات (${fa(product.reviews)})` },
  ];

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:gap-16">
        <Gallery product={product} />

        <div>
          <div className="flex items-center gap-2 text-[13px] text-mute">
            <span dir="ltr" className="font-bold text-ink-2">
              {product.brand}
            </span>
            <span>·</span>
            <Link
              href={`/category/${product.category}`}
              className="hover:text-ink"
            >
              {categoryName(product.category)}
            </Link>
          </div>
          <h1 className="mt-2 text-[26px] font-extrabold leading-normal sm:text-[32px]">
            {product.name}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <Rating value={product.rating} count={product.reviews} />
            <span className="text-mute">
              کد کالا: MB-{fa(1000 + product.id)}
            </span>
          </div>

          <ul className="mt-5 flex flex-wrap gap-2">
            {product.tagline.split("·").map((t) => (
              <li
                key={t}
                className="rounded-full bg-fog px-3.5 py-1.5 text-[13px] font-medium text-ink-2"
              >
                {t.trim()}
              </li>
            ))}
          </ul>

          <div className="mt-7 border-t border-line pt-6">
            <Price
              price={product.price}
              oldPrice={product.oldPrice}
              size="lg"
            />
            <p
              className={`mt-2 text-sm ${
                product.stock <= 5 ? "font-semibold text-coral" : "text-ok"
              }`}
            >
              {!inStock
                ? "ناموجود"
                : product.stock <= 5
                ? `تنها ${fa(product.stock)} عدد در انبار باقی مانده`
                : "موجود در انبار تهران"}
            </p>
          </div>

          {product.colors?.length ? (
            <div className="mt-6">
              <div className="mb-2.5 text-sm text-mute">
                رنگ: <b className="text-ink">{color}</b>
              </div>
              <div
                className="flex flex-wrap gap-3"
                role="radiogroup"
                aria-label="رنگ"
              >
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    role="radio"
                    aria-checked={color === c.name}
                    aria-label={c.name}
                    onClick={() => setColor(c.name)}
                    className={`grid size-10 place-items-center rounded-full ring-2 ring-offset-2 transition ${
                      color === c.name
                        ? "ring-ink"
                        : "ring-transparent hover:ring-line"
                    }`}
                  >
                    <span
                      className="size-full rounded-full border border-black/10"
                      style={{ background: c.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="flex h-13 items-center rounded-full border border-line">
              <button
                type="button"
                aria-label="کم کردن"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid size-12 place-items-center"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center font-bold">{fa(qty)}</span>
              <button
                type="button"
                aria-label="زیاد کردن"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="grid size-12 place-items-center"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              disabled={!inStock}
              onClick={() => add(product, { qty, color })}
              className={`${btnPrimary} h-13 flex-1 min-w-45`}
            >
              افزودن به سبد خرید
            </button>
            <button
              type="button"
              onClick={() => toggleWish(product.id)}
              aria-pressed={liked}
              aria-label="علاقه‌مندی"
              className="grid size-13 place-items-center rounded-full border border-line hover:border-ink"
            >
              <Heart
                className={`size-5 ${liked ? "fill-coral text-coral" : ""}`}
                strokeWidth={1.8}
              />
            </button>
          </div>
          <button
            type="button"
            disabled={!inStock}
            onClick={() => {
              add(product, { qty, color });
              router.push("/checkout");
            }}
            className={`${btnSignal} mt-3 h-13 w-full`}
          >
            خرید سریع
          </button>

          <ul className="mt-8 divide-y divide-line border-y border-line text-[14.5px]">
            {[
              [Truck, "ارسال همان روز در تهران، ۲ تا ۴ روز در سایر شهرها"],
              [ShieldCheck, "گارانتی اصالت و سلامت فیزیکی"],
              [RotateCcw, "۷ روز ضمانت بازگشت کالا"],
              [PackageCheck, "بسته‌بندی ضربه‌گیر و دست‌نخورده"],
            ].map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3 py-3.5 text-ink-2">
                <Icon
                  className="size-5 shrink-0 text-signal"
                  strokeWidth={1.6}
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-16 sm:mt-24" aria-label="اطلاعات کالا">
        <div
          role="tablist"
          className="no-scrollbar flex gap-8 overflow-x-auto border-b border-line"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`-mb-px shrink-0 border-b-2 pb-4 text-[16px] font-bold transition ${
                tab === t.id
                  ? "border-signal text-ink"
                  : "border-transparent text-mute hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="py-10">
          {tab === "desc" ? (
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <p className="max-w-170 text-[16px] leading-9 text-ink-2">
                {product.description}
              </p>
              <ul className="space-y-3">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-3 text-[15px]">
                    <span className="grid size-6 place-items-center rounded-full bg-signal-soft text-signal-dark">
                      <svg
                        viewBox="0 0 12 12"
                        className="size-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m2.5 6.2 2.2 2.2 4.8-5" />
                      </svg>
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {tab === "specs" ? (
            <dl className="max-w-190 divide-y divide-line border-y border-line">
              {product.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="grid grid-cols-[160px_1fr] gap-4 py-4 text-[15px] sm:grid-cols-[220px_1fr]"
                >
                  <dt className="text-mute">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {tab === "reviews" ? <Reviews product={product} /> : null}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-line bg-white px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:hidden">
        <div className="min-w-0 flex-1">
          <Price price={product.price} oldPrice={product.oldPrice} />
        </div>
        <button
          type="button"
          disabled={!inStock}
          onClick={() => add(product, { qty, color })}
          className={`${btnPrimary} h-12 shrink-0 px-7`}
        >
          افزودن به سبد
        </button>
      </div>
    </>
  );
}
