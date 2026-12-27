"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { btnPrimary, inputCls } from "./ui";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="fade-enter flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[28px] bg-emerald-50 p-8 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-ok text-white">
          <Check className="size-7" strokeWidth={2.5} />
        </span>
        <p className="text-lg font-extrabold">پیام شما ارسال شد</p>
        <p className="text-[15px] text-ink-2">معمولاً در کمتر از ۲ ساعت کاری پاسخ می‌دهیم.</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-4 sm:grid-cols-2"
    >
      <input required placeholder="نام و نام خانوادگی" className={inputCls} />
      <input required placeholder="شماره موبایل" inputMode="tel" dir="ltr" className={`${inputCls} text-start`} />
      <select className={`${inputCls} sm:col-span-2`} aria-label="موضوع">
        {["سوال درباره محصول", "پیگیری سفارش", "گارانتی و مرجوعی", "همکاری تجاری"].map((o) => <option key={o}>{o}</option>)}
      </select>
      <textarea required rows={6} placeholder="پیام شما" className={`${inputCls} sm:col-span-2`} />
      <button type="submit" className={`${btnPrimary} sm:col-span-2`}>ارسال پیام</button>
    </form>
  );
}
