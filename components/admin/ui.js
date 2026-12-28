"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Inbox, Search, Star, X } from "lucide-react";

export const aInput =
  "h-11 w-full rounded-xl border border-line bg-white px-3.5 text-[14.5px] text-ink placeholder:text-mute/70 outline-none transition focus:border-signal focus:ring-4 focus:ring-signal/10 disabled:bg-fog disabled:text-mute";
export const aArea =
  "w-full rounded-xl border border-line bg-white px-3.5 py-3 text-[14.5px] leading-7 text-ink placeholder:text-mute/70 outline-none transition focus:border-signal focus:ring-4 focus:ring-signal/10";

const btn =
  "inline-flex h-10 items-center justify-center gap-2 rounded-xl px-4 text-sm font-bold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50";
export const aBtn = `${btn} bg-signal text-white hover:bg-signal-dark`;
export const aBtnDark = `${btn} bg-ink text-white hover:bg-ink-2`;
export const aBtnGhost = `${btn} border border-line bg-white text-ink hover:border-ink`;
export const aBtnDanger = `${btn} bg-red-50 text-red-600 hover:bg-red-100`;
export const aBtnIcon =
  "grid size-9 place-items-center rounded-lg text-ink-2 transition hover:bg-fog hover:text-ink";

export function PageHead({ title, sub, children }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-extrabold sm:text-[28px]">{title}</h1>
        {sub ? <p className="mt-1 text-sm text-mute">{sub}</p> : null}
      </div>
      {children ? <div className="flex flex-wrap items-center gap-2">{children}</div> : null}
    </div>
  );
}

export function Card({ title, action, children, className = "", pad = true }) {
  return (
    <section className={`rounded-2xl border border-line bg-white ${className}`}>
      {title || action ? (
        <header className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <h2 className="text-[15px] font-extrabold">{title}</h2>
          {action}
        </header>
      ) : null}
      <div className={pad ? "p-5" : ""}>{children}</div>
    </section>
  );
}

const tones = {
  gray: "bg-fog text-ink-2",
  blue: "bg-signal-soft text-signal-dark",
  green: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  red: "bg-red-50 text-red-600",
};

export function Pill({ tone = "gray", children, className = "" }) {
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function Stat({ label, value, delta, icon, tone = "blue" }) {
  const up = delta >= 0;
  return (
    <div className="rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[13px] text-mute sm:text-sm">{label}</span>
        <span className={`grid size-9 place-items-center rounded-xl ${tones[tone]}`}>
          {icon}
        </span>
      </div>
      <div className="mt-3 text-[22px] font-extrabold leading-none sm:text-[28px]">{value}</div>
      {delta != null ? (
        <div className={`mt-2.5 text-xs font-semibold ${up ? "text-ok" : "text-coral"}`}>
          {up ? "▲" : "▼"} {Math.abs(delta).toLocaleString("fa-IR")}٪ <span className="font-normal text-mute">نسبت به ماه قبل</span>
        </div>
      ) : null}
    </div>
  );
}

export function Field({ label, hint, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[13px] font-bold text-ink-2">{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs text-mute">{hint}</span> : null}
    </label>
  );
}

export function Toggle({ checked, onChange, label, disabled }) {
  return (
    <label className={`inline-flex items-center gap-2.5 ${disabled ? "opacity-50" : "cursor-pointer"}`}>
      <input type="checkbox" className="peer sr-only" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span className="relative h-6 w-11 shrink-0 rounded-full bg-line transition peer-checked:bg-signal peer-focus-visible:ring-2 peer-focus-visible:ring-signal/40 after:absolute after:start-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:-translate-x-5" />
      {label ? <span className="text-sm">{label}</span> : null}
    </label>
  );
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div role="tablist" className="no-scrollbar mb-5 flex gap-1 overflow-x-auto border-b border-line">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={value === t.id}
          onClick={() => onChange(t.id)}
          className={`-mb-px flex shrink-0 items-center gap-2 border-b-2 px-4 pb-3 text-sm font-bold transition ${value === t.id ? "border-signal text-ink" : "border-transparent text-mute hover:text-ink"}`}
        >
          {t.label}
          {t.count != null ? (
            <span className={`rounded-full px-2 py-0.5 text-[11px] ${value === t.id ? "bg-signal-soft text-signal-dark" : "bg-fog text-mute"}`}>
              {t.count.toLocaleString("fa-IR")}
            </span>
          ) : null}
        </button>
      ))}
    </div>
  );
}

export function SearchBox({ value, onChange, placeholder = "جستجو…", className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute start-3.5 top-1/2 size-[18px] -translate-y-1/2 text-mute" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} className={`${aInput} ps-10`} />
    </div>
  );
}

export function Empty({ title = "موردی پیدا نشد", sub }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <Inbox className="size-9 text-mute/60" strokeWidth={1.4} />
      <p className="font-bold">{title}</p>
      {sub ? <p className="text-sm text-mute">{sub}</p> : null}
    </div>
  );
}

export function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="flex items-center justify-between border-t border-line px-5 py-3.5">
      <span className="text-sm text-mute">
        صفحه {page.toLocaleString("fa-IR")} از {pages.toLocaleString("fa-IR")}
      </span>
      <div className="flex gap-1.5">
        <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="قبلی" className={`${aBtnIcon} border border-line disabled:opacity-40`}>
          <ChevronRight className="size-4" />
        </button>
        <button type="button" disabled={page >= pages} onClick={() => onChange(page + 1)} aria-label="بعدی" className={`${aBtnIcon} border border-line disabled:opacity-40`}>
          <ChevronLeft className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function DataTable({ columns, rows, rowKey = "id", onRowClick, empty }) {
  if (!rows.length) return empty || <Empty />;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-start text-[14px]">
        <thead>
          <tr className="border-b border-line bg-fog/60 text-xs text-mute">
            {columns.map((c) => (
              <th key={c.key} scope="col" className={`px-5 py-3 text-start font-bold ${c.className || ""}`}>
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r) => (
            <tr
              key={r[rowKey]}
              onClick={onRowClick ? () => onRowClick(r) : undefined}
              className={onRowClick ? "cursor-pointer transition hover:bg-fog/50" : ""}
            >
              {columns.map((c) => (
                <td key={c.key} className={`px-5 py-3.5 align-middle ${c.className || ""}`}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Stars({ value, size = "size-4" }) {
  return (
    <span className="inline-flex" aria-label={`امتیاز ${value} از ۵`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} className={`${size} ${n <= value ? "fill-amber-400 text-amber-400" : "fill-line text-line"}`} strokeWidth={0} />
      ))}
    </span>
  );
}

function useEsc(open, onClose) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, [open, onClose]);
}

export function Modal({ open, onClose, title, children, footer, size = "md" }) {
  useEsc(open, onClose);
  if (!open) return null;
  const w = { sm: "max-w-[420px]", md: "max-w-[600px]", lg: "max-w-[780px]" }[size];
  return (
    <div className="fixed inset-0 z-[120] grid place-items-end sm:place-items-center" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="بستن" onClick={onClose} className="fade-enter absolute inset-0 bg-night/50" />
      <div className={`fade-enter relative flex max-h-[92vh] w-full ${w} flex-col rounded-t-3xl bg-white sm:rounded-3xl`}>
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="بستن" className={aBtnIcon}>
            <X className="size-5" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer ? <footer className="flex justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer> : null}
      </div>
    </div>
  );
}

export function Drawer({ open, onClose, title, children, footer }) {
  useEsc(open, onClose);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label={title}>
      <button type="button" aria-label="بستن" onClick={onClose} className="fade-enter absolute inset-0 bg-night/50" />
      <aside className="drawer-enter absolute inset-y-0 end-0 flex w-full max-w-[480px] flex-col bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button type="button" onClick={onClose} aria-label="بستن" className={aBtnIcon}>
            <X className="size-5" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer ? <footer className="flex justify-end gap-2 border-t border-line px-6 py-4">{footer}</footer> : null}
      </aside>
    </div>
  );
}

export function ConfirmModal({ open, onClose, onConfirm, title = "مطمئن هستید؟", text, confirmLabel = "حذف" }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      footer={
        <>
          <button type="button" onClick={onClose} className={aBtnGhost}>انصراف</button>
          <button
            type="button"
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={aBtnDanger}
          >
            {confirmLabel}
          </button>
        </>
      }
    >
      <p className="text-[15px] leading-8 text-ink-2">{text}</p>
    </Modal>
  );
}

const ToastCtx = createContext(() => {});
export const useAdminToast = () => useContext(ToastCtx);

export function AdminToastProvider({ children }) {
  const [t, setT] = useState(null);
  const timer = useRef();
  const push = useCallback((message, tone = "ok") => {
    clearTimeout(timer.current);
    setT({ message, tone, key: Date.now() });
    timer.current = setTimeout(() => setT(null), 2600);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      {t ? (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[140] flex justify-center px-4" aria-live="polite">
          <div key={t.key} className="toast-enter flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-white shadow-xl">
            <Check className={`size-4 ${t.tone === "ok" ? "text-emerald-400" : "text-amber-300"}`} />
            {t.message}
          </div>
        </div>
      ) : null}
    </ToastCtx.Provider>
  );
}

export function useLocalList(initial) {
  const [list, setList] = useState(initial);
  const upsert = (item) =>
    setList((l) => (l.some((x) => x.id === item.id) ? l.map((x) => (x.id === item.id ? { ...x, ...item } : x)) : [item, ...l]));
  const remove = (id) => setList((l) => l.filter((x) => x.id !== id));
  const patch = (id, p) => setList((l) => l.map((x) => (x.id === id ? { ...x, ...p } : x)));
  return { list, setList, upsert, remove, patch };
}
