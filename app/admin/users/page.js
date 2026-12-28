import UsersTable from "@/components/admin/UsersTable";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "کاربران" };

export default function AdminUsersPage() {
  return (
    <>
      <PageHead title="کاربران" sub="مدیریت حساب‌ها، نقش‌ها و مسدودسازی" />
      <UsersTable />
    </>
  );
}
