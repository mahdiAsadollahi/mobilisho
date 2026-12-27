import Link from "next/link";
import Img from "@/components/Img";
import { Container, btnPrimary } from "@/components/ui";
import { testimonials } from "@/data/misc";
import { photo, img } from "@/data/images";

export const metadata = { title: "درباره ما" };

const principles = [
  [
    "فقط کالای اصل",
    "هر برند را مستقیم از نمایندگی رسمی تهیه می‌کنیم. اگر کالایی را نتوانیم تایید کنیم، نمی‌فروشیم.",
  ],
  [
    "قیمت شفاف",
    "قیمت روی سایت قیمت نهایی است؛ هزینه پنهان یا تغییر بعد از سفارش نداریم.",
  ],
  [
    "پشتیبانی که جواب می‌دهد",
    "تیم پشتیبانی ما خودش کالاها را استفاده کرده و می‌تواند راهنمای واقعی بدهد.",
  ],
];

const timeline = [
  ["۱۴۰۱", "شروع کار با یک غرفه کوچک در مرکز خرید موبایل"],
  ["۱۴۰۳", "راه‌اندازی انبار مرکزی و ارسال همان روز در تهران"],
  ["۱۴۰۴", "عرضه اولین برند اختصاصی قاب و کابل"],
  ["۱۴۰۵", "فروشگاه آنلاین موبایلی شو با بیش از ۱۰ هزار سفارش"],
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-line">
        <Container className="grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.4] sm:text-[52px]">
              ما فقط یک کار می‌کنیم: لوازم جانبی گوشی را درست بفروشیم.
            </h1>
            <p className="mt-6 max-w-lg text-[17px] leading-9 text-ink-2">
              موبایلی شو از یک غرفه کوچک شروع شد. امروز هم همان اصل را دنبال
              می‌کنیم: کالای سالم، قیمت روشن و پاسخ سریع.
            </p>
          </div>
          <div className="aspect-5/4 overflow-hidden rounded-4xl bg-fog">
            <Img
              src={img(photo.phone.group, 1200)}
              alt=""
              className="size-full object-cover"
            />
          </div>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <h2 className="mb-10 text-3xl font-extrabold">
          اصولی که پایش می‌ایستیم
        </h2>
        <ul className="divide-y divide-line border-y border-line">
          {principles.map(([t, s]) => (
            <li
              key={t}
              className="grid gap-3 py-8 md:grid-cols-[280px_1fr] md:gap-10"
            >
              <h3 className="text-xl font-extrabold">{t}</h3>
              <p className="max-w-xl text-[16px] leading-9 text-ink-2">{s}</p>
            </li>
          ))}
        </ul>
      </Container>

      <section className="bg-fog py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="text-3xl font-extrabold">مسیر ما</h2>
          <ol className="relative space-y-8 border-s border-line ps-8">
            {timeline.map(([y, t]) => (
              <li key={y} className="relative">
                <span className="absolute -inset-s-9.75 top-2 size-3 rounded-full border-2 border-signal bg-fog" />
                <b className="text-lg text-signal">{y}</b>
                <p className="mt-1 text-[16px] leading-8 text-ink-2">{t}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Container className="py-16 sm:py-24">
        <h2 className="mb-10 text-3xl font-extrabold">مشتریان چه می‌گویند</h2>
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between gap-6 bg-white p-7"
            >
              <blockquote className="text-[16px] leading-9 text-ink-2">
                «{t.text}»
              </blockquote>
              <figcaption>
                <b className="block">{t.name}</b>
                <span className="text-sm text-mute">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link href="/shop" className={btnPrimary}>
            شروع خرید
          </Link>
        </div>
      </Container>
    </>
  );
}
