"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  aArea, aBtn, aBtnGhost, aBtnIcon, aInput, Card, ConfirmModal, Field, Modal, Tabs, Toggle, useAdminToast, useLocalList,
} from "./ui";
import { adminFaqGroups, adminPages, adminTestimonials } from "@/data/admin";
import { fa } from "@/lib/format";

function Faqs() {
  const toast = useAdminToast();
  const [groups, setGroups] = useState(adminFaqGroups);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);

  const save = (e) => {
    e.preventDefault();
    setGroups((gs) =>
      gs.map((g) => {
        if (g.id !== edit.groupId) return g;
        const item = { id: edit.id || Date.now(), q: edit.q, a: edit.a };
        return { ...g, items: edit.id ? g.items.map((x) => (x.id === edit.id ? item : x)) : [...g.items, item] };
      })
    );
    toast("سوال ذخیره شد");
    setEdit(null);
  };

  return (
    <>
      <div className="space-y-6">
        {groups.map((g) => (
          <Card
            key={g.id}
            title={g.title}
            pad={false}
            action={<button type="button" onClick={() => setEdit({ groupId: g.id, q: "", a: "" })} className={`${aBtnGhost} !h-9`}><Plus className="size-4" /> سوال جدید</button>}
          >
            <ul className="divide-y divide-line">
              {g.items.map((it) => (
                <li key={it.id} className="flex items-start gap-3 px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <b className="block text-[14.5px]">{it.q}</b>
                    <p className="mt-1 line-clamp-2 text-[13.5px] leading-7 text-ink-2">{it.a}</p>
                  </div>
                  <button type="button" aria-label="ویرایش" onClick={() => setEdit({ ...it, groupId: g.id })} className={aBtnIcon}><Pencil className="size-4" /></button>
                  <button type="button" aria-label="حذف" onClick={() => setDel({ ...it, groupId: g.id })} className={`${aBtnIcon} hover:!text-coral`}><Trash2 className="size-4" /></button>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش سوال" : "سوال جدید"}
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="faq-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="faq-form" onSubmit={save} className="space-y-4">
            <Field label="سوال"><input required value={edit.q} onChange={(e) => setEdit({ ...edit, q: e.target.value })} className={aInput} /></Field>
            <Field label="پاسخ"><textarea required rows={5} value={edit.a} onChange={(e) => setEdit({ ...edit, a: e.target.value })} className={aArea} /></Field>
          </form>
        ) : null}
      </Modal>
      <ConfirmModal
        open={!!del}
        onClose={() => setDel(null)}
        onConfirm={() => { setGroups((gs) => gs.map((g) => (g.id === del.groupId ? { ...g, items: g.items.filter((x) => x.id !== del.id) } : g))); toast("سوال حذف شد"); }}
        text="این سوال حذف شود؟"
      />
    </>
  );
}

function Testimonials() {
  const toast = useAdminToast();
  const { list, upsert, patch, remove } = useLocalList(adminTestimonials);
  const [edit, setEdit] = useState(null);

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setEdit({ name: "", role: "", text: "", active: true })} className={aBtn}><Plus className="size-4" /> نظر جدید</button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {list.map((t) => (
          <figure key={t.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
            <blockquote className="flex-1 text-[14.5px] leading-8 text-ink-2">«{t.text}»</blockquote>
            <figcaption className="mt-4 flex items-center justify-between border-t border-line pt-4">
              <span><b className="block text-sm">{t.name}</b><span className="text-xs text-mute">{t.role}</span></span>
              <span className="flex items-center gap-1">
                <Toggle checked={t.active} onChange={(v) => patch(t.id, { active: v })} />
                <button type="button" aria-label="ویرایش" onClick={() => setEdit(t)} className={aBtnIcon}><Pencil className="size-4" /></button>
                <button type="button" aria-label="حذف" onClick={() => { remove(t.id); toast("حذف شد"); }} className={`${aBtnIcon} hover:!text-coral`}><Trash2 className="size-4" /></button>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش نظر مشتری" : "نظر جدید"}
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="tm-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="tm-form" onSubmit={(e) => { e.preventDefault(); upsert({ ...edit, id: edit.id || Date.now() }); toast("ذخیره شد"); setEdit(null); }} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="نام"><input required value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className={aInput} /></Field>
              <Field label="عنوان شغلی"><input value={edit.role} onChange={(e) => setEdit({ ...edit, role: e.target.value })} className={aInput} /></Field>
            </div>
            <Field label="متن نظر"><textarea required rows={4} value={edit.text} onChange={(e) => setEdit({ ...edit, text: e.target.value })} className={aArea} /></Field>
          </form>
        ) : null}
      </Modal>
    </>
  );
}

function StaticPages() {
  const toast = useAdminToast();
  const [pages, setPages] = useState(adminPages);
  const [sel, setSel] = useState(adminPages[0].id);
  const cur = pages.find((p) => p.id === sel);
  const set = (k) => (e) => setPages((ps) => ps.map((p) => (p.id === sel ? { ...p, [k]: e.target.value } : p)));

  return (
    <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
      <ul className="h-fit rounded-2xl border border-line bg-white p-2">
        {pages.map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => setSel(p.id)} className={`w-full rounded-xl px-4 py-3 text-start text-sm font-bold transition ${sel === p.id ? "bg-ink text-white" : "hover:bg-fog"}`}>{p.title}</button>
          </li>
        ))}
      </ul>
      <Card title={`ویرایش «${cur.title}»`}>
        <div className="space-y-4">
          <Field label="عنوان صفحه"><input value={cur.title} onChange={set("title")} className={aInput} /></Field>
          <Field label="مقدمه"><input value={cur.intro} onChange={set("intro")} className={aInput} /></Field>
          <Field label="متن" hint="هر بخش را با یک خط خالی جدا کنید"><textarea rows={12} value={cur.body} onChange={set("body")} className={aArea} /></Field>
          <div className="flex items-center justify-between">
            <span className="text-xs text-mute">آدرس: <span dir="ltr">/{cur.id}</span></span>
            <button type="button" onClick={() => toast("صفحه ذخیره شد")} className={aBtn}>ذخیره صفحه</button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default function ContentBoard() {
  const [tab, setTab] = useState("faq");
  return (
    <>
      <Tabs
        tabs={[
          { id: "faq", label: "سوالات متداول", count: adminFaqGroups.reduce((s, g) => s + g.items.length, 0) },
          { id: "tm", label: "نظر مشتریان (درباره ما)", count: adminTestimonials.length },
          { id: "pages", label: "صفحه‌های ثابت", count: adminPages.length },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "faq" ? <Faqs /> : tab === "tm" ? <Testimonials /> : <StaticPages />}
    </>
  );
}
