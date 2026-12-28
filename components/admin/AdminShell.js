"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  BookOpen,
  ExternalLink,
  FileText,
  Headset,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Star,
  Tags,
  Users,
  Boxes,
  X,
} from "lucide-react";
import Logo from "@/components/Logo";
import { AdminToastProvider } from "./ui";
import {
  adminMessages,
  adminNotifications,
  adminOrders,
  adminReviews,
  adminTickets,
} from "@/data/admin";
import { fa } from "@/lib/format";

const badge = {
  orders: adminOrders.filter((o) => ["processing", "pending_payment"].includes(o.status)).length,
  reviews: adminReviews.filter((r) => r.status === "pending").length,
  tickets: adminTickets.filter((t) => t.status === "open").length,
  messages: adminMessages.filter((m) => m.status === "new").length,
};

const groups = [
  {
    title: "نمای کلی",
    items: [{ href: "/admin", label: "داشبورد", icon: LayoutDashboard, exact: true }],
  },
  {
    title: "فروش",
    items: [
      { href: "/admin/orders", label: "سفارش‌ها", icon: ShoppingBag, badge: badge.orders },
      { href: "/admin/products", label: "محصولات", icon: Package },
      { href: "/admin/categories", label: "دسته‌بندی و برند", icon: Tags },
      { href: "/admin/bundles", label: "پک‌های آماده", icon: Boxes },
      { href: "/admin/discounts", label: "کدهای تخفیف", icon: Percent },
    ],
  },
  {
    title: "مشتریان",
    items: [
      { href: "/admin/users", label: "کاربران", icon: Users },
      { href: "/admin/reviews", label: "نظرات", icon: Star, badge: badge.reviews },
      { href: "/admin/tickets", label: "تیکت‌ها", icon: Headset, badge: badge.tickets },
      { href: "/admin/messages", label: "پیام‌ها و خبرنامه", icon: Mail, badge: badge.messages },
    ],
  },
  {
    title: "محتوا",
    items: [
      { href: "/admin/articles", label: "مقاله‌های مجله", icon: BookOpen },
      { href: "/admin/content", label: "محتوای سایت", icon: FileText },
    ],
  },
  {
    title: "سیستم",
    items: [{ href: "/admin/settings", label: "تنظیمات", icon: Settings }],
  },
];

function Sidebar({ pathname, onNavigate }) {
  return (
    <div className="flex h-full flex-col bg-night text-white/70">
      <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-white/8 px-5">
        <Logo light />
        <span className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-bold text-white/80">مدیریت</span>
      </div>
      <nav className="no-scrollbar flex-1 overflow-y-auto px-3 py-5" aria-label="منوی مدیریت">
        {groups.map((g) => (
          <div key={g.title} className="mb-6">
            <p className="mb-2 px-3 text-[11px] font-bold text-white/35">{g.title}</p>
            <ul className="space-y-0.5">
              {g.items.map(({ href, label, icon: Icon, badge: b, exact }) => {
                const active = exact ? pathname === href : pathname.startsWith(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold transition ${
                        active ? "bg-white/10 text-white" : "hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {active ? <span className="absolute inset-y-2 -start-3 w-1 rounded-e-full bg-signal" /> : null}
                      <Icon className="size-[18px]" strokeWidth={1.7} />
                      <span className="flex-1">{label}</span>
                      {b ? (
                        <span className="grid min-w-5 place-items-center rounded-full bg-coral px-1.5 text-[11px] font-bold text-white">{fa(b)}</span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="shrink-0 border-t border-white/8 p-3">
        <Link href="/" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-semibold hover:bg-white/5 hover:text-white">
          <ExternalLink className="size-[18px]" strokeWidth={1.7} />
          مشاهده سایت
        </Link>
      </div>
    </div>
  );
}

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [bell, setBell] = useState(false);
  const [profile, setProfile] = useState(false);

  useEffect(() => {
    setMenu(false);
    setBell(false);
    setProfile(false);
  }, [pathname]);

  return (
    <AdminToastProvider>
      <div className="fixed inset-0 z-[100] flex bg-fog text-ink">
        <aside className="hidden w-[264px] shrink-0 lg:block">
          <Sidebar pathname={pathname} />
        </aside>

        {menu ? (
          <div className="fixed inset-0 z-[110] lg:hidden">
            <button type="button" aria-label="بستن" onClick={() => setMenu(false)} className="fade-enter absolute inset-0 bg-night/60" />
            <div className="drawer-enter-start absolute inset-y-0 start-0 w-[280px]">
              <Sidebar pathname={pathname} onNavigate={() => setMenu(false)} />
              <button type="button" onClick={() => setMenu(false)} aria-label="بستن منو" className="absolute end-3 top-4 grid size-9 place-items-center rounded-lg text-white/70 hover:bg-white/10">
                <X className="size-5" />
              </button>
            </div>
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="relative z-20 flex h-[68px] shrink-0 items-center gap-3 border-b border-line bg-white px-4 sm:px-6">
            <button type="button" onClick={() => setMenu(true)} aria-label="باز کردن منو" className="grid size-10 place-items-center rounded-xl hover:bg-fog lg:hidden">
              <Menu className="size-6" />
            </button>
            <div className="relative hidden max-w-[420px] flex-1 sm:block">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 size-[18px] -translate-y-1/2 text-mute" />
              <input
                placeholder="جستجوی سفارش، محصول یا کاربر…"
                aria-label="جستجوی سراسری"
                className="h-11 w-full rounded-xl bg-fog ps-10 pe-3 text-sm outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-signal"
              />
            </div>

            <div className="ms-auto flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setBell((v) => !v);
                    setProfile(false);
                  }}
                  aria-label="اعلان‌ها"
                  aria-expanded={bell}
                  className="relative grid size-10 place-items-center rounded-xl hover:bg-fog"
                >
                  <Bell className="size-5" strokeWidth={1.8} />
                  <span className="absolute end-2.5 top-2.5 size-2 rounded-full bg-coral ring-2 ring-white" />
                </button>
                {bell ? (
                  <div className="fade-enter absolute end-0 top-[calc(100%+8px)] w-[340px] max-w-[calc(100vw-2rem)] rounded-2xl border border-line bg-white shadow-[0_24px_48px_-20px_rgba(15,27,45,0.35)]">
                    <div className="border-b border-line px-4 py-3 text-sm font-extrabold">اعلان‌ها</div>
                    <ul className="max-h-80 divide-y divide-line overflow-y-auto">
                      {adminNotifications.map((n) => (
                        <li key={n.id} className="flex gap-3 px-4 py-3">
                          <span className={`mt-2 size-2 shrink-0 rounded-full ${{ blue: "bg-signal", amber: "bg-amber-400", gray: "bg-mute", red: "bg-coral" }[n.tone]}`} />
                          <div>
                            <p className="text-[13.5px] leading-6">{n.text}</p>
                            <span className="text-xs text-mute">{n.time}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setProfile((v) => !v);
                    setBell(false);
                  }}
                  aria-expanded={profile}
                  className="flex items-center gap-2.5 rounded-xl py-1.5 pe-3 ps-1.5 hover:bg-fog"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-signal text-sm font-extrabold text-white">م</span>
                  <span className="hidden text-start sm:block">
                    <span className="block text-[13.5px] font-bold leading-5">مدیر سیستم</span>
                    <span className="block text-[11px] leading-4 text-mute">admin@mobilisho.ir</span>
                  </span>
                </button>
                {profile ? (
                  <div className="fade-enter absolute end-0 top-[calc(100%+8px)] w-52 rounded-2xl border border-line bg-white p-1.5 shadow-[0_24px_48px_-20px_rgba(15,27,45,0.35)]">
                    <Link href="/admin/settings" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm hover:bg-fog">
                      <Settings className="size-4" /> تنظیمات حساب
                    </Link>
                    <Link href="/login" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-coral hover:bg-red-50">
                      <LogOut className="size-4" /> خروج
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto overscroll-contain">
            <div className="mx-auto w-full max-w-[1280px] px-4 py-7 sm:px-6 sm:py-9">{children}</div>
          </main>
        </div>
      </div>
    </AdminToastProvider>
  );
}
