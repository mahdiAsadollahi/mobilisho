"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import Img from "@/components/Img";
import { aBtn, aBtnIcon, Card, ConfirmModal, DataTable, Pill, SearchBox, Tabs, useAdminToast, useLocalList } from "./ui";
import { posts } from "@/data/blog";
import { fa } from "@/lib/format";

const statusMeta = { published: ["منتشر شده", "green"], draft: ["پیش‌نویس", "amber"], archived: ["بایگانی", "gray"] };

export default function ArticlesTable() {
  const toast = useAdminToast();
  const { list, remove } = useLocalList(posts.map((p, i) => ({ ...p, id: i + 1, status: i === 5 ? "draft" : "published", views: 1200 - i * 170 })));
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [del, setDel] = useState(null);

  const rows = useMemo(
    () => list.filter((p) => (tab === "all" || p.status === tab) && (!q || p.title.includes(q.trim()))),
    [list, tab, q]
  );

  const columns = [
    {
      key: "title",
      header: "مقاله",
      render: (p) => (
        <div className="flex items-center gap-3">
          <Img src={p.image} alt="" className="size-14 shrink-0 rounded-xl bg-fog object-cover" />
          <Link href={`/admin/articles/${p.id}`} className="line-clamp-2 max-w-[340px] font-semibold leading-7 hover:text-signal">{p.title}</Link>
        </div>
      ),
    },
    { key: "category", header: "دسته", render: (p) => <Pill>{p.category}</Pill> },
    { key: "date", header: "تاریخ", className: "text-ink-2" },
    { key: "views", header: "بازدید", render: (p) => fa(p.views) },
    { key: "status", header: "وضعیت", render: (p) => <Pill tone={statusMeta[p.status][1]}>{statusMeta[p.status][0]}</Pill> },
    {
      key: "actions",
      header: "",
      render: (p) => (
        <div className="flex justify-end gap-1">
          <Link href={`/admin/articles/${p.id}`} aria-label="ویرایش" className={aBtnIcon}><Pencil className="size-4" /></Link>
          <button type="button" aria-label="حذف" onClick={() => setDel(p)} className={`${aBtnIcon} hover:!bg-red-50 hover:!text-coral`}><Trash2 className="size-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Tabs
        tabs={[
          { id: "all", label: "همه", count: list.length },
          { id: "published", label: "منتشر شده", count: list.filter((p) => p.status === "published").length },
          { id: "draft", label: "پیش‌نویس", count: list.filter((p) => p.status === "draft").length },
        ]}
        value={tab}
        onChange={setTab}
      />
      <Card pad={false}>
        <div className="border-b border-line p-4"><SearchBox value={q} onChange={setQ} placeholder="جستجو در عنوان مقاله‌ها" className="max-w-[420px]" /></div>
        <DataTable columns={columns} rows={rows} />
      </Card>
      <ConfirmModal open={!!del} onClose={() => setDel(null)} onConfirm={() => { remove(del.id); toast("مقاله حذف شد"); }} text={`مقاله «${del?.title}» حذف شود؟`} />
    </>
  );
}

export function NewArticleButton() {
  return (
    <Link href="/admin/articles/new" className={aBtn}><Plus className="size-4" /> مقاله جدید</Link>
  );
}
