import { route } from "@/content/routes";
import { K4ArrowLink, K4Label } from "./K4Ui";

const STATS = [
  { value: "2 300", unit: "m²", label: "Uredskog prostora" },
  { value: "55", unit: null, label: "Privatnih ureda" },
  { value: "24/7", unit: null, label: "Pristup prostoru" },
] as const;

/** O nama: lijevo editorial justified paragraf, desno tri goleme tanke brojke među hairline linijama. */
export default function K4About() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8 md:py-28">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <K4Label>O Desk&amp;Co</K4Label>
          <p className="mt-8 max-w-xl text-justify text-lg leading-relaxed text-[#121212]">
            Desk&amp;Co su privatni servisirani uredi u obnovljenoj zgradi Tvornice olovaka Zagreb —
            mjestu koje od 1937. nosi duh stvaranja. Recepcija, sobe za sastanke i business club
            nalaze se na jednoj adresi, a uredi su spremni za useljenje odmah: namještaj, internet,
            režije i održavanje uključeni su u cijenu, bez skrivenih troškova.
          </p>
          <div className="mt-10">
            <K4ArrowLink href={route("longTerm")} className="text-[13px] tracking-[0.08em] text-[#121212]">
              Istraži prostore
            </K4ArrowLink>
          </div>
        </div>

        <dl>
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex items-end justify-between gap-6 border-t border-[#E5E5E5] py-7 ${
                index === STATS.length - 1 ? "border-b" : ""
              }`}
            >
              <dd className="order-1 text-7xl font-light leading-none tracking-tight text-[#121212] md:text-8xl">
                {stat.value}
                {stat.unit ? (
                  <sup className="ml-1 align-super text-2xl font-light tracking-normal md:text-3xl">
                    {stat.unit}
                  </sup>
                ) : null}
              </dd>
              <dt className="order-2 pb-1 text-right text-[12px] uppercase tracking-[0.14em] text-[#121212]/60">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
