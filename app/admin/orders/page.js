import OrdersTable from "@/components/admin/OrdersTable";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "سفارش‌ها" };

export default function AdminOrdersPage() {
  return (
    <>
      <PageHead title="سفارش‌ها" sub="مدیریت و پیگیری همه سفارش‌های فروشگاه" />
      <OrdersTable />
    </>
  );
}
