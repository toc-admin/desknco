import Link from "next/link";
import { BsArrowRight, BsHouseDoor } from "react-icons/bs";
import { route } from "@/content/routes";

const NotFoundContent = () => {
  const quickLinks = [
    {
      title: "Naslovna",
      description: "Povratak na početnu stranicu",
      link: route("home"),
    },
    {
      title: "Dugoročni najam",
      description: "Privatni uredi za timove",
      link: route("longTerm"),
    },
    {
      title: "Sobe za sastanke",
      description: "Meeting prostorije",
      link: route("meetingRooms"),
    },
    {
      title: "Kontakt",
      description: "Kontaktirajte nas",
      link: route("contact"),
    },
  ];

  return (
    <section className="bg-white min-h-screen flex flex-col justify-center pt-36 md:pt-40 pb-24 md:pb-32">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Giant 404 backdrop + overlaid content */}
        <div className="relative py-10 md:py-16 text-center">
          <span
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center text-[36vw] md:text-[20vw] font-bold text-gray-100 leading-none"
          >
            404
          </span>

          <div className="relative">
            {/* Kicker — centered */}
            <div
              className="mb-6 flex items-center gap-4 max-w-md mx-auto"
              aria-hidden="true"
            >
              <span className="h-px flex-1 bg-gray-200" />
              <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                Greška 404
              </span>
              <span className="h-px flex-1 bg-gray-200" />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Stranica nije{" "}
              <span className="font-editorial italic font-medium">
                pronađena
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
              Ups! Izgleda da ste zalutali. Stranica koju tražite ne postoji
              ili je premještena.
            </p>

            {/* Pills */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href={route("home")}
                className="group inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-semibold hover:bg-gray-800 active:scale-[0.98] transition-all duration-300"
              >
                <BsHouseDoor className="w-5 h-5" aria-hidden="true" />
                Povratak na početnu
                <BsArrowRight
                  className="group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={route("contact")}
                className="inline-flex items-center justify-center border border-gray-300 text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-black hover:border-black hover:text-white active:scale-[0.98] transition-all duration-300"
              >
                Kontaktirajte nas
              </Link>
            </div>
          </div>
        </div>

        {/* Quick links — hairline rows */}
        <div className="mt-16 md:mt-24 max-w-3xl mx-auto w-full">
          <div className="mb-6 flex items-center gap-4" aria-hidden="true">
            <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
              Ili istražite naše usluge
            </span>
            <span className="h-px flex-1 bg-gray-200" />
          </div>

          <div>
            {quickLinks.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="group flex items-center gap-6 border-t border-gray-200 last:border-b py-5 text-left"
              >
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-gray-900 group-hover:underline underline-offset-4 decoration-2">
                    {link.title}
                  </h2>
                  <p className="mt-0.5 text-sm text-gray-500">
                    {link.description}
                  </p>
                </div>
                <BsArrowRight
                  className="w-5 h-5 shrink-0 text-gray-900 group-hover:translate-x-2 transition-transform duration-300"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NotFoundContent;
