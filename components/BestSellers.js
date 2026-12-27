"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import Carousel from "./Carousel";
import { categories } from "@/data/categories";
import { bestSellers } from "@/data/products";

export default function BestSellers() {
  const [tab, setTab] = useState("all");
  const all = bestSellers();
  const list = tab === "all" ? all : all.filter((p) => p.category === tab);
  const tabs = [{ slug: "all", name: "همه" }, ...categories.filter((c) => all.some((p) => p.category === c.slug))];

  return (
    <div>
      <div role="tablist" aria-label="دسته‌بندی پرفروش‌ها" className="no-scrollbar -mx-4 mb-7 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {tabs.map((t) => (
          <button
            key={t.slug}
            role="tab"
            aria-selected={tab === t.slug}
            onClick={() => setTab(t.slug)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition ${
              tab === t.slug ? "bg-ink text-white" : "bg-fog text-ink-2 hover:bg-line"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <Carousel key={tab}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Carousel>
    </div>
  );
}
