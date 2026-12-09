import { route } from "@/content/routes";
import { K4_FOCUS, K4ArrowLink } from "./K4Ui";

/** CTA traka: centrirani caps naslov i dva podcrtana linka — bez gumba, čista tipografija. */
export default function K4Cta() {
  return (
    <section className="border-t border-[#E5E5E5]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 text-center md:px-8 md:py-28">
        <h2 className="text-4xl font-medium uppercase tracking-tight text-[#121212] md:text-5xl lg:text-6xl">
          Dođite vidjeti prostor uživo
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#121212]/70">
          Obilazak traje 20 minuta. Radnim danom od 9 do 16 h.
        </p>
        <div className="mt-10 flex flex-wrap items-baseline justify-center gap-x-12 gap-y-5">
          <K4ArrowLink
            href={route("bookTour")}
            className="text-[14px] tracking-[0.08em] text-[#121212]"
          >
            Rezerviraj obilazak
          </K4ArrowLink>
          <a
            href="tel:+38517730093"
            className={`text-[14px] tracking-[0.08em] text-[#121212] underline decoration-1 underline-offset-4 transition-colors hover:text-[#8A7262] ${K4_FOCUS}`}
          >
            +385 1 7730 093
          </a>
        </div>
      </div>
    </section>
  );
}
