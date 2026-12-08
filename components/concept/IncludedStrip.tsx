const items = [
  "Režije i čišćenje",
  "1 Gbps internet",
  "Recepcija i prijem pošte",
  "Haworth radne stanice",
  "Čajne kuhinje",
  "Parking (po dogovoru)",
  "Tuševi i spremište za bicikle",
  "Popust na sobe za sastanke",
];

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
    className="shrink-0 text-moss-light"
  >
    <path
      d="M2.5 7.5l3 3 6-7"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IncludedStrip = () => {
  return (
    <section className="bg-night py-20">
      <div className="shell">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-cream max-w-xl">
            Sve je uključeno u cijenu.
          </h2>
          <p className="text-cream-dim font-light max-w-md leading-relaxed">
            Jedna mjesečna cijena pokriva sve troškove ureda — bez dodatnih
            računa na kraju mjeseca.
          </p>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 py-4 border-b border-white/10 text-cream font-light"
            >
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default IncludedStrip;
