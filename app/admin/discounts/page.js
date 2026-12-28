import DiscountsTable from "@/components/admin/DiscountsTable";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "کدهای تخفیف" };

export default function AdminDiscountsPage() {
  return (
    <>
      <PageHead title="کدهای تخفیف" sub="ساخت و مدیریت کدهای تخفیف درصدی و ثابت" />
      <DiscountsTable />
    </>
  );
}
