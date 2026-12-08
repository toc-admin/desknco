import Link from "next/link";
import Image from "next/image";
import { route } from "@/content/routes";
import pensImg from "@/assets/images/pens.webp";

const HeritageInterlude = () => {
  return (
    <section className="relative bg-night py-24 overflow-hidden">
      <div className="absolute inset-0 texture-lines" aria-hidden="true" />

      <div className="relative shell grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative overflow-hidden rounded-3xl aspect-[4/3] lg:aspect-[4/3]">
          <Image
            src={pensImg}
            alt="TOZ olovke — Tvornica olovaka Zagreb"
            fill
            sizes="(min-width: 1024px) 45vw, 92vw"
            className="object-cover"
          />
          <span className="glass-chip absolute bottom-4 left-4 text-cream text-xs px-3.5 py-1.5 rounded-full">
            TOZ, Poljačka 56
          </span>
        </div>

        <div>
          <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-cream-dim mb-6">
            <span
              className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block"
              aria-hidden="true"
            />
            Od 1937.
          </p>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-cream max-w-xl leading-[1.1]">
            Nekad su se ovdje izrađivale olovke. Danas se ovdje grade tvrtke.
          </h2>

          <p className="mt-6 text-cream-dim font-light leading-relaxed max-w-lg">
            Zgrada Tvornice olovaka Zagreb radila je od 1937. kao mjesto gdje
            se stvaralo rukama. Obnovili smo je pažljivo — visoki stropovi,
            industrijski detalji i puno dnevnog svjetla ostali su dio svakog
            radnog dana.
          </p>

          <Link
            href={route("about")}
            className="inline-block mt-9 glass-panel text-cream font-light px-7 py-3.5 rounded-full hover:bg-white/10 transition-colors"
          >
            Priča o TOZ-u
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeritageInterlude;
