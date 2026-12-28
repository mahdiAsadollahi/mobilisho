"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import {
  aBtn, aBtnGhost, aBtnIcon, aInput, Card, ConfirmModal, DataTable, Field, Modal, Pill, Toggle, useAdminToast, useLocalList,
} from "./ui";
import { adminCoupons } from "@/data/admin";
import { fa } from "@/lib/format";

const blank = { code: "", type: "percent", value: 10, minOrder: 0, maxDiscount: 0, limit: 100, used: 0, active: true, expires: "" };

export default function DiscountsTable() {
  const toast = useAdminToast();
  const { list, upsert, patch, remove } = useLocalList(adminCoupons);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);

  const save = (e) => {
    e.preventDefault();
    upsert({ ...edit, id: edit.id || Date.now(), code: edit.code.trim().toUpperCase() });
    toast(edit.id ? "کد تخفیف ویرایش شد" : "کد تخفیف ساخته شد");
    setEdit(null);
  };
  const set = (k) => (e) => setEdit((s) => ({ ...s, [k]: e.target.type === "number" ? Number(e.target.value) : e.target.value }));

  const columns = [
    { key: "code", header: "کد", render: (c) => <b dir="ltr" className="rounded-lg bg-fog px-2.5 py-1">{c.code}</b> },
    { key: "value", header: "مقدار", render: (c) => (c.type === "percent" ? `${fa(c.value)}٪` : `${fa(c.value)} تومان`) },
    { key: "minOrder", header: "حداقل سفارش", render: (c) => (c.minOrder ? fa(c.minOrder) : "—"), className: "text-ink-2" },
    {
      key: "used",
      header: "استفاده",
      render: (c) => (
        <div className="w-32">
          <div className="mb-1 flex justify-between text-xs text-mute"><span>{fa(c.used)}</span><span>از {fa(c.limit)}</span></div>
          <div className="h-1.5 overflow-hidden rounded-full bg-fog"><div className={`h-full rounded-full ${c.used >= c.limit ? "bg-coral" : "bg-signal"}`} style={{ width: `${Math.min(100, (c.used / c.limit) * 100)}%` }} /></div>
        </div>
      ),
    },
    { key: "expires", header: "انقضا", className: "text-ink-2" },
    {
      key: "active",
      header: "وضعیت",
      render: (c) => (
        c.used >= c.limit ? <Pill tone="red">تمام شده</Pill> : <Toggle checked={c.active} onChange={(v) => { patch(c.id, { active: v }); toast(v ? "کد فعال شد" : "کد غیرفعال شد"); }} />
      ),
    },
    {
      key: "actions",
      header: "",
      render: (c) => (
        <div className="flex justify-end gap-1">
          <button type="button" aria-label="ویرایش" onClick={() => setEdit(c)} className={aBtnIcon}><Pencil className="size-4" /></button>
          <button type="button" aria-label="حذف" onClick={() => setDel(c)} className={`${aBtnIcon} hover:!bg-red-50 hover:!text-coral`}><Trash2 className="size-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => setEdit(blank)} className={aBtn}><Plus className="size-4" /> کد جدید</button>
      </div>
      <Card pad={false}><DataTable columns={columns} rows={list} /></Card>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? "ویرایش کد تخفیف" : "کد تخفیف جدید"}
        footer={<><button type="button" onClick={() => setEdit(null)} className={aBtnGhost}>انصراف</button><button type="submit" form="coupon-form" className={aBtn}>ذخیره</button></>}
      >
        {edit ? (
          <form id="coupon-form" onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            <Field label="کد"><input required value={edit.code} onChange={set("code")} dir="ltr" className={`${aInput} text-start uppercase`} placeholder="MOBILI10" /></Field>
            <Field label="نوع تخفیف">
              <select value={edit.type} onChange={set("type")} className={aInput}><option value="percent">درصدی</option><option value="fixed">مبلغ ثابت (تومان)</option></select>
            </Field>
            <Field label={edit.type === "percent" ? "درصد تخفیف" : "مبلغ تخفیف"}><input required type="number" min="1" value={edit.value} onChange={set("value")} dir="ltr" className={`${aInput} text-start`} /></Field>
            <Field label="سقف تخفیف" hint="فقط برای کد درصدی؛ صفر یعنی بدون سقف"><input type="number" min="0" value={edit.maxDiscount} onChange={set("maxDiscount")} dir="ltr" className={`${aInput} text-start`} /></Field>
            <Field label="حداقل مبلغ سفارش"><input type="number" min="0" value={edit.minOrder} onChange={set("minOrder")} dir="ltr" className={`${aInput} text-start`} /></Field>
            <Field label="سقف تعداد استفاده"><input type="number" min="1" value={edit.limit} onChange={set("limit")} dir="ltr" className={`${aInput} text-start`} /></Field>
            <Field label="تاریخ انقضا"><input value={edit.expires} onChange={set("expires")} placeholder="۱۴۰۵/۱۲/۲۹" className={aInput} /></Field>
            <div className="flex items-end pb-2"><Toggle checked={edit.active} onChange={(v) => setEdit((s) => ({ ...s, active: v }))} label="فعال" /></div>
          </form>
        ) : null}
      </Modal>
      <ConfirmModal open={!!del} onClose={() => setDel(null)} onConfirm={() => { remove(del.id); toast("کد تخفیف حذف شد"); }} text={`کد «${del?.code}» حذف شود؟`} />
    </>
  );
}
