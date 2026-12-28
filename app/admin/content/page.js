import ContentBoard from "@/components/admin/ContentBoard";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "محتوای سایت" };

export default function AdminContentPage() {
  return (
    <>
      <PageHead title="محتوای سایت" sub="سوالات متداول، نظر مشتریان و صفحه‌های متنی ثابت" />
      <ContentBoard />
    </>
  );
}
