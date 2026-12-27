import WishlistView from "@/components/WishlistView";
import { Breadcrumb, Container } from "@/components/ui";

export const metadata = { title: "علاقه‌مندی‌ها" };

export default function WishlistPage() {
  return (
    <Container className="py-10">
      <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "علاقه‌مندی‌ها" }]} />
      <h1 className="mb-8 text-3xl font-extrabold">علاقه‌مندی‌ها</h1>
      <WishlistView />
    </Container>
  );
}
