"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import Logo from "./Logo";
import { categories } from "@/data/categories";

const cols = [
  {
    title: "فروشگاه",
    links: categories
      .slice(0, 5)
      .map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
  },
  {
    title: "راهنمای مشتریان",
    links: [
      { href: "/faq", label: "سوالات متداول" },
      { href: "/track-order", label: "پیگیری سفارش" },
      { href: "/returns", label: "رویه بازگشت کالا" },
      { href: "/terms", label: "قوانین و مقررات" },
      { href: "/privacy", label: "حریم خصوصی" },
    ],
  },
  {
    title: "موبایلی شو",
    links: [
      { href: "/about", label: "درباره ما" },
      { href: "/blog", label: "مجله" },
      { href: "/contact-us", label: "تماس با ما" },
      { href: "/special-offers", label: "پیشنهاد ویژه" },
    ],
  },
];

export default function Footer() {
  const [done, setDone] = useState(false);

  return (
    <footer className="mt-24 bg-night text-white/75">
      <div className="mx-auto max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[14.5px] leading-8">
              لوازم جانبی اصل گوشی، از قاب و شارژر تا پاوربانک و ایرباد؛ با
              گارانتی، ارسال سریع و پشتیبانی واقعی.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="mt-7"
            >
              <label
                htmlFor="nl"
                className="mb-2 block text-sm font-semibold text-white"
              >
                از تخفیف‌ها زودتر باخبر شو
              </label>
              {done ? (
                <p className="flex items-center gap-2 text-sm text-emerald-400">
                  <Check className="size-4" /> ایمیل شما ثبت شد.
                </p>
              ) : (
                <div className="flex items-center rounded-full bg-white/8 ring-1 ring-white/12 focus-within:ring-signal">
                  <input
                    id="nl"
                    type="email"
                    required
                    placeholder="ایمیل شما"
                    className="h-12 w-full bg-transparent px-5 text-sm text-white outline-none placeholder:text-white/40"
                  />
                  <button
                    type="submit"
                    aria-label="عضویت"
                    className="m-1 grid size-10 shrink-0 place-items-center rounded-full bg-signal text-white hover:bg-signal-dark"
                  >
                    <Send className="size-4 -scale-x-100" />
                  </button>
                </div>
              )}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <div key={c.title}>
                <h3 className="mb-4 text-sm font-bold text-white">{c.title}</h3>
                <ul className="space-y-2.5 text-[14px]">
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link
                        href={l.href}
                        className="transition hover:text-white"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 text-[13.5px] sm:grid-cols-3">
          <span className="flex items-center gap-2.5">
            <MapPin className="size-4 shrink-0 text-signal-soft" /> تهران،
            خیابان ولیعصر، پلاک ۱۲۳۴
          </span>
          <span className="flex items-center gap-2.5">
            <Phone className="size-4 shrink-0 text-signal-soft" />{" "}
            <span dir="ltr">۰۲۱ - ۱۲۳۴ ۵۶۷۸</span>
          </span>
          <span className="flex items-center gap-2.5">
            <Mail className="size-4 shrink-0 text-signal-soft" />{" "}
            <span dir="ltr">info@mobilisho.ir</span>
          </span>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-[13px] sm:flex-row">
          <p>© ۱۴۰۵ موبایلی شو. نسخه نمایشی طراحی.</p>
          <a
            href="https://instagram.com"
            aria-label="اینستاگرام"
            className="grid size-10 place-items-center rounded-full bg-white/8 hover:bg-white/15"
          >
            <Instagram className="size-4.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
