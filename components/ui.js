import Link from "next/link";
import { Star, ChevronLeft } from "lucide-react";
import { fa, percentOff } from "@/lib/format";

export function Price({
  price,
  oldPrice,
  size = "md",
  dark = false,
  className = "",
}) {
  const big = size === "lg";
  return (
    <div
      className={`flex flex-wrap items-baseline gap-x-2 gap-y-0.5 ${className}`}
    >
      <span
        className={`font-extrabold ${dark ? "text-white" : "text-ink"} ${
          big ? "text-[28px]" : "text-[17px]"
        }`}
      >
        {fa(price)}
      </span>
      <span
        className={`${dark ? "text-white/55" : "text-mute"} ${
          big ? "text-sm" : "text-xs"
        }`}
      >
        تومان
      </span>
      {oldPrice && oldPrice > price ? (
        <span
          className={`line-through ${dark ? "text-white/40" : "text-mute/80"} ${
            big ? "text-base" : "text-xs"
          }`}
        >
          {fa(oldPrice)}
        </span>
      ) : null}
    </div>
  );
}

export function OffBadge({ price, oldPrice, className = "" }) {
  const off = percentOff(price, oldPrice);
  if (!off) return null;
  return (
    <span
      className={`inline-flex items-center rounded-full bg-coral px-2 py-0.5 text-[11px] font-bold text-white ${className}`}
    >
      {fa(off)}٪ تخفیف
    </span>
  );
}

export function Rating({ value, count, dark = false, className = "" }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs ${
        dark ? "text-white/80" : "text-ink-2"
      } ${className}`}
    >
      <Star
        className="size-3.5 fill-amber-400 text-amber-400"
        strokeWidth={0}
      />
      <span className="font-bold">{value.toLocaleString("fa-IR")}</span>
      {count != null ? <span className="text-mute">({fa(count)})</span> : null}
    </span>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav
      aria-label="مسیر صفحه"
      className="mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-mute"
    >
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.href ? (
            <Link href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink-2">{item.label}</span>
          )}
          {i < items.length - 1 ? <ChevronLeft className="size-3.5" /> : null}
        </span>
      ))}
    </nav>
  );
}

export function SectionHead({
  title,
  sub,
  href,
  linkLabel = "مشاهده همه",
  light = false,
}) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        <h2
          className={`text-2xl font-extrabold leading-tight sm:text-[32px] ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {sub ? (
          <p
            className={`mt-1.5 text-sm ${
              light ? "text-white/60" : "text-mute"
            }`}
          >
            {sub}
          </p>
        ) : null}
      </div>
      {href ? (
        <Link
          href={href}
          className={`group flex shrink-0 items-center gap-1 text-sm font-semibold ${
            light
              ? "text-white/80 hover:text-white"
              : "text-signal hover:text-signal-dark"
          }`}
        >
          {linkLabel}
          <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}

export function PageTitle({ title, sub, children }) {
  return (
    <div className="border-b border-line bg-fog/60">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-3xl font-extrabold leading-tight sm:text-[40px]">
          {title}
        </h1>
        {sub ? (
          <p className="mt-3 max-w-2xl text-[15px] text-ink-2">{sub}</p>
        ) : null}
        {children}
      </div>
    </div>
  );
}

export const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>
    {children}
  </div>
);

export const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-ink placeholder:text-mute/70 outline-none transition focus:border-signal focus:ring-4 focus:ring-signal/10";

export const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-[15px] font-bold text-white transition hover:bg-signal active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

export const btnSignal =
  "inline-flex items-center justify-center gap-2 rounded-full bg-signal px-6 py-3 text-[15px] font-bold text-white transition hover:bg-signal-dark active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";

export const btnGhost =
  "inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-6 py-3 text-[15px] font-semibold text-ink transition hover:border-ink active:scale-[0.98]";
