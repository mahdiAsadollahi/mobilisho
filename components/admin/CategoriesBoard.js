"use client";

import { useState } from "react";
import { ChevronDown, Pencil, Plus, Trash2, X } from "lucide-react";
import {
  aBtn, aBtnGhost, aBtnIcon, aInput, Card, ConfirmModal, Field, Modal, Pill, Tabs, Toggle, useAdminToast, useLocalList,
} from "./ui";
import { adminCategories } from "@/data/admin";
import { brands, products } from "@/data/products";
import { fa } from "@/lib/format";

function Categories() {
  const toast = useAdminToast();
  const { list, upsert, patch, remove } = useLocalList(adminCategories);
  const [open, setOpen] = useState(1);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [sub, setSub] = useState("");

  const save = (e) => {
    e.preventDefault();
    upsert({ ...edit, id: edit.id || Date.now() });
    toast("دسته‌بندی ذخیره شد");
    setEdit(null);
  };

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setEdit({ name: "", slug: "", active: true, children: [] })} className={aBtn}><Plus className="size-4" /> دسته جدید</button>
      </div>
      <Card pad={false}>
        <ul className="divide-y divide-line">
          {list.map((c) => {
            const count = products.filter((p) => p.category === c.slug).length;
            const isOpen = open === c.id;
            return (
              <li key={c.id}>
                <div className="flex items-center gap-3 px-5 py-4">
                  <button type="button" onClick={() => setOpen(isOpen ? null : c.id)} aria-expanded={isOpen} aria-label="نمایش زیردسته‌ها" className={aBtnIcon}>
                    <ChevronDown className={`size-4 transition ${isOpen ? "" : "-rotate-90"}`} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold">{c.name}</div>
                    <div dir="ltr" className="text-start text-xs text-mute">/{c.slug}</div>
                  </div>
                  <Pill>{fa(count)} محصول</Pill>
                  <Toggle checked={c.active} onChange={(v) => patch(c.id, { active: v })} />
                  <button type="button" aria-label="ویرایش" onClick={() => setEdit(c)} className={aBtnIcon}><Pencil className="size-4" /></button>
                  <button type="button" aria-label="حذف" onClick={() => setDel(c)} className={`${aBtnIcon} hover:!bg-red-50 hover:!text-coral`}><Trash2 className="size-4" /></button>
                </div>
                {isOpen ? (
                  <div className="fade-enter flex flex-wrap gap-2 bg-fog/50 px-5 py-4 ps-16">
                    {c.children.map((ch) => <span key={ch} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm">{ch}</span>)}
                    {c.children.length === 0 ? <span className="text-sm text-mute">زیردسته‌ای ثبت نشده</span> : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </Card>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش دسته‌بندی" : "دسته‌بندی جدید"}
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="cat-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="cat-form" onSubmit={save} className="space-y-4">
            <Field label="نام دسته"><input required value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className={aInput} /></Field>
            <Field label="نشانی (slug)"><input required value={edit.slug} onChange={(e) => setEdit({ ...edit, slug: e.target.value })} dir="ltr" className={`${aInput} text-start`} /></Field>
            <div>
              <span className="mb-1.5 block text-[13px] font-bold text-ink-2">زیردسته‌ها</span>
              <div className="mb-2 flex flex-wrap gap-2">
                {edit.children.map((ch) => (
                  <span key={ch} className="inline-flex items-center gap-1.5 rounded-full bg-fog py-1 pe-1.5 ps-3.5 text-sm">
                    {ch}
                    <button type="button" aria-label={`حذف ${ch}`} onClick={() => setEdit({ ...edit, children: edit.children.filter((x) => x !== ch) })} className="grid size-5 place-items-center rounded-full hover:bg-line"><X className="size-3" /></button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={sub} onChange={(e) => setSub(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (sub.trim()) { setEdit({ ...edit, children: [...edit.children, sub.trim()] }); setSub(""); } } }} placeholder="نام زیردسته" className={aInput} />
                <button type="button" onClick={() => { if (sub.trim()) { setEdit({ ...edit, children: [...edit.children, sub.trim()] }); setSub(""); } }} className={`${aBtnGhost} shrink-0`}>افزودن</button>
              </div>
            </div>
            <Toggle checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} label="فعال" />
          </form>
        ) : null}
      </Modal>
      <ConfirmModal open={!!del} onClose={() => setDel(null)} onConfirm={() => { remove(del.id); toast("دسته حذف شد"); }} text={`دسته «${del?.name}» و زیردسته‌هایش حذف شود؟`} />
    </>
  );
}

function Brands() {
  const toast = useAdminToast();
  const { list, upsert, remove } = useLocalList(brands.map((b, i) => ({ id: i + 1, name: b })));
  const [edit, setEdit] = useState(null);

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setEdit({ name: "" })} className={aBtn}><Plus className="size-4" /> برند جدید</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((b) => (
          <div key={b.id} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
            <span dir="ltr" className="grid size-12 shrink-0 place-items-center rounded-xl bg-fog text-lg font-extrabold">{b.name[0]}</span>
            <div className="min-w-0 flex-1">
              <div dir="ltr" className="text-start font-bold">{b.name}</div>
              <div className="text-xs text-mute">{fa(products.filter((p) => p.brand === b.name).length)} محصول</div>
            </div>
            <button type="button" aria-label="ویرایش" onClick={() => setEdit(b)} className={aBtnIcon}><Pencil className="size-4" /></button>
            <button type="button" aria-label="حذف" onClick={() => { remove(b.id); toast("برند حذف شد"); }} className={`${aBtnIcon} hover:!text-coral`}><Trash2 className="size-4" /></button>
          </div>
        ))}
      </div>
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش برند" : "برند جدید"}
        size="sm"
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="brand-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="brand-form" onSubmit={(e) => { e.preventDefault(); upsert({ ...edit, id: edit.id || Date.now() }); toast("برند ذخیره شد"); setEdit(null); }}>
            <Field label="نام برند"><input required value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} dir="ltr" className={`${aInput} text-start`} /></Field>
          </form>
        ) : null}
      </Modal>
    </>
  );
}

export default function CategoriesBoard() {
  const [tab, setTab] = useState("cats");
  return (
    <>
      <Tabs tabs={[{ id: "cats", label: "دسته‌بندی‌ها", count: adminCategories.length }, { id: "brands", label: "برندها", count: brands.length }]} value={tab} onChange={setTab} />
      {tab === "cats" ? <Categories /> : <Brands />}
    </>
  );
}
