"use client";

import { BsTelephone } from "react-icons/bs";

type LpFinalProps = {
  lpSlug: string;
  heading: string;
  subheading?: string;
};

/**
 * Tamna završna traka: poziv na akciju koji skrola na formu u heroju
 * (#lp-forma) + praćeni telefonski link s lokacijom `${lpSlug}_final`.
 */
const LpFinal = ({ lpSlug, heading, subheading }: LpFinalProps) => {
  const trackPhoneClick = () => {
    window.dataLayer?.push({
      event: "phone_click",
      location: `${lpSlug}_final`,
    });
  };

  return (
    <section className="bg-[#0F1216]">
      <div className="w-[min(92%,1800px)] mx-auto py-16 md:py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-white max-w-2xl text-balance">
          {heading}
        </h2>
        {subheading && (
          <p className="mt-4 text-lg text-white/60 max-w-xl">{subheading}</p>
        )}

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
          <a
            href="#lp-forma"
            className="inline-flex items-center justify-center bg-white text-black rounded-full px-8 py-4 font-semibold active:scale-[0.98] hover:bg-gray-100 transition-all"
          >
            Pošaljite upit →
          </a>
          <a
            href="tel:+38517730093"
            onClick={trackPhoneClick}
            className="inline-flex items-center gap-2 font-semibold text-white/80 underline underline-offset-4 decoration-white/30 hover:text-white hover:decoration-white transition-colors"
          >
            <BsTelephone className="w-4 h-4" aria-hidden="true" />
            +385 1 7730 093
          </a>
        </div>
      </div>
    </section>
  );
};

export default LpFinal;
