import Link from "next/link";
import { Check } from "lucide-react";
import { Container, btnGhost, btnPrimary } from "@/components/ui";

export const metadata = { title: "سفارش ثبت شد" };

export default async function SuccessPage({ searchParams }) {
  const sp = await searchParams;
  const order = typeof sp?.order === "string" ? sp.order : "MB-240999";
  const steps = [
    ["سفارش ثبت شد", "همین الان", true],
    ["تایید و آماده‌سازی", "تا ۲ ساعت", false],
    ["تحویل به پیک یا پست", "امروز یا فردا", false],
    ["تحویل به شما", "۱ تا ۴ روز کاری", false],
  ];
  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-xl text-center">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-emerald-50 text-ok">
          <Check className="size-10" strokeWidth={2.2} />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold sm:text-4xl">
          سفارش شما ثبت شد
        </h1>
        <p className="mt-3 text-[15px] leading-8 text-ink-2">
          شماره سفارش{" "}
          <b dir="ltr" className="rounded-lg bg-fog px-2.5 py-1 text-ink">
            {order}
          </b>{" "}
          است. جزئیات به پیامک شما ارسال می‌شود.
        </p>
        <ol className="mt-12 text-start">
          {steps.map(([t, s, done], i) => (
            <li key={t} className="relative flex gap-4 pb-8 last:pb-0">
              {i < steps.length - 1 ? (
                <span className="absolute inset-s-3.25 top-7 h-[calc(100%-20px)] w-px bg-line" />
              ) : null}
              <span
                className={`relative z-10 mt-1 grid size-7 shrink-0 place-items-center rounded-full border-2 ${
                  done ? "border-ok bg-ok text-white" : "border-line bg-white"
                }`}
              >
                {done ? <Check className="size-3.5" strokeWidth={3} /> : null}
              </span>
              <div>
                <div className={`font-bold ${done ? "" : "text-ink-2"}`}>
                  {t}
                </div>
                <div className="text-sm text-mute">{s}</div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Link href="/dashboard/orders" className={btnPrimary}>
            پیگیری سفارش
          </Link>
          <Link href="/shop" className={btnGhost}>
            ادامه خرید
          </Link>
        </div>
      </div>
    </Container>
  );
}
