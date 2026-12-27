import { notFound } from "next/navigation";
import ProductView from "@/components/ProductView";
import ProductCard from "@/components/ProductCard";
import { Breadcrumb, Container, SectionHead } from "@/components/ui";
import { categoryName, getProduct, products, related } from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return { title: p ? p.name : "محصول" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <Container className="pb-28 pt-8 lg:pb-0">
      <Breadcrumb
        items={[
          { label: "خانه", href: "/" },
          { label: categoryName(product.category), href: `/category/${product.category}` },
          { label: product.name },
        ]}
      />
      <ProductView product={product} />
      <section className="mt-6 border-t border-line pt-16 sm:mt-10">
        <SectionHead title="کالاهای مرتبط" href={`/category/${product.category}`} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 lg:grid-cols-4">
          {related(product, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </Container>
  );
}
