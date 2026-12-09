import Image from "next/image";

import officeImage from "@/assets/images/office.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import receptionImage from "@/assets/images/reception.webp";
import K4Reveal from "./K4Reveal";

/**
 * Foto-triptih ispod heroa: 5fr / 4fr / 2.5fr, oštri rubovi, bez sjena.
 * Treća ćelija nosi NEXT-stil statistiku na fotografiji ("55 privatnih ureda").
 */
export default function K4Triptych() {
  return (
    <section aria-label="Fotografije prostora" className="mx-auto max-w-[1440px] px-5 py-4 md:px-8">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[5fr_4fr_2.5fr]">
        <K4Reveal className="relative h-[55vh] overflow-hidden md:h-[70vh]">
          <Image
            src={receptionImage}
            alt="Recepcija Desk&Co prostora u zgradi TOZ-a"
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
            placeholder="blur"
          />
          <p className="absolute bottom-5 left-5 text-[12px] uppercase tracking-[0.12em] text-white">
            Zgrada TOZ-a · od 1937.
          </p>
        </K4Reveal>

        <K4Reveal className="relative h-[55vh] overflow-hidden md:h-[70vh]" delay={0.1}>
          <Image
            src={officeImage}
            alt="Privatni ured u Desk&Co prostoru"
            fill
            sizes="(max-width: 768px) 100vw, 34vw"
            className="object-cover"
            placeholder="blur"
          />
          <p className="absolute left-5 top-5 border-l border-white pl-3 text-[12px] uppercase tracking-[0.12em] text-white">
            Desk&amp;Co | Privatni uredi
          </p>
        </K4Reveal>

        <K4Reveal className="relative h-[55vh] overflow-hidden md:h-[70vh]" delay={0.2}>
          <Image
            src={meetingRoomImage}
            alt="Soba za sastanke u Desk&Co prostoru"
            fill
            sizes="(max-width: 768px) 100vw, 22vw"
            className="object-cover"
            placeholder="blur"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent"
          />
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <p className="text-6xl font-light leading-none tracking-tight md:text-7xl">55</p>
            <p className="mt-2 text-[12px] uppercase tracking-[0.12em]">Privatnih ureda</p>
          </div>
        </K4Reveal>
      </div>
    </section>
  );
}
