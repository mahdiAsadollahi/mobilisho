"use client";

import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { aBtn, aBtnGhost, aBtnIcon, Card, DataTable, Empty, Pill, Tabs, useAdminToast, useLocalList } from "./ui";
import { adminMessages, adminSubscribers } from "@/data/admin";
import { fa } from "@/lib/format";

const meta = { new: ["جدید", "amber"], read: ["خوانده شده", "gray"], replied: ["پاسخ داده شد", "green"] };

function Messages() {
  const toast = useAdminToast();
  const { list, patch, remove } = useLocalList(adminMessages);
  const [sel, setSel] = useState(adminMessages[0].id);
  const cur = list.find((m) => m.id === sel);

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:grid-cols-[380px_1fr]">
      <ul className="divide-y divide-line border-line lg:max-h-[560px] lg:overflow-y-auto lg:border-e">
        {list.map((m) => (
          <li key={m.id}>
            <button
              type="button"
              onClick={() => { setSel(m.id); if (m.status === "new") patch(m.id, { status: "read" }); }}
              className={`w-full px-5 py-4 text-start transition hover:bg-fog/60 ${sel === m.id ? "bg-signal-soft/40" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-bold">
                  {m.status === "new" ? <span className="size-2 rounded-full bg-coral" /> : null}
                  {m.name}
                </span>
                <span className="text-xs text-mute">{m.date.split(" ")[0]}</span>
              </div>
              <div className="mt-0.5 text-[13px] text-signal-dark">{m.subject}</div>
              <p className="mt-1 line-clamp-1 text-[13px] text-ink-2">{m.message}</p>
            </button>
          </li>
        ))}
        {list.length === 0 ? <li><Empty title="پیامی نیست" /></li> : null}
      </ul>
      <div className="min-h-[300px] p-6">
        {cur ? (
          <>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold">{cur.subject}</h2>
                <p className="mt-1 text-sm text-mute">{cur.name} · <span dir="ltr">{cur.phone}</span> · {cur.date}</p>
              </div>
              <Pill tone={meta[cur.status][1]}>{meta[cur.status][0]}</Pill>
            </div>
            <p className="mt-6 rounded-2xl bg-fog p-5 text-[15px] leading-8 text-ink-2">{cur.message}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={`tel:${cur.phone}`} className={aBtn}>تماس با مشتری</a>
              <button type="button" onClick={() => { patch(cur.id, { status: "replied" }); toast("به‌عنوان پاسخ‌داده‌شده علامت خورد"); }} className={aBtnGhost}>علامت «پاسخ داده شد»</button>
              <button type="button" onClick={() => { remove(cur.id); toast("پیام حذف شد"); setSel(list.find((m) => m.id !== cur.id)?.id); }} className={`${aBtnIcon} border border-line hover:!text-coral`} aria-label="حذف"><Trash2 className="size-4" /></button>
            </div>
          </>
        ) : <Empty title="یک پیام را انتخاب کنید" />}
      </div>
    </div>
  );
}

function Subscribers() {
  const toast = useAdminToast();
  const { list, remove } = useLocalList(adminSubscribers);
  return (
    <>
      <div className="mb-5 flex justify-end">
        <button type="button" onClick={() => toast("فایل CSV آماده دانلود است")} className={aBtnGhost}><Download className="size-4" /> خروجی CSV</button>
      </div>
      <Card pad={false}>
        <DataTable
          rows={list}
          columns={[
            { key: "email", header: "ایمیل", render: (s) => <span dir="ltr">{s.email}</span> },
            { key: "date", header: "تاریخ عضویت", className: "text-ink-2" },
            { key: "a", header: "", render: (s) => <div className="flex justify-end"><button type="button" aria-label="حذف" onClick={() => { remove(s.id); toast("ایمیل حذف شد"); }} className={`${aBtnIcon} hover:!text-coral`}><Trash2 className="size-4" /></button></div> },
          ]}
        />
      </Card>
    </>
  );
}

export default function MessagesBoard() {
  const [tab, setTab] = useState("msgs");
  return (
    <>
      <Tabs
        tabs={[
          { id: "msgs", label: "پیام‌های تماس", count: adminMessages.length },
          { id: "news", label: "خبرنامه", count: adminSubscribers.length },
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === "msgs" ? <Messages /> : <Subscribers />}
    </>
  );
}
