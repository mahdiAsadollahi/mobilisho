"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, SearchX } from "lucide-react";
import ProductCard from "./ProductCard";
import { btnGhost, btnPrimary, inputCls } from "./ui";
import { categories } from "@/data/categories";
import { fa } from "@/lib/format";

const sorts = [
  { id: "popular", label: "پرفروش‌ترین" },
  { id: "newest", label: "جدیدترین" },
  { id: "cheap", label: "ارزان‌ترین" },
  { id: "expensive", label: "گران‌ترین" },
  { id: "rating", label: "بیشترین امتیاز" },
];

const prices = [
  { id: "all", label: "همه قیمت‌ها", min: 0, max: Infinity },
  { id: "u1", label: "زیر ۵۰۰ هزار", min: 0, max: 500000 },
  { id: "u3", label: "۵۰۰ هزار تا ۲ میلیون", min: 500000, max: 2000000 },
  { id: "u10", label: "۲ تا ۱۰ میلیون", min: 2000000, max: 10000000 },
  { id: "o10", label: "بالای ۱۰ میلیون", min: 10000000, max: Infinity },
];

const PAGE = 12;

function Check({ checked, onChange, children, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-1.5 text-[14.5px] text-ink-2 hover:text-ink">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span className="grid size-5 place-items-center rounded-md border border-line bg-white transition peer-checked:border-signal peer-checked:bg-signal peer-focus-visible:ring-2 peer-focus-visible:ring-signal/40 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
        <svg
          viewBox="0 0 12 12"
          className="size-3 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m2.5 6.2 2.2 2.2 4.8-5" />
        </svg>
      </span>
      <span className="flex-1">{children}</span>
      {count != null ? (
        <span className="text-xs text-mute">{fa(count)}</span>
      ) : null}
    </label>
  );
}

function Group({ title, children }) {
  return (
    <div
      role="group"
      aria-label={title}
      className="border-b border-line py-5 first:pt-0 last:border-0"
    >
      <h3 className="mb-2 text-[15px] font-bold text-ink">{title}</h3>
      {children}
    </div>
  );
}

export default function Listing({
  products,
  lockCategory = false,
  initialQ = "",
  initialDeals = false,
}) {
  const [q, setQ] = useState(initialQ);
  const [cats, setCats] = useState([]);
  const [brandSel, setBrandSel] = useState([]);
  const [price, setPrice] = useState("all");
  const [stock, setStock] = useState(false);
  const [deals, setDeals] = useState(initialDeals);
  const [sort, setSort] = useState("popular");
  const [shown, setShown] = useState(PAGE);
  const [sheet, setSheet] = useState(false);

  const brandList = useMemo(
    () => [...new Set(products.map((p) => p.brand))],
    [products]
  );

  const list = useMemo(() => {
    const range = prices.find((p) => p.id === price);
    let out = products.filter((p) => {
      if (
        q &&
        !(p.name + p.brand + p.tagline)
          .toLowerCase()
          .includes(q.trim().toLowerCase())
      )
        return false;
      if (cats.length && !cats.includes(p.category)) return false;
      if (brandSel.length && !brandSel.includes(p.brand)) return false;
      if (p.price < range.min || p.price >= range.max) return false;
      if (stock && p.stock < 1) return false;
      if (deals && !p.oldPrice) return false;
      return true;
    });
    const by = {
      popular: (a, b) => b.reviews - a.reviews,
      newest: (a, b) => b.id - a.id,
      cheap: (a, b) => a.price - b.price,
      expensive: (a, b) => b.price - a.price,
      rating: (a, b) => b.rating - a.rating,
    }[sort];
    return [...out].sort(by);
  }, [products, q, cats, brandSel, price, stock, deals, sort]);

  const toggle = (setter) => (v) => {
    setShown(PAGE);
    setter((cur) =>
      cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
    );
  };

  const activeCount =
    cats.length + brandSel.length + (price !== "all") + stock + deals;
  const reset = () => {
    setCats([]);
    setBrandSel([]);
    setPrice("all");
    setStock(false);
    setDeals(false);
    setQ("");
    setShown(PAGE);
  };

  const filters = (
    <>
      {!lockCategory ? (
        <Group title="دسته‌بندی">
          {categories.map((c) => (
            <Check
              key={c.slug}
              checked={cats.includes(c.slug)}
              onChange={() => toggle(setCats)(c.slug)}
              count={products.filter((p) => p.category === c.slug).length}
            >
              {c.name}
            </Check>
          ))}
        </Group>
      ) : null}
      <Group title="برند">
        {brandList.map((b) => (
          <Check
            key={b}
            checked={brandSel.includes(b)}
            onChange={() => toggle(setBrandSel)(b)}
          >
            <span dir="ltr">{b}</span>
          </Check>
        ))}
      </Group>
      <Group title="قیمت">
        {prices.map((p) => (
          <label
            key={p.id}
            className="flex cursor-pointer items-center gap-3 py-1.5 text-[14.5px] text-ink-2 hover:text-ink"
          >
            <input
              type="radio"
              name="price"
              checked={price === p.id}
              onChange={() => {
                setPrice(p.id);
                setShown(PAGE);
              }}
              className="size-4 accent-signal"
            />
            {p.label}
          </label>
        ))}
      </Group>
      <Group title="وضعیت">
        <Check checked={stock} onChange={() => setStock((v) => !v)}>
          فقط کالاهای موجود
        </Check>
        <Check checked={deals} onChange={() => setDeals((v) => !v)}>
          فقط تخفیف‌دار
        </Check>
      </Group>
    </>
  );

  return (
    <div className="grid gap-10 lg:grid-cols-[250px_1fr]">
      <aside className="hidden lg:block">
        <div className="sticky top-37.5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-extrabold">فیلترها</h2>
            {activeCount > 0 ? (
              <button
                type="button"
                onClick={reset}
                className="text-sm font-semibold text-signal hover:text-signal-dark"
              >
                پاک کردن
              </button>
            ) : null}
          </div>
          {filters}
        </div>
      </aside>

      <div>
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSheet(true)}
            className={`${btnGhost} py-2.5! lg:hidden`}
          >
            <SlidersHorizontal className="size-4" />
            فیلترها{activeCount ? ` (${fa(activeCount)})` : ""}
          </button>
          <p className="text-sm text-mute">
            <b className="text-ink">{fa(list.length)}</b> کالا
          </p>
          {q ? (
            <button
              type="button"
              onClick={() => setQ("")}
              className="flex items-center gap-1.5 rounded-full bg-signal-soft px-3 py-1 text-sm font-medium text-signal-dark"
            >
              «{q}» <X className="size-3.5" />
            </button>
          ) : null}
          <div className="ms-auto flex items-center gap-2">
            <label htmlFor="sort" className="hidden text-sm text-mute sm:block">
              مرتب‌سازی:
            </label>
            <select
              id="sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className={`${inputCls} w-auto! rounded-full! py-2.5! pe-9`}
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-[28px] border border-dashed border-line py-20 text-center">
            <SearchX className="size-10 text-mute" strokeWidth={1.4} />
            <p className="text-lg font-bold">کالایی با این فیلترها پیدا نشد</p>
            <p className="max-w-sm text-sm text-mute">
              فیلترها را کم کنید یا عبارت جستجو را تغییر دهید.
            </p>
            <button type="button" onClick={reset} className={btnPrimary}>
              حذف همه فیلترها
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 xl:grid-cols-3">
              {list.slice(0, shown).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {shown < list.length ? (
              <div className="mt-12 flex flex-col items-center gap-3">
                <p className="text-sm text-mute">
                  {fa(shown)} از {fa(list.length)} کالا
                </p>
                <button
                  type="button"
                  onClick={() => setShown((n) => n + PAGE)}
                  className={btnGhost}
                >
                  نمایش بیشتر
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>

      {sheet ? (
        <div
          className="fixed inset-0 z-60 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="فیلترها"
        >
          <button
            type="button"
            aria-label="بستن"
            onClick={() => setSheet(false)}
            className="fade-enter absolute inset-0 bg-night/50"
          />
          <div className="drawer-enter-start absolute inset-y-0 inset-s-0 flex w-[88%] max-w-95 flex-col bg-white">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-lg font-extrabold">فیلترها</h2>
              <button
                type="button"
                onClick={() => setSheet(false)}
                aria-label="بستن"
                className="grid size-9 place-items-center rounded-full hover:bg-fog"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{filters}</div>
            <div className="flex gap-3 border-t border-line p-4">
              <button
                type="button"
                onClick={reset}
                className={`${btnGhost} flex-1`}
              >
                پاک کردن
              </button>
              <button
                type="button"
                onClick={() => setSheet(false)}
                className={`${btnPrimary} flex-[1.4]`}
              >
                نمایش {fa(list.length)} کالا
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
