"use client";

import { useState } from "react";
import { ChevronRight, Plus, Send } from "lucide-react";
import { btnPrimary, inputCls } from "./ui";
import { ticketStatus, tickets as seed } from "@/data/misc";

export default function SupportView() {
  const [list, setList] = useState(seed);
  const [active, setActive] = useState(null);
  const [creating, setCreating] = useState(false);
  const [reply, setReply] = useState("");

  const current = list.find((t) => t.id === active);

  const send = (e) => {
    e.preventDefault();
    if (!reply.trim()) return;
    setList((l) =>
      l.map((t) =>
        t.id === active
          ? {
              ...t,
              status: "open",
              messages: [
                ...t.messages,
                { from: "user", text: reply, time: "الان" },
              ],
            }
          : t
      )
    );
    setReply("");
  };

  const create = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const id = `T-${1043 + list.length - seed.length}`;
    setList((l) => [
      {
        id,
        subject: f.get("subject"),
        category: f.get("category"),
        status: "open",
        date: "امروز",
        messages: [{ from: "user", text: f.get("text"), time: "الان" }],
      },
      ...l,
    ]);
    setCreating(false);
    setActive(id);
  };

  if (creating) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setCreating(false)}
          className="mb-5 flex items-center gap-1 text-sm text-mute hover:text-ink"
        >
          <ChevronRight className="size-4" /> بازگشت
        </button>
        <h1 className="text-2xl font-extrabold sm:text-3xl">تیکت جدید</h1>
        <form onSubmit={create} className="mt-8 max-w-155 space-y-4">
          <input
            name="subject"
            required
            placeholder="موضوع"
            className={inputCls}
          />
          <select name="category" className={inputCls} aria-label="دسته">
            {["قبل از خرید", "ارسال", "مرجوعی و گارانتی", "مالی"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <textarea
            name="text"
            required
            rows={6}
            placeholder="مشکل یا سوال خود را بنویسید"
            className={inputCls}
          />
          <button type="submit" className={btnPrimary}>
            ارسال تیکت
          </button>
        </form>
      </div>
    );
  }

  if (current) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setActive(null)}
          className="mb-5 flex items-center gap-1 text-sm text-mute hover:text-ink"
        >
          <ChevronRight className="size-4" /> همه تیکت‌ها
        </button>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-xl font-extrabold sm:text-2xl">
            {current.subject}
          </h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              ticketStatus[current.status].tone
            }`}
          >
            {ticketStatus[current.status].label}
          </span>
        </div>
        <p className="mt-1 text-sm text-mute">
          <span dir="ltr">{current.id}</span> · {current.category} ·{" "}
          {current.date}
        </p>
        <ul className="mt-8 space-y-4">
          {current.messages.map((m, i) => (
            <li
              key={i}
              className={`flex ${
                m.from === "user" ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`max-w-[85%] rounded-3xl px-5 py-3.5 text-[15px] leading-8 sm:max-w-[70%] ${
                  m.from === "user"
                    ? "rounded-ss-md bg-ink text-white"
                    : "rounded-se-md bg-fog"
                }`}
              >
                <p>{m.text}</p>
                <span
                  className={`mt-1 block text-[11px] ${
                    m.from === "user" ? "text-white/50" : "text-mute"
                  }`}
                >
                  {m.from === "user" ? "شما" : "پشتیبانی"} · {m.time}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {current.status !== "closed" ? (
          <form onSubmit={send} className="mt-8 flex items-end gap-3">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={2}
              placeholder="پاسخ خود را بنویسید…"
              className={inputCls}
            />
            <button
              type="submit"
              aria-label="ارسال"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-signal text-white hover:bg-signal-dark"
            >
              <Send className="size-5 -scale-x-100" />
            </button>
          </form>
        ) : null}
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold sm:text-3xl">پشتیبانی</h1>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className={`${btnPrimary} px-5! py-2.5! text-sm`}
        >
          <Plus className="size-4" /> تیکت جدید
        </button>
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {list.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              onClick={() => setActive(t.id)}
              className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 py-5 text-start hover:bg-fog/60 sm:px-3"
            >
              <span className="min-w-50 flex-1">
                <b className="block">{t.subject}</b>
                <span className="text-sm text-mute">
                  <span dir="ltr">{t.id}</span> · {t.category}
                </span>
              </span>
              <span className="text-sm text-mute">{t.date}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  ticketStatus[t.status].tone
                }`}
              >
                {ticketStatus[t.status].label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
