"use client";

import { useMemo, useState } from "react";
import { Ban, Mail, Phone, ShieldCheck } from "lucide-react";
import {
  aBtn, aBtnDanger, aBtnGhost, aInput, Card, DataTable, Drawer, Empty, Field, Pagination, Pill, SearchBox, Tabs, useAdminToast, useLocalList,
} from "./ui";
import { adminUsers } from "@/data/admin";
import { fa } from "@/lib/format";

const PER = 8;

export default function UsersTable() {
  const toast = useAdminToast();
  const { list, patch } = useLocalList(adminUsers);
  const [q, setQ] = useState("");
  const [tab, setTab] = useState("all");
  const [page, setPage] = useState(1);
  const [sel, setSel] = useState(null);
  const current = list.find((u) => u.id === sel);

  const rows = useMemo(
    () =>
      list.filter(
        (u) =>
          (tab === "all" || (tab === "admin" && u.role === "admin") || (tab === "banned" && u.banned)) &&
          (!q || (u.name + u.phone + u.email).toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [list, q, tab]
  );
  const pages = Math.ceil(rows.length / PER);
  const view = rows.slice((page - 1) * PER, page * PER);

  const columns = [
    {
      key: "name",
      header: "کاربر",
      render: (u) => (
        <div className="flex items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-signal-soft font-extrabold text-signal-dark">{u.name[0]}</span>
          <div>
            <div className="font-semibold">{u.name}</div>
            <div dir="ltr" className="text-start text-xs text-mute">{u.phone}</div>
          </div>
        </div>
      ),
    },
    { key: "email", header: "ایمیل", render: (u) => <span dir="ltr" className="text-ink-2">{u.email || "—"}</span> },
    { key: "orders", header: "سفارش‌ها", render: (u) => fa(u.orders) },
    { key: "spent", header: "مجموع خرید", render: (u) => <b>{fa(u.spent)}</b> },
    { key: "joined", header: "عضویت", className: "text-ink-2" },
    {
      key: "state",
      header: "وضعیت",
      render: (u) => (
        <div className="flex gap-1.5">
          {u.role === "admin" ? <Pill tone="blue">مدیر</Pill> : <Pill>کاربر</Pill>}
          {u.banned ? <Pill tone="red">مسدود</Pill> : null}
        </div>
      ),
    },
  ];

  return (
    <>
      <Tabs
        tabs={[
          { id: "all", label: "همه", count: list.length },
          { id: "admin", label: "مدیران", count: list.filter((u) => u.role === "admin").length },
          { id: "banned", label: "مسدودشده", count: list.filter((u) => u.banned).length },
        ]}
        value={tab}
        onChange={(v) => { setTab(v); setPage(1); }}
      />
      <Card pad={false}>
        <div className="border-b border-line p-4">
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="نام، موبایل یا ایمیل" className="max-w-[420px]" />
        </div>
        <DataTable columns={columns} rows={view} onRowClick={(u) => setSel(u.id)} empty={<Empty title="کاربری پیدا نشد" />} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>

      <Drawer
        open={!!current}
        onClose={() => setSel(null)}
        title="جزئیات کاربر"
        footer={
          current ? (
            <>
              <button type="button" onClick={() => { patch(current.id, { banned: !current.banned }); toast(current.banned ? "کاربر رفع مسدودیت شد" : "کاربر مسدود شد"); }} className={current.banned ? aBtnGhost : aBtnDanger}>
                <Ban className="size-4" /> {current.banned ? "رفع مسدودیت" : "مسدود کردن"}
              </button>
              <button type="button" onClick={() => { toast("تغییرات ذخیره شد"); setSel(null); }} className={aBtn}>ذخیره</button>
            </>
          ) : null
        }
      >
        {current ? (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="grid size-16 place-items-center rounded-full bg-signal text-2xl font-extrabold text-white">{current.name[0]}</span>
              <div>
                <div className="text-lg font-extrabold">{current.name}</div>
                <div className="text-sm text-mute">عضو از {current.joined}</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-fog p-4"><div className="text-xs text-mute">تعداد سفارش</div><div className="mt-1 text-2xl font-extrabold">{fa(current.orders)}</div></div>
              <div className="rounded-xl bg-fog p-4"><div className="text-xs text-mute">مجموع خرید</div><div className="mt-1 text-lg font-extrabold">{fa(current.spent)}</div></div>
            </div>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><Phone className="size-4 text-mute" /><span dir="ltr">{current.phone}</span></li>
              <li className="flex items-center gap-3"><Mail className="size-4 text-mute" /><span dir="ltr">{current.email || "ایمیل ثبت نشده"}</span></li>
            </ul>
            <Field label="نقش کاربر">
              <select value={current.role} onChange={(e) => patch(current.id, { role: e.target.value })} className={aInput}>
                <option value="user">کاربر عادی</option>
                <option value="admin">مدیر</option>
              </select>
            </Field>
            {current.role === "admin" ? (
              <p className="flex items-start gap-2 rounded-xl bg-signal-soft p-3 text-sm text-signal-dark"><ShieldCheck className="mt-0.5 size-4 shrink-0" /> این کاربر به همه بخش‌های پنل مدیریت دسترسی دارد.</p>
            ) : null}
          </div>
        ) : null}
      </Drawer>
    </>
  );
}
