"use client";

import { useState, useEffect, useRef } from "react";
import DesknCo from "@/components/logo/DesknCo";
import { route } from "@/content/routes";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { BsTelephone } from "react-icons/bs";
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
          className={`flex items-center justify-between w-full lg:px-8 px-4 transition-all duration-300 ${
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

          {/* Navigation Container */}
          <div className={`hidden xl:flex items-center relative`}>
            {/* Navigation Links */}
            <div
              className="flex items-center gap-10 font-medium text-sm uppercase tracking-wider"
            >
              <Link href={route("home")}>
                <button className="text-white hover:text-gray-300 transition-colors">
                  Naslovna
                </button>
              </Link>

              <Link href={route("about")}>
                <button className="text-white hover:text-gray-300 transition-colors">
                  O Nama
                </button>
              </Link>

              {/* Products & Services Dropdown */}
              <div
                className=""
                onMouseEnter={() => setShowDropdown(true)}
                onMouseLeave={() => setShowDropdown(false)}
              >
                <button className="text-white hover:text-gray-300 transition-colors">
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
                      className="absolute top-full right-0 mt-2 w-[884px]"
                      style={{ transformOrigin: "top right" }}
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

              <Link href={route("contact")}>
                <button className="text-white hover:text-gray-300 transition-colors">
                  Kontakt
                </button>
              </Link>

              <Link href={route("blog")}>
                <button className="text-white hover:text-gray-300 transition-colors">
                  Novosti
                </button>
              </Link>

              <div className="flex items-center justify-end gap-3">
                <a
                  href="tel:+38517730093"
                  onClick={() =>
                    window.dataLayer?.push({
                      event: "phone_click",
                      location: "navbar",
                    })
                  }
                  className="flex items-center gap-2 text-white text-sm font-medium whitespace-nowrap normal-case tracking-normal hover:text-gray-300 transition-colors"
                  aria-label="Nazovite Desk&Co na +385 1 7730 093"
                >
                  <BsTelephone className="w-4 h-4" aria-hidden="true" />
                  +385 1 7730 093
                </a>

                <Link href={route("bookTour")}>
                  <button className="bg-white text-black rounded-full px-6 py-3 font-semibold text-sm normal-case tracking-normal hover:bg-gray-100 active:scale-[0.98] transition-all">
                    Rezerviraj Obilazak
                  </button>
                </Link>

                <Link href={"https://members.desknco.com/login"}>
                  <button className="border border-white/40 text-white rounded-full px-5 py-3 font-medium text-sm normal-case tracking-normal hover:bg-white hover:text-black transition-all">
                    Login
                  </button>
                </Link>
              </div>
            </div>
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
