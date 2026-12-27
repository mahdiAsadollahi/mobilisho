"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { btnPrimary, btnGhost } from "./ui";
import { fa, FREE_SHIPPING_FROM } from "@/lib/format";

export default function CartDrawer() {
  const s = useStore();

  useEffect(() => {
    if (!s.drawer) return;
    const onKey = (e) => e.key === "Escape" && s.closeDrawer();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [s.drawer, s]);

  if (!s.drawer) return null;

  const remaining = Math.max(0, FREE_SHIPPING_FROM - s.subtotal);
  const progress = Math.min(100, (s.subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <div
      className="fixed inset-0 z-60"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      <button
        type="button"
        aria-label="بستن"
        onClick={s.closeDrawer}
        className="fade-enter absolute inset-0 bg-night/50 backdrop-blur-[2px]"
      />
      <aside className="drawer-enter absolute inset-y-0 inset-e-0 flex w-full max-w-105 flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-lg font-extrabold">
            سبد خرید <span className="text-mute">({fa(s.count)})</span>
          </h2>
          <button
            type="button"
            onClick={s.closeDrawer}
            aria-label="بستن"
            className="grid size-9 place-items-center rounded-full hover:bg-fog"
          >
            <X className="size-5" />
          </button>
        </header>

        {s.lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <div className="grid size-16 place-items-center rounded-full bg-fog text-mute">
              <ShoppingBag className="size-7" strokeWidth={1.5} />
            </div>
            <p className="text-[15px] text-ink-2">
              سبد خرید شما خالی است. از فروشگاه شروع کنید.
            </p>
            <Link href="/shop" onClick={s.closeDrawer} className={btnPrimary}>
              رفتن به فروشگاه
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-5 py-3.5">
              <p className="text-[13px] text-ink-2">
                {remaining > 0 ? (
                  <>
                    <b className="text-ink">{fa(remaining)} تومان</b> دیگر تا
                    ارسال رایگان
                  </>
                ) : (
                  <b className="text-ok">ارسال این سفارش رایگان است</b>
                )}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fog">
                <div
                  className="h-full rounded-full bg-signal transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {s.lines.map((l) => (
                <li key={`${l.id}-${l.color}`} className="flex gap-3.5 py-4">
                  <Img
                    src={l.product.images[0]}
                    alt=""
                    className="size-20 shrink-0 rounded-2xl bg-fog object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link
                      href={`/product/${l.product.slug}`}
                      onClick={s.closeDrawer}
                      className="line-clamp-2 text-sm font-semibold leading-6 hover:text-signal"
                    >
                      {l.product.name}
                    </Link>
                    {l.color ? (
                      <span className="text-xs text-mute">رنگ: {l.color}</span>
                    ) : null}
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-line">
                        <button
                          type="button"
                          aria-label="کم کردن"
                          onClick={() => s.setQty(l, l.qty - 1)}
                          className="grid size-8 place-items-center"
                        >
                          {l.qty === 1 ? (
                            <Trash2 className="size-4 text-coral" />
                          ) : (
                            <Minus className="size-4" />
                          )}
                        </button>
                        <span className="w-6 text-center text-sm font-bold">
                          {fa(l.qty)}
                        </span>
                        <button
                          type="button"
                          aria-label="زیاد کردن"
                          onClick={() => s.setQty(l, l.qty + 1)}
                          className="grid size-8 place-items-center"
                        >
                          <Plus className="size-4" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold">
                        {fa(l.product.price * l.qty)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="space-y-3 border-t border-line bg-white px-5 py-5">
              <div className="flex items-center justify-between text-[15px]">
                <span className="text-ink-2">جمع کل</span>
                <span className="font-extrabold">{fa(s.subtotal)} تومان</span>
              </div>
              <Link
                href="/checkout"
                onClick={s.closeDrawer}
                className={`${btnPrimary} w-full`}
              >
                ادامه و ثبت سفارش
              </Link>
              <Link
                href="/cart"
                onClick={s.closeDrawer}
                className={`${btnGhost} w-full`}
              >
                مشاهده سبد خرید
              </Link>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
