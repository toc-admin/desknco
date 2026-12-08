import transition from "../transition";
import { Helmet } from "react-helmet";

const TermsOfService = () => {
  return (
    <>
      <Helmet>
        <title>Uvjeti Korištenja - Desk&Co</title>
        <meta
          name="description"
          content="Uvjeti korištenja Desk&Co - Pročitajte uvjete i pravila korištenja naših usluga."
        />
      </Helmet>

      <div className="bg-white py-32 px-4 md:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Uvjeti Korištenja
          </h1>

          <p className="text-gray-600 mb-8">
            Posljednje ažurirano: {new Date().toLocaleDateString("hr-HR")}
          </p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            <section>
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

            <section>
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

            <section>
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

            <section>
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

            <section>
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

            <section>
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

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                7. Odgovornost
              </h2>
              <p>
                Desk&Co nije odgovoran za gubitak ili oštećenje osobne imovine.
                Korisnici su odgovorni za svoje djelovanje i eventualne štete
                koje prouzroče.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Intelektualno vlasništvo
              </h2>
              <p>
                Svi sadržaji na ovoj web stranici, uključujući tekst, grafiku,
                logotipe i slike, vlasništvo su Desk&Co i zaštićeni su zakonima
                o autorskim pravima.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                9. Izmjene uvjeta
              </h2>
              <p>
                Zadržavamo pravo izmjene ovih uvjeta u bilo kojem trenutku.
                Izmjene stupaju na snagu nakon objave na ovoj stranici.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                10. Kontakt
              </h2>
              <p className="mb-4">
                Za pitanja o ovim uvjetima korištenja, kontaktirajte nas:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p>
                  <strong>The Office Company d.o.o.</strong>
                </p>
                <p>Desk&Co</p>
                <p>Poljačka 56, Zagreb, Hrvatska</p>
                <p>OIB: 38758888066</p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:recepcija@desknco.com"
                    className="text-blue-600 underline"
                  >
                    recepcija@desknco.com
                  </a>
                </p>
                <p>Telefon: +385 1 7730 093</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default transition(TermsOfService);
