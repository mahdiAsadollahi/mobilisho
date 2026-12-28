"use client";

import { useState } from "react";
import { Check, ShieldCheck, Trash2, X } from "lucide-react";
import Img from "@/components/Img";
import { aBtn, aBtnDanger, aBtnGhost, ConfirmModal, Empty, Pill, Stars, Tabs, useAdminToast, useLocalList } from "./ui";
import { adminReviews } from "@/data/admin";

const meta = { pending: ["منتظر تایید", "amber"], approved: ["تایید شده", "green"], rejected: ["رد شده", "red"] };

export default function ReviewsBoard() {
  const toast = useAdminToast();
  const { list, patch, remove } = useLocalList(adminReviews);
  const [tab, setTab] = useState("pending");
  const [del, setDel] = useState(null);
  const rows = list.filter((r) => tab === "all" || r.status === tab);

  return (
    <>
      <Tabs
        tabs={[
          { id: "pending", label: "منتظر تایید", count: list.filter((r) => r.status === "pending").length },
          { id: "approved", label: "تایید شده", count: list.filter((r) => r.status === "approved").length },
          { id: "rejected", label: "رد شده", count: list.filter((r) => r.status === "rejected").length },
          { id: "all", label: "همه", count: list.length },
        ]}
        value={tab}
        onChange={setTab}
      />
      {rows.length === 0 ? (
        <div className="rounded-2xl border border-line bg-white"><Empty title="نظری در این بخش نیست" /></div>
      ) : (
        <ul className="space-y-4">
          {rows.map((r) => (
            <li key={r.id} className="rounded-2xl border border-line bg-white p-5">
              <div className="flex flex-wrap items-start gap-4">
                <Img src={r.image} alt="" className="size-14 shrink-0 rounded-xl bg-fog object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <b>{r.user}</b>
                    {r.verified ? <span className="inline-flex items-center gap-1 text-xs text-ok"><ShieldCheck className="size-3.5" /> خریدار کالا</span> : null}
                    <Stars value={r.rating} />
                    <span className="text-xs text-mute">{r.date}</span>
                  </div>
                  <p className="mt-0.5 text-[13px] text-mute">برای: {r.product}</p>
                  <p className="mt-3 text-[15px] leading-8 text-ink-2">{r.text}</p>
                </div>
                <Pill tone={meta[r.status][1]}>{meta[r.status][0]}</Pill>
              </div>
              <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-line pt-4">
                {r.status !== "approved" ? (
                  <button type="button" onClick={() => { patch(r.id, { status: "approved" }); toast("نظر تایید شد"); }} className={aBtn}><Check className="size-4" /> تایید</button>
                ) : null}
                {r.status !== "rejected" ? (
                  <button type="button" onClick={() => { patch(r.id, { status: "rejected" }); toast("نظر رد شد"); }} className={aBtnGhost}><X className="size-4" /> رد</button>
                ) : null}
                <button type="button" onClick={() => setDel(r)} className={aBtnDanger}><Trash2 className="size-4" /> حذف</button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <ConfirmModal open={!!del} onClose={() => setDel(null)} onConfirm={() => { remove(del.id); toast("نظر حذف شد"); }} text="این نظر برای همیشه حذف شود؟" />
    </>
  );
}
