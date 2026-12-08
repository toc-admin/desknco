"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { route } from "@/content/routes";
import MobileMenu from "@/components/MobileMenu";

const links = [
  { href: route("home"), label: "Naslovna" },
  { href: route("longTerm"), label: "Uredi" },
  { href: route("meetingRooms"), label: "Sobe za sastanke" },
  { href: route("about"), label: "O nama" },
  { href: route("contact"), label: "Kontakt" },
];

const NavBarGlass = () => {
  const pathname = usePathname();
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[9999]">
        <div className="shell pt-5 flex items-center justify-between gap-4">
          <Link
            href={route("home")}
            className="text-cream font-semibold tracking-tight text-lg"
          >
            Desk&Co
          </Link>

          <nav className="hidden lg:flex glass-panel rounded-full p-1.5">
            {links.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-5 py-2 rounded-full text-sm transition-colors ${
                    active ? "text-cream" : "text-cream-dim hover:text-cream"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-white/15"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={route("bookTour")}
              className="hidden sm:block bg-moss text-cream font-medium text-sm px-5 py-2.5 rounded-full hover:bg-moss-deep hover:scale-[1.03] active:scale-[0.98] transition-transform"
            >
              Rezerviraj obilazak
            </Link>
            <button
              onClick={() => setOpen(!isOpen)}
              aria-label={isOpen ? "Zatvori izbornik" : "Otvori izbornik"}
              className="lg:hidden glass-panel rounded-full w-11 h-11 flex items-center justify-center"
            >
              <span className="relative block w-5 h-3">
                <span
                  className={`absolute left-0 block h-[1.5px] w-5 bg-cream transition-all duration-300 ${
                    isOpen ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-5 bg-cream transition-all duration-300 ${
                    isOpen ? "top-1/2 -rotate-45" : "bottom-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && <MobileMenu closeMenu={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

export default NavBarGlass;
