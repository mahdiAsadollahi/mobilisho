import { notFound } from "next/navigation";
import OrderDetail from "@/components/admin/OrderDetail";
import { adminOrders } from "@/data/admin";

export const metadata = { title: "جزئیات سفارش" };

export function generateStaticParams() {
  return adminOrders.map((o) => ({ id: String(o.id) }));
}

export default async function AdminOrderPage({ params }) {
  const { id } = await params;
  const order = adminOrders.find((o) => String(o.id) === id);
  if (!order) notFound();
  return <OrderDetail order={order} />;
}
