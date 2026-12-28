import MessagesBoard from "@/components/admin/MessagesBoard";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "پیام‌ها و خبرنامه" };

export default function AdminMessagesPage() {
  return (
    <>
      <PageHead title="پیام‌ها و خبرنامه" sub="پیام‌های فرم تماس و ایمیل‌های عضو خبرنامه" />
      <MessagesBoard />
    </>
  );
}
