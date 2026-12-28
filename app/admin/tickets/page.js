import TicketsInbox from "@/components/admin/TicketsInbox";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "تیکت‌ها" };

export default function AdminTicketsPage() {
  return (
    <>
      <PageHead title="تیکت‌های پشتیبانی" sub="پاسخ به سوال‌ها و مشکل‌های مشتریان" />
      <TicketsInbox />
    </>
  );
}
