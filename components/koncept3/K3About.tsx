import { display, Highlight, MicroLabel } from "./K3Ui";

export default function K3About() {
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <MicroLabel>O prostoru</MicroLabel>
          <h2
            className={`${display} mt-6 text-3xl leading-[1.28] sm:text-4xl md:text-[2.75rem]`}
          >
            Neka mjesta ne treba objašnjavati.{" "}
            <Highlight>Dođu se osjetiti.</Highlight>
          </h2>
        </div>
        <div className="space-y-6 text-[17px] leading-relaxed text-[#211E16]/80 md:pt-9">
          <p>
            U zgradi u kojoj su se od 1937. izrađivale olovke danas rastu
            tvrtke. Tvornica olovaka Zagreb pažljivo je obnovljena — ostali su
            visoki stropovi, dnevno svjetlo i mir kakav se u novogradnji ne
            može kupiti.
          </p>
          <p>
            Desk&Co je privatni poslovni klub na jednoj adresi: 55 privatnih
            ureda, recepcija koja dočeka vaše goste, sobe za sastanke i
            business club u kojem dan može i završiti.
          </p>
        </div>
      </div>
    </section>
  );
}
