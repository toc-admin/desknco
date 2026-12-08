import Image from "next/image";
import { route } from "@/content/routes";
import K3Reveal from "./K3Reveal";
import { display, focusRing, Highlight, MicroLabel, PillLink } from "./K3Ui";

import heroImage from "@/assets/images/heroImage.webp";
import meetingRoom from "@/assets/images/meetingRoom.webp";
import dayRent from "@/assets/images/dayRent.webp";

export default function K3Visit() {
  return (
    <section className="px-6 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2 md:gap-20">
        <div>
          <MicroLabel>Ne treba sve vidjeti</MicroLabel>
          <h2
            className={`${display} mt-6 text-3xl leading-[1.12] sm:text-4xl md:text-[2.75rem]`}
          >
            Ponešto se vidi izvana.{" "}
            <Highlight>Najbolje se vidi iznutra.</Highlight>
          </h2>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#211E16]/80">
            Obilazak traje dvadesetak minuta, radnim danom od 9 do 16 sati.
            Vodi vas recepcija — bez prezentacije, bez pritiska.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <PillLink variant="moss" href={route("bookTour")}>
              Rezerviraj obilazak
            </PillLink>
            <a
              href="tel:+38517730093"
              className={`rounded-sm font-medium underline-offset-4 hover:underline ${focusRing}`}
            >
              +385 1 7730 093
            </a>
          </div>
        </div>

        <div className="relative pb-10 pl-4 md:pl-0">
          <K3Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={heroImage}
                alt="Interijer Desk&Co prostora u zgradi TOZ-a"
                fill
                sizes="(min-width: 768px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </K3Reveal>

          {/* mali kolaž koji se preklapa preko donjeg lijevog ruba */}
          <div className="absolute -bottom-2 -left-2 w-32 sm:w-40 md:-left-8 md:w-44">
            <K3Reveal delay={0.15}>
              <div className="relative aspect-[4/3] -rotate-3 overflow-hidden rounded-xl shadow-md">
                <Image
                  src={meetingRoom}
                  alt="Soba za sastanke"
                  fill
                  sizes="11rem"
                  className="object-cover"
                />
              </div>
            </K3Reveal>
            <K3Reveal delay={0.25}>
              <div className="relative ml-8 mt-3 aspect-[4/3] rotate-2 overflow-hidden rounded-xl shadow-md">
                <Image
                  src={dayRent}
                  alt="Radno mjesto za dnevni najam"
                  fill
                  sizes="11rem"
                  className="object-cover"
                />
              </div>
            </K3Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
