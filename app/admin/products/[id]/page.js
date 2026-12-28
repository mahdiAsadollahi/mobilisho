import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { products } from "@/data/products";

export const metadata = { title: "ویرایش محصول" };

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function EditProductPage({ params }) {
  const { id } = await params;
  const product = products.find((p) => String(p.id) === id);
  if (!product) notFound();
  return <ProductForm product={product} />;
}
