const faqs = [
  {
    question: "Što je uključeno u cijenu najma?",
    answer:
      "Sve što ured treba: režije, čišćenje, 1 Gbps internet, recepcija i prijem pošte te korištenje čajnih kuhinja. Plaćate jednu mjesečnu cijenu, bez skrivenih troškova.",
  },
  {
    question: "Koliko traje minimalni ugovor?",
    answer:
      "Ugovori su fleksibilni — već od mjesec dana. Većina timova ostane dulje, ali ih na to ne obvezuje ugovor, nego prostor.",
  },
  {
    question: "Mogu li doći vidjeti prostor prije odluke?",
    answer:
      "Naravno — to i preporučujemo. Obilasci se održavaju radnim danom od 9 do 16 h uz rezervaciju termina i traju oko 20 minuta.",
  },
  {
    question: "Imate li parking?",
    answer:
      "Da, parking je dostupan po dogovoru. Ako dolazite biciklom, u zgradi su spremište za bicikle i tuševi.",
  },
];

const ConceptFAQ = () => {
  return (
    <section className="bg-linen py-24 pb-32">
      <div className="shell grid lg:grid-cols-3 gap-10">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-espresso/60 mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full bg-moss inline-block"
              aria-hidden="true"
            />
            Česta pitanja
          </p>
          <h2 className="text-3xl md:text-4xl font-light tracking-[-0.02em] text-espresso max-w-sm">
            Ono što nas najčešće pitaju.
          </h2>
        </div>

        <div className="lg:col-span-2">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-espresso/10"
            >
              <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-lg md:text-xl font-light text-espresso">
                {faq.question}
                <span
                  className="shrink-0 w-9 h-9 rounded-full border border-espresso/20 flex items-center justify-center transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 2v10M2 7h10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </summary>
              <p className="pb-7 pr-12 text-espresso/70 font-light leading-relaxed max-w-2xl">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ConceptFAQ;
