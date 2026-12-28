import ArticlesTable, { NewArticleButton } from "@/components/admin/ArticlesTable";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "مقاله‌های مجله" };

export default function AdminArticlesPage() {
  return (
    <>
      <PageHead title="مقاله‌های مجله" sub="نوشتن و مدیریت مطالب آموزشی و راهنمای خرید">
        <NewArticleButton />
      </PageHead>
      <ArticlesTable />
    </>
  );
}
