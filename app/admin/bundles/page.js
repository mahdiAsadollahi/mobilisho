import BundlesBoard from "@/components/admin/BundlesBoard";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "پک‌های آماده" };

export default function AdminBundlesPage() {
  return (
    <>
      <PageHead title="پک‌های آماده" sub="چند کالا که با هم و با تخفیف فروخته می‌شوند" />
      <BundlesBoard />
    </>
  );
}
