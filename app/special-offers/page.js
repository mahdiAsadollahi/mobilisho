import Listing from "@/components/Listing";
import Countdown from "@/components/Countdown";
import { Breadcrumb, Container } from "@/components/ui";
import { products } from "@/data/products";

export const metadata = { title: "پیشنهاد ویژه" };

export default function OffersPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-night text-white">
        <div className="grid-lines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative flex flex-col justify-between gap-8 py-14 sm:py-20 lg:flex-row lg:items-end">
          <div>
            <h1 className="text-4xl font-extrabold sm:text-5xl">پیشنهاد ویژه</h1>
            <p className="mt-3 max-w-md text-white/65">کالاهایی که همین حالا با قیمت کمتر عرضه می‌شوند. موجودی هر کدام محدود است.</p>
          </div>
          <Countdown hours={5} />
        </Container>
      </section>
      <Container className="py-10">
        <Breadcrumb items={[{ label: "خانه", href: "/" }, { label: "پیشنهاد ویژه" }]} />
        <Listing products={products} initialDeals />
      </Container>
    </>
  );
}
