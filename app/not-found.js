import Link from "next/link";
import { Container, btnGhost, btnPrimary } from "@/components/ui";

export const metadata = { title: "صفحه پیدا نشد" };

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-[96px] font-extrabold leading-none text-signal sm:text-[140px]">۴۰۴</p>
      <h1 className="mt-4 text-2xl font-extrabold">این صفحه پیدا نشد</h1>
      <p className="mt-2 max-w-sm text-mute">ممکن است آدرس را اشتباه وارد کرده باشید یا صفحه جابه‌جا شده باشد.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className={btnPrimary}>صفحه اصلی</Link>
        <Link href="/shop" className={btnGhost}>فروشگاه</Link>
      </div>
    </Container>
  );
}
