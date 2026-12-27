import CartView from "@/components/CartView";
import { Breadcrumb, Container } from "@/components/ui";

export const metadata = { title: "سبد خرید" };

export default function CartPage() {
  return (
    <Container className="py-10">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "سبد خرید" }]} />
      <CartView />
    </Container>
  );
}
