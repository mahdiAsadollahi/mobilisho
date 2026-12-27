import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight } from "lucide-react";
import Img from "@/components/Img";
import { addresses, orders, orderStatus } from "@/data/misc";
import { fa } from "@/lib/format";

const flow = ["ثبت سفارش", "آماده‌سازی", "ارسال شد", "تحویل شد"];
const at = { processing: 1, shipped: 2, delivered: 3, cancelled: -1 };

export default async function OrderDetail({ params }) {
  const { id } = await params;
  const o = orders.find((x) => x.id === id);
  if (!o) notFound();
  const sub = o.items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const a = addresses.find((x) => x.id === o.addressId);
  const stage = at[o.status];

  return (
    <div>
      <Link
        href="/dashboard/orders"
        className="mb-5 inline-flex items-center gap-1 text-sm text-mute hover:text-ink"
      >
        <ChevronRight className="size-4" /> همه سفارش‌ها
      </Link>
      <div className="flex flex-wrap items-center gap-4">
        <h1 dir="ltr" className="text-2xl font-extrabold sm:text-3xl">
          {o.id}
        </h1>
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            orderStatus[o.status].tone
          }`}
        >
          {orderStatus[o.status].label}
        </span>
        <span className="text-sm text-mute">ثبت‌شده در {o.date}</span>
      </div>

      {stage >= 0 ? (
        <ol className="mt-8 grid grid-cols-4 gap-2">
          {flow.map((t, i) => (
            <li key={t} className="text-center">
              <div className="relative flex items-center justify-center">
                <span
                  className={`absolute inset-x-0 top-1/2 h-px ${
                    i <= stage ? "bg-ok" : "bg-line"
                  }`}
                />
                <span
                  className={`relative z-10 grid size-8 place-items-center rounded-full border-2 ${
                    i <= stage
                      ? "border-ok bg-ok text-white"
                      : "border-line bg-white"
                  }`}
                >
                  {i <= stage ? (
                    <Check className="size-4" strokeWidth={3} />
                  ) : null}
                </span>
              </div>
              <div
                className={`mt-2 text-xs sm:text-sm ${
                  i <= stage ? "font-bold" : "text-mute"
                }`}
              >
                {t}
              </div>
            </li>
          ))}
        </ol>
      ) : null}

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-line border-y border-line">
          {o.items.map((i) => (
            <li key={i.product.id} className="flex items-center gap-4 py-5">
              <Img
                src={i.product.images[0]}
                alt=""
                className="size-20 rounded-2xl bg-fog object-cover"
              />
              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${i.product.slug}`}
                  className="line-clamp-2 font-bold leading-7 hover:text-signal"
                >
                  {i.product.name}
                </Link>
                <span className="text-sm text-mute">
                  {fa(i.qty)} عدد × {fa(i.product.price)}
                </span>
              </div>
              <b>{fa(i.product.price * i.qty)}</b>
            </li>
          ))}
        </ul>
        <div className="space-y-6 text-[15px]">
          <dl className="space-y-3 rounded-3xl border border-line p-5">
            <div className="flex justify-between">
              <dt className="text-ink-2">جمع کالاها</dt>
              <dd>{fa(sub)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">ارسال</dt>
              <dd>{o.shipping ? fa(o.shipping) : "رایگان"}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-extrabold">
              <dt>مبلغ کل</dt>
              <dd>{fa(sub + o.shipping)} تومان</dd>
            </div>
            <div className="flex justify-between text-sm text-mute">
              <dt>روش پرداخت</dt>
              <dd>{o.payment}</dd>
            </div>
          </dl>
          <div className="rounded-3xl border border-line p-5">
            <h2 className="mb-2 font-bold">آدرس تحویل</h2>
            <p className="leading-8 text-ink-2">{a.address}</p>
            <p className="mt-1 text-sm text-mute">
              {a.fullName} · {a.phone}
            </p>
            {o.tracking ? (
              <p className="mt-4 rounded-xl bg-fog p-3 text-sm">
                کد رهگیری:{" "}
                <b dir="ltr" className="ms-1">
                  {o.tracking}
                </b>
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
