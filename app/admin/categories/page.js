import CategoriesBoard from "@/components/admin/CategoriesBoard";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "دسته‌بندی و برند" };

export default function AdminCategoriesPage() {
  return (
    <>
      <PageHead title="دسته‌بندی و برند" sub="ساختار دسته‌ها، زیردسته‌ها و برندهای فروشگاه" />
      <CategoriesBoard />
    </>
  );
}
