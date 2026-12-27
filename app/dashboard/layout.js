import DashNav from "@/components/DashNav";
import { Container } from "@/components/ui";

export const metadata = { title: "حساب من" };

export default function DashboardLayout({ children }) {
  return (
    <Container className="grid gap-8 py-8 pb-24 lg:grid-cols-[250px_1fr] lg:gap-12 lg:py-12">
      <DashNav />
      <div className="min-w-0">{children}</div>
    </Container>
  );
}
