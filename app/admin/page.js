import Link from "next/link";
import { AlertTriangle, DollarSign, Headset, ShoppingBag, UserPlus } from "lucide-react";
import Img from "@/components/Img";
import SalesPanel from "@/components/admin/SalesPanel";
import { Donut } from "@/components/admin/charts";
import { Card, PageHead, Pill, Stat } from "@/components/admin/ui";
import {
  adminMessages,
  adminOrders,
  adminReviews,
  adminTickets,
  orderStatusMeta,
} from "@/data/admin";
import { products } from "@/data/products";
import { fa } from "@/lib/format";

export const metadata = { title: "داشبورد" };

const colors = { pending_payment: "#9aa6b8", processing: "#f5b335", shipped: "#2f3cf6", delivered: "#12a150", cancelled: "#ff5a36" };

export default function AdminDashboard() {
  const segments = Object.keys(orderStatusMeta).map((k) => ({
    label: orderStatusMeta[k].label,
    value: adminOrders.filter((o) => o.status === k).length,
    color: colors[k],
  }));
  const low = products.filter((p) => p.stock <= 8).sort((a, b) => a.stock - b.stock).slice(0, 5);
  const top = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 5);
  const todo = [
    ["سفارش در انتظار پردازش", adminOrders.filter((o) => o.status === "processing").length, "/admin/orders"],
    ["نظر منتظر تایید", adminReviews.filter((r) => r.status === "pending").length, "/admin/reviews"],
    ["تیکت بدون پاسخ", adminTickets.filter((t) => t.status === "open").length, "/admin/tickets"],
    ["پیام جدید تماس", adminMessages.filter((m) => m.status === "new").length, "/admin/messages"],
  ];

  return (
    <>
      <PageHead title="داشبورد" sub="خلاصه عملکرد فروشگاه در ۳۰ روز گذشته" />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Stat label="درآمد این ماه" value={`${fa(428500000)}`} delta={12} icon={<DollarSign className="size-[18px]" strokeWidth={1.8} />} />
        <Stat label="سفارش‌های امروز" value={fa(18)} delta={5} icon={<ShoppingBag className="size-[18px]" strokeWidth={1.8} />} tone="green" />
        <Stat label="کاربران جدید" value={fa(64)} delta={-3} icon={<UserPlus className="size-[18px]" strokeWidth={1.8} />} tone="amber" />
        <Stat label="تیکت‌های باز" value={fa(adminTickets.filter((t) => t.status === "open").length)} icon={<Headset className="size-[18px]" strokeWidth={1.8} />} tone="red" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <SalesPanel />
        <Card title="وضعیت سفارش‌ها">
          <Donut segments={segments} />
          <ul className="mt-6 space-y-2 border-t border-line pt-5">
            {todo.map(([t, n, href]) => (
              <li key={t}>
                <Link href={href} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-fog">
                  <span className="text-ink-2">{t}</span>
                  <b className={n ? "text-coral" : "text-mute"}>{fa(n)}</b>
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <Card
          title="آخرین سفارش‌ها"
          pad={false}
          action={
            <Link href="/admin/orders" className="text-sm font-bold text-signal">
              همه سفارش‌ها
            </Link>
          }
        >
          <ul className="divide-y divide-line">
            {adminOrders.slice(0, 6).map((o) => (
              <li key={o.id}>
                <Link href={`/admin/orders/${o.id}`} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-3.5 hover:bg-fog/50">
                  <b dir="ltr" className="w-24 text-[13.5px]">{o.number}</b>
                  <span className="min-w-[120px] flex-1 text-sm">{o.customer}</span>
                  <Pill tone={orderStatusMeta[o.status].tone}>{orderStatusMeta[o.status].label}</Pill>
                  <span className="w-32 text-end text-sm font-extrabold">{fa(o.total)} <small className="font-normal text-mute">تومان</small></span>
                </Link>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-6">
          <Card title="کمبود موجودی" action={<AlertTriangle className="size-[18px] text-amber-500" />} pad={false}>
            <ul className="divide-y divide-line">
              {low.map((p) => (
                <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                  <Img src={p.images[0]} alt="" className="size-10 rounded-lg bg-fog object-cover" />
                  <Link href={`/admin/products/${p.id}`} className="line-clamp-1 flex-1 text-[13.5px] hover:text-signal">{p.name}</Link>
                  <Pill tone={p.stock <= 4 ? "red" : "amber"}>{fa(p.stock)} عدد</Pill>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="پرفروش‌ترین‌ها" pad={false}>
            <ol className="divide-y divide-line">
              {top.map((p, i) => (
                <li key={p.id} className="flex items-center gap-3 px-5 py-3">
                  <span className="w-5 text-center text-sm font-extrabold text-mute">{fa(i + 1)}</span>
                  <Img src={p.images[0]} alt="" className="size-10 rounded-lg bg-fog object-cover" />
                  <span className="line-clamp-1 flex-1 text-[13.5px]">{p.name}</span>
                  <span className="text-xs text-mute">{fa(p.reviews)} نظر</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
