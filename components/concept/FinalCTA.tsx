import Link from "next/link";
import { route } from "@/content/routes";

const FinalCTA = () => {
  return (
    <section className="bg-linen py-28">
      <div className="shell">
        <div className="relative overflow-hidden bg-night rounded-3xl px-6 py-20 md:py-24 text-center">
          <div className="absolute inset-0 texture-slats" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(61,91,69,0.28),transparent_65%)]"
            aria-hidden="true"
          />

          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-light tracking-[-0.02em] text-cream">
              Dođite vidjeti prostor uživo.
            </h2>
            <p className="mt-5 text-cream-dim font-light leading-relaxed max-w-md mx-auto">
              Obilazak traje 20 minuta. Radnim danom od 9 do 16 h.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={route("bookTour")}
                className="bg-moss text-cream font-medium px-7 py-3.5 rounded-full hover:bg-moss-deep transition-colors"
              >
                Rezerviraj obilazak
              </Link>
              <a
                href="tel:+38517730093"
                className="glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
              >
                Nazovite nas — +385 1 7730 093
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
