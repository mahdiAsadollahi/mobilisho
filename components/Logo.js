import Link from "next/link";

export function LogoMark({ className = "size-9" }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="9" y="8" width="22" height="34" rx="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M17 13.5h6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M35 14.5a8.5 8.5 0 0 1 5.5 5.5" fill="none" stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 8a15 15 0 0 1 11.5 11.5" fill="none" stroke="var(--color-signal)" strokeWidth="3" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export default function Logo({ className = "", light = false }) {
  return (
    <Link
      href="/"
      aria-label="موبایلی شو"
      className={`inline-flex items-center gap-2.5 ${light ? "text-white" : "text-ink"} ${className}`}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-extrabold tracking-tight">موبایلی شو</span>
        <span className={`mt-1 text-[10px] font-medium ${light ? "text-white/55" : "text-mute"}`} dir="ltr">
          mobilisho
        </span>
      </span>
    </Link>
  );
}
