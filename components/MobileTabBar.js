"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Grid2x2, Home, ShoppingBag, User } from "lucide-react";
import { useStore } from "./StoreProvider";
import { fa } from "@/lib/format";

export default function MobileTabBar() {
  const pathname = usePathname();
  const { count, openDrawer, ready } = useStore();

  if (
    ["/dashboard", "/checkout", "/product"].some((p) => pathname.startsWith(p))
  )
    return null;

  const tab = (active) =>
    `flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium ${
      active ? "text-signal" : "text-mute"
    }`;

  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        <Link href="/" className={tab(pathname === "/")}>
          <Home className="size-5.5" strokeWidth={1.8} />
          خانه
        </Link>
        <Link
          href="/shop"
          className={tab(
            pathname.startsWith("/shop") || pathname.startsWith("/category")
          )}
        >
          <Grid2x2 className="size-5.5" strokeWidth={1.8} />
          فروشگاه
        </Link>
        <button
          type="button"
          onClick={openDrawer}
          className={tab(pathname === "/cart")}
        >
          <span className="relative">
            <ShoppingBag className="size-5.5" strokeWidth={1.8} />
            {ready && count > 0 ? (
              <span className="absolute -inset-e-2 -top-1.5 grid min-w-4 place-items-center rounded-full bg-coral px-1 text-[10px] font-bold text-white">
                {fa(count)}
              </span>
            ) : null}
          </span>
          سبد خرید
        </button>
        <Link
          href="/login"
          className={tab(
            pathname.startsWith("/login") || pathname.startsWith("/register")
          )}
        >
          <User className="size-5.5" strokeWidth={1.8} />
          حساب من
        </Link>
      </div>
    </nav>
  );
}
