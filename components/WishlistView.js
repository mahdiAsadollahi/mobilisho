"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "./ProductCard";
import { useStore } from "./StoreProvider";
import { btnPrimary } from "./ui";
import { products } from "@/data/products";

export default function WishlistView() {
  const { wishlist, ready } = useStore();
  const list = products.filter((p) => wishlist.includes(p.id));

  if (!ready) return <div className="h-80" />;
  if (list.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-5 py-20 text-center">
        <div className="grid size-20 place-items-center rounded-full bg-fog text-mute">
          <Heart className="size-9" strokeWidth={1.4} />
        </div>
        <p className="text-lg font-bold">لیست علاقه‌مندی‌های شما خالی است</p>
        <p className="text-[15px] text-mute">
          روی قلب هر کالا بزنید تا بعداً سریع پیدایش کنید.
        </p>
        <Link href="/shop" className={btnPrimary}>
          مشاهده فروشگاه
        </Link>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
      {list.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
