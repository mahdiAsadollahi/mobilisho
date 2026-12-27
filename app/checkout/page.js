import CheckoutView from "@/components/CheckoutView";
import { Breadcrumb, Container } from "@/components/ui";

export const metadata = { title: "ثبت سفارش" };

export default function CheckoutPage() {
  return (
    <Container className="py-10">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "سبد خرید", href: "/cart" }, { label: "ثبت سفارش" }]} />
      <CheckoutView />
    </Container>
  );
}
