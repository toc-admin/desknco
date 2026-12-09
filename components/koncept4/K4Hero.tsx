import K3Logo from "@/components/koncept3/K3Logo";

/**
 * Hero: troredni stepenasti caps naslov (svaki red uvučen dalje udesno),
 * sitni justified paragraf u gornjem desnom kutu, blijedi dekorativni
 * logotip dolje lijevo. Sve SSR-vidljivo, bez ulaznih animacija.
 */
export default function K4Hero() {
  return (
    <section className="relative overflow-hidden border-b border-[#E5E5E5] bg-white">
      <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-20 md:px-8 md:pb-32 md:pt-28">
        <div className="flex justify-end">
          <p className="max-w-[300px] text-justify text-[13px] uppercase leading-relaxed tracking-wide text-[#121212]/70">
            Stvaramo urede koji povezuju ljude s prostorom, svjetlom i osjećajem mira — u srcu
            Zagreba.
          </p>
        </div>

        <h1 className="mt-14 text-6xl font-medium uppercase leading-[0.95] tracking-tight text-[#121212] md:mt-20 md:text-7xl lg:text-[6.5rem]">
          <span className="block">Prostor</span>
          <span className="block pl-[15%] text-[#8A7262]">S dušom</span>
          <span className="block pl-[30%]">Stvoren za rad</span>
        </h1>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-10 text-[#121212] opacity-10"
      >
        <K3Logo className="h-56 w-auto md:h-80" />
      </div>
    </section>
  );
}
