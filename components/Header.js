"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  User,
  X,
} from "lucide-react";
import Logo from "./Logo";
import Img from "./Img";
import { useStore } from "./StoreProvider";
import { categories } from "@/data/categories";
import { navLinks } from "@/data/misc";
import { fa } from "@/lib/format";

const popular = [
  "قاب مگ‌سیف",
  "شارژر ۶۵ وات",
  "پاوربانک",
  "ایرباد",
  "بند ساعت",
];

const notices = [
  {
    icon: Truck,
    text: `ارسال رایگان برای سفارش‌های بالای ${fa(1500000)} تومان`,
  },
  { icon: Truck, text: "ارسال سریع در تهران کمتر از ۳ ساعت" },
  { icon: Truck, text: "پرداخت در محل برای تهران و کرج" },
  { icon: Truck, text: "۷ روز ضمانت بازگشت کالا" },
];

function RotatingNotice() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % notices.length);
        setShow(true);
      }, 350);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const { icon: Icon, text } = notices[index];

  return (
    <span
      className="flex items-center gap-2 transition-opacity duration-300"
      style={{ opacity: show ? 1 : 0 }}
    >
      <Icon className="size-4 text-signal-soft" strokeWidth={1.7} />
      {text}
    </span>
  );
}

function SearchBox({ className = "", onDone }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [focus, setFocus] = useState(false);

  const go = (term) => {
    const value = (term ?? q).trim();
    router.push(value ? `/shop?q=${encodeURIComponent(value)}` : "/shop");
    setFocus(false);
    onDone?.();
  };

  return (
    <div className={`relative ${className}`}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        role="search"
        className="flex items-center rounded-full bg-fog ring-1 ring-transparent transition focus-within:bg-white focus-within:ring-signal"
      >
        <Search className="ms-4 size-5 shrink-0 text-mute" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onFocus={() => setFocus(true)}
          onBlur={() => setTimeout(() => setFocus(false), 120)}
          placeholder="جستجوی قاب، شارژر، هندزفری…"
          aria-label="جستجو در فروشگاه"
          className="h-12 w-full bg-transparent px-3 text-[15px] outline-none placeholder:text-mute"
        />
      </form>
      {focus ? (
        <div className="fade-enter absolute inset-x-0 top-[calc(100%+8px)] z-50 rounded-3xl border border-line bg-white p-5 shadow-[0_24px_48px_-24px_rgba(15,27,45,0.3)]">
          <p className="mb-3 text-xs text-mute">جستجوهای پرطرفدار</p>
          <div className="flex flex-wrap gap-2">
            {popular.map((t) => (
              <button
                key={t}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(t)}
                className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink-2 hover:border-ink hover:text-ink"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MegaMenu() {
  return (
    <div className="invisible absolute inset-s-0 top-full z-40 w-220 translate-y-1 opacity-0 transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
      <div className="mt-3 grid grid-cols-[1fr_280px] gap-6 rounded-3xl border border-line bg-white p-7 shadow-[0_32px_64px_-28px_rgba(15,27,45,0.35)]">
        <div className="grid grid-cols-3 gap-x-6 gap-y-6">
          {categories.map((c) => (
            <div key={c.slug}>
              <Link
                href={`/category/${c.slug}`}
                className="text-[15px] font-bold text-ink hover:text-signal"
              >
                {c.name}
              </Link>
              <ul className="mt-2 space-y-1">
                {c.children.map((child) => (
                  <li key={child}>
                    <Link
                      href={`/category/${c.slug}`}
                      className="text-[13px] text-mute hover:text-ink"
                    >
                      {child}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link
          href="/special-offers"
          className="group/f relative block overflow-hidden rounded-2xl bg-fog"
        >
          <Img
            src={categories[3].image}
            alt=""
            className="absolute inset-0 size-full object-cover transition duration-500 group-hover/f:scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-night/80 via-night/10 to-transparent" />
          <div className="relative flex h-full min-h-50 flex-col justify-end p-5 text-white">
            <b className="text-lg">تخفیف‌های امروز</b>
            <span className="text-xs text-white/75">
              تا ۳۰٪ روی ایرباد و پاوربانک
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { count, wishlist, openDrawer, ready } = useStore();
  const [menu, setMenu] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <div className="bg-night text-[12.5px] text-white/80">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6">
          <RotatingNotice />
          <a
            href="tel:02112345678"
            className="hidden items-center gap-1.5 hover:text-white sm:flex"
          >
            <Phone className="size-3.5" />
            <span dir="ltr">۰۲۱ - ۱۲۳۴ ۵۶۷۸</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-8">
          <button
            type="button"
            onClick={() => setMenu(true)}
            aria-label="باز کردن منو"
            className="grid size-10 place-items-center rounded-full hover:bg-fog lg:hidden"
          >
            <Menu className="size-6" />
          </button>
          <Logo />
          <SearchBox className="hidden max-w-140 flex-1 lg:block" />
          <div className="ms-auto flex items-center gap-1 sm:gap-2">
            <Link
              href="/wishlist"
              aria-label="علاقه‌مندی‌ها"
              className="relative hidden size-11 place-items-center rounded-full hover:bg-fog sm:grid"
            >
              <Heart className="size-5.5" strokeWidth={1.7} />
              {ready && wishlist.length > 0 ? (
                <span className="absolute inset-e-1 top-1 grid size-4 place-items-center rounded-full bg-coral text-[10px] font-bold text-white">
                  {fa(wishlist.length)}
                </span>
              ) : null}
            </Link>
            <Link
              href="/login"
              className="hidden h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold hover:bg-fog sm:flex"
            >
              <User className="size-5.5" strokeWidth={1.7} />
              ورود | ثبت‌نام
            </Link>
            <button
              type="button"
              onClick={openDrawer}
              aria-label="سبد خرید"
              className="relative flex h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-bold text-white transition hover:bg-signal"
            >
              <ShoppingBag className="size-5" strokeWidth={1.8} />
              <span className="hidden sm:inline">سبد خرید</span>
              {ready && count > 0 ? (
                <span className="grid min-w-5 place-items-center rounded-full bg-white px-1 text-[11px] font-extrabold text-ink">
                  {fa(count)}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <nav
          className="hidden border-t border-line lg:block"
          aria-label="منوی اصلی"
        >
          <div className="mx-auto flex h-12 max-w-7xl items-center gap-7 px-6 text-[14.5px]">
            <div className="group relative">
              <button
                type="button"
                className="flex h-12 items-center gap-1.5 font-bold text-ink"
              >
                <Menu className="size-4.5" />
                دسته‌بندی کالاها
                <ChevronDown className="size-4 text-mute transition group-hover:rotate-180" />
              </button>
              <MegaMenu />
            </div>
            <span className="h-5 w-px bg-line" />
            {categories.slice(0, 5).map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`transition hover:text-signal ${
                  pathname === `/category/${c.slug}`
                    ? "font-bold text-signal"
                    : "text-ink-2"
                }`}
              >
                {c.name}
              </Link>
            ))}
            <div className="ms-auto flex items-center gap-6">
              <Link
                href="/track-order"
                className="text-ink-2 hover:text-signal"
              >
                پیگیری سفارش
              </Link>
              <Link href="/special-offers" className="font-bold text-coral">
                پیشنهاد ویژه
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {menu ? (
        <div
          className="fixed inset-0 z-60 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="منو"
        >
          <button
            type="button"
            aria-label="بستن"
            onClick={() => setMenu(false)}
            className="fade-enter absolute inset-0 bg-night/50"
          />
          <div className="drawer-enter-start absolute inset-y-0 inset-s-0 flex w-[86%] max-w-90 flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMenu(false)}
                aria-label="بستن"
                className="grid size-9 place-items-center rounded-full hover:bg-fog"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <SearchBox onDone={() => setMenu(false)} />
              <p className="mb-2 mt-7 text-xs text-mute">دسته‌بندی‌ها</p>
              <ul className="divide-y divide-line">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/category/${c.slug}`}
                      className="flex items-center gap-3 py-3.5 text-[15px] font-semibold"
                    >
                      <Img
                        src={c.image}
                        alt=""
                        className="size-10 rounded-xl bg-fog object-cover"
                      />
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mb-2 mt-7 text-xs text-mute">صفحات</p>
              <ul className="space-y-1">
                {[
                  ...navLinks,
                  { href: "/track-order", label: "پیگیری سفارش" },
                  { href: "/faq", label: "سوالات متداول" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="block rounded-xl px-3 py-2.5 text-[15px] text-ink-2 hover:bg-fog"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-line p-5">
              <Link
                href="/login"
                className="flex h-12 items-center justify-center rounded-full bg-ink text-[15px] font-bold text-white"
              >
                ورود | ثبت‌نام
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
