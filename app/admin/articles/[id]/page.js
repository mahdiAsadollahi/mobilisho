import { notFound } from "next/navigation";
import ArticleForm from "@/components/admin/ArticleForm";
import { posts } from "@/data/blog";

export const metadata = { title: "ویرایش مقاله" };

export function generateStaticParams() {
  return posts.map((_, i) => ({ id: String(i + 1) }));
}

export default async function EditArticlePage({ params }) {
  const { id } = await params;
  const post = posts[Number(id) - 1];
  if (!post) notFound();
  return <ArticleForm article={{ ...post, status: Number(id) === 6 ? "draft" : "published" }} />;
}
