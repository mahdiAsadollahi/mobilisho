import Link from "next/link";
import Img from "@/components/Img";
import { Container, PageTitle } from "@/components/ui";
import { posts } from "@/data/blog";
import { fa } from "@/lib/format";

export const metadata = { title: "مجله" };

export default function BlogPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageTitle
        title="مجله موبایلی شو"
        sub="راهنمای خرید، مقایسه و آموزش‌های کوتاه درباره لوازم جانبی گوشی."
      />
      <Container className="py-12">
        <Link
          href={`/blog/${lead.slug}`}
          className="group grid overflow-hidden rounded-4xl bg-fog lg:grid-cols-2"
        >
          <Img
            src={lead.image}
            alt=""
            className="aspect-16/10 size-full object-cover transition duration-700 group-hover:scale-[1.03] lg:aspect-auto"
          />
          <div className="flex flex-col justify-center p-7 sm:p-12">
            <span className="text-sm text-mute">
              {lead.category} · {lead.date}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold leading-[1.7] group-hover:text-signal sm:text-[30px]">
              {lead.title}
            </h2>
            <p className="mt-4 text-[15px] leading-8 text-ink-2">
              {lead.excerpt}
            </p>
            <span className="mt-6 text-sm font-bold text-signal">
              {fa(lead.read)} دقیقه مطالعه
            </span>
          </div>
        </Link>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="aspect-4/3 overflow-hidden rounded-3xl bg-fog">
                <Img
                  src={p.image}
                  alt=""
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <span className="mt-4 block text-[13px] text-mute">
                {p.category} · {p.date}
              </span>
              <h2 className="mt-1.5 text-lg font-extrabold leading-8 group-hover:text-signal">
                {p.title}
              </h2>
              <p className="mt-2 line-clamp-2 text-[14.5px] leading-7 text-ink-2">
                {p.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
