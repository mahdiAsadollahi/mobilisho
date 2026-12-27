"use client";

import { useState } from "react";
import { MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import { btnPrimary, btnGhost, inputCls } from "./ui";
import { addresses as seed, provinces } from "@/data/misc";

export default function AddressesView() {
  const [list, setList] = useState(seed);
  const [open, setOpen] = useState(false);

  const add = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setList((l) => [
      ...l,
      {
        id: Date.now(),
        title: f.get("title") || "آدرس جدید",
        fullName: f.get("fullName"),
        phone: f.get("phone"),
        province: f.get("province"),
        city: f.get("city"),
        address: f.get("address"),
        postalCode: f.get("postalCode"),
        isDefault: false,
      },
    ]);
    setOpen(false);
  };

  const makeDefault = (id) =>
    setList((l) => l.map((a) => ({ ...a, isDefault: a.id === id })));

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold sm:text-3xl">آدرس‌های من</h1>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`${btnPrimary} px-5! py-2.5! text-sm`}
        >
          <Plus className="size-4" /> آدرس جدید
        </button>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {list.map((a) => (
          <li
            key={a.id}
            className={`flex flex-col rounded-3xl border p-5 ${
              a.isDefault ? "border-signal ring-1 ring-signal" : "border-line"
            }`}
          >
            <div className="flex items-center gap-2 font-bold">
              <MapPin className="size-4.5 text-signal" />
              {a.title}
              {a.isDefault ? (
                <span className="rounded-full bg-signal-soft px-2.5 py-0.5 text-xs text-signal-dark">
                  پیش‌فرض
                </span>
              ) : null}
            </div>
            <p className="mt-3 text-[15px] leading-8 text-ink-2">{a.address}</p>
            <p className="mt-1 text-sm text-mute">
              {a.fullName} · {a.phone} · کد پستی {a.postalCode}
            </p>
            <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-sm">
              {!a.isDefault ? (
                <button
                  type="button"
                  onClick={() => makeDefault(a.id)}
                  className="font-semibold text-signal hover:text-signal-dark"
                >
                  انتخاب به‌عنوان پیش‌فرض
                </button>
              ) : null}
              <button
                type="button"
                aria-label="ویرایش"
                className="ms-auto grid size-9 place-items-center rounded-full hover:bg-fog"
              >
                <Pencil className="size-4" />
              </button>
              <button
                type="button"
                aria-label="حذف"
                onClick={() => setList((l) => l.filter((x) => x.id !== a.id))}
                className="grid size-9 place-items-center rounded-full text-coral hover:bg-red-50"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {open ? (
        <div
          className="fixed inset-0 z-60 grid place-items-end sm:place-items-center"
          role="dialog"
          aria-modal="true"
          aria-label="آدرس جدید"
        >
          <button
            type="button"
            aria-label="بستن"
            onClick={() => setOpen(false)}
            className="fade-enter absolute inset-0 bg-night/50"
          />
          <form
            onSubmit={add}
            className="fade-enter relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-white p-6 sm:max-w-140 sm:rounded-[28px]"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-extrabold">آدرس جدید</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="بستن"
                className="grid size-9 place-items-center rounded-full hover:bg-fog"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                name="title"
                placeholder="عنوان (مثلا خانه)"
                className={inputCls}
              />
              <input
                name="fullName"
                required
                placeholder="نام گیرنده"
                className={inputCls}
              />
              <input
                name="phone"
                required
                placeholder="موبایل گیرنده"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
              <select name="province" className={inputCls} aria-label="استان">
                {provinces.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
              <input
                name="city"
                required
                placeholder="شهر"
                className={inputCls}
              />
              <input
                name="postalCode"
                required
                placeholder="کد پستی"
                dir="ltr"
                className={`${inputCls} text-start`}
              />
              <textarea
                name="address"
                required
                rows={3}
                placeholder="آدرس کامل"
                className={`${inputCls} sm:col-span-2`}
              />
            </div>
            <div className="mt-5 flex gap-3">
              <button type="submit" className={`${btnPrimary} flex-1`}>
                ذخیره آدرس
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className={btnGhost}
              >
                انصراف
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
