import { Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Container, PageTitle } from "@/components/ui";

export const metadata = { title: "تماس با ما" };

const info = [
  [Phone, "تلفن پشتیبانی", "۰۲۱ - ۱۲۳۴ ۵۶۷۸", true],
  [Mail, "ایمیل", "info@mobilisho.ir", true],
  [MapPin, "آدرس فروشگاه", "تهران، خیابان ولیعصر، پلاک ۱۲۳۴", false],
  [Clock, "ساعت پاسخگویی", "شنبه تا پنجشنبه، ۹ تا ۲۱", false],
];

export default function ContactPage() {
  return (
    <>
      <PageTitle
        title="تماس با ما"
        sub="سوال قبل از خرید دارید یا سفارش‌تان مشکل دارد؟ از هر راهی که راحت‌ترید پیام بدهید."
      />
      <Container className="grid gap-12 py-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {info.map(([Icon, t, v, ltr]) => (
              <li key={t} className="flex items-center gap-4 py-5">
                <span className="grid size-11 place-items-center rounded-full bg-signal-soft text-signal-dark">
                  <Icon className="size-5" strokeWidth={1.7} />
                </span>
                <div>
                  <div className="text-sm text-mute">{t}</div>
                  <div dir={ltr ? "ltr" : undefined} className="font-bold">
                    {v}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="relative mt-8 aspect-16/10 overflow-hidden rounded-[28px] bg-fog">
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <svg
              viewBox="0 0 400 250"
              className="absolute inset-0 size-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M-10 190 C80 170 120 120 200 125 S330 60 420 70"
                stroke="var(--color-line)"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M150 -10 C160 70 190 130 180 260"
                stroke="var(--color-line)"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <circle
                cx="196"
                cy="124"
                r="34"
                fill="var(--color-signal)"
                opacity=".1"
              />
              <circle cx="196" cy="124" r="14" fill="var(--color-signal)" />
              <circle cx="196" cy="124" r="5" fill="#fff" />
            </svg>
            <span className="absolute bottom-4 inset-s-4 rounded-full bg-white px-4 py-2 text-sm font-bold shadow">
              موبایلی شو
            </span>
          </div>
        </div>
        <ContactForm />
      </Container>
    </>
  );
}
