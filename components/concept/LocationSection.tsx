const transport = [
  "Stanica vlaka udaljena 300 m",
  "5 minuta pješke od Ilice",
  "Parking u sklopu zgrade (po dogovoru)",
  "Spremište za bicikle i tuševi",
];

const ConceptLocation = () => {
  return (
    <section className="bg-linen py-24">
      <div className="shell grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-espresso/60 mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full bg-moss inline-block"
              aria-hidden="true"
            />
            Lokacija
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-espresso">
            Pet minuta od svega.
          </h2>

          <p className="mt-6 text-espresso/70 font-light leading-relaxed max-w-lg">
            Desk&amp;Co nalazi se na zapadu Zagreba, u zgradi TOZ-a — blizu
            Ilice, uz dobru povezanost vlakom, tramvajem i autom.
          </p>

          <div className="mt-8 inline-flex flex-col gap-0.5 bg-[#EAE2D4] border border-espresso/[0.08] rounded-2xl px-6 py-5">
            <p className="text-espresso text-lg font-light">Poljačka 56</p>
            <p className="text-espresso/60 text-sm font-light">
              10000 Zagreb, Hrvatska
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            {transport.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-espresso/70 font-light"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-moss inline-block shrink-0"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/60 border border-espresso/[0.08] rounded-3xl p-3">
          <div className="relative overflow-hidden rounded-2xl h-[380px] lg:h-[480px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.057866583254!2d15.914419476950988!3d45.810099471081756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1760620988344!5m2!1sen!2shr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Desk&Co — lokacija na karti"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConceptLocation;
