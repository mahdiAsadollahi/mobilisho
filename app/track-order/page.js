import TrackForm from "@/components/TrackForm";
import { Container, PageTitle } from "@/components/ui";

export const metadata = { title: "پیگیری سفارش" };

export default function TrackPage() {
  return (
    <>
      <PageTitle title="پیگیری سفارش" sub="شماره سفارش را وارد کنید تا وضعیت لحظه‌ای آن را ببینید." />
      <Container className="py-14">
        <TrackForm />
      </Container>
    </>
  );
}
