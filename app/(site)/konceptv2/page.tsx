import type { Metadata } from "next";
import Image from "next/image";
import { Libre_Caslon_Display, Hanken_Grotesk } from "next/font/google";
import { route } from "@/content/routes";
import heroImage from "@/assets/images/heroImage.webp";
import office from "@/assets/images/office.webp";
import pens from "@/assets/images/pens.webp";
import reception from "@/assets/images/reception.webp";
import OfferSwitcher from "@/components/konceptv2/OfferSwitcher";
import "./hallmark.css";

const caslon = Libre_Caslon_Display({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  variable: "--font-caslon",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Koncept v2 — Desk&Co",
  description:
    "Servisirani uredi Desk&Co u zgradi TOZ-a iz 1937. na Poljačkoj 56 u Zagrebu.",
  robots: { index: false, follow: false },
};

const hallmarkStamp = `/* Hallmark · shape: Marquee Hero · genre: editorial · theme: Loom · job: book · hero: Counter · nav: project chrome · footer: project chrome · posture: committed · v2.0.0 */`;

export default function KonceptV2Page() {
  return (
    <main className={`hm2 ${caslon.variable} ${hanken.variable}`}>
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />
      <style dangerouslySetInnerHTML={{ __html: hallmarkStamp }} />

      <section className="hero">
        <div className="hero-media" aria-hidden="true">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            placeholder="empty"
          />
        </div>
        <div className="container hero-grid">
          <div className="hero-text">
            <h1>Ured u staroj tvornici olovaka</h1>
            <p className="lead">
              Servisirani uredi Desk&amp;Co u zgradi TOZ-a iz 1937., Poljačka
              56, Zagreb.
            </p>
          </div>
          <aside className="sheet" aria-label="Obilasci prostora">
            <h2 className="sheet-title">Obilasci prostora</h2>
            <dl className="sheet-rows">
              <div className="sheet-row">
                <dt>Termini</dt>
                <dd>radnim danom od 9 do 16 h</dd>
              </div>
              <div className="sheet-row">
                <dt>Trajanje</dt>
                <dd>20 minuta</dd>
              </div>
              <div className="sheet-row">
                <dt>Telefon</dt>
                <dd>
                  <a href="tel:+38517730093">+385 1 7730 093</a>
                </dd>
              </div>
            </dl>
            <a className="btn" href={route("bookTour")}>
              Rezerviraj obilazak
            </a>
            <p className="sheet-aside">
              Prostor vam pokazuje naša recepcija, bez žurbe.
            </p>
          </aside>
        </div>
      </section>

      <section className="offer container" id="cjenik">
        <div className="offer-head">
          <h2>Uredi, sobe i članstva</h2>
          <p className="lead">
            Sve su cijene konačne, bez skrivenih troškova i dugih ugovora.
          </p>
        </div>
        <OfferSwitcher />
      </section>

      <section className="room">
        <figure className="photo">
          <Image
            src={office}
            alt="Privatni ured s hrastovim parketom i šest radnih mjesta"
            sizes="100vw"
            loading="lazy"
          />
        </figure>
        <p className="caption container">
          Privatni ured za šest osoba: Haworth stolci, hrastov parket, mir.
        </p>
      </section>

      <section className="included container">
        <div className="included-head">
          <h2>Jedan račun, cijeli ured</h2>
          <p className="lead">
            Režije, čišćenje, recepcija, Haworth namještaj, čajne kuhinje,
            tuševi i spremište za bicikle.
          </p>
        </div>
        <div className="figures">
          <div>
            <b className="num">55</b>
            <span>privatnih ureda</span>
          </div>
          <div>
            <b className="num">
              2.300&nbsp;m<sup>2</sup>
            </b>
            <span>uredskog prostora</span>
          </div>
          <div>
            <b className="num">24/7</b>
            <span>pristup prostoru</span>
          </div>
          <div>
            <b className="num">1&nbsp;Gbps</b>
            <span>internet</span>
          </div>
        </div>
      </section>

      <section className="heritage container">
        <div className="heritage-grid">
          <div className="heritage-text">
            <h2>Tvornica olovaka, od 1937.</h2>
            <p>
              U ovim su se halama desetljećima izrađivale TOZ-ove olovke.
              Visoki stropovi, veliki prozori i tvornički mir danas nose 55
              privatnih ureda.
            </p>
            <a className="link" href={route("about")}>
              O nama i zgradi
            </a>
          </div>
          <figure className="heritage-fig">
            <div className="photo">
              <Image
                src={pens}
                alt="TOZ-ove olovke u boji s natpisom Tvornica olovaka"
                sizes="(min-width: 60rem) 40vw, 100vw"
                loading="lazy"
              />
            </div>
            <figcaption className="caption">
              TOZ-ove olovke iz nekadašnje proizvodnje.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="visit container">
        <div className="visit-grid">
          <div>
            <h2>Dođite na obilazak</h2>
            <div className="visit-sheet">
            <dl className="visit-rows">
              <div className="visit-row">
                <dt>Adresa</dt>
                <dd>Poljačka 56, Zagreb</dd>
              </div>
              <div className="visit-row">
                <dt>Termini</dt>
                <dd>radnim danom, od 9 do 16 sati</dd>
              </div>
              <div className="visit-row">
                <dt>Telefon</dt>
                <dd>
                  <a href="tel:+38517730093">+385 1 7730 093</a>
                </dd>
              </div>
              <div className="visit-row">
                <dt>E-pošta</dt>
                <dd>
                  <a href="mailto:recepcija@desknco.com">
                    recepcija@desknco.com
                  </a>
                </dd>
              </div>
            </dl>
            <div className="visit-actions">
              <a className="btn" href={route("bookTour")}>
                Rezerviraj obilazak
              </a>
              <a className="link" href={route("contact")}>
                Pošaljite upit
              </a>
            </div>
            <p className="visit-note">Google ocjena 4.9 (7 recenzija).</p>
            </div>
          </div>
          <figure className="photo">
            <Image
              src={reception}
              alt="Zajednički prostor s recepcijom i radnim mjestima"
              sizes="(min-width: 60rem) 40vw, 100vw"
              loading="lazy"
              style={{ objectPosition: "65% 50%" }}
            />
          </figure>
        </div>
      </section>
    </main>
  );
}
