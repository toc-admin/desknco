"use client";

import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { BsArrowRight } from "react-icons/bs";
import { route, type PageId } from "@/content/routes";

import longTermImage from "@/assets/images/longTerm.webp";
import dayRentImage from "@/assets/images/dayRent.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import receptionImage from "@/assets/images/reception.webp";
import businessClubImage from "@/assets/images/businessClub.webp";

type ServiceRow = {
  pageId: PageId;
  name: string;
  description: string;
  price: string;
  priceUnit: string;
  image: StaticImageData;
};

const services: ServiceRow[] = [
  {
    pageId: "longTerm",
    name: "Dugoročni najam",
    description: "Privatni opremljeni uredi za timove od 1 do 12 osoba",
    price: "od 560 €",
    priceUnit: "mjesečno",
    image: longTermImage,
  },
  {
    pageId: "dailyRent",
    name: "Dnevni najam",
    description: "Privatni ured na dan, bez ugovorne obveze",
    price: "od 60 €",
    priceUnit: "dnevno",
    image: dayRentImage,
  },
  {
    pageId: "meetingRooms",
    name: "Sobe za sastanke",
    description: "Opremljene prostorije do 8 osoba, ekran i bijela ploča",
    price: "od 40 €",
    priceUnit: "po satu",
    image: meetingRoomImage,
  },
  {
    pageId: "virtualOffice",
    name: "Virtualni ured",
    description: "Poslovna adresa i primanje pošte u centru poslovanja",
    price: "od 55 €",
    priceUnit: "mjesečno",
    image: receptionImage,
  },
  {
    pageId: "businessClub",
    name: "Business Club",
    description: "Coworking članstvo s networking događajima",
    price: "od 110 €",
    priceUnit: "mjesečno",
    image: businessClubImage,
  },
];

const FeaturedServices = () => {
  return (
    <section className="bg-night py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream">
            Usluge i cijene
          </h2>
          <p className="text-cream-dim font-light max-w-sm md:text-right">
            Bez skrivenih troškova — režije, čišćenje i internet su uključeni.
          </p>
        </div>

        <ul className="border-t border-white/10">
          {services.map((service) => (
            <li key={service.pageId} className="border-b border-white/10">
              <Link
                href={route(service.pageId)}
                className="group grid grid-cols-[1fr_auto_auto] md:grid-cols-[1.4fr_2fr_auto_6rem_auto] items-center gap-x-6 gap-y-1 py-6 md:py-7 md:px-4 md:-mx-4 rounded-2xl hover:bg-white/5 transition-colors"
              >
                <span className="text-xl md:text-2xl font-light text-cream">
                  {service.name}
                </span>
                <span className="hidden md:block text-cream-dim font-light">
                  {service.description}
                </span>
                <span className="text-right">
                  <span className="block text-lg md:text-xl text-moss-light whitespace-nowrap">
                    {service.price}
                  </span>
                  <span className="block text-sm text-cream-dim/60">
                    {service.priceUnit}
                  </span>
                </span>
                {/* Thumbnail usluge — ulazi tek na hover retka */}
                <span className="hidden md:block relative w-24 h-24 rounded-xl overflow-hidden opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition duration-300 ease-out">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover"
                    aria-hidden="true"
                  />
                </span>
                <BsArrowRight
                  className="text-cream text-xl transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default FeaturedServices;
