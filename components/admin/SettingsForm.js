"use client";

import { useState } from "react";
import { aArea, aBtn, aInput, Card, Field, Tabs, Toggle, useAdminToast } from "./ui";
import { adminShipping } from "@/data/admin";

function Save({ onClick }) {
  return (
    <div className="mt-6 flex justify-end border-t border-line pt-5">
      <button type="button" onClick={onClick} className={aBtn}>ذخیره تغییرات</button>
    </div>
  );
}

export default function SettingsForm() {
  const toast = useAdminToast();
  const [tab, setTab] = useState("general");
  const [g, setG] = useState({
    topbar: "ارسال رایگان برای سفارش‌های بالای ۱٬۵۰۰٬۰۰۰ تومان",
    phone: "02112345678",
    email: "info@mobilisho.ir",
    address: "تهران، خیابان ولیعصر، پلاک ۱۲۳۴",
    hours: "شنبه تا پنجشنبه، ۹ تا ۲۱",
    instagram: "https://instagram.com/mobilisho",
    searches: "قاب مگ‌سیف، شارژر ۶۵ وات، پاوربانک، ایرباد، بند ساعت",
  });
  const [ship, setShip] = useState(adminShipping);
  const [freeFrom, setFreeFrom] = useState(1500000);
  const [pay, setPay] = useState({ online: true, cod: true, card: false });
  const [pw, setPw] = useState({ cur: "", next: "", again: "" });
  const sg = (k) => (e) => setG({ ...g, [k]: e.target.value });
  const saved = () => toast("تنظیمات ذخیره شد");

  return (
    <>
      <Tabs
        tabs={[
          { id: "general", label: "عمومی" },
          { id: "shipping", label: "ارسال" },
          { id: "payment", label: "پرداخت" },
          { id: "account", label: "حساب مدیر" },
        ]}
        value={tab}
        onChange={setTab}
      />
      <div className="max-w-[820px]">
        {tab === "general" ? (
          <Card title="اطلاعات فروشگاه">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="پیام نوار بالای سایت" className="sm:col-span-2"><input value={g.topbar} onChange={sg("topbar")} className={aInput} /></Field>
              <Field label="تلفن پشتیبانی"><input value={g.phone} onChange={sg("phone")} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="ایمیل"><input value={g.email} onChange={sg("email")} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="آدرس فروشگاه" className="sm:col-span-2"><input value={g.address} onChange={sg("address")} className={aInput} /></Field>
              <Field label="ساعت پاسخگویی"><input value={g.hours} onChange={sg("hours")} className={aInput} /></Field>
              <Field label="اینستاگرام"><input value={g.instagram} onChange={sg("instagram")} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="جستجوهای پرطرفدار هدر" hint="با ویرگول جدا کنید" className="sm:col-span-2"><textarea rows={2} value={g.searches} onChange={sg("searches")} className={aArea} /></Field>
            </div>
            <Save onClick={saved} />
          </Card>
        ) : null}

        {tab === "shipping" ? (
          <Card title="روش‌های ارسال">
            <ul className="space-y-4">
              {ship.map((s) => (
                <li key={s.id} className="rounded-xl border border-line p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <b>{s.title}</b>
                    <Toggle checked={s.active} onChange={(v) => setShip(ship.map((x) => (x.id === s.id ? { ...x, active: v } : x)))} label={s.active ? "فعال" : "غیرفعال"} />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <Field label="هزینه (تومان)"><input type="number" value={s.cost} onChange={(e) => setShip(ship.map((x) => (x.id === s.id ? { ...x, cost: Number(e.target.value) } : x)))} dir="ltr" className={`${aInput} text-start`} /></Field>
                    <Field label="توضیح زمان تحویل"><input value={s.desc} onChange={(e) => setShip(ship.map((x) => (x.id === s.id ? { ...x, desc: e.target.value } : x)))} className={aInput} /></Field>
                    <Field label="شهرهای مجاز"><input value={s.cities} onChange={(e) => setShip(ship.map((x) => (x.id === s.id ? { ...x, cities: e.target.value } : x)))} className={aInput} /></Field>
                  </div>
                </li>
              ))}
            </ul>
            <Field label="حداقل سفارش برای ارسال رایگان (روش عادی)" className="mt-5 max-w-sm" hint="صفر یعنی ارسال رایگان وجود ندارد">
              <input type="number" value={freeFrom} onChange={(e) => setFreeFrom(Number(e.target.value))} dir="ltr" className={`${aInput} text-start`} />
            </Field>
            <Save onClick={saved} />
          </Card>
        ) : null}

        {tab === "payment" ? (
          <Card title="روش‌های پرداخت">
            <ul className="divide-y divide-line">
              {[
                ["online", "پرداخت آنلاین", "از طریق درگاه بانکی"],
                ["cod", "پرداخت در محل", "فقط برای شهرهای تعیین‌شده"],
                ["card", "کارت به کارت", "نیازمند تایید دستی پرداخت"],
              ].map(([k, t, s]) => (
                <li key={k} className="flex items-center justify-between gap-4 py-4">
                  <div><b className="block">{t}</b><span className="text-sm text-mute">{s}</span></div>
                  <Toggle checked={pay[k]} onChange={(v) => setPay({ ...pay, [k]: v })} />
                </li>
              ))}
            </ul>
            <Save onClick={saved} />
          </Card>
        ) : null}

        {tab === "account" ? (
          <Card title="تغییر رمز عبور">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="رمز فعلی" className="sm:col-span-2"><input type="password" value={pw.cur} onChange={(e) => setPw({ ...pw, cur: e.target.value })} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="رمز جدید"><input type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} dir="ltr" className={`${aInput} text-start`} /></Field>
              <Field label="تکرار رمز جدید"><input type="password" value={pw.again} onChange={(e) => setPw({ ...pw, again: e.target.value })} dir="ltr" className={`${aInput} text-start`} /></Field>
            </div>
            <Save onClick={() => (pw.next && pw.next === pw.again ? toast("رمز عبور تغییر کرد") : toast("رمز جدید و تکرار آن یکسان نیست", "warn"))} />
          </Card>
        ) : null}
      </div>
    </>
  );
}
