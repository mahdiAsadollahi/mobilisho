"use client";

import { Check } from "lucide-react";
import { useStore } from "./StoreProvider";

export default function Toast() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-24 z-70 flex justify-center px-4 lg:bottom-8"
      aria-live="polite"
    >
      <div
        key={toast.key}
        className="toast-enter flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-white shadow-[0_12px_32px_-12px_rgba(15,27,45,0.5)]"
      >
        <Check className="size-4 text-emerald-400" />
        {toast.message}
      </div>
    </div>
  );
}
