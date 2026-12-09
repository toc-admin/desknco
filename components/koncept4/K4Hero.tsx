import K3Logo from "@/components/koncept3/K3Logo";

/**
 * Hero: troredni stepenasti caps naslov (svaki red uvučen dalje udesno),
 * sitni justified paragraf u gornjem desnom kutu, blijedi dekorativni
 * logotip dolje lijevo. Sve SSR-vidljivo, bez ulaznih animacija.
 */
export default function K4Hero() {
  return (
    <section className="relative bg-white">
      <div className="relative mx-auto w-full px-5 pb-6 pt-6 md:px-8 md:pb-8 md:pt-8">
        <p className="mb-5 ml-auto max-w-[300px] text-justify text-[13px] uppercase leading-relaxed tracking-wide text-[#121212]/70 md:absolute md:right-8 md:top-8 md:mb-0">
          Stvaramo urede koji povezuju ljude s prostorom, svjetlom i osjećajem mira — u srcu
          Zagreba.
        </p>

        <h1 className="text-[clamp(3rem,8.2vw,8.5rem)] font-light uppercase leading-[0.94] tracking-tight text-[#121212]">
          <span className="block">Prostor</span>
          <span className="block pl-[14%] text-[#8A7262]">S dušom</span>
          <span className="block pl-[28%]">Stvoren za rad</span>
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
