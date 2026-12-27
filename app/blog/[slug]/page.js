import Link from "next/link";
import { notFound } from "next/navigation";
import Img from "@/components/Img";
import ProductCard from "@/components/ProductCard";
import { Breadcrumb, Container } from "@/components/ui";
import { getPost, posts } from "@/data/blog";
import { products } from "@/data/products";
import { fa } from "@/lib/format";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getPost(slug);
  return { title: p ? p.title : "مجله" };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <Container className="py-10">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: "مجله", href: "/blog" },
          { label: post.category },
        ]}
      />
      <article className="mx-auto max-w-190">
        <span className="text-sm font-semibold text-signal">
          {post.category}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold leading-[1.7] sm:text-[40px]">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-mute">
          {post.date} · {fa(post.read)} دقیقه مطالعه
        </p>
      </article>
      <div className="mx-auto mt-8 aspect-16/8 max-w-270 overflow-hidden rounded-4xl bg-fog">
        <Img src={post.image} alt="" className="size-full object-cover" />
      </div>
      <div className="mx-auto mt-10 max-w-190 space-y-6 text-[17px] leading-[2.1] text-ink-2">
        <p className="text-xl font-semibold leading-loose text-ink">
          {post.excerpt}
        </p>
        {post.body.map((t, i) => (
          <p key={i}>{t}</p>
        ))}
      </div>

      <section className="mt-20 border-t border-line pt-14">
        <h2 className="mb-7 text-2xl font-extrabold">
          محصولات پیشنهادی این مطلب
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-4">
          {products
            .slice(post.slug.length % 8, (post.slug.length % 8) + 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="mb-7 text-2xl font-extrabold">مطالب بیشتر</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {more.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
              <div className="aspect-4/3 overflow-hidden rounded-3xl bg-fog">
                <Img
                  src={p.image}
                  alt=""
                  className="size-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 text-[17px] font-extrabold leading-8 group-hover:text-signal">
                {p.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
