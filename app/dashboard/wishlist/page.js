import WishlistView from "@/components/WishlistView";

export const metadata = { title: "علاقه‌مندی‌ها" };

export default function DashWishlist() {
  return (
    <div>
      <h1 className="mb-8 text-2xl font-extrabold sm:text-3xl">علاقه‌مندی‌ها</h1>
      <WishlistView />
    </div>
  );
}
