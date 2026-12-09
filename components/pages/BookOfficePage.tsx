"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { IconType } from "react-icons";
import { route } from "@/content/routes";
import { BsClock, BsCalendar3, BsCheckCircle } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import OfficeRndEmbed from "@/components/embeds/OfficeRndEmbed";

const OFFICES_BOOKING_URL =
  "https://e-commerce.officernd.com/deskandco/search-results?type=hotdesk&listingType=resource&minPrice=0&maxPrice=500&periodStart=2025-10-23T06%3A00%3A00.000Z&periodEnd=2025-10-23T07%3A00%3A00.000Z&language=en-us";

type Benefit = {
  icon: IconType;
  title: string;
  description: string;
};

const BookOfficePage = () => {
  const benefits: Benefit[] = [
    {
      icon: BsClock,
      title: "Fleksibilno rezerviranje",
      description: "Po satu ili danu",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Različite veličine",
      description: "Za 1-12 osoba",
    },
    {
      icon: BsCheckCircle,
      title: "Sve uključeno",
      description: "Internet, oprema, čišćenje",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Rezervacija ureda
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Pronađite i rezervirajte svoj{" "}
              <span className="font-editorial italic font-medium">ured</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Odaberite datum, vrijeme i veličinu prostora. Rezervirajte u
              nekoliko klikova.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <benefit.icon className="w-10 h-10 text-gray-900 mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking System Section */}
      <section className="pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="bg-gray-50 rounded-3xl p-6 md:p-8 shadow-xl">
            <div className="text-center mb-6">
              <BsCalendar3 className="w-10 h-10 text-gray-900 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Odaberite datum i prostor
              </h2>
              <p className="text-gray-600">
                Pregledajte dostupnost i rezervirajte odmah
              </p>
            </div>

            {/* iframe Container */}
            <OfficeRndEmbed src={OFFICES_BOOKING_URL} title="Offices Booking" />

            {/* Help Text */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-gray-700 text-center">
                💡 <strong>Savjet:</strong> Odaberite datum i vrijeme, zatim
                pregledajte dostupne prostore. Za pomoć kontaktirajte nas na{" "}
                <a
                  href="tel:+38517730093"
                  onClick={() =>
                    window.dataLayer?.push({
                      event: "phone_click",
                      location: "book_office",
                    })
                  }
                  className="text-blue-600 hover:underline"
                >
                  +385 1 7730 093
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            Trebate pomoć?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Ne možete pronaći slobodan termin?
              </h3>
              <p className="text-gray-600 mb-4">
                Kontaktirajte nas direktno i pomoći ćemo vam pronaći najbolje
                rješenje.
              </p>
              <a
                href="tel:+38517730093"
                onClick={() =>
                  window.dataLayer?.push({
                    event: "phone_click",
                    location: "book_office",
                  })
                }
                className="text-blue-600 font-semibold hover:underline"
              >
                Nazovite nas: +385 1 7730 093
              </a>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Trebate dugoročni najam?
              </h3>
              <p className="text-gray-600 mb-4">
                Za dugoročni najam ureda nudimo specijalne uvjete i cijene.
              </p>
              <Link
                href={route("longTerm")}
                className="text-blue-600 font-semibold hover:underline"
              >
                Saznaj više →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BookOfficePage;
