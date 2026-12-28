"use client";

import { useState } from "react";
import { ChevronRight, Send } from "lucide-react";
import { aArea, aBtn, aBtnGhost, aInput, Pill, SearchBox, useAdminToast, useLocalList } from "./ui";
import { adminTickets, ticketStatusMeta } from "@/data/admin";

export default function TicketsInbox() {
  const toast = useAdminToast();
  const { list, patch } = useLocalList(adminTickets);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [sel, setSel] = useState(adminTickets[0].id);
  const [mobileView, setMobileView] = useState("list");
  const [reply, setReply] = useState("");
  const current = list.find((t) => t.id === sel);

  const rows = list.filter(
    (t) =>
      (status === "all" || t.status === status) &&
      (!q || (t.number + t.user + t.subject).toLowerCase().includes(q.trim().toLowerCase()))
  );

  const send = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    patch(current.id, { status: "answered", messages: [...current.messages, { from: "support", text: reply, time: "الان" }] });
    setReply("");
    toast("پاسخ ارسال شد");
  };

  return (
    <div className="grid overflow-hidden rounded-2xl border border-line bg-white lg:h-[calc(100vh-230px)] lg:min-h-[520px] lg:grid-cols-[360px_1fr]">
      <div className={`flex min-h-0 flex-col border-line lg:border-e ${mobileView === "chat" ? "hidden lg:flex" : "flex"}`}>
        <div className="space-y-3 border-b border-line p-4">
          <SearchBox value={q} onChange={setQ} placeholder="شماره، کاربر یا موضوع" />
          <select value={status} onChange={(e) => setStatus(e.target.value)} className={aInput} aria-label="وضعیت">
            <option value="all">همه وضعیت‌ها</option>
            {Object.entries(ticketStatusMeta).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <ul className="min-h-0 flex-1 divide-y divide-line overflow-y-auto">
          {rows.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => { setSel(t.id); setMobileView("chat"); }}
                className={`w-full px-4 py-4 text-start transition hover:bg-fog/60 ${sel === t.id ? "bg-signal-soft/40" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <b className="line-clamp-1 text-[14.5px]">{t.subject}</b>
                  <Pill tone={ticketStatusMeta[t.status].tone}>{ticketStatusMeta[t.status].label}</Pill>
                </div>
                <div className="mt-1 flex items-center gap-2 text-xs text-mute">
                  <span dir="ltr">{t.number}</span>·<span>{t.user}</span>·<span>{t.date}</span>
                </div>
                <p className="mt-1.5 line-clamp-1 text-[13px] text-ink-2">{t.messages[t.messages.length - 1].text}</p>
              </button>
            </li>
          ))}
          {rows.length === 0 ? <li className="p-8 text-center text-sm text-mute">تیکتی پیدا نشد</li> : null}
        </ul>
      </div>

      <div className={`min-h-0 flex-col ${mobileView === "list" ? "hidden lg:flex" : "flex"}`}>
        {current ? (
          <>
            <header className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4">
              <button type="button" onClick={() => setMobileView("list")} aria-label="بازگشت" className="grid size-9 place-items-center rounded-lg hover:bg-fog lg:hidden"><ChevronRight className="size-5" /></button>
              <div className="min-w-0 flex-1">
                <h2 className="line-clamp-1 font-extrabold">{current.subject}</h2>
                <p className="text-xs text-mute"><span dir="ltr">{current.number}</span> · {current.user} · {current.category}</p>
              </div>
              {current.status !== "closed" ? (
                <button type="button" onClick={() => { patch(current.id, { status: "closed" }); toast("تیکت بسته شد"); }} className={aBtnGhost}>بستن تیکت</button>
              ) : (
                <button type="button" onClick={() => { patch(current.id, { status: "open" }); toast("تیکت دوباره باز شد"); }} className={aBtnGhost}>بازگشایی</button>
              )}
            </header>
            <ul className="min-h-[260px] flex-1 space-y-4 overflow-y-auto bg-fog/40 p-5">
              {current.messages.map((m, i) => (
                <li key={i} className={`flex ${m.from === "support" ? "justify-start" : "justify-end"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-[14.5px] leading-8 sm:max-w-[70%] ${m.from === "support" ? "rounded-ss-sm bg-ink text-white" : "rounded-se-sm border border-line bg-white"}`}>
                    <p>{m.text}</p>
                    <span className={`mt-1 block text-[11px] ${m.from === "support" ? "text-white/50" : "text-mute"}`}>{m.from === "support" ? "پشتیبانی" : current.user} · {m.time}</span>
                  </div>
                </li>
              ))}
            </ul>
            {current.status !== "closed" ? (
              <form onSubmit={send} className="flex items-end gap-3 border-t border-line p-4">
                <textarea value={reply} onChange={(e) => setReply(e.target.value)} rows={2} placeholder="پاسخ را بنویسید…" className={aArea} />
                <button type="submit" className={`${aBtn} h-11 shrink-0`}><Send className="size-4 -scale-x-100" /> ارسال</button>
              </form>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  );
}
