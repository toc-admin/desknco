import Image from "next/image";

import buildingImage from "@/assets/images/building.webp";

/** Full-bleed filozofija: zgrada preko cijele širine, bijeli caps naslov u dva stepenasta reda. */
export default function K4Philosophy() {
  return (
    <section className="relative h-[70vh] w-full overflow-hidden md:h-[85vh]">
      <Image
        src={buildingImage}
        alt="Zgrada Tvornice olovaka Zagreb, dom Desk&Co prostora"
        fill
        sizes="100vw"
        className="object-cover"
        placeholder="blur"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/20"
      />

      <p className="absolute left-5 top-8 text-[11px] uppercase tracking-[0.2em] text-white md:left-8 md:top-10">
        Naša filozofija
      </p>

      <div className="absolute bottom-8 left-5 right-5 md:bottom-12 md:left-8">
        <h2 className="text-4xl font-medium uppercase leading-[0.95] tracking-tight text-white md:text-6xl lg:text-7xl">
          <span className="block">Prostor koji</span>
          <span className="block pl-[10%]">Radi za vas</span>
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-white/80">
          Arhitektura, svjetlo i mir — promišljeno do detalja, bez kompromisa.
        </p>
      </div>
    </section>
  );
}
