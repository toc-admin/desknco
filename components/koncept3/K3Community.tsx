import Image from "next/image";
import type { StaticImageData } from "next/image";
import { route } from "@/content/routes";
import K3Reveal from "./K3Reveal";
import { display, Highlight, MicroLabel, PillLink } from "./K3Ui";

import businessClub from "@/assets/images/businessClub.webp";
import dnc05 from "@/assets/images/dnc-05.webp";
import dnc14 from "@/assets/images/dnc-14.webp";
import pens from "@/assets/images/pens.webp";
import building from "@/assets/images/building.webp";

type CollagePhoto = {
  src: StaticImageData;
  alt: string;
  /* statične pozicije i rotacije — razbacani kolaž iz reference */
  wrapper: string;
  ratio: string;
  sizes: string;
};

const collage: CollagePhoto[] = [
  {
    src: businessClub,
    alt: "Druženje članova u business clubu",
    wrapper: "left-[2%] top-[6%] w-[36%] -rotate-6 z-10",
    ratio: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 24rem, 36vw",
  },
  {
    src: dnc14,
    alt: "Zajednički ručak članova kluba",
    wrapper: "right-[4%] top-0 w-[32%] rotate-[5deg]",
    ratio: "aspect-[4/3]",
    sizes: "(min-width: 1024px) 21rem, 32vw",
  },
  {
    src: dnc05,
    alt: "Razgovor uz kavu u zajedničkom prostoru",
    wrapper: "left-[34%] top-[30%] w-[27%] rotate-[3deg] z-20",
    ratio: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 18rem, 27vw",
  },
  {
    src: building,
    alt: "Zgrada TOZ-a, Poljačka 56",
    wrapper: "left-[6%] bottom-0 w-[26%] rotate-2",
    ratio: "aspect-[3/4]",
    sizes: "(min-width: 1024px) 17rem, 26vw",
  },
  {
    src: pens,
    alt: "Olovke — nasljeđe Tvornice olovaka Zagreb",
    wrapper: "right-[12%] bottom-[4%] w-[22%] -rotate-3 z-10",
    ratio: "aspect-square",
    sizes: "(min-width: 1024px) 15rem, 22vw",
  },
];

export default function K3Community() {
  return (
    <section className="overflow-hidden px-6 py-28 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <MicroLabel>Zajednica</MicroLabel>
        <h2
          className={`${display} mt-6 text-3xl leading-[1.12] sm:text-4xl md:text-5xl`}
        >
          Članstvo nije transakcija.{" "}
          <Highlight>Ono se stekne s vremenom.</Highlight>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-[#211E16]/80">
          Business Club okuplja ljude koji rade ozbiljno, bez žurbe. Networking
          večeri, radionice i zajednički ručkovi — dvaput mjesečno.
        </p>
        <div className="mt-9">
          <PillLink href={route("businessClub")}>Saznaj više o Clubu</PillLink>
        </div>
      </div>

      <div className="relative mx-auto mt-20 aspect-[5/4] max-w-5xl sm:aspect-[16/10] md:mt-24">
        {collage.map((photo, i) => (
          <div
            key={photo.alt}
            className={`absolute ${photo.wrapper} transform-gpu`}
          >
            <K3Reveal delay={i * 0.08}>
              <div
                className={`relative overflow-hidden rounded-xl shadow-md md:rounded-2xl ${photo.ratio}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={photo.sizes}
                  className="object-cover"
                />
              </div>
            </K3Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
