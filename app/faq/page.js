import Accordion from "@/components/Accordion";
import { Container, PageTitle } from "@/components/ui";
import { faqs } from "@/data/misc";

export const metadata = { title: "سوالات متداول" };

export default function FaqPage() {
  return (
    <>
      <PageTitle
        title="سوالات متداول"
        sub="پاسخ پرتکرارترین سوال‌ها درباره سفارش، ارسال و گارانتی."
      />
      <Container className="grid gap-14 py-14 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block" aria-label="گروه‌ها">
          <ul className="sticky top-37.5 space-y-2 text-[15px]">
            {faqs.map((g) => (
              <li key={g.group}>
                <a
                  href={`#${g.group}`}
                  className="text-ink-2 hover:text-signal"
                >
                  {g.group}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="max-w-190 space-y-14">
          {faqs.map((g) => (
            <section key={g.group} id={g.group} className="scroll-mt-40">
              <h2 className="mb-5 text-2xl font-extrabold">{g.group}</h2>
              <Accordion items={g.items} />
            </section>
          ))}
        </div>
      </Container>
    </>
  );
}
