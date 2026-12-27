"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Headset, Heart, LayoutGrid, LogOut, MapPin, Package, UserRound } from "lucide-react";
import { user } from "@/data/misc";

const items = [
  { href: "/dashboard", label: "نمای کلی", icon: LayoutGrid, exact: true },
  { href: "/dashboard/orders", label: "سفارش‌ها", icon: Package },
  { href: "/dashboard/addresses", label: "آدرس‌ها", icon: MapPin },
  { href: "/dashboard/wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { href: "/dashboard/support", label: "پشتیبانی", icon: Headset },
  { href: "/dashboard/profile", label: "اطلاعات حساب", icon: UserRound },
];

export default function DashNav() {
  const pathname = usePathname();
  return (
    <aside className="lg:sticky lg:top-[150px] lg:h-fit">
      <div className="mb-6 hidden items-center gap-3 lg:flex">
        <span className="grid size-12 place-items-center rounded-full bg-signal text-lg font-extrabold text-white">{user.name[0]}</span>
        <div>
          <div className="font-bold">{user.name}</div>
          <div className="text-xs text-mute" dir="ltr">{user.phone}</div>
        </div>
      </div>
      <nav aria-label="پنل کاربری" className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0">
        {items.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-[14.5px] font-semibold transition lg:rounded-2xl lg:py-3 ${active ? "bg-ink text-white" : "text-ink-2 hover:bg-fog"}`}
            >
              <Icon className="size-[18px]" strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
        <Link href="/login" className="flex shrink-0 items-center gap-3 rounded-full px-4 py-2.5 text-[14.5px] font-semibold text-coral hover:bg-red-50 lg:mt-4 lg:rounded-2xl lg:py-3">
          <LogOut className="size-[18px]" strokeWidth={1.8} />
          خروج
        </Link>
      </nav>
    </aside>
  );
}
