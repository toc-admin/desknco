import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("terms", "hr", {
  title: "Uvjeti Korištenja - Desk&Co",
  description:
    "Uvjeti korištenja Desk&Co - Pročitajte uvjete i pravila korištenja naših usluga.",
});

const linkClass =
  "text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors";

export default function TermsOfServicePage() {
  return (
    <div className="bg-white pt-36 pb-24 md:pb-32">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Kicker */}
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Pravno
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
          Uvjeti{" "}
          <span className="font-editorial italic font-medium">Korištenja</span>
        </h1>

        <p className="mt-6 text-sm text-gray-500">
          Posljednje ažurirano: {new Date().toLocaleDateString("hr-HR")}
        </p>

        <div className="mt-14 md:mt-16 max-w-3xl space-y-12 text-gray-600 leading-relaxed">
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Prihvaćanje uvjeta
            </h2>
            <p>
              Dobrodošli na Desk&Co, brend u vlasništvu The Office Company
              d.o.o. Korištenjem naše web stranice i usluga, prihvaćate ove
              Uvjete korištenja u cijelosti. Ako se ne slažete s bilo kojim
              dijelom ovih uvjeta, molimo vas da ne koristite našu stranicu.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Opis usluga
            </h2>
            <p>Desk&Co pruža usluge najma uredskog prostora, uključujući:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Dugoročni najam privatnih ureda</li>
              <li>Dnevni najam ureda</li>
              <li>Najam soba za sastanke</li>
              <li>Virtualni ured</li>
              <li>Business Club membership</li>
            </ul>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Registracija i račun
            </h2>
            <p>
              Za korištenje određenih usluga možda će biti potrebno
              registrirati račun. Odgovorni ste za održavanje povjerljivosti
              svojih podataka za prijavu i za sve aktivnosti koje se odvijaju
              putem vašeg računa.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Rezervacije i otkazivanja
            </h2>
            <p className="mb-4">
              Rezervacije se mogu izvršiti putem naše web stranice ili
              kontaktiranjem našeg tima.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Otkazivanja dugoročnog najma moraju biti učinjena u skladu s
                ugovorom
              </li>
              <li>
                Otkazivanja dnevnog najma moraju biti učinjena najmanje 24
                sata unaprijed
              </li>
              <li>
                Otkazivanja soba za sastanke moraju biti učinjena najmanje 4
                sata unaprijed
              </li>
            </ul>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Plaćanje
            </h2>
            <p>
              Cijene su navedene na našoj web stranici i mogu se promijeniti.
              Plaćanje se vrši unaprijed osim ako nije drugačije dogovoreno.
              Prihvaćamo plaćanja bankovnim prijenosom i drugim metodama kako
              je navedeno pri rezervaciji.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Pravila ponašanja
            </h2>
            <p className="mb-4">Korisnici su dužni:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Poštivati druge korisnike i osoblje</li>
              <li>Održavati prostore čistim i urednima</li>
              <li>Poštivati pravila o bučnosti</li>
              <li>Ne oštećivati imovinu</li>
              <li>Pridržavati se svih sigurnosnih pravila</li>
            </ul>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Odgovornost
            </h2>
            <p>
              Desk&Co nije odgovoran za gubitak ili oštećenje osobne imovine.
              Korisnici su odgovorni za svoje djelovanje i eventualne štete
              koje prouzroče.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Intelektualno vlasništvo
            </h2>
            <p>
              Svi sadržaji na ovoj web stranici, uključujući tekst, grafiku,
              logotipe i slike, vlasništvo su Desk&Co i zaštićeni su zakonima
              o autorskim pravima.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Izmjene uvjeta
            </h2>
            <p>
              Zadržavamo pravo izmjene ovih uvjeta u bilo kojem trenutku.
              Izmjene stupaju na snagu nakon objave na ovoj stranici.
            </p>
          </section>

          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Kontakt
            </h2>
            <p className="mb-4">
              Za pitanja o ovim uvjetima korištenja, kontaktirajte nas:
            </p>
            <div className="bg-gray-50 p-6 rounded-sm">
              <p>
                <strong className="text-gray-900">The Office Company d.o.o.</strong>
              </p>
              <p>Desk&Co</p>
              <p>Poljačka 56, Zagreb, Hrvatska</p>
              <p>OIB: 38758888066</p>
              <p>
                Email:{" "}
                <a href="mailto:recepcija@desknco.com" className={linkClass}>
                  recepcija@desknco.com
                </a>
              </p>
              <p>Telefon: +385 1 7730 093</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
