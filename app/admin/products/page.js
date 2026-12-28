import ProductsTable, { NewProductButton } from "@/components/admin/ProductsTable";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "محصولات" };

export default function AdminProductsPage() {
  return (
    <>
      <PageHead title="محصولات" sub="افزودن، ویرایش و مدیریت موجودی کالاها">
        <NewProductButton />
      </PageHead>
      <ProductsTable />
    </>
  );
}
