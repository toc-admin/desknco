import transition from "../transition";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const CookiePolicy = () => {
  return (
    <>
      <Helmet>
        <title>Politika Kolačića - Desk&Co</title>
        <meta
          name="description"
          content="Politika kolačića Desk&Co - Saznajte kako koristimo kolačiće na našoj web stranici."
        />
      </Helmet>

      <div className="bg-white py-32 px-4 md:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Politika Kolačića
          </h1>
          
          <p className="text-gray-600 mb-8">
            Posljednje ažurirano: {new Date().toLocaleDateString('hr-HR')}
          </p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            {/* Section 1 */}
            <section>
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
            <section>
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
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                3. Vrste kolačića koje koristimo
              </h2>

              <div className="space-y-6">
                {/* Essential Cookies */}
                <div className="bg-gray-50 p-6 rounded-lg">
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
                <div className="bg-gray-50 p-6 rounded-lg">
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
                <div className="bg-gray-50 p-6 rounded-lg">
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
                <div className="bg-gray-50 p-6 rounded-lg">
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
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                4. Kolačići treće strane
              </h2>
              <p className="mb-4">
                Naša web stranica može sadržavati ugrađene sadržaje ili povezivati se s uslugama 
                treće strane koje mogu postavljati vlastite kolačiće. Ove treće strane uključuju:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Google Analytics:</strong> Za analizu prometa na web stranici
                  <br />
                  <a 
                    href="https://policies.google.com/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 underline text-sm"
                  >
                    Politika privatnosti Google Analytics
                  </a>
                </li>
                <li>
                  <strong>Google Maps:</strong> Za prikaz lokacija
                  <br />
                  <a 
                    href="https://policies.google.com/privacy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 underline text-sm"
                  >
                    Politika privatnosti Google Maps
                  </a>
                </li>
                <li>
                  <strong>OfficeRnD:</strong> Za rezervacijski sustav
                  <br />
                  <a 
                    href="https://www.officernd.com/privacy-policy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 underline text-sm"
                  >
                    Politika privatnosti OfficeRnD
                  </a>
                </li>
                <li>
                  <strong>Društvene mreže:</strong> Instagram, LinkedIn, X (Twitter)
                </li>
              </ul>
              <p className="mt-4">
                Ne kontroliramo kolačiće koje postavljaju treće strane. Za više informacija o 
                njihovim kolačićima, molimo posjetite njihove web stranice.
              </p>
            </section>

            {/* Section 5 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                5. Kako upravljati kolačićima?
              </h2>
              <p className="mb-4">
                Možete kontrolirati i/ili izbrisati kolačiće prema želji. Imate nekoliko opcija:
              </p>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">5.1 Putem našeg bannera za privolu</h3>
                  <p>
                    Kada prvi put posjetite našu web stranicu, prikazat će vam se banner koji vam 
                    omogućuje prihvaćanje ili odbijanje kolačića.
                  </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">5.2 Putem postavki preglednika</h3>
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
                        className="text-blue-600 underline"
                      >
                        Google Chrome
                      </a>
                    </li>
                    <li>
                      <a 
                        href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        Mozilla Firefox
                      </a>
                    </li>
                    <li>
                      <a 
                        href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        Safari
                      </a>
                    </li>
                    <li>
                      <a 
                        href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        Microsoft Edge
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold mb-2">5.3 Isključivanje Google Analytics</h3>
                  <p>
                    Možete isključiti Google Analytics instaliranjem{" "}
                    <a 
                      href="https://tools.google.com/dlpage/gaoptout" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      dodatka za isključivanje
                    </a>.
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mt-4">
                <p className="text-sm">
                  <strong>Napomena:</strong> Isključivanje kolačića može utjecati na 
                  funkcionalnost web stranice i može onemogućiti neke značajke.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section>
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
            <section>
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
                    className="text-blue-600 underline"
                  >
                    All About Cookies
                  </a>
                </li>
                <li>
                  <a 
                    href="https://www.youronlinechoices.eu/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    Your Online Choices (EU)
                  </a>
                </li>
              </ul>
            </section>

            {/* Section 8 */}
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                8. Kontakt
              </h2>
              <p className="mb-4">
                Ako imate pitanja o našoj upotrebi kolačića, kontaktirajte nas:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>The Office Company d.o.o.</strong></p>
                <p>Desk&Co</p>
                <p>Email: <a href="mailto:recepcija@desknco.com" className="text-blue-600 underline">recepcija@desknco.com</a></p>
                <p>Telefon: +385 1 7730 093</p>
              </div>
              <p className="mt-4 text-sm">
                Za dodatne informacije o zaštiti podataka, pogledajte našu{" "}
                <Link to="/politika-privatnosti" className="text-blue-600 underline">
                  Politiku privatnosti
                </Link>.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default transition(CookiePolicy);