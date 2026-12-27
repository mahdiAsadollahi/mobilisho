import Link from "next/link";
import Img from "./Img";

export default function Logo({ className = "", light = false }) {
  return (
    <Link
      href="/"
      aria-label="موبایلی شو"
      className={`inline-flex items-center gap-2.5 bg-white w-fit rounded-2xl px-3 ${
        light ? "text-white" : "text-ink"
      } ${className}`}
    >
      <Img
        src="/img/logo.png"
        alt="موبایلی شو"
        className="h-15 w-auto object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="text-[19px] font-extrabold tracking-tight">
          موبایلی شو
        </span>
        <span
          className={`mt-1 text-[10px] font-medium ${
            light ? "text-white/55" : "text-mute"
          }`}
          dir="ltr"
        >
          mobilisho
        </span>
      </span>
    </Link>
  );
}
