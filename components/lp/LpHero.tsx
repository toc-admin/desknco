import Image, { type StaticImageData } from "next/image";
import { FaCheck } from "react-icons/fa";
import { GOOGLE_RATING } from "@/content/testimonials";
import LpLeadForm from "./LpLeadForm";

type LpHeroProps = {
  image: StaticImageData;
  imageAlt: string;
  /** H1 — stranica složi JSX sa <em className="font-editorial italic font-medium"> dijelom. */
  title: React.ReactNode;
  bullets: string[];
  /** Npr. "od" */
  priceIntro?: string;
  /** Npr. "560 €" */
  price: string;
  /** Npr. "/ mj", "/ sat", "/ dan" */
  priceUnit: string;
  lpSlug: string;
  interestOptions: string[];
  defaultInterest: string;
  formTitle?: string;
};

/**
 * Hero za Ads landing stranice: dvostupčani raspored na lg — lijevo poruka i
 * cijena, desno lead forma u bijeloj kartici (vidljiva above the fold na
 * 1366×768). Tamna fotografija s overlayom kao na servisnim stranicama;
 * sav tekst je SSR-vidljiv, bez animacija.
 */
const LpHero = ({
  image,
  imageAlt,
  title,
  bullets,
  priceIntro = "od",
  price,
  priceUnit,
  lpSlug,
  interestOptions,
  defaultInterest,
  formTitle,
}: LpHeroProps) => {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/75"></div>
      </div>

      <div className="relative z-10 w-[min(92%,1800px)] mx-auto pt-24 pb-12 lg:pb-14 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
        {/* Lijevo — poruka */}
        <div>
          <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-5">
            Desk&amp;Co · Zgrada TOZ-a, Zagreb
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-[1.08] text-balance">
            {title}
          </h1>

          <ul className="mt-6 space-y-2.5">
            {bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-3 text-white/90"
              >
                <FaCheck
                  className="w-4 h-4 mt-1 shrink-0 text-white"
                  aria-hidden="true"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <p className="mt-7 flex items-baseline gap-2">
            <span className="text-lg text-white/70">{priceIntro}</span>
            <span className="text-4xl md:text-5xl font-bold text-white">
              {price}
            </span>
            <span className="text-lg text-white/70">{priceUnit}</span>
          </p>

          <p className="mt-6 text-sm text-white/80">
            ★ {GOOGLE_RATING.score} na Googleu · 50+ tvrtki · Odgovaramo isti
            radni dan
          </p>
        </div>

        {/* Desno — lead forma */}
        <div
          id="lp-forma"
          className="w-full max-w-md lg:ml-auto bg-white border border-black/10 shadow-sm rounded-2xl p-6 scroll-mt-24"
        >
          <LpLeadForm
            lpSlug={lpSlug}
            interestOptions={interestOptions}
            defaultInterest={defaultInterest}
            title={formTitle}
          />
        </div>
      </div>
    </section>
  );
};

export default LpHero;
