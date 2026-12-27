"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { btnPrimary, inputCls } from "./ui";
import { orders } from "@/data/misc";

const flow = [
  "ثبت سفارش",
  "تایید پرداخت",
  "آماده‌سازی",
  "تحویل به پست",
  "تحویل به مشتری",
];
const stage = { processing: 2, shipped: 3, delivered: 4, cancelled: 0 };

export default function TrackForm() {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const found = orders.find(
      (o) => o.id.toLowerCase() === code.trim().toLowerCase()
    );
    setResult(found || "none");
  };

  const at = result && result !== "none" ? stage[result.status] : -1;

  return (
    <div className="mx-auto max-w-xl">
      <form onSubmit={submit} className="space-y-3">
        <label htmlFor="code" className="block text-sm font-semibold">
          شماره سفارش
        </label>
        <div className="flex gap-3">
          <input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="مثلا MB-240912"
            dir="ltr"
            className={`${inputCls} text-start`}
            required
          />
          <button type="submit" className={`${btnPrimary} shrink-0`}>
            پیگیری
          </button>
        </div>
        <p className="text-xs text-mute">برای تست: MB-240912 یا MB-240877</p>
      </form>

      {result === "none" ? (
        <p className="fade-enter mt-8 rounded-2xl bg-red-50 p-5 text-sm text-red-600">
          سفارشی با این شماره پیدا نشد. شماره را بررسی کنید.
        </p>
      ) : null}

      {result && result !== "none" ? (
        <div className="fade-enter mt-10">
          <div className="mb-6 flex items-center justify-between">
            <b dir="ltr" className="text-lg">
              {result.id}
            </b>
            <span className="text-sm text-mute">{result.date}</span>
          </div>
          <ol>
            {flow.map((t, i) => {
              const done = i <= at;
              return (
                <li key={t} className="relative flex gap-4 pb-7 last:pb-0">
                  {i < flow.length - 1 ? (
                    <span
                      className={`absolute inset-s-3.25 top-7 h-[calc(100%-20px)] w-px ${
                        i < at ? "bg-ok" : "bg-line"
                      }`}
                    />
                  ) : null}
                  <span
                    className={`relative z-10 mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border-2 ${
                      done
                        ? "border-ok bg-ok text-white"
                        : "border-line bg-white"
                    }`}
                  >
                    {done ? (
                      <Check className="size-3.5" strokeWidth={3} />
                    ) : null}
                  </span>
                  <span
                    className={`pt-0.5 font-semibold ${
                      done ? "" : "text-mute"
                    }`}
                  >
                    {t}
                  </span>
                </li>
              );
            })}
          </ol>
          {result.tracking ? (
            <p className="mt-8 rounded-2xl bg-fog p-4 text-sm">
              کد رهگیری پست:{" "}
              <b dir="ltr" className="ms-1">
                {result.tracking}
              </b>
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
