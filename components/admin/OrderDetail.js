"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ChevronRight, MapPin, Printer, Truck } from "lucide-react";
import Img from "@/components/Img";
import { aArea, aBtn, aBtnDanger, aBtnGhost, aInput, Card, ConfirmModal, Field, Pill, useAdminToast } from "./ui";
import { orderStatusMeta, paymentMethodLabel, paymentStatusMeta } from "@/data/admin";
import { fa } from "@/lib/format";

const flow = ["pending_payment", "processing", "shipped", "delivered"];
const next = { pending_payment: "processing", processing: "shipped", shipped: "delivered" };
const nextLabel = { pending_payment: "تایید پرداخت", processing: "ارسال سفارش", shipped: "ثبت تحویل" };

export default function OrderDetail({ order }) {
  const toast = useAdminToast();
  const [o, setO] = useState(order);
  const [tracking, setTracking] = useState(order.tracking);
  const [note, setNote] = useState(order.note);
  const [cancel, setCancel] = useState(false);
  const stage = flow.indexOf(o.status);

  const advance = () => {
    const n = next[o.status];
    const patch = { status: n };
    if (o.status === "pending_payment") patch.paymentStatus = "paid";
    if (n === "delivered" && o.paymentMethod === "cod") patch.paymentStatus = "paid";
    setO({ ...o, ...patch });
    toast(`وضعیت سفارش به «${orderStatusMeta[n].label}» تغییر کرد`);
  };

  return (
    <>
      <Link href="/admin/orders" className="mb-4 inline-flex items-center gap-1 text-sm text-mute hover:text-ink">
        <ChevronRight className="size-4" /> همه سفارش‌ها
      </Link>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 dir="ltr" className="text-2xl font-extrabold sm:text-[28px]">{o.number}</h1>
          <Pill tone={orderStatusMeta[o.status].tone}>{orderStatusMeta[o.status].label}</Pill>
          <Pill tone={paymentStatusMeta[o.paymentStatus].tone}>{paymentStatusMeta[o.paymentStatus].label}</Pill>
          <span className="text-sm text-mute">ثبت‌شده در {o.date}</span>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => window.print()} className={aBtnGhost}><Printer className="size-4" /> چاپ فاکتور</button>
          {next[o.status] ? <button type="button" onClick={advance} className={aBtn}>{nextLabel[o.status]}</button> : null}
          {!["delivered", "cancelled"].includes(o.status) ? (
            <button type="button" onClick={() => setCancel(true)} className={aBtnDanger}>لغو سفارش</button>
          ) : null}
        </div>
      </div>

      {o.status !== "cancelled" ? (
        <ol className="mb-7 grid grid-cols-4 gap-2 rounded-2xl border border-line bg-white p-5">
          {flow.map((s, i) => (
            <li key={s} className="text-center">
              <div className="relative flex items-center justify-center">
                <span className={`absolute inset-x-0 top-1/2 h-px ${i <= stage ? "bg-ok" : "bg-line"}`} />
                <span className={`relative z-10 grid size-8 place-items-center rounded-full border-2 ${i <= stage ? "border-ok bg-ok text-white" : "border-line bg-white"}`}>
                  {i <= stage ? <Check className="size-4" strokeWidth={3} /> : null}
                </span>
              </div>
              <div className={`mt-2 text-xs sm:text-sm ${i <= stage ? "font-bold" : "text-mute"}`}>{orderStatusMeta[s].label}</div>
            </li>
          ))}
        </ol>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card title={`اقلام سفارش (${fa(o.items.length)})`} pad={false}>
            <ul className="divide-y divide-line">
              {o.items.map((i, idx) => (
                <li key={idx} className="flex items-center gap-4 px-5 py-4">
                  <Img src={i.image} alt="" className="size-16 rounded-xl bg-fog object-cover" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/admin/products/${i.productId}`} className="line-clamp-1 font-semibold hover:text-signal">{i.name}</Link>
                    <span className="text-sm text-mute">{i.color ? `${i.color} · ` : ""}{fa(i.qty)} × {fa(i.price)}</span>
                  </div>
                  <b>{fa(i.total)}</b>
                </li>
              ))}
            </ul>
            <dl className="space-y-2.5 border-t border-line bg-fog/50 px-5 py-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink-2">جمع کالاها</dt><dd>{fa(o.subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ink-2">هزینه ارسال</dt><dd>{o.shipping ? fa(o.shipping) : "رایگان"}</dd></div>
              {o.discount ? <div className="flex justify-between text-ok"><dt>تخفیف</dt><dd>− {fa(o.discount)}</dd></div> : null}
              <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold"><dt>مبلغ کل</dt><dd>{fa(o.total)} تومان</dd></div>
            </dl>
          </Card>

          <Card title="یادداشت مدیر">
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="یادداشت داخلی برای این سفارش…" className={aArea} />
            <div className="mt-3 flex justify-end">
              <button type="button" onClick={() => toast("یادداشت ذخیره شد")} className={aBtnGhost}>ذخیره یادداشت</button>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="مشتری">
            <Link href="/admin/users" className="font-bold hover:text-signal">{o.customer}</Link>
            <div dir="ltr" className="mt-1 text-start text-sm text-mute">{o.phone}</div>
          </Card>
          <Card title="آدرس تحویل" action={<MapPin className="size-[18px] text-mute" />}>
            <p className="text-[14.5px] leading-8 text-ink-2">{o.address.province}، {o.address.city}، {o.address.address}</p>
            <p className="mt-2 text-sm text-mute">گیرنده: {o.address.name} · {o.address.phone}</p>
            <p className="text-sm text-mute">کد پستی: <span dir="ltr">{o.address.postalCode}</span></p>
          </Card>
          <Card title="پرداخت">
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-ink-2">روش پرداخت</span><b>{paymentMethodLabel[o.paymentMethod]}</b></div>
              <Field label="وضعیت پرداخت">
                <select value={o.paymentStatus} onChange={(e) => { setO({ ...o, paymentStatus: e.target.value }); toast("وضعیت پرداخت تغییر کرد"); }} className={aInput}>
                  {Object.entries(paymentStatusMeta).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </Field>
            </div>
          </Card>
          <Card title="ارسال" action={<Truck className="size-[18px] text-mute" />}>
            <Field label="کد رهگیری پست">
              <input value={tracking} onChange={(e) => setTracking(e.target.value)} dir="ltr" placeholder="مثلا 240012345678901" className={`${aInput} text-start`} />
            </Field>
            <button type="button" onClick={() => toast("کد رهگیری ثبت شد")} className={`${aBtnGhost} mt-3 w-full`}>ثبت کد رهگیری</button>
          </Card>
        </div>
      </div>

      <ConfirmModal
        open={cancel}
        onClose={() => setCancel(false)}
        onConfirm={() => { setO({ ...o, status: "cancelled", paymentStatus: o.paymentStatus === "paid" ? "refunded" : o.paymentStatus }); toast("سفارش لغو شد"); }}
        title="لغو سفارش"
        text="با لغو سفارش، موجودی کالاها به انبار برمی‌گردد و در صورت پرداخت، وضعیت به «برگشت داده شد» تغییر می‌کند."
        confirmLabel="لغو سفارش"
      />
    </>
  );
}
