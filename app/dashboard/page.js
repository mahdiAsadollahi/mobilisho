import Link from "next/link";
import { ChevronLeft, Heart, Headset, MapPin, Package } from "lucide-react";
import Img from "@/components/Img";
import { orders, orderStatus, user, tickets, addresses } from "@/data/misc";
import { fa } from "@/lib/format";

const total = (o) =>
  o.items.reduce((s, i) => s + i.product.price * i.qty, 0) +
  o.shipping -
  o.discount;

export default function DashboardHome() {
  const recent = orders.slice(0, 3);
  const stats = [
    [Package, "سفارش‌ها", fa(orders.length), "/dashboard/orders"],
    [Heart, "علاقه‌مندی‌ها", fa(4), "/dashboard/wishlist"],
    [MapPin, "آدرس‌ها", fa(addresses.length), "/dashboard/addresses"],
    [
      Headset,
      "تیکت باز",
      fa(tickets.filter((t) => t.status === "open").length),
      "/dashboard/support",
    ],
  ];
  return (
    <div>
      <h1 className="text-2xl font-extrabold sm:text-3xl">
        سلام {user.name.split(" ")[0]} 👋
      </h1>
      <p className="mt-1.5 text-mute">
        آخرین وضعیت سفارش‌ها و حساب شما این‌جاست.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
        {stats.map(([Icon, l, v, href]) => (
          <Link
            key={l}
            href={href}
            className="group flex flex-col gap-3 bg-white p-5 transition hover:bg-fog"
          >
            <Icon className="size-6 text-signal" strokeWidth={1.6} />
            <div className="text-3xl font-extrabold">{v}</div>
            <div className="text-sm text-mute">{l}</div>
          </Link>
        ))}
      </div>

      <div className="mt-12 flex items-center justify-between">
        <h2 className="text-xl font-extrabold">آخرین سفارش‌ها</h2>
        <Link
          href="/dashboard/orders"
          className="flex items-center gap-1 text-sm font-semibold text-signal"
        >
          همه سفارش‌ها <ChevronLeft className="size-4" />
        </Link>
      </div>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {recent.map((o) => (
          <li key={o.id}>
            <Link
              href={`/dashboard/orders/${o.id}`}
              className="flex flex-wrap items-center gap-x-5 gap-y-3 py-5 hover:bg-fog/60 sm:px-3"
            >
              <div className="flex -space-x-3 -space-x-reverse">
                {o.items.slice(0, 3).map((i) => (
                  <Img
                    key={i.product.id}
                    src={i.product.images[0]}
                    alt=""
                    className="size-14 rounded-full border-2 border-white bg-fog object-cover"
                  />
                ))}
              </div>
              <div className="min-w-30 flex-1">
                <b dir="ltr" className="block text-start">
                  {o.id}
                </b>
                <span className="text-sm text-mute">{o.date}</span>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  orderStatus[o.status].tone
                }`}
              >
                {orderStatus[o.status].label}
              </span>
              <span className="w-32 text-end font-extrabold">
                {fa(total(o))}{" "}
                <small className="text-xs font-normal text-mute">تومان</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
