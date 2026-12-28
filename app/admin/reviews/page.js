import ReviewsBoard from "@/components/admin/ReviewsBoard";
import { PageHead } from "@/components/admin/ui";

export const metadata = { title: "نظرات" };

export default function AdminReviewsPage() {
  return (
    <>
      <PageHead title="نظرات کاربران" sub="نظرها قبل از نمایش در سایت باید تایید شوند" />
      <ReviewsBoard />
    </>
  );
}
