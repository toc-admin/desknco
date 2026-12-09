"use client";

import { useState, useEffect, useRef } from "react";
import DesknCo from "@/components/logo/DesknCo";
import { route } from "@/content/routes";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { BsArrowRight, BsBuilding, BsClock, BsEnvelope, BsPeople, BsStar, BsTelephone } from "react-icons/bs";
import MobileMenu from "@/components/MobileMenu";

const NavBar = () => {
  const [isOpen, setOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setShowDropdown(true);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setShowDropdown(false), 150);
  };

  // Handle navbar show/hide on scroll
  useEffect(() => {
    const handleScroll = () => {
      const latest = window.scrollY;
      const previous = lastScrollY.current;

      // Only hide after scrolling down past 100px
      if (latest > previous && latest > 100) {
        setHidden(true);
        setShowDropdown(false); // Close dropdown when hiding
      } else {
        setHidden(false);
      }

      setScrolled(latest > 40);
      lastScrollY.current = latest;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const services = [
    {
      title: "Dugoročni najam",
      price: "od 560 € / mjesečno",
      description: "Privatni uredi za timove od 2+ osoba",
      icon: BsBuilding,
      link: route("longTerm"),
    },
    {
      title: "Dnevni najam",
      price: "od 60 € / dan",
      description: "Dnevni najam ureda",
      icon: BsClock,
      link: route("dailyRent"),
    },
    {
      title: "Sobe za sastanke",
      price: "od 40 € / sat",
      description: "Opremljena soba za sastanke do 8 osoba",
      icon: BsPeople,
      link: route("meetingRooms"),
    },
    {
      title: "Virtualni Ured",
      price: "od 55 € / mjesečno",
      description: "Profesionalna poslovna adresa i podrška",
      icon: BsEnvelope,
      link: route("virtualOffice"),
    },
    {
      title: "Business Club Membership",
      price: "od 110 € / mjesečno",
      description: "Ekskluzivan pristup coworking prostoru",
      icon: BsStar,
      link: route("businessClub"),
    },
  ];

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        style={{ zIndex: 9999 }}
        className="fixed top-0 w-full"
      >
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className={`relative flex items-center justify-between transition-all duration-500 ${
            scrolled
              ? "mt-3 mx-auto w-[min(96%,1400px)] rounded-full bg-black/55 backdrop-blur-xl border border-white/10 shadow-xl shadow-black/20 py-2.5 px-4 lg:px-6"
              : "w-full py-5 lg:px-8 px-4 bg-gradient-to-b from-black/60 via-black/20 to-transparent"
          }`}
        >
          {/* Logo */}
          <div className="flex items-center">
            <Link href={route("home")}>
              <div className="relative overflow-hidden">
                <motion.div
                  key="full-logo"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <DesknCo width={152} height={48} color="white" />
                </motion.div>
              </div>
            </Link>
          </div>

          {/* Centrirana staklena kapsula s linkovima */}
          <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-white/[0.07] backdrop-blur-md px-2 py-1.5">
              <Link
                href={route("home")}
                className="px-4 py-2 rounded-full text-[13.5px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                Naslovna
              </Link>

              <Link
                href={route("about")}
                className="px-4 py-2 rounded-full text-[13.5px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                O Nama
              </Link>

              {/* Products & Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleClose}
              >
                <button
                  className={`px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors ${
                    showDropdown
                      ? "text-white bg-white/10"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  }`}
                >
                  Proizvodi i Usluge
                </button>

              {/* Mega dropdown — pripojen punoj širini navbara */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, x: "-50%" }}
                    animate={{ opacity: 1, y: 0, x: "-50%" }}
                    exit={{ opacity: 0, y: 8, x: "-50%" }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onMouseEnter={openDropdown}
                    onMouseLeave={scheduleClose}
                    className="hidden xl:block absolute left-1/2 top-[calc(100%+14px)] w-[560px]"
                    style={{ transformOrigin: "top center" }}
                  >
                    <div className="bg-black/75 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
                      <ul className="p-2">
                        {services.map((service, index) => {
                          const Icon = service.icon;
                          return (
                            <li key={index}>
                              <Link
                                href={service.link}
                                onClick={() => setShowDropdown(false)}
                                className="group flex items-center gap-4 rounded-xl px-3.5 py-3 hover:bg-white/10 transition-colors"
                              >
                                <span className="w-10 h-10 shrink-0 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/70 group-hover:text-white transition-colors">
                                  <Icon className="w-4 h-4" aria-hidden="true" />
                                </span>
                                <span className="flex-1 min-w-0">
                                  <span className="block text-white font-semibold text-sm leading-snug">
                                    {service.title}
                                  </span>
                                  <span className="block text-white/50 text-xs mt-0.5 truncate">
                                    {service.description}
                                  </span>
                                </span>
                                <span className="text-white/70 text-[13px] whitespace-nowrap tabular-nums">
                                  {service.price}
                                </span>
                                <BsArrowRight
                                  className="w-3.5 h-3.5 text-white/0 -ml-1 group-hover:text-white/70 group-hover:translate-x-0.5 transition-all"
                                  aria-hidden="true"
                                />
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="border-t border-white/10 px-5 py-3.5 flex items-center justify-between gap-4">
                        <span className="text-white/55 text-[13px]">
                          Niste sigurni što vam treba? Obilazak traje 20 minuta.
                        </span>
                        <Link
                          href={route("bookTour")}
                          onClick={() => setShowDropdown(false)}
                          className="text-white text-[13px] font-semibold whitespace-nowrap hover:underline underline-offset-4"
                        >
                          Rezerviraj obilazak →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>

              <Link
                href={route("contact")}
                className="px-4 py-2 rounded-full text-[13.5px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                Kontakt
              </Link>

              <Link
                href={route("blog")}
                className="px-4 py-2 rounded-full text-[13.5px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors"
              >
                Novosti
              </Link>

          </div>

          {/* Desni klaster: telefon · CTA · Login */}
          <div className="hidden xl:flex items-center gap-3">
            <a
              href="tel:+38517730093"
              onClick={() =>
                window.dataLayer?.push({ event: "phone_click", location: "navbar" })
              }
              title="+385 1 7730 093"
              aria-label="Nazovite Desk&Co na +385 1 7730 093"
              className="w-11 h-11 rounded-full border border-white/20 bg-white/[0.07] backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
            >
              <BsTelephone className="w-4 h-4" aria-hidden="true" />
            </a>

            <Link
              href={route("bookTour")}
              className="group flex items-center gap-3 bg-white text-black rounded-full pl-6 pr-1.5 py-1.5 font-semibold text-sm hover:shadow-lg hover:shadow-black/20 active:scale-[0.98] transition-all"
            >
              Rezerviraj obilazak
              <span className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <BsArrowRight aria-hidden="true" />
              </span>
            </Link>

            <span className="h-5 w-px bg-white/20 mx-1" aria-hidden="true" />
            <Link
              href="https://members.desknco.com/login"
              className="text-[13.5px] font-medium text-white/60 hover:text-white transition-colors pr-1"
            >
              Login
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <div className="xl:hidden flex">
            <button
              type="button"
              aria-label={isOpen ? "Zatvori izbornik" : "Otvori izbornik"}
              aria-expanded={isOpen}
              onClick={() => setOpen(!isOpen)}
              className="relative flex h-12 w-12 items-center justify-center"
            >
              <span
                className={`absolute block h-[2px] w-7 rounded-full bg-white transition-all duration-300 ease-in-out ${
                  isOpen ? "rotate-45" : "-translate-y-[5px]"
                }`}
              />
              <span
                className={`absolute block h-[2px] w-7 rounded-full bg-white transition-all duration-300 ease-in-out ${
                  isOpen ? "-rotate-45" : "translate-y-[5px]"
                }`}
              />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && <MobileMenu closeMenu={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default NavBar;
