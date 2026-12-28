import SettingsForm from "@/components/admin/SettingsForm";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "تنظیمات" };

export default function AdminSettingsPage() {
  return (
    <>
      <PageHead title="تنظیمات" sub="اطلاعات فروشگاه، روش‌های ارسال و پرداخت" />
      <SettingsForm />
    </>
  );
}
