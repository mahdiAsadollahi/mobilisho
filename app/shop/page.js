import Listing from "@/components/Listing";
import { Breadcrumb, Container, PageTitle } from "@/components/ui";
import { products } from "@/data/products";

export const metadata = { title: "فروشگاه" };

export default async function ShopPage({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp?.q === "string" ? sp.q : "";
  return (
    <>
      <PageTitle title={q ? `نتایج جستجو برای «${q}»` : "همه محصولات"} sub="قاب، شارژر، پاوربانک، هندزفری، ساعت هوشمند و محافظ صفحه" />
      <Container className="py-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "فروشگاه" }]} />
        <Listing key={q} products={products} initialQ={q} />
      </Container>
    </>
  );
}
