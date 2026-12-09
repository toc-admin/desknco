import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { route } from "@/content/routes";

export const metadata = pageMetadata("privacy", "hr", {
  title: "Politika Privatnosti - Desk&Co",
  description:
    "Politika privatnosti Desk&Co - Saznajte kako prikupljamo, koristimo i štitimo vaše osobne podatke.",
});

const linkClass =
  "text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors";

export default function PrivacyPolicyPage() {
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
          Politika{" "}
          <span className="font-editorial italic font-medium">Privatnosti</span>
        </h1>

        <p className="mt-6 text-sm text-gray-500">
          Posljednje ažurirano: {new Date().toLocaleDateString("hr-HR")}
        </p>

        <div className="mt-14 md:mt-16 max-w-3xl space-y-12 text-gray-600 leading-relaxed">
          {/* Section 1 - Updated */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Uvod</h2>
            <p>
              The Office Company d.o.o., vlasnik brenda Desk&Co ("mi", "naš"
              ili "tvrtka") poštuje vašu privatnost i obvezuje se zaštititi
              vaše osobne podatke. Ova politika privatnosti objašnjava kako
              prikupljamo, koristimo, obrađujemo i štitimo vaše podatke kada
              posjetite našu web stranicu desknco.com i koristite naše usluge.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Podaci koje prikupljamo
            </h2>
            <p className="mb-4">
              Možemo prikupljati sljedeće vrste podataka:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-900">Osobni identifikacijski podaci:</strong> Ime, prezime,
                email adresa, broj telefona
              </li>
              <li>
                <strong className="text-gray-900">Poslovni podaci:</strong> Naziv tvrtke, adresa, OIB
                (ako je primjenjivo)
              </li>
              <li>
                <strong className="text-gray-900">Tehnički podaci:</strong> IP adresa, vrsta
                preglednika, operativni sustav
              </li>
              <li>
                <strong className="text-gray-900">Podaci o korištenju:</strong> Informacije o tome kako
                koristite našu web stranicu
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Kako koristimo vaše podatke
            </h2>
            <p className="mb-4">
              Vaše osobne podatke koristimo za sljedeće svrhe:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pružanje i održavanje naših usluga</li>
              <li>Odgovaranje na vaše upite i zahtjeve</li>
              <li>
                Slanje informacija o našim uslugama i ponudama (uz vašu
                privolu)
              </li>
              <li>Poboljšanje korisničkog iskustva na našoj web stranici</li>
              <li>Ispunjavanje zakonskih obveza</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Pravna osnova za obradu podataka
            </h2>
            <p>Obrađujemo vaše osobne podatke na temelju:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Vaše privole (članak 6(1)(a) GDPR-a)</li>
              <li>Izvršenja ugovora (članak 6(1)(b) GDPR-a)</li>
              <li>Zakonskih obveza (članak 6(1)(c) GDPR-a)</li>
              <li>Legitimnih interesa (članak 6(1)(f) GDPR-a)</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Dijeljenje podataka
            </h2>
            <p>
              Ne prodajemo vaše osobne podatke trećim stranama. Možemo
              podijeliti vaše podatke sa:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>
                Pružateljima usluga koji nam pomažu u poslovanju (npr.
                hosting, email usluge)
              </li>
              <li>
                Zakonskim tijelima kada je to potrebno ili zakonom propisano
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Kolačići (Cookies)
            </h2>
            <p>
              Naša web stranica koristi kolačiće za poboljšanje korisničkog
              iskustva. Kolačići su male tekstualne datoteke koje se
              pohranjuju na vašem uređaju. Možete kontrolirati i/ili izbrisati
              kolačiće prema želji. Više informacija potražite u našoj{" "}
              <Link href={route("cookies")} className={linkClass}>
                Politici kolačića
              </Link>
              .
            </p>
          </section>

          {/* Section 7 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Vaša prava
            </h2>
            <p className="mb-4">
              Prema GDPR-u, imate sljedeća prava u vezi s vašim osobnim
              podacima:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-900">Pravo pristupa:</strong> Možete zatražiti kopiju
                svojih osobnih podataka
              </li>
              <li>
                <strong className="text-gray-900">Pravo na ispravak:</strong> Možete zatražiti ispravak
                netočnih podataka
              </li>
              <li>
                <strong className="text-gray-900">Pravo na brisanje:</strong> Možete zatražiti brisanje
                svojih podataka
              </li>
              <li>
                <strong className="text-gray-900">Pravo na ograničenje obrade:</strong> Možete zatražiti
                ograničenje obrade
              </li>
              <li>
                <strong className="text-gray-900">Pravo na prenosivost:</strong> Možete zatražiti
                prijenos podataka
              </li>
              <li>
                <strong className="text-gray-900">Pravo na prigovor:</strong> Možete prigovoriti obradi
                vaših podataka
              </li>
            </ul>
            <p className="mt-4">
              Za ostvarivanje svojih prava, kontaktirajte nas na:{" "}
              <a href="mailto:recepcija@desknco.com" className={linkClass}>
                recepcija@desknco.com
              </a>
            </p>
          </section>

          {/* Section 8 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Sigurnost podataka
            </h2>
            <p>
              Implementirali smo odgovarajuće tehničke i organizacijske mjere
              za zaštitu vaših osobnih podataka od neovlaštenog pristupa,
              gubitka ili zlouporabe. Međutim, nijedan prijenos podataka putem
              interneta nije potpuno siguran.
            </p>
          </section>

          {/* Section 9 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Zadržavanje podataka
            </h2>
            <p>
              Vaše osobne podatke zadržavamo samo onoliko dugo koliko je
              potrebno za svrhe navedene u ovoj politici privatnosti ili kako
              je zakonom propisano.
            </p>
          </section>

          {/* Section 10 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              10. Promjene politike privatnosti
            </h2>
            <p>
              Zadržavamo pravo izmjene ove politike privatnosti. Sve promjene
              bit će objavljene na ovoj stranici s ažuriranim datumom.
              Preporučujemo da povremeno pregledate ovu politiku.
            </p>
          </section>

          {/* Section 11 - Updated Contact */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              11. Kontakt
            </h2>
            <p className="mb-4">
              Za sva pitanja ili zabrinutosti vezane uz ovu politiku
              privatnosti, kontaktirajte nas:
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
            <p className="mt-4 text-sm text-gray-500">
              Voditelj obrade podataka: The Office Company d.o.o.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
