export type LpFaqItem = {
  question: string;
  answer: string;
};

type LpFaqProps = {
  items: LpFaqItem[];
};

/**
 * Kratki FAQ u hairline stilu — nativni <details>, bez JS-a, tekst SSR-vidljiv.
 */
const LpFaq = ({ items }: LpFaqProps) => {
  return (
    <section className="bg-white pb-16 md:pb-20">
      <div className="w-[min(92%,1800px)] mx-auto">
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Česta pitanja
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <div className="max-w-3xl">
          {items.map((item) => (
            <details
              key={item.question}
              className="group border-b border-black/10"
            >
              <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-semibold text-gray-900">
                {item.question}
                <span
                  className="text-xl text-gray-400 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-5 text-gray-600 leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LpFaq;
