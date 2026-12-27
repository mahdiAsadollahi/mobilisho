"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Banknote, CreditCard, MapPin, Plus, Truck, Zap } from "lucide-react";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { Coupon, EmptyCart, Summary } from "./CartView";
import { btnGhost, btnSignal, inputCls } from "./ui";
import { addresses, provinces } from "@/data/misc";
import { fa } from "@/lib/format";

const radio =
  "flex cursor-pointer items-start gap-3 rounded-2xl border border-line p-4 transition has-[:checked]:border-signal has-[:checked]:bg-signal-soft/50 has-[:checked]:ring-1 has-[:checked]:ring-signal hover:border-ink/40";

function Step({ n, title, children }) {
  return (
    <section className="border-b border-line py-8 first:pt-0">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-extrabold">
        <span className="grid size-8 place-items-center rounded-full bg-ink text-sm text-white">
          {fa(n)}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function CheckoutView() {
  const s = useStore();
  const router = useRouter();
  const [addr, setAddr] = useState(addresses[0].id);
  const [adding, setAdding] = useState(false);
  const [ship, setShip] = useState("standard");
  const [pay, setPay] = useState("online");
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");

  if (!s.ready) return <div className="h-105" />;
  if (s.lines.length === 0) return <EmptyCart />;

  const shipping = ship === "express" ? 90000 : s.shipping;
  const total = s.subtotal - s.couponOff + shipping;

  const place = () => {
    setBusy(true);
    const id = `MB-${Math.floor(240900 + Math.random() * 99)}`;
    setTimeout(() => {
      s.clear();
      router.push(`/checkout/success?order=${id}`);
    }, 900);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_390px]">
      <div>
        <h1 className="mb-8 text-3xl font-extrabold">تکمیل سفارش</h1>

        <Step n={1} title="آدرس تحویل">
          <div className="grid gap-3 sm:grid-cols-2">
            {addresses.map((a) => (
              <label key={a.id} className={radio}>
                <input
                  type="radio"
                  name="addr"
                  checked={addr === a.id && !adding}
                  onChange={() => {
                    setAddr(a.id);
                    setAdding(false);
                  }}
                  className="mt-1.5 accent-signal"
                />
                <span className="min-w-0 text-[14.5px]">
                  <b className="flex items-center gap-1.5 text-[15px]">
                    <MapPin className="size-4 text-signal" /> {a.title}
                  </b>
                  <span className="mt-1 block text-ink-2">{a.address}</span>
                  <span className="mt-1 block text-xs text-mute">
                    {a.fullName} · {a.phone}
                  </span>
                </span>
              </label>
            ))}
            <button
              type="button"
              onClick={() => setAdding((v) => !v)}
              className="flex min-h-27.5 items-center justify-center gap-2 rounded-2xl border border-dashed border-ink/30 text-sm font-semibold text-ink-2 hover:border-ink hover:text-ink"
            >
              <Plus className="size-4" /> آدرس جدید
            </button>
          </div>
          {adding ? (
            <form
              className="fade-enter mt-5 grid gap-3 rounded-2xl bg-fog p-5 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setAdding(false);
                s.notify("آدرس جدید ذخیره شد (نمایشی)");
              }}
            >
              <input
                required
                placeholder="نام و نام خانوادگی گیرنده"
                className={inputCls}
              />
              <input
                required
                placeholder="شماره موبایل"
                inputMode="tel"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
              <select
                className={inputCls}
                defaultValue="تهران"
                aria-label="استان"
              >
                {provinces.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
              <input required placeholder="شهر" className={inputCls} />
              <input
                required
                placeholder="آدرس کامل"
                className={`${inputCls} sm:col-span-2`}
              />
              <input
                required
                placeholder="کد پستی ۱۰ رقمی"
                inputMode="numeric"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
              <button type="submit" className={`${btnGhost} sm:col-span-2`}>
                ذخیره آدرس
              </button>
            </form>
          ) : null}
        </Step>

        <Step n={2} title="روش ارسال">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className={radio}>
              <input
                type="radio"
                name="ship"
                checked={ship === "standard"}
                onChange={() => setShip("standard")}
                className="mt-1.5 accent-signal"
              />
              <span className="text-[14.5px]">
                <b className="flex items-center gap-1.5 text-[15px]">
                  <Truck className="size-4 text-signal" /> ارسال عادی
                </b>
                <span className="mt-1 block text-ink-2">
                  تحویل ۲ تا ۴ روز کاری
                </span>
                <span className="mt-1 block font-bold">
                  {s.shipping === 0 ? "رایگان" : `${fa(s.shipping)} تومان`}
                </span>
              </span>
            </label>
            <label className={radio}>
              <input
                type="radio"
                name="ship"
                checked={ship === "express"}
                onChange={() => setShip("express")}
                className="mt-1.5 accent-signa"
              />
              <span className="text-[14.5px]">
                <b className="flex items-center gap-1.5 text-[15px]">
                  <Zap className="size-4 text-signal" /> پیک سریع تهران
                </b>
                <span className="mt-1 block text-ink-2">
                  همان روز، تا ساعت ۲۲
                </span>
                <span className="mt-1 block font-bold">{fa(90000)} تومان</span>
              </span>
            </label>
          </div>
        </Step>

        <Step n={3} title="روش پرداخت">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ["online", CreditCard, "پرداخت آنلاین", "درگاه امن بانکی"],
              ["cod", Banknote, "پرداخت در محل", "فقط تهران و کرج"],
              ["card", CreditCard, "کارت به کارت", "تایید تا ۳۰ دقیقه"],
            ].map(([id, Icon, t, sub]) => (
              <label key={id} className={radio}>
                <input
                  type="radio"
                  name="pay"
                  checked={pay === id}
                  onChange={() => setPay(id)}
                  className="mt-1.5 accent-signal"
                />
                <span className="text-[14.5px]">
                  <b className="flex items-center gap-1.5 text-[15px]">
                    <Icon className="size-4 text-signal" /> {t}
                  </b>
                  <span className="mt-1 block text-mute">{sub}</span>
                </span>
              </label>
            ))}
          </div>
        </Step>

        <Step n={4} title="توضیحات سفارش">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={3}
            placeholder="اگر نکته‌ای برای پیک یا انبار دارید بنویسید (اختیاری)"
            className={inputCls}
          />
        </Step>
      </div>

      <Summary
        shipping={shipping}
        cta={
          <>
            <button
              type="button"
              onClick={place}
              disabled={busy}
              className={`${btnSignal} mt-6 w-full`}
            >
              {busy ? "در حال ثبت سفارش…" : "ثبت سفارش"}
            </button>
            <p className="mt-3 text-center text-xs text-mute">
              با ثبت سفارش،{" "}
              <Link href="/terms" className="underline">
                قوانین و مقررات
              </Link>{" "}
              را می‌پذیرید.
            </p>
          </>
        }
      >
        <ul className="mt-4 max-h-56 space-y-3 overflow-y-auto">
          {s.lines.map((l) => (
            <li
              key={`${l.id}-${l.color}`}
              className="flex items-center gap-3 text-sm"
            >
              <Img
                src={l.product.images[0]}
                alt=""
                className="size-12 rounded-xl bg-fog object-cover"
              />
              <span className="line-clamp-1 flex-1">{l.product.name}</span>
              <span className="text-mute">×{fa(l.qty)}</span>
            </li>
          ))}
        </ul>
        <Coupon />
        <p className="sr-only">مبلغ نهایی با احتساب ارسال: {fa(total)}</p>
      </Summary>
    </div>
  );
}
