import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { route } from "@/content/routes";

export const metadata = pageMetadata("cookies", "hr", {
  title: "Politika Kolačića - Desk&Co",
  description:
    "Politika kolačića Desk&Co - Saznajte kako koristimo kolačiće na našoj web stranici.",
});

const linkClass =
  "text-gray-900 underline underline-offset-4 decoration-gray-300 hover:decoration-gray-900 transition-colors";

export default function CookiePolicyPage() {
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
          <span className="font-editorial italic font-medium">Kolačića</span>
        </h1>

        <p className="mt-6 text-sm text-gray-500">
          Posljednje ažurirano: {new Date().toLocaleDateString("hr-HR")}
        </p>

        <div className="mt-14 md:mt-16 max-w-3xl space-y-12 text-gray-600 leading-relaxed">
          {/* Section 1 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Što su kolačići?
            </h2>
            <p>
              Kolačići (cookies) su male tekstualne datoteke koje se pohranjuju na vaš uređaj
              (računalo, tablet ili mobitel) kada posjetite web stranicu. Kolačići omogućuju
              web stranici da prepozna vaš uređaj i zapamti informacije o vašoj posjeti, kao što
              su vaše jezične postavke i druge preferencije.
            </p>
          </section>

          {/* Section 2 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Zašto koristimo kolačiće?
            </h2>
            <p className="mb-4">
              The Office Company d.o.o. (Desk&Co) koristi kolačiće kako bi:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Omogućili pravilno funkcioniranje naše web stranice</li>
              <li>Poboljšali korisničko iskustvo</li>
              <li>Analizirali kako korisnici koriste našu stranicu</li>
              <li>Personalizirali sadržaj prema vašim preferencijama</li>
              <li>Omogućili rezervacije i druge funkcionalnosti</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Vrste kolačića koje koristimo
            </h2>

            <div className="space-y-6">
              {/* Essential Cookies */}
              <div className="bg-gray-50 p-6 rounded-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  3.1 Nužni kolačići (Essential Cookies)
                </h3>
                <p className="mb-3">
                  Ovi kolačići su neophodni za funkcioniranje web stranice i ne mogu se isključiti.
                  Obično se postavljaju samo kao odgovor na vaše radnje, kao što su postavljanje
                  sigurnosnih postavki, prijava ili popunjavanje obrazaca.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left border-b">Naziv kolačića</th>
                        <th className="px-4 py-2 text-left border-b">Svrha</th>
                        <th className="px-4 py-2 text-left border-b">Trajanje</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 border-b">desknco-gdpr-consent</td>
                        <td className="px-4 py-2 border-b">Pamti vašu privolu za kolačiće</td>
                        <td className="px-4 py-2 border-b">365 dana</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border-b">session_id</td>
                        <td className="px-4 py-2 border-b">Održava vašu sesiju aktivnom</td>
                        <td className="px-4 py-2 border-b">Sesija</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Functional Cookies */}
              <div className="bg-gray-50 p-6 rounded-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  3.2 Funkcionalni kolačići (Functional Cookies)
                </h3>
                <p className="mb-3">
                  Ovi kolačići omogućuju poboljšane funkcionalnosti i personalizaciju, kao što su
                  video zapisi i chat alati. Mogu ih postaviti mi ili treće strane čije smo
                  usluge dodali na našu stranicu.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left border-b">Naziv kolačića</th>
                        <th className="px-4 py-2 text-left border-b">Svrha</th>
                        <th className="px-4 py-2 text-left border-b">Trajanje</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 border-b">language_preference</td>
                        <td className="px-4 py-2 border-b">Pamti vaš odabir jezika</td>
                        <td className="px-4 py-2 border-b">30 dana</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border-b">user_preferences</td>
                        <td className="px-4 py-2 border-b">Pamti vaše postavke</td>
                        <td className="px-4 py-2 border-b">90 dana</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="bg-gray-50 p-6 rounded-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  3.3 Analitički kolačići (Analytics Cookies)
                </h3>
                <p className="mb-3">
                  Ovi kolačići nam omogućuju da brojimo posjete i izvore prometa kako bismo mogli
                  mjeriti i poboljšati izvedbu naše stranice. Pomažu nam da saznamo koje su stranice
                  najpopularnije i najmanje popularne te da vidimo kako se posjetitelji kreću po stranici.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left border-b">Naziv kolačića</th>
                        <th className="px-4 py-2 text-left border-b">Pružatelj</th>
                        <th className="px-4 py-2 text-left border-b">Svrha</th>
                        <th className="px-4 py-2 text-left border-b">Trajanje</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 border-b">_ga</td>
                        <td className="px-4 py-2 border-b">Google Analytics</td>
                        <td className="px-4 py-2 border-b">Razlikuje korisnike</td>
                        <td className="px-4 py-2 border-b">2 godine</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border-b">_gid</td>
                        <td className="px-4 py-2 border-b">Google Analytics</td>
                        <td className="px-4 py-2 border-b">Razlikuje korisnike</td>
                        <td className="px-4 py-2 border-b">24 sata</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border-b">_gat</td>
                        <td className="px-4 py-2 border-b">Google Analytics</td>
                        <td className="px-4 py-2 border-b">Ograničava broj zahtjeva</td>
                        <td className="px-4 py-2 border-b">1 minuta</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="bg-gray-50 p-6 rounded-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  3.4 Marketinški kolačići (Marketing Cookies)
                </h3>
                <p className="mb-3">
                  Ovi kolačići mogu biti postavljeni putem naše stranice od strane naših
                  oglašivačkih partnera. Mogu se koristiti za izradu profila vaših interesa i
                  prikazivanje relevantnih oglasa na drugim stranicama.
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full bg-white border border-gray-200">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="px-4 py-2 text-left border-b">Naziv kolačića</th>
                        <th className="px-4 py-2 text-left border-b">Pružatelj</th>
                        <th className="px-4 py-2 text-left border-b">Svrha</th>
                        <th className="px-4 py-2 text-left border-b">Trajanje</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-2 border-b">_fbp</td>
                        <td className="px-4 py-2 border-b">Facebook</td>
                        <td className="px-4 py-2 border-b">Ciljani oglasi</td>
                        <td className="px-4 py-2 border-b">90 dana</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-2 border-b">IDE</td>
                        <td className="px-4 py-2 border-b">Google</td>
                        <td className="px-4 py-2 border-b">Praćenje oglasa</td>
                        <td className="px-4 py-2 border-b">13 mjeseci</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Kolačići treće strane
            </h2>
            <p className="mb-4">
              Naša web stranica može sadržavati ugrađene sadržaje ili povezivati se s uslugama
              treće strane koje mogu postavljati vlastite kolačiće. Ove treće strane uključuju:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong className="text-gray-900">Google Analytics:</strong> Za analizu prometa na web stranici
                <br />
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} text-sm`}
                >
                  Politika privatnosti Google Analytics
                </a>
              </li>
              <li>
                <strong className="text-gray-900">Google Maps:</strong> Za prikaz lokacija
                <br />
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} text-sm`}
                >
                  Politika privatnosti Google Maps
                </a>
              </li>
              <li>
                <strong className="text-gray-900">OfficeRnD:</strong> Za rezervacijski sustav
                <br />
                <a
                  href="https://www.officernd.com/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${linkClass} text-sm`}
                >
                  Politika privatnosti OfficeRnD
                </a>
              </li>
              <li>
                <strong className="text-gray-900">Društvene mreže:</strong> Instagram, LinkedIn, X (Twitter)
              </li>
            </ul>
            <p className="mt-4">
              Ne kontroliramo kolačiće koje postavljaju treće strane. Za više informacija o
              njihovim kolačićima, molimo posjetite njihove web stranice.
            </p>
          </section>

          {/* Section 5 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Kako upravljati kolačićima?
            </h2>
            <p className="mb-4">
              Možete kontrolirati i/ili izbrisati kolačiće prema želji. Imate nekoliko opcija:
            </p>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-sm">
                <h3 className="font-bold text-gray-900 mb-2">5.1 Putem našeg bannera za privolu</h3>
                <p>
                  Kada prvi put posjetite našu web stranicu, prikazat će vam se banner koji vam
                  omogućuje prihvaćanje ili odbijanje kolačića.
                </p>
              </div>

              <div className="bg-gray-50 p-4 rounded-sm">
                <h3 className="font-bold text-gray-900 mb-2">5.2 Putem postavki preglednika</h3>
                <p className="mb-2">
                  Većina web preglednika omogućuje vam kontrolu kolačića putem postavki.
                  Upute za popularne preglednike:
                </p>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>
                    <a
                      href="https://support.google.com/chrome/answer/95647"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Google Chrome
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Mozilla Firefox
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Safari
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Microsoft Edge
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-sm">
                <h3 className="font-bold text-gray-900 mb-2">5.3 Isključivanje Google Analytics</h3>
                <p>
                  Možete isključiti Google Analytics instaliranjem{" "}
                  <a
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    dodatka za isključivanje
                  </a>
                  .
                </p>
              </div>
            </div>

            <div className="border-l-2 border-gray-900 bg-gray-50 p-4 mt-4">
              <p className="text-sm">
                <strong className="text-gray-900">Napomena:</strong> Isključivanje kolačića može utjecati na
                funkcionalnost web stranice i može onemogućiti neke značajke.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Promjene politike kolačića
            </h2>
            <p>
              Ovu politiku kolačića možemo povremeno ažurirati kako bismo odražavali promjene u
              kolačićima koje koristimo ili iz drugih operativnih, pravnih ili regulatornih razloga.
              Molimo vas da redovito pregledate ovu stranicu kako biste ostali informirani o našoj
              upotrebi kolačića.
            </p>
          </section>

          {/* Section 7 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Više informacija
            </h2>
            <p className="mb-4">
              Za više informacija o kolačićima, posjetite:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <a
                  href="https://www.allaboutcookies.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  All About Cookies
                </a>
              </li>
              <li>
                <a
                  href="https://www.youronlinechoices.eu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Your Online Choices (EU)
                </a>
              </li>
            </ul>
          </section>

          {/* Section 8 */}
          <section className="border-t border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Kontakt
            </h2>
            <p className="mb-4">
              Ako imate pitanja o našoj upotrebi kolačića, kontaktirajte nas:
            </p>
            <div className="bg-gray-50 p-6 rounded-sm">
              <p><strong className="text-gray-900">The Office Company d.o.o.</strong></p>
              <p>Desk&Co</p>
              <p>Email: <a href="mailto:recepcija@desknco.com" className={linkClass}>recepcija@desknco.com</a></p>
              <p>Telefon: +385 1 7730 093</p>
            </div>
            <p className="mt-4 text-sm">
              Za dodatne informacije o zaštiti podataka, pogledajte našu{" "}
              <Link href={route("privacy")} className={linkClass}>
                Politiku privatnosti
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
