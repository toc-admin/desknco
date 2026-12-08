import Image from "next/image";
import { route } from "@/content/routes";
import K3Reveal from "./K3Reveal";
import { display, Highlight, MicroLabel, PillLink } from "./K3Ui";

import reception from "@/assets/images/reception.webp";
import office from "@/assets/images/office.webp";
import businessClub from "@/assets/images/businessClub.webp";
import meetingRoom from "@/assets/images/meetingRoom.webp";
import dnc13 from "@/assets/images/dnc-13.webp";

/* Razvedena traka od 5 fotografija — srednja najviša, vanjske se gube iza rubova */
const strip = [
  {
    src: reception,
    alt: "Recepcija Desk&Co u zgradi TOZ-a",
    ratio: "aspect-[4/5]",
    offset: "-translate-y-4 md:-translate-y-8",
  },
  {
    src: office,
    alt: "Privatni ured s dnevnim svjetlom",
    ratio: "aspect-[3/4]",
    offset: "translate-y-5 md:translate-y-10",
  },
  {
    src: businessClub,
    alt: "Business club lounge",
    ratio: "aspect-[2/3]",
    offset: "-translate-y-1 md:-translate-y-2",
  },
  {
    src: meetingRoom,
    alt: "Soba za sastanke",
    ratio: "aspect-[3/4]",
    offset: "translate-y-6 md:translate-y-12",
  },
  {
    src: dnc13,
    alt: "Detalj interijera Desk&Co",
    ratio: "aspect-[4/5]",
    offset: "-translate-y-5 md:-translate-y-10",
  },
];

export default function K3Hero() {
  return (
    <section className="overflow-hidden pb-28 pt-14 md:pb-36 md:pt-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <MicroLabel>Privatni poslovni klub — zgrada TOZ-a, od 1937.</MicroLabel>
        <h1
          className={`${display} mt-7 text-[2.5rem] leading-[1.18] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]`}
        >
          Privatan ured, <Highlight>ne i izoliran.</Highlight>
          <br />
          Mirna strana poslovanja.
        </h1>
        <div className="mt-10">
          <PillLink href={route("bookTour")}>Rezerviraj obilazak</PillLink>
        </div>
      </div>

      <div className="relative left-1/2 mt-16 w-[160vw] -translate-x-1/2 sm:w-[135vw] md:mt-24 lg:w-[125vw]">
        <div className="grid grid-cols-5 items-center gap-3 md:gap-5">
          {strip.map((photo, i) => (
            <div key={photo.alt} className={photo.offset}>
              <K3Reveal delay={i * 0.07}>
                <div
                  className={`relative overflow-hidden rounded-xl md:rounded-2xl ${photo.ratio}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={i === 2}
                    sizes="(min-width: 1024px) 25vw, 32vw"
                    className="object-cover"
                  />
                </div>
              </K3Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
