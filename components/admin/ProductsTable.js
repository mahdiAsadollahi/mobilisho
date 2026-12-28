"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import {
  aBtn, aBtnIcon, aInput, Card, ConfirmModal, DataTable, Empty, Pagination, Pill, SearchBox, Toggle, useAdminToast, useLocalList,
} from "./ui";
import { products as seed, brands, categoryName } from "@/data/products";
import { categories } from "@/data/categories";
import { fa } from "@/lib/format";

const PER = 8;

export default function ProductsTable() {
  const toast = useAdminToast();
  const { list, patch, remove } = useLocalList(seed.map((p) => ({ ...p, active: true })));
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [brand, setBrand] = useState("all");
  const [state, setState] = useState("all");
  const [page, setPage] = useState(1);
  const [del, setDel] = useState(null);

  const rows = useMemo(
    () =>
      list.filter(
        (p) =>
          (!q || (p.name + p.brand + `MB-${1000 + p.id}`).toLowerCase().includes(q.trim().toLowerCase())) &&
          (cat === "all" || p.category === cat) &&
          (brand === "all" || p.brand === brand) &&
          (state === "all" ||
            (state === "active" && p.active) ||
            (state === "inactive" && !p.active) ||
            (state === "low" && p.stock <= 8))
      ),
    [list, q, cat, brand, state]
  );
  const pages = Math.ceil(rows.length / PER);
  const view = rows.slice((page - 1) * PER, page * PER);
  const reset = (fn) => (v) => { fn(v); setPage(1); };

  const columns = [
    {
      key: "name",
      header: "محصول",
      render: (p) => (
        <div className="flex items-center gap-3">
          <Img src={p.images[0]} alt="" className="size-12 shrink-0 rounded-xl bg-fog object-cover" />
          <div className="min-w-0">
            <Link href={`/admin/products/${p.id}`} className="line-clamp-1 max-w-[260px] font-semibold hover:text-signal">{p.name}</Link>
            <span dir="ltr" className="block text-start text-xs text-mute">MB-{1000 + p.id}</span>
          </div>
        </div>
      ),
    },
    { key: "category", header: "دسته", render: (p) => <span className="text-ink-2">{categoryName(p.category)}</span> },
    { key: "brand", header: "برند", render: (p) => <span dir="ltr" className="text-ink-2">{p.brand}</span> },
    {
      key: "price",
      header: "قیمت",
      render: (p) => (
        <div>
          <b>{fa(p.price)}</b>
          {p.oldPrice ? <div className="text-xs text-mute line-through">{fa(p.oldPrice)}</div> : null}
        </div>
      ),
    },
    {
      key: "stock",
      header: "موجودی",
      render: (p) => <Pill tone={p.stock === 0 ? "red" : p.stock <= 8 ? "amber" : "green"}>{p.stock === 0 ? "ناموجود" : `${fa(p.stock)} عدد`}</Pill>,
    },
    {
      key: "active",
      header: "وضعیت",
      render: (p) => (
        <Toggle checked={p.active} onChange={(v) => { patch(p.id, { active: v }); toast(v ? "محصول فعال شد" : "محصول غیرفعال شد"); }} />
      ),
    },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex justify-end gap-1">
          <Link href={`/admin/products/${p.id}`} aria-label="ویرایش" className={aBtnIcon}><Pencil className="size-4" /></Link>
          <button type="button" aria-label="حذف" onClick={() => setDel(p)} className={`${aBtnIcon} hover:!bg-red-50 hover:!text-coral`}><Trash2 className="size-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Card pad={false}>
        <div className="flex flex-wrap gap-3 border-b border-line p-4">
          <SearchBox value={q} onChange={reset(setQ)} placeholder="نام، برند یا کد کالا" className="min-w-[220px] flex-1" />
          <select value={cat} onChange={(e) => reset(setCat)(e.target.value)} className={`${aInput} !w-auto`} aria-label="دسته">
            <option value="all">همه دسته‌ها</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          <select value={brand} onChange={(e) => reset(setBrand)(e.target.value)} className={`${aInput} !w-auto`} aria-label="برند">
            <option value="all">همه برندها</option>
            {brands.map((b) => <option key={b}>{b}</option>)}
          </select>
          <select value={state} onChange={(e) => reset(setState)(e.target.value)} className={`${aInput} !w-auto`} aria-label="وضعیت">
            <option value="all">همه وضعیت‌ها</option>
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
            <option value="low">موجودی کم</option>
          </select>
        </div>
        <DataTable columns={columns} rows={view} empty={<Empty title="محصولی پیدا نشد" />} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>

      <ConfirmModal
        open={!!del}
        onClose={() => setDel(null)}
        onConfirm={() => { remove(del.id); toast("محصول حذف شد"); }}
        text={`محصول «${del?.name}» حذف شود؟ این کار قابل بازگشت نیست.`}
      />
    </>
  );
}

export function NewProductButton() {
  return (
    <Link href="/admin/products/new" className={aBtn}>
      <Plus className="size-4" /> محصول جدید
    </Link>
  );
}
