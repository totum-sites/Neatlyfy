import Container from "./Container";

// Closing invitation of a page: dark green card, one sentence, one action.
export default function CtaBanner({ title, text, children }) {
  return (
    <section className="pb-[42px] sm:pb-[68px]">
      <Container>
        <div className="flex flex-col items-start gap-5 rounded-[22px] bg-forest p-6 text-neutral-0 md:flex-row md:items-center md:justify-between md:px-[55px] md:py-12">
          <div className="max-w-2xl">
            <h2 className="text-[26px] font-bold leading-[1.1] tracking-[-0.045em] md:text-[35px]">{title}</h2>
            {text && <p className="mt-2.5 text-[15px] text-[#def8ec] md:text-body">{text}</p>}
          </div>
          {children}
        </div>
      </Container>
    </section>
  );
}
