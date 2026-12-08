import Link from "next/link";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { route, type PageId } from "@/content/routes";
import longTermImg from "@/assets/images/longTerm.webp";
import dayRentImg from "@/assets/images/dayRent.webp";
import meetingRoomImg from "@/assets/images/meetingRoom.webp";
import buildingImg from "@/assets/images/building.webp";
import businessClubImg from "@/assets/images/businessClub.webp";

type ServiceCard = {
  pageId: PageId;
  image: StaticImageData;
  name: string;
  forWhom: string;
  price: string;
  unit: string;
  /** lg grid je 6 kolona: gornji red 3 × span-2, donji red 2 × span-3 */
  span: "lg:col-span-2" | "lg:col-span-3";
  featured?: boolean;
};

const services: ServiceCard[] = [
  {
    pageId: "longTerm",
    image: longTermImg,
    name: "Privatni uredi",
    forWhom: "Za timove od 1 do 12 ljudi koji žele ured bez briga",
    price: "560 €",
    unit: "mjesečno",
    span: "lg:col-span-2",
    featured: true,
  },
  {
    pageId: "dailyRent",
    image: dayRentImg,
    name: "Dnevni najam",
    forWhom: "Za projektne dane i rad izvan kuće",
    price: "60 €",
    unit: "dnevno",
    span: "lg:col-span-2",
  },
  {
    pageId: "meetingRooms",
    image: meetingRoomImg,
    name: "Sobe za sastanke",
    forWhom: "Za sastanke s klijentima do 8 osoba",
    price: "40 €",
    unit: "po satu",
    span: "lg:col-span-2",
  },
  {
    pageId: "virtualOffice",
    image: buildingImg,
    name: "Virtualni ured",
    forWhom: "Za firme kojima treba poslovna adresa",
    price: "55 €",
    unit: "mjesečno",
    span: "lg:col-span-3",
  },
  {
    pageId: "businessClub",
    image: businessClubImg,
    name: "Business club",
    forWhom: "Za freelancere i neovisne profesionalce",
    price: "110 €",
    unit: "mjesečno",
    span: "lg:col-span-3",
  },
];

const ArrowIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ServicesDecision = () => {
  return (
    <section className="bg-linen py-24">
      <div className="shell">
        <p className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.14em] text-espresso/60 mb-6">
          <span
            className="w-1.5 h-1.5 rounded-full bg-moss inline-block"
            aria-hidden="true"
          />
          Usluge
        </p>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-light tracking-[-0.02em] text-espresso max-w-2xl">
            Odaberite način rada koji vam odgovara.
          </h2>
          <p className="text-espresso/70 font-light max-w-md leading-relaxed">
            Pet usluga, jedna adresa — od privatnog ureda za cijeli tim do
            poslovne adrese za vašu firmu.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service) => (
            <Link
              key={service.pageId}
              href={route(service.pageId)}
              className={`group flex flex-col bg-white/60 border border-espresso/[0.08] rounded-3xl p-3 pb-6 transition-colors hover:bg-white/90 ${service.span}`}
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 768px) 45vw, 92vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {service.featured && (
                  <span className="absolute top-3 left-3 bg-moss text-cream text-xs px-3.5 py-1.5 rounded-full">
                    Najtraženije
                  </span>
                )}
              </div>

              <div className="flex flex-col flex-1 px-3 pt-5">
                <h3 className="text-xl font-light text-espresso tracking-[-0.01em]">
                  {service.name}
                </h3>
                <p className="mt-1.5 text-sm text-espresso/60 font-light leading-relaxed max-w-xs">
                  {service.forWhom}
                </p>

                <div className="mt-6 pt-5 border-t border-espresso/[0.08] flex items-end justify-between gap-4">
                  <p className="text-espresso">
                    <span className="text-sm text-espresso/50 mr-1.5">od</span>
                    <span className="text-3xl font-light tracking-tight">
                      {service.price}
                    </span>
                    <span className="text-sm text-espresso/50 ml-1.5">
                      /{service.unit}
                    </span>
                  </p>
                  <span className="shrink-0 w-10 h-10 rounded-full border border-espresso/20 flex items-center justify-center text-espresso transition-colors group-hover:bg-moss group-hover:border-moss group-hover:text-cream">
                    <ArrowIcon />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesDecision;
