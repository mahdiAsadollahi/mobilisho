"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { Card, DataTable, Empty, Pagination, Pill, SearchBox, Tabs, aInput } from "./ui";
import { adminOrders, orderStatusMeta, paymentMethodLabel, paymentStatusMeta } from "@/data/admin";
import { fa } from "@/lib/format";

const PER = 8;

export default function OrdersTable() {
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  const [method, setMethod] = useState("all");
  const [page, setPage] = useState(1);

  const tabs = [
    { id: "all", label: "همه", count: adminOrders.length },
    ...Object.keys(orderStatusMeta).map((k) => ({
      id: k,
      label: orderStatusMeta[k].label,
      count: adminOrders.filter((o) => o.status === k).length,
    })),
  ];

  const rows = useMemo(
    () =>
      adminOrders.filter(
        (o) =>
          (tab === "all" || o.status === tab) &&
          (method === "all" || o.paymentMethod === method) &&
          (!q || (o.number + o.customer + o.phone).toLowerCase().includes(q.trim().toLowerCase()))
      ),
    [tab, q, method]
  );
  const pages = Math.ceil(rows.length / PER);
  const view = rows.slice((page - 1) * PER, page * PER);

  const columns = [
    { key: "number", header: "شماره سفارش", render: (o) => <b dir="ltr">{o.number}</b> },
    {
      key: "customer",
      header: "مشتری",
      render: (o) => (
        <div>
          <div className="font-semibold">{o.customer}</div>
          <div dir="ltr" className="text-start text-xs text-mute">{o.phone}</div>
        </div>
      ),
    },
    { key: "date", header: "تاریخ", className: "text-ink-2" },
    { key: "items", header: "اقلام", render: (o) => <span className="text-ink-2">{fa(o.items.reduce((s, i) => s + i.qty, 0))} عدد</span> },
    { key: "pm", header: "پرداخت", render: (o) => (
      <div className="space-y-1">
        <Pill tone={paymentStatusMeta[o.paymentStatus].tone}>{paymentStatusMeta[o.paymentStatus].label}</Pill>
        <div className="text-xs text-mute">{paymentMethodLabel[o.paymentMethod]}</div>
      </div>
    ) },
    { key: "status", header: "وضعیت", render: (o) => <Pill tone={orderStatusMeta[o.status].tone}>{orderStatusMeta[o.status].label}</Pill> },
    { key: "total", header: "مبلغ", render: (o) => <b>{fa(o.total)}</b> },
    { key: "go", header: "", render: (o) => (
      <Link href={`/admin/orders/${o.id}`} aria-label={`جزئیات ${o.number}`} className="grid size-8 place-items-center rounded-lg hover:bg-fog">
        <ChevronLeft className="size-4" />
      </Link>
    ) },
  ];

  return (
    <>
      <Tabs tabs={tabs} value={tab} onChange={(v) => { setTab(v); setPage(1); }} />
      <Card pad={false}>
        <div className="flex flex-wrap gap-3 border-b border-line p-4">
          <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="شماره سفارش، نام یا موبایل" className="min-w-[220px] flex-1" />
          <select value={method} onChange={(e) => { setMethod(e.target.value); setPage(1); }} className={`${aInput} !w-auto`} aria-label="روش پرداخت">
            <option value="all">همه روش‌های پرداخت</option>
            {Object.entries(paymentMethodLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <DataTable columns={columns} rows={view} empty={<Empty title="سفارشی پیدا نشد" sub="فیلترها را تغییر دهید." />} />
        <Pagination page={page} pages={pages} onChange={setPage} />
      </Card>
    </>
  );
}
