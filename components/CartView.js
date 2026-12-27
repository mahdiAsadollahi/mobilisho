"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { btnGhost, btnPrimary, inputCls } from "./ui";
import { fa } from "@/lib/format";

export function Summary({ children, cta, shipping }) {
  const s = useStore();
  const ship = shipping ?? s.shipping;
  const total = s.subtotal - s.couponOff + ship;
  return (
    <aside className="h-fit rounded-[28px] border border-line p-6 lg:sticky lg:top-37.5">
      <h2 className="text-lg font-extrabold">خلاصه سفارش</h2>
      {children}
      <dl className="mt-5 space-y-3 text-[15px]">
        <div className="flex justify-between">
          <dt className="text-ink-2">جمع کالاها ({fa(s.count)})</dt>
          <dd className="font-semibold">{fa(s.subtotal + s.saved)} تومان</dd>
        </div>
        {s.saved > 0 ? (
          <div className="flex justify-between text-coral">
            <dt>سود شما از تخفیف</dt>
            <dd className="font-semibold">− {fa(s.saved)} تومان</dd>
          </div>
        ) : null}
        {s.couponOff > 0 ? (
          <div className="flex justify-between text-ok">
            <dt>کد تخفیف {s.coupon}</dt>
            <dd className="font-semibold">− {fa(s.couponOff)} تومان</dd>
          </div>
        ) : null}
        <div className="flex justify-between">
          <dt className="text-ink-2">هزینه ارسال</dt>
          <dd className="font-semibold">
            {ship === 0 ? "رایگان" : `${fa(ship)} تومان`}
          </dd>
        </div>
      </dl>
      <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
        <span className="font-bold">مبلغ قابل پرداخت</span>
        <span className="text-2xl font-extrabold">
          {fa(total)}{" "}
          <span className="text-xs font-normal text-mute">تومان</span>
        </span>
      </div>
      {cta}
    </aside>
  );
}

export function Coupon() {
  const s = useStore();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (s.coupon) {
    return (
      <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
        <span className="flex items-center gap-2">
          <Tag className="size-4" /> کد <b>{s.coupon}</b> اعمال شد
        </span>
        <button
          type="button"
          onClick={s.removeCoupon}
          aria-label="حذف کد تخفیف"
        >
          <X className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      className="mt-5"
      onSubmit={(e) => {
        e.preventDefault();
        setError(s.applyCoupon(code) ? "" : "این کد تخفیف معتبر نیست");
        setCode("");
      }}
    >
      <div className="flex gap-2">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="کد تخفیف"
          className={`${inputCls} py-2.5!`}
          aria-label="کد تخفیف"
        />
        <button type="submit" className={`${btnGhost} shrink-0 px-5! py-2.5!`}>
          اعمال
        </button>
      </div>
      {error ? (
        <p className="mt-2 text-sm text-coral">{error}</p>
      ) : (
        <p className="mt-2 text-xs text-mute">کد نمونه: MOBILI10</p>
      )}
    </form>
  );
}

export function EmptyCart() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-24 text-center">
      <div className="grid size-20 place-items-center rounded-full bg-fog text-mute">
        <ShoppingBag className="size-9" strokeWidth={1.4} />
      </div>
      <h1 className="text-2xl font-extrabold">سبد خرید شما خالی است</h1>
      <p className="text-[15px] text-mute">
        محصولی انتخاب نکرده‌اید. پرفروش‌ها را ببینید یا از دسته‌بندی‌ها شروع
        کنید.
      </p>
      <Link href="/shop" className={btnPrimary}>
        رفتن به فروشگاه
      </Link>
    </div>
  );
}

export default function CartView() {
  const s = useStore();

  if (!s.ready) return <div className="h-105" />;
  if (s.lines.length === 0) return <EmptyCart />;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h1 className="text-3xl font-extrabold">سبد خرید</h1>
          <button
            type="button"
            onClick={s.clear}
            className="text-sm text-mute hover:text-coral"
          >
            خالی کردن سبد
          </button>
        </div>
        <ul className="divide-y divide-line">
          {s.lines.map((l) => (
            <li key={`${l.id}-${l.color}`} className="flex gap-4 py-6 sm:gap-6">
              <Link href={`/product/${l.product.slug}`} className="shrink-0">
                <Img
                  src={l.product.images[0]}
                  alt=""
                  className="size-24 rounded-2xl bg-fog object-cover sm:size-28"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      href={`/product/${l.product.slug}`}
                      className="line-clamp-2 text-[15px] font-bold leading-7 hover:text-signal sm:text-base"
                    >
                      {l.product.name}
                    </Link>
                    <p className="text-[13px] text-mute">
                      <span dir="ltr">{l.product.brand}</span>
                      {l.color ? ` · ${l.color}` : ""}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => s.remove(l)}
                    aria-label="حذف از سبد"
                    className="grid size-9 shrink-0 place-items-center rounded-full text-mute hover:bg-fog hover:text-coral"
                  >
                    <Trash2 className="size-4.5" />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      aria-label="کم کردن"
                      onClick={() => s.setQty(l, l.qty - 1)}
                      className="grid size-10 place-items-center"
                    >
                      <Minus className="size-4" />
                    </button>
                    <span className="w-8 text-center font-bold">
                      {fa(l.qty)}
                    </span>
                    <button
                      type="button"
                      aria-label="زیاد کردن"
                      onClick={() => s.setQty(l, l.qty + 1)}
                      className="grid size-10 place-items-center"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                  <div className="text-end">
                    {l.product.oldPrice ? (
                      <div className="text-xs text-mute line-through">
                        {fa(l.product.oldPrice * l.qty)}
                      </div>
                    ) : null}
                    <div className="text-lg font-extrabold">
                      {fa(l.product.price * l.qty)}{" "}
                      <span className="text-xs font-normal text-mute">
                        تومان
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Summary
        cta={
          <Link href="/checkout" className={`${btnPrimary} mt-6 w-full`}>
            ادامه و ثبت سفارش
          </Link>
        }
      >
        <Coupon />
      </Summary>
    </div>
  );
}
