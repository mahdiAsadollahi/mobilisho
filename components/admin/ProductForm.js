"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowDown, ArrowUp, ChevronRight, ImagePlus, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import { aArea, aBtn, aBtnGhost, aBtnIcon, aInput, Card, Field, Toggle, useAdminToast } from "./ui";
import { brands } from "@/data/products";
import { categories } from "@/data/categories";
import { fa } from "@/lib/format";

const BADGES = ["پرفروش", "جدید", "اصل"];

const blank = {
  name: "", slug: "", brand: brands[0], category: categories[0].slug, tagline: "", description: "",
  price: "", oldPrice: "", stock: 0, active: true, badges: [], highlights: [""],
  images: [], colors: [{ name: "", hex: "#1b1f27" }], specs: [["", ""]],
};

function Repeater({ title, items, onChange, render, blankItem, addLabel }) {
  return (
    <Card title={title}>
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="grid flex-1 gap-2 sm:grid-cols-2">{render(it, (v) => onChange(items.map((x, j) => (j === i ? v : x))))}</div>
            <button type="button" aria-label="حذف" onClick={() => onChange(items.filter((_, j) => j !== i))} className={`${aBtnIcon} mt-1 hover:!bg-red-50 hover:!text-coral`}>
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => onChange([...items, blankItem])} className={`${aBtnGhost} mt-4`}>
        <Plus className="size-4" /> {addLabel}
      </button>
    </Card>
  );
}

export default function ProductForm({ product }) {
  const router = useRouter();
  const toast = useAdminToast();
  const editing = !!product;
  const [f, setF] = useState(
    product
      ? { ...blank, ...product, active: true, oldPrice: product.oldPrice || "", highlights: product.highlights || [""] }
      : blank
  );
  const [url, setUrl] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target ? e.target.value : e }));
  const move = (i, d) =>
    setF((s) => {
      const a = [...s.images];
      [a[i], a[i + d]] = [a[i + d], a[i]];
      return { ...s, images: a };
    });

  const submit = (e) => {
    e.preventDefault();
    toast(editing ? "تغییرات محصول ذخیره شد" : "محصول جدید ایجاد شد");
    router.push("/admin/products");
  };

  const off = f.oldPrice && f.price && Number(f.oldPrice) > Number(f.price)
    ? Math.round(((f.oldPrice - f.price) / f.oldPrice) * 100)
    : 0;

  return (
    <form onSubmit={submit}>
      <Link href="/admin/products" className="mb-4 inline-flex items-center gap-1 text-sm text-mute hover:text-ink">
        <ChevronRight className="size-4" /> همه محصولات
      </Link>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold sm:text-[28px]">{editing ? "ویرایش محصول" : "محصول جدید"}</h1>
        <div className="flex gap-2">
          <Link href="/admin/products" className={aBtnGhost}>انصراف</Link>
          <button type="submit" className={aBtn}>{editing ? "ذخیره تغییرات" : "ایجاد محصول"}</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card title="اطلاعات پایه">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام محصول" className="sm:col-span-2"><input required value={f.name} onChange={set("name")} className={aInput} placeholder="مثلا شارژر دیواری ۶۵ وات" /></Field>
              <Field label="نشانی (slug)" hint="بخش انگلیسی آدرس صفحه محصول"><input value={f.slug} onChange={set("slug")} dir="ltr" className={`${aInput} text-start`} placeholder="anker-65w-charger" /></Field>
              <Field label="ویژگی‌های کوتاه" hint="با «·» جدا کنید"><input value={f.tagline} onChange={set("tagline")} className={aInput} placeholder="۶۵ وات · ۲ تایپ‌سی" /></Field>
              <Field label="برند">
                <select value={f.brand} onChange={set("brand")} className={aInput}>{brands.map((b) => <option key={b}>{b}</option>)}</select>
              </Field>
              <Field label="دسته‌بندی">
                <select value={f.category} onChange={set("category")} className={aInput}>{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
              </Field>
              <Field label="توضیحات" className="sm:col-span-2"><textarea value={f.description} onChange={set("description")} rows={5} className={aArea} placeholder="معرفی کامل محصول…" /></Field>
            </div>
          </Card>

          <Card title="قیمت و موجودی">
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="قیمت (تومان)"><input required type="number" min="0" value={f.price} onChange={set("price")} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="قیمت قبل از تخفیف" hint={off ? `${fa(off)}٪ تخفیف نمایش داده می‌شود` : "اختیاری"}>
                <input type="number" min="0" value={f.oldPrice} onChange={set("oldPrice")} dir="ltr" className={`${aInput} text-start`} />
              </Field>
              <Field label="موجودی"><input type="number" min="0" value={f.stock} onChange={set("stock")} dir="ltr" className={`${aInput} text-start`} /></Field>
            </div>
          </Card>

          <Card title="تصاویر" action={<span className="text-xs text-mute">اولین تصویر، تصویر اصلی است</span>}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {f.images.map((src, i) => (
                <li key={src + i} className="flex items-center gap-3 rounded-xl border border-line p-2.5">
                  <Img src={src} alt="" className="size-16 shrink-0 rounded-lg bg-fog object-cover" />
                  <span className="min-w-0 flex-1 truncate text-xs text-mute" dir="ltr">{src}</span>
                  <div className="flex shrink-0">
                    <button type="button" aria-label="بالا" disabled={i === 0} onClick={() => move(i, -1)} className={`${aBtnIcon} disabled:opacity-30`}><ArrowUp className="size-4" /></button>
                    <button type="button" aria-label="پایین" disabled={i === f.images.length - 1} onClick={() => move(i, 1)} className={`${aBtnIcon} disabled:opacity-30`}><ArrowDown className="size-4" /></button>
                    <button type="button" aria-label="حذف" onClick={() => setF((s) => ({ ...s, images: s.images.filter((_, j) => j !== i) }))} className={`${aBtnIcon} hover:!text-coral`}><Trash2 className="size-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex gap-2">
              <input value={url} onChange={(e) => setUrl(e.target.value)} dir="ltr" placeholder="https://…/image.jpg" className={`${aInput} text-start`} />
              <button type="button" onClick={() => { if (url.trim()) { setF((s) => ({ ...s, images: [...s.images, url.trim()] })); setUrl(""); } }} className={`${aBtnGhost} shrink-0`}>
                <ImagePlus className="size-4" /> افزودن
              </button>
            </div>
          </Card>

          <Repeater
            title="رنگ‌ها"
            items={f.colors}
            onChange={(colors) => setF((s) => ({ ...s, colors }))}
            blankItem={{ name: "", hex: "#cccccc" }}
            addLabel="افزودن رنگ"
            render={(c, ch) => (
              <>
                <input value={c.name} onChange={(e) => ch({ ...c, name: e.target.value })} placeholder="نام رنگ" className={aInput} aria-label="نام رنگ" />
                <div className="flex items-center gap-2">
                  <input type="color" value={c.hex} onChange={(e) => ch({ ...c, hex: e.target.value })} aria-label="کد رنگ" className="h-11 w-14 cursor-pointer rounded-xl border border-line bg-white p-1" />
                  <input value={c.hex} onChange={(e) => ch({ ...c, hex: e.target.value })} dir="ltr" className={`${aInput} text-start`} aria-label="کد hex" />
                </div>
              </>
            )}
          />

          <Repeater
            title="مشخصات فنی"
            items={f.specs}
            onChange={(specs) => setF((s) => ({ ...s, specs }))}
            blankItem={["", ""]}
            addLabel="افزودن مشخصه"
            render={(sp, ch) => (
              <>
                <input value={sp[0]} onChange={(e) => ch([e.target.value, sp[1]])} placeholder="عنوان (مثلا توان خروجی)" className={aInput} aria-label="عنوان مشخصه" />
                <input value={sp[1]} onChange={(e) => ch([sp[0], e.target.value])} placeholder="مقدار (مثلا ۶۵ وات)" className={aInput} aria-label="مقدار مشخصه" />
              </>
            )}
          />
        </div>

        <div className="space-y-6 lg:sticky lg:top-0 lg:h-fit">
          <Card title="انتشار">
            <Toggle checked={f.active} onChange={(v) => setF((s) => ({ ...s, active: v }))} label={f.active ? "فعال و قابل مشاهده در سایت" : "پیش‌نویس (مخفی)"} />
          </Card>
          <Card title="برچسب‌ها">
            <div className="flex flex-wrap gap-2">
              {BADGES.map((b) => {
                const on = f.badges.includes(b);
                return (
                  <button
                    key={b}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setF((s) => ({ ...s, badges: on ? s.badges.filter((x) => x !== b) : [...s.badges, b] }))}
                    className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${on ? "border-signal bg-signal-soft text-signal-dark" : "border-line text-ink-2 hover:border-ink"}`}
                  >
                    {b}
                  </button>
                );
              })}
            </div>
          </Card>
          <Card title="مزایای کوتاه">
            <div className="space-y-2">
              {f.highlights.map((h, i) => (
                <div key={i} className="flex gap-1.5">
                  <input value={h} onChange={(e) => setF((s) => ({ ...s, highlights: s.highlights.map((x, j) => (j === i ? e.target.value : x)) }))} className={aInput} aria-label={`مزیت ${i + 1}`} />
                  <button type="button" aria-label="حذف" onClick={() => setF((s) => ({ ...s, highlights: s.highlights.filter((_, j) => j !== i) }))} className={`${aBtnIcon} shrink-0 hover:!text-coral`}><Trash2 className="size-4" /></button>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setF((s) => ({ ...s, highlights: [...s.highlights, ""] }))} className={`${aBtnGhost} mt-3 w-full`}><Plus className="size-4" /> افزودن</button>
          </Card>
        </div>
      </div>
    </form>
  );
}
