"use client";

import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import { route, type PageId } from "@/content/routes";

type ServiceRow = {
  pageId: PageId;
  name: string;
  description: string;
  price: string;
  priceUnit: string;
};

const services: ServiceRow[] = [
  {
    pageId: "longTerm",
    name: "Dugoročni najam",
    description: "Privatni opremljeni uredi za timove od 1 do 12 osoba",
    price: "od 560 €",
    priceUnit: "mjesečno",
  },
  {
    pageId: "dailyRent",
    name: "Dnevni najam",
    description: "Privatni ured na dan, bez ugovorne obveze",
    price: "od 60 €",
    priceUnit: "dnevno",
  },
  {
    pageId: "meetingRooms",
    name: "Sobe za sastanke",
    description: "Opremljene prostorije do 8 osoba, ekran i bijela ploča",
    price: "od 40 €",
    priceUnit: "po satu",
  },
  {
    pageId: "virtualOffice",
    name: "Virtualni ured",
    description: "Poslovna adresa i primanje pošte u centru poslovanja",
    price: "od 55 €",
    priceUnit: "mjesečno",
  },
  {
    pageId: "businessClub",
    name: "Business Club",
    description: "Coworking članstvo s networking događajima",
    price: "od 110 €",
    priceUnit: "mjesečno",
  },
];

const FeaturedServices = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">
            Usluge i cijene
          </h2>
          <p className="text-gray-500 max-w-sm md:text-right">
            Bez skrivenih troškova — režije, čišćenje i internet su uključeni.
          </p>
        </div>

        <ul className="border-t border-gray-200">
          {services.map((service) => (
            <li key={service.pageId} className="border-b border-gray-200">
              <Link
                href={route(service.pageId)}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[2fr_3fr_1fr_auto] items-center gap-x-6 gap-y-1 py-7 md:py-8 hover:bg-gray-50 transition-colors md:px-4 md:-mx-4"
              >
                <span className="text-xl md:text-2xl font-bold text-ink">
                  {service.name}
                </span>
                <span className="hidden md:block text-gray-500">
                  {service.description}
                </span>
                <span className="text-right">
                  <span className="block text-lg md:text-xl font-bold text-ink whitespace-nowrap">
                    {service.price}
                  </span>
                  <span className="block text-sm text-gray-400">
                    {service.priceUnit}
                  </span>
                </span>
                <BsArrowRight
                  className="text-ink text-xl transition-transform duration-300 group-hover:translate-x-1"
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
