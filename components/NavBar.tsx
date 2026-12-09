"use client";

import { useState, useEffect, useRef } from "react";
import DesknCo from "@/components/logo/DesknCo";
import { route } from "@/content/routes";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { BsArrowRight, BsTelephone } from "react-icons/bs";
import MobileMenu from "@/components/MobileMenu";

// Import your service images
import dugorocniImage from "@/assets/images/longTerm.webp";
import dnevniImage from "@/assets/images/dayRent.webp";
import sobeImage from "@/assets/images/meetingRoom.webp";
import virtualniImage from "@/assets/images/reception.webp";
import businessClubImage from "@/assets/images/businessClub.webp";

const NavBar = () => {
  const [isOpen, setOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);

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
      image: dugorocniImage,
      link: route("longTerm"),
    },
    {
      title: "Dnevni najam",
      price: "od 60 € / dan",
      description: "Dnevni najam ureda",
      image: dnevniImage,
      link: route("dailyRent"),
    },
    {
      title: "Sobe za sastanke",
      price: "od 40 € / sat",
      description: "Opremljena soba za sastanke do 8 osoba",
      image: sobeImage,
      link: route("meetingRooms"),
    },
    {
      title: "Virtualni Ured",
      price: "od 55 € / mjesečno",
      description: "Profesionalna poslovna adresa i podrška",
      image: virtualniImage,
      link: route("virtualOffice"),
    },
    {
      title: "Business Club Membership",
      price: "od 110 € / mjesečno",
      description: "Ekskluzivan pristup coworking prostoru",
      image: businessClubImage,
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
          className={`relative flex items-center justify-between w-full lg:px-8 px-4 transition-all duration-300 ${
            scrolled
              ? "py-3 bg-black/65 backdrop-blur-md border-b border-white/10"
              : "py-5 bg-gradient-to-b from-black/60 via-black/20 to-transparent"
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
                className=""
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
              >
                <button className="px-4 py-2 rounded-full text-[13.5px] font-medium text-white/85 hover:text-white hover:bg-white/10 transition-colors">
                  Proizvodi i Usluge
                </button>

                {/* Dropdown Menu - Positioned Absolutely */}
                <AnimatePresence>
                  {showDropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[884px]"
                      style={{ transformOrigin: "top center" }}
                    >
                      <div className="bg-black/80 backdrop-blur-xl border border-white/15 rounded-2xl p-8">
                        <div className="grid grid-cols-3 gap-4">
                          {services.map((service, index) => (
                            <Link
                              key={index}
                              href={service.link}
                              className="group"
                              onClick={() => setShowDropdown(false)}
                            >
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                              >
                                {/* Image with Text Overlay */}
                                <div className="relative h-40 overflow-hidden">
                                  <Image
                                    src={service.image}
                                    alt={service.title}
                                    fill
                                    sizes="270px"
                                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                                  />
                                  {/* Dark gradient overlay */}
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                  {/* Text Content Over Image */}
                                  <div className="absolute bottom-0 left-0 right-0 p-4">
                                    <h4 className="text-white font-bold text-sm mb-1 drop-shadow-lg">
                                      {service.title}
                                    </h4>
                                    <p className="text-black font-semibold text-xs bg-white/90 inline-block px-2 py-1 rounded">
                                      {service.price}
                                    </p>
                                  </div>
                                </div>
                              </motion.div>
                            </Link>
                          ))}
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
