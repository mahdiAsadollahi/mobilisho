"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { btnPrimary, inputCls } from "./ui";
import { user } from "@/data/misc";

export default function ProfileForm() {
  const [saved, setSaved] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };
  const L = ({ label, children }) => (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
    </label>
  );
  return (
    <div>
      <h1 className="text-2xl font-extrabold sm:text-3xl">اطلاعات حساب</h1>
      <form onSubmit={submit} className="mt-8 max-w-160 space-y-10">
        <section className="grid gap-4 sm:grid-cols-2">
          <L label="نام و نام خانوادگی">
            <input defaultValue={user.name} className={inputCls} />
          </L>
          <L label="نام کاربری">
            <input
              defaultValue={user.username}
              dir="ltr"
              className={`${inputCls} text-start`}
            />
          </L>
          <L label="شماره موبایل">
            <input
              defaultValue={user.phone}
              dir="ltr"
              readOnly
              className={`${inputCls} bg-fog text-start text-mute`}
            />
          </L>
          <L label="ایمیل">
            <input
              defaultValue={user.email}
              type="email"
              dir="ltr"
              className={`${inputCls} text-start`}
            />
          </L>
        </section>
        <section>
          <h2 className="mb-4 border-t border-line pt-8 text-lg font-extrabold">
            تغییر رمز عبور
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <L label="رمز فعلی">
              <input
                type="password"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
            </L>
            <span className="hidden sm:block" />
            <L label="رمز جدید">
              <input
                type="password"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
            </L>
            <L label="تکرار رمز جدید">
              <input
                type="password"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
            </L>
          </div>
        </section>
        <section className="border-t border-line pt-8">
          <h2 className="mb-4 text-lg font-extrabold">اعلان‌ها</h2>
          {["پیامک وضعیت سفارش", "اطلاع‌رسانی تخفیف‌ها"].map((t, i) => (
            <label
              key={t}
              className="flex cursor-pointer items-center justify-between py-3 text-[15px]"
            >
              {t}
              <input
                type="checkbox"
                defaultChecked={i === 0}
                className="peer sr-only"
              />
              <span className="relative h-6 w-11 rounded-full bg-line transition peer-checked:bg-signal peer-focus-visible:ring-2 peer-focus-visible:ring-signal/40 after:absolute after:inset-e-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" />
            </label>
          ))}
        </section>
        <div className="flex items-center gap-4">
          <button type="submit" className={btnPrimary}>
            ذخیره تغییرات
          </button>
          {saved ? (
            <span className="fade-enter flex items-center gap-1.5 text-sm text-ok">
              <Check className="size-4" /> ذخیره شد
            </span>
          ) : null}
        </div>
      </form>
    </div>
  );
}
