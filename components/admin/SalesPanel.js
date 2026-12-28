"use client";

import { useState } from "react";
import { Card, Tabs } from "./ui";
import { SalesChart } from "./charts";
import { salesSeries } from "@/data/admin";
import { fa } from "@/lib/format";

export default function SalesPanel() {
  const [range, setRange] = useState("30");
  const data = range === "7" ? salesSeries.slice(-7) : salesSeries;
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <Card
      title="روند فروش"
      action={
        <div className="flex gap-1 rounded-lg bg-fog p-1 text-xs font-bold">
          {[
            ["7", "۷ روز"],
            ["30", "۳۰ روز"],
          ].map(([v, l]) => (
            <button key={v} onClick={() => setRange(v)} className={`rounded-md px-3 py-1.5 ${range === v ? "bg-white shadow-sm" : "text-mute"}`}>
              {l}
            </button>
          ))}
        </div>
      }
    >
      <div className="mb-4 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold">{fa(total)}</span>
        <span className="text-sm text-mute">تومان در این بازه</span>
      </div>
      <SalesChart key={range} data={data} />
    </Card>
  );
}
