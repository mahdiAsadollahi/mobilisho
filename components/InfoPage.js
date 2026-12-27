import { Container, PageTitle } from "./ui";

export default function InfoPage({ title, intro, sections }) {
  return (
    <>
      <PageTitle title={title} sub={intro} />
      <Container className="py-14">
        <div className="mx-auto max-w-[740px] space-y-10">
          {sections.map(([h, p]) => (
            <section key={h}>
              <h2 className="mb-3 text-xl font-extrabold">{h}</h2>
              <p className="text-[16px] leading-[2.1] text-ink-2">{p}</p>
            </section>
          ))}
          <p className="border-t border-line pt-6 text-sm text-mute">این متن نمونه است و قبل از انتشار باید با مشاوره حقوقی تکمیل شود.</p>
        </div>
      </Container>
    </>
  );
}
