import Link from "next/link";
import {
  BadgeCheck,
  Headset,
  PackageCheck,
  RotateCcw,
  Truck,
  ChevronLeft,
} from "lucide-react";
import Img from "@/components/Img";
import ProductCard from "@/components/ProductCard";
import Carousel from "@/components/Carousel";
import Countdown from "@/components/Countdown";
import BestSellers from "@/components/BestSellers";
import EditorPickCard from "@/components/EditorPickCard";
import { Container, SectionHead, btnPrimary, btnGhost } from "@/components/ui";
import { categories } from "@/data/categories";
import { deals, getProductById, newest, products } from "@/data/products";
import { posts } from "@/data/blog";
import { photo, img } from "@/data/images";
import { fa } from "@/lib/format";

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div
        className="grid-lines pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <Container className="relative grid items-center gap-10 py-12 lg:grid-cols-[1fr_1.15fr] lg:gap-12 lg:py-20">
        <div className="order-1">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[13px] font-medium text-ink-2">
            <span className="size-2 rounded-full bg-ok" />
            لوازم جانبی، تجربه‌ای متفاوت
          </p>
          <h1 className="text-[44px] font-extrabold leading-[1.15] sm:text-[64px]">
            گوشیت رو
            <br />
            کامل کن.
          </h1>
          <p className="mt-6 max-w-115 text-[17px] leading-9 text-ink-2">
            از شارژ سریع تا صدای بی‌سیم؛ بهترین لوازم جانبی موبایل را با تضمین
            اصالت در موبایلی‌شو پیدا کن.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/shop" className={btnPrimary}>
              مشاهده محصولات
            </Link>
            <Link href="/special-offers" className={btnGhost}>
              تخفیف‌های ویژه
            </Link>
          </div>
          <dl className="mt-12 flex max-w-md">
            {[
              [
                <bdi key="a" dir="ltr">
                  {fa(25)}+
                </bdi>,
                "محصول اصل",
              ],
              [fa(4.8), "امتیاز مشتریان"],
              [fa(7), "روز بازگشت کالا"],
            ].map(([v, l], i) => (
              <div
                key={l}
                className={`pe-7 ${i ? "border-s border-line ps-7" : ""}`}
              >
                <dt className="text-2xl font-extrabold">{v}</dt>
                <dd className="text-xs text-mute">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative order-2 w-full">
          <div className="relative aspect-4/3 w-full overflow-hidden rounded-4xl  sm:aspect-16/12 lg:aspect-16/13">
            <Img
              src="/img/hero.png"
              alt="محصولات موبایلی شو"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Trust() {
  const items = [
    [BadgeCheck, "اصالت تضمین‌شده", "کد اصالت و گارانتی معتبر"],
    [Truck, "ارسال همان روز", "پیک تهران تا ساعت ۱۴"],
    [RotateCcw, "۷ روز بازگشت", "بدون سوال، با بسته‌بندی سالم"],
    [Headset, "پشتیبانی واقعی", "پاسخ در کمتر از ۱۰ دقیقه"],
  ];
  return (
    <section className="border-b border-line">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {items.map(([Icon, t, s], i) => (
          <div
            key={t}
            className={`flex items-center gap-3.5 px-2 py-6 sm:px-5 ${
              i % 2 ? "border-s border-line" : ""
            } ${i > 0 ? "lg:border-s lg:border-line" : ""} ${
              i > 1 ? "border-t border-line lg:border-t-0" : ""
            }`}
          >
            <Icon className="size-7 shrink-0 text-signal" strokeWidth={1.5} />
            <div>
              <div className="text-[15px] font-bold">{t}</div>
              <div className="text-xs text-mute">{s}</div>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function Categories() {
  const [big, ...rest] = categories;
  const tile = (c, cls = "") => (
    <Link
      key={c.slug}
      href={`/category/${c.slug}`}
      className={`group relative overflow-hidden rounded-[28px] bg-fog ${cls}`}
    >
      <Img
        src={c.image}
        alt=""
        className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-night/75 via-night/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-lg font-extrabold sm:text-xl">{c.name}</h3>
        <p className="mt-0.5 line-clamp-1 text-xs text-white/70">{c.blurb}</p>
      </div>
    </Link>
  );
  return (
    <section className="pt-16 sm:pt-24">
      <Container>
        <SectionHead title="دسته‌بندی‌ها" sub="هر چیزی که گوشی شما لازم دارد" />
        <div className="grid auto-rows-47.5 grid-cols-2 gap-3 sm:auto-rows-57.5 sm:gap-4 lg:grid-cols-4">
          {tile(big, "col-span-2 row-span-2")}
          {rest.slice(0, 4).map((c) => tile(c))}
          {tile(rest[4])}
          <Link
            href="/shop"
            className="group col-span-1 flex flex-col justify-between rounded-[28px] bg-signal p-5 text-white transition hover:bg-signal-dark lg:col-span-3"
          >
            <span className="text-sm text-white/70">
              {fa(products.length)} محصول
            </span>
            <span className="flex items-center justify-between text-xl font-extrabold sm:text-2xl">
              همه محصولات فروشگاه
              <ChevronLeft className="size-6 transition group-hover:-translate-x-1" />
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}

function Deals() {
  const list = deals().slice(0, 8);
  return (
    <section className="relative mt-20 overflow-hidden bg-night py-16 text-white sm:mt-28 sm:py-20">
      <div
        className="grid-lines-dark pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-3xl font-extrabold sm:text-[40px]">
              تخفیف‌های امروز
            </h2>
            <p className="mt-2 text-white/60">
              با پایان زمان، قیمت‌ها به حالت عادی برمی‌گردد.
            </p>
          </div>
          <Countdown />
        </div>
        <Carousel dark itemClass="w-[200px] sm:w-[250px]">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} dark />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}

const editorPicks = [
  {
    id: 1,
    reason:
      "قاب مگ‌سیف با آهنربای قوی؛ بهترین انتخاب برای شارژ بی‌سیم و پایه‌های مغناطیسی.",
  },
  {
    id: 23,
    reason:
      "گلس سرامیکی با چسب کامل؛ لبه‌ها رو کامل می‌پوشونه و اثر انگشت نمی‌گیره.",
  },
  {
    id: 5,
    reason:
      "شارژر ۶۵ وات با پورت‌های USB-C و USB-A؛ هم گوشی هم لپ‌تاپ رو سریع شارژ می‌کنه.",
  },
];

function EditorPicks() {
  return (
    <section className="pt-20 sm:pt-28">
      <Container>
        <SectionHead
          title="انتخاب سردبیر"
          sub="چند محصول دست‌چین که به‌نظر ما ارزش خرید دارن"
        />
        <div className="grid gap-5 md:grid-cols-3">
          {editorPicks.map(({ id, reason }) => (
            <EditorPickCard
              key={id}
              product={getProductById(id)}
              reason={reason}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function Why() {
  const rows = [
    [
      BadgeCheck,
      "همه چیز اصل است",
      "کالاها را فقط از نمایندگی و واردکننده رسمی می‌خریم و کد اصالت هر کالا قابل استعلام است.",
    ],
    [
      PackageCheck,
      "بسته‌بندی دست‌نخورده",
      "هر سفارش قبل از ارسال دوباره تست و با بسته‌بندی ضربه‌گیر آماده می‌شود.",
    ],
    [
      RotateCcw,
      "مرجوعی بدون دردسر",
      "تا ۷ روز فرصت دارید. پیک از درب منزل کالا را تحویل می‌گیرد.",
    ],
  ];
  return (
    <section className="pt-20 sm:pt-28">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-5/4 overflow-hidden rounded-4xl bg-fog">
          <Img
            src={img(photo.phone.hand, 1200)}
            alt="گوشی در دست"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-extrabold leading-snug sm:text-[38px]">
            چرا از موبایلی شو
            <br />
            خرید می‌کنید؟
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {rows.map(([Icon, t, s]) => (
              <li key={t} className="flex gap-4 py-6">
                <Icon
                  className="mt-1 size-6 shrink-0 text-signal"
                  strokeWidth={1.6}
                />
                <div>
                  <h3 className="text-[17px] font-bold">{t}</h3>
                  <p className="mt-1.5 text-[15px] leading-8 text-ink-2">{s}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function Brands() {
  return (
    <section className="pt-20 sm:pt-28">
      <Container>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 border-y border-line py-8 text-ink/35">
          {["Anker", "Baseus", "Xiaomi", "Joyroom", "Hoco", "Apple"].map(
            (b) => (
              <span
                key={b}
                dir="ltr"
                className="text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                {b}
              </span>
            )
          )}
        </div>
      </Container>
    </section>
  );
}

function Journal() {
  const [lead, ...rest] = posts;
  return (
    <section className="pt-20 sm:pt-28">
      <Container>
        <SectionHead
          title="از مجله موبایلی شو"
          sub="راهنمای خرید و آموزش‌های کوتاه"
          href="/blog"
          linkLabel="همه مطالب"
        />
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Link
            href={`/blog/${lead.slug}`}
            className="group relative block min-h-90 overflow-hidden rounded-[28px] bg-fog"
          >
            <Img
              src={lead.image}
              alt=""
              className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <span className="text-xs text-white/70">
                {lead.category} · {lead.date}
              </span>
              <h3 className="mt-2 text-xl font-extrabold leading-9 sm:text-2xl">
                {lead.title}
              </h3>
            </div>
          </Link>
          <ul className="divide-y divide-line">
            {rest.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex gap-4 py-5 first:pt-0"
                >
                  <Img
                    src={p.image}
                    alt=""
                    className="size-24 shrink-0 rounded-2xl bg-fog object-cover"
                  />
                  <div>
                    <span className="text-xs text-mute">
                      {p.category} · {fa(p.read)} دقیقه مطالعه
                    </span>
                    <h3 className="mt-1 line-clamp-2 text-[16px] font-bold leading-7 group-hover:text-signal">
                      {p.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <Categories />
      <section className="pt-20 sm:pt-28">
        <Container>
          <SectionHead
            title="پرفروش‌ترین‌ها"
            sub="انتخاب مشتریان در ۳۰ روز گذشته"
            href="/shop"
          />
          <BestSellers />
        </Container>
      </section>
      <Deals />
      <EditorPicks />
      <Why />
      <section className="pt-20 sm:pt-28">
        <Container>
          <SectionHead title="تازه‌ترین‌ها" href="/shop" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
            {newest().map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </Container>
      </section>
      <Brands />
      <Journal />
    </>
  );
}
