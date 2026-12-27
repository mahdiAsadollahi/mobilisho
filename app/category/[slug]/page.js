import { notFound } from "next/navigation";
import Link from "next/link";
import Listing from "@/components/Listing";
import { Breadcrumb, Container } from "@/components/ui";
import Img from "@/components/Img";
import { categories, getCategory } from "@/data/categories";
import { byCategory } from "@/data/products";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  return { title: c ? c.name : "دسته‌بندی" };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();

  return (
    <>
      <section className="relative overflow-hidden border-b border-line bg-night text-white">
        <Img src={cat.image} alt="" className="absolute inset-0 size-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-l from-night via-night/80 to-night/30" />
        <Container className="relative py-14 sm:py-20">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{cat.name}</h1>
          <p className="mt-3 max-w-lg text-white/70">{cat.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {cat.children.map((c) => (
              <span key={c} className="rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/85">
                {c}
              </span>
            ))}
          </div>
        </Container>
      </section>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "فروشگاه", href: "/shop" }, { label: cat.name }]} />
        <Listing products={byCategory(slug)} lockCategory />
        <nav className="mt-16 border-t border-line pt-8" aria-label="سایر دسته‌بندی‌ها">
          <p className="mb-3 text-sm text-mute">سایر دسته‌بندی‌ها</p>
          <div className="flex flex-wrap gap-2">
            {categories
              .filter((c) => c.slug !== slug)
              .map((c) => (
                <Link key={c.slug} href={`/category/${c.slug}`} className="rounded-full bg-fog px-4 py-2 text-sm font-medium hover:bg-line">
                  {c.name}
                </Link>
              ))}
          </div>
        </nav>
      </Container>
    </>
  );
}
