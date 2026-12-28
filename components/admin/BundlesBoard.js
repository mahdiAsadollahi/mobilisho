"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import { aBtn, aBtnGhost, aInput, ConfirmModal, Field, Modal, Pill, SearchBox, Toggle, useAdminToast, useLocalList } from "./ui";
import { adminBundles } from "@/data/admin";
import { products } from "@/data/products";
import { fa } from "@/lib/format";

const P = (id) => products.find((p) => p.id === id);
const calc = (b) => {
  const total = b.items.reduce((s, id) => s + P(id).price, 0);
  return { total, price: Math.round((total * (100 - b.discount)) / 100 / 1000) * 1000 };
};

export default function BundlesBoard() {
  const toast = useAdminToast();
  const { list, upsert, patch, remove } = useLocalList(adminBundles);
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState("");
  const [del, setDel] = useState(null);

  const toggleItem = (id) =>
    setEdit((s) => ({ ...s, items: s.items.includes(id) ? s.items.filter((x) => x !== id) : [...s.items, id] }));

  const save = (e) => {
    e.preventDefault();
    if (edit.items.length < 2) return toast("حداقل دو محصول انتخاب کنید", "warn");
    upsert({ ...edit, id: edit.id || Date.now() });
    toast("پک ذخیره شد");
    setEdit(null);
  };

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setEdit({ title: "", subtitle: "", discount: 8, active: true, items: [] })} className={aBtn}><Plus className="size-4" /> پک جدید</button>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {list.map((b) => {
          const { total, price } = calc(b);
          return (
            <article key={b.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-extrabold">{b.title}</h3>
                  <p className="mt-0.5 text-sm text-mute">{b.subtitle}</p>
                </div>
                <Pill tone="blue">{fa(b.discount)}٪</Pill>
              </div>
              <div className="my-5 flex">
                {b.items.map((id, i) => (
                  <Img key={id} src={P(id).images[0]} alt={P(id).name} className={`size-16 rounded-full border-4 border-white bg-fog object-cover shadow ${i ? "-ms-4" : ""}`} />
                ))}
              </div>
              <div className="mt-auto flex items-end justify-between border-t border-line pt-4">
                <div>
                  <div className="text-xs text-mute line-through">{fa(total)}</div>
                  <div className="font-extrabold">{fa(price)} <small className="font-normal text-mute">تومان</small></div>
                </div>
                <div className="flex items-center gap-3">
                  <Toggle checked={b.active} onChange={(v) => patch(b.id, { active: v })} />
                  <button type="button" aria-label="ویرایش" onClick={() => setEdit(b)} className="grid size-9 place-items-center rounded-lg hover:bg-fog"><Pencil className="size-4" /></button>
                  <button type="button" aria-label="حذف" onClick={() => setDel(b)} className="grid size-9 place-items-center rounded-lg hover:bg-red-50 hover:text-coral"><Trash2 className="size-4" /></button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش پک" : "پک جدید"}
        size="lg"
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="bundle-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="bundle-form" onSubmit={save} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="عنوان"><input required value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} className={aInput} /></Field>
              <Field label="درصد تخفیف پک"><input required type="number" min="1" max="50" value={edit.discount} onChange={(e) => setEdit({ ...edit, discount: Number(e.target.value) })} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="توضیح کوتاه" className="sm:col-span-2"><input value={edit.subtitle} onChange={(e) => setEdit({ ...edit, subtitle: e.target.value })} className={aInput} /></Field>
            </div>
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[13px] font-bold text-ink-2">محصولات پک ({fa(edit.items.length)} انتخاب‌شده)</span>
                <SearchBox value={q} onChange={setQ} placeholder="جستجوی محصول" className="w-56" />
              </div>
              <ul className="grid max-h-64 gap-2 overflow-y-auto rounded-xl border border-line p-2 sm:grid-cols-2">
                {products.filter((p) => !q || p.name.includes(q)).map((p) => (
                  <li key={p.id}>
                    <label className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-fog">
                      <input type="checkbox" checked={edit.items.includes(p.id)} onChange={() => toggleItem(p.id)} className="size-4 accent-[var(--color-signal)]" />
                      <Img src={p.images[0]} alt="" className="size-9 rounded-lg bg-fog object-cover" />
                      <span className="line-clamp-1 flex-1 text-[13px]">{p.name}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
            <Toggle checked={edit.active} onChange={(v) => setEdit({ ...edit, active: v })} label="نمایش در صفحه اصلی" />
          </form>
        ) : null}
      </Modal>
      <ConfirmModal open={!!del} onClose={() => setDel(null)} onConfirm={() => { remove(del.id); toast("پک حذف شد"); }} text={`پک «${del?.title}» حذف شود؟`} />
    </>
  );
}
