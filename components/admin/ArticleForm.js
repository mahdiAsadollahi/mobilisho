"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Bold, ChevronRight, Heading2, Link2, List, Quote } from "lucide-react";
import Img from "@/components/Img";
import { aArea, aBtn, aBtnGhost, aBtnIcon, aInput, Card, Field, SearchBox, useAdminToast } from "./ui";
import { products } from "@/data/products";

const cats = ["راهنمای خرید", "آموزش", "مقایسه"];

export default function ArticleForm({ article }) {
  const router = useRouter();
  const toast = useAdminToast();
  const editing = !!article;
  const [f, setF] = useState(
    article
      ? { ...article, body: article.body.join("\n\n"), related: [] }
      : { title: "", slug: "", category: cats[0], image: "", excerpt: "", body: "", status: "draft", related: [] }
  );
  const [q, setQ] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const words = f.body.trim() ? f.body.trim().split(/\s+/).length : 0;

  const wrap = (before, after = before) => setF((s) => ({ ...s, body: `${s.body}${s.body ? "\n" : ""}${before}متن${after}` }));

  const submit = (e) => {
    e.preventDefault();
    toast(f.status === "published" ? "مقاله منتشر شد" : "پیش‌نویس ذخیره شد");
    router.push("/admin/articles");
  };

  return (
    <form onSubmit={submit}>
      <Link href="/admin/articles" className="mb-4 inline-flex items-center gap-1 text-sm text-mute hover:text-ink"><ChevronRight className="size-4" /> همه مقاله‌ها</Link>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold sm:text-[28px]">{editing ? "ویرایش مقاله" : "مقاله جدید"}</h1>
        <div className="flex gap-2">
          <Link href="/admin/articles" className={aBtnGhost}>انصراف</Link>
          <button type="submit" className={aBtn}>{f.status === "published" ? "انتشار" : "ذخیره پیش‌نویس"}</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Card>
            <div className="space-y-4">
              <Field label="عنوان"><input required value={f.title} onChange={set("title")} className={`${aInput} !h-12 text-lg font-bold`} placeholder="عنوان مقاله" /></Field>
              <Field label="خلاصه" hint="در لیست مقاله‌ها و نتایج جستجو نمایش داده می‌شود"><textarea value={f.excerpt} onChange={set("excerpt")} rows={2} className={aArea} /></Field>
              <div>
                <span className="mb-1.5 block text-[13px] font-bold text-ink-2">متن مقاله</span>
                <div className="overflow-hidden rounded-xl border border-line focus-within:border-signal focus-within:ring-4 focus-within:ring-signal/10">
                  <div className="flex items-center gap-1 border-b border-line bg-fog/60 px-2 py-1.5">
                    <button type="button" aria-label="تیتر" onClick={() => wrap("## ", "")} className={aBtnIcon}><Heading2 className="size-4" /></button>
                    <button type="button" aria-label="پررنگ" onClick={() => wrap("**")} className={aBtnIcon}><Bold className="size-4" /></button>
                    <button type="button" aria-label="لیست" onClick={() => wrap("- ", "")} className={aBtnIcon}><List className="size-4" /></button>
                    <button type="button" aria-label="نقل قول" onClick={() => wrap("> ", "")} className={aBtnIcon}><Quote className="size-4" /></button>
                    <button type="button" aria-label="لینک" onClick={() => wrap("[", "](https://)")} className={aBtnIcon}><Link2 className="size-4" /></button>
                    <span className="ms-auto pe-2 text-xs text-mute">{words.toLocaleString("fa-IR")} کلمه</span>
                  </div>
                  <textarea value={f.body} onChange={set("body")} rows={16} placeholder="متن مقاله را بنویسید. بین پاراگراف‌ها یک خط خالی بگذارید." className="w-full resize-y bg-white px-4 py-3 text-[15px] leading-8 outline-none" />
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="انتشار">
            <Field label="وضعیت">
              <select value={f.status} onChange={set("status")} className={aInput}>
                <option value="draft">پیش‌نویس</option>
                <option value="published">منتشر شده</option>
                <option value="archived">بایگانی</option>
              </select>
            </Field>
          </Card>
          <Card title="دسته و نشانی">
            <div className="space-y-4">
              <Field label="دسته"><select value={f.category} onChange={set("category")} className={aInput}>{cats.map((c) => <option key={c}>{c}</option>)}</select></Field>
              <Field label="نشانی (slug)"><input value={f.slug} onChange={set("slug")} dir="ltr" className={`${aInput} text-start`} placeholder="how-to-choose-charger" /></Field>
            </div>
          </Card>
          <Card title="تصویر شاخص">
            <div className="mb-3 aspect-[16/10] overflow-hidden rounded-xl bg-fog">{f.image ? <Img src={f.image} alt="" className="size-full object-cover" /> : null}</div>
            <input value={f.image} onChange={set("image")} dir="ltr" placeholder="https://…/cover.jpg" className={`${aInput} text-start`} aria-label="آدرس تصویر" />
          </Card>
          <Card title="محصولات پیشنهادی مقاله">
            <SearchBox value={q} onChange={setQ} placeholder="جستجوی محصول" className="mb-3" />
            <ul className="max-h-52 space-y-1 overflow-y-auto">
              {products.filter((p) => !q || p.name.includes(q)).map((p) => (
                <li key={p.id}>
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-lg p-1.5 text-[13px] hover:bg-fog">
                    <input type="checkbox" checked={f.related.includes(p.id)} onChange={() => setF((s) => ({ ...s, related: s.related.includes(p.id) ? s.related.filter((x) => x !== p.id) : [...s.related, p.id] }))} className="size-4 accent-[var(--color-signal)]" />
                    <span className="line-clamp-1">{p.name}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </form>
  );
}
