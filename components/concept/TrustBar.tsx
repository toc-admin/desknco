const stats = [
  "Recepcija radnim danom",
  "1 Gbps internet",
  "Sve uključeno u cijenu",
];

const TrustBar = () => {
  return (
    <section className="bg-linen py-10 border-b border-espresso/10">
      <div className="shell flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <p className="text-espresso/80 font-light text-base md:text-lg">
          Više od <span className="text-espresso">50 tvrtki</span> radi iz
          Desk&amp;Co prostora
        </p>

        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2">
          {stats.map((stat) => (
            <li
              key={stat}
              className="flex items-center gap-2.5 text-sm text-espresso/60"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-moss inline-block"
                aria-hidden="true"
              />
              {stat}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TrustBar;
