import Link from "next/link";
import Img from "@/components/Img";
import { orders, orderStatus } from "@/data/misc";
import { fa } from "@/lib/format";

export const metadata = { title: "سفارش‌های من" };

const total = (o) =>
  o.items.reduce((s, i) => s + i.product.price * i.qty, 0) +
  o.shipping -
  o.discount;

export default function OrdersPage() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold sm:text-3xl">سفارش‌های من</h1>
      <ul className="mt-8 space-y-5">
        {orders.map((o) => (
          <li key={o.id} className="rounded-3xl border border-line">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-line px-5 py-4 text-sm">
              <b dir="ltr">{o.id}</b>
              <span className="text-mute">{o.date}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  orderStatus[o.status].tone
                }`}
              >
                {orderStatus[o.status].label}
              </span>
              <span className="ms-auto font-extrabold">
                {fa(total(o))} تومان
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 px-5 py-5">
              <div className="no-scrollbar flex flex-1 gap-3 overflow-x-auto">
                {o.items.map((i) => (
                  <Img
                    key={i.product.id}
                    src={i.product.images[0]}
                    alt={i.product.name}
                    className="size-16 shrink-0 rounded-2xl bg-fog object-cover"
                  />
                ))}
              </div>
              <Link
                href={`/dashboard/orders/${o.id}`}
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold hover:border-ink"
              >
                جزئیات سفارش
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
