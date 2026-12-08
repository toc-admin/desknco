"use client";

import { motion, AnimatePresence, type Variants } from "motion/react";
import Link from "next/link";
import { route } from "@/content/routes";
import { useState } from "react";
import { BsChevronDown, BsArrowRight } from "react-icons/bs";

const menuVars: Variants = {
  initial: {
    scaleY: 0,
  },
  animate: {
    scaleY: 1,
    transition: {
      duration: 0.5,
      ease: [0.12, 0, 0.39, 0],
    },
  },
  exit: {
    scaleY: 0,
    transition: {
      delay: 0.5,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const containerVars: Variants = {
  initial: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.04,
      staggerDirection: 1,
    },
  },
};

type MobileMenuProps = {
  closeMenu: () => void;
};

const MobileMenu = ({ closeMenu }: MobileMenuProps) => {
  const [showProducts, setShowProducts] = useState(false);

  const mainLinks = [
    { title: "Naslovna", href: route("home") },
    { title: "Kontakt", href: route("contact") },
    { title: "O Nama", href: route("about") },
    { title: "Novosti", href: route("blog") },
  ];

  const productLinks = [
    {
      title: "Dugoročni Najam",
      href: route("longTerm"),
      price: "od 560€/mj",
      description: "Privatni uredi za timove",
    },
    {
      title: "Dnevni Najam",
      href: route("dailyRent"),
      price: "od 60€/dan",
      description: "Fleksibilni uredski prostor",
    },
    {
      title: "Sobe za Sastanke",
      href: route("meetingRooms"),
      price: "od 40€/sat",
      description: "Meeting prostorije do 8 osoba",
    },
    {
      title: "Virtualni Ured",
      href: route("virtualOffice"),
      price: "od 55€/mj",
      description: "Poslovna adresa u TOZ-u",
    },
    {
      title: "Business Club",
      href: route("businessClub"),
      price: "od 110€/mj",
      description: "Coworking membership",
    },
  ];

  return (
    <motion.div
      variants={menuVars}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ zIndex: 9997 }}
      className="fixed left-0 top-0 h-full w-full origin-top bg-night/95 backdrop-blur-xl pt-20"
    >
      <div className="flex h-full flex-col p-8 overflow-y-auto">
        <motion.div
          variants={containerVars}
          initial="initial"
          animate="open"
          exit="initial"
          className="flex flex-col justify-center flex-1 gap-2"
        >
          {/* Main Links */}
          {mainLinks.map((link, index) => (
            <div key={index} className="overflow-hidden">
              <MobileNavLink
                title={link.title}
                href={link.href}
                closeMobMenu={closeMenu}
              />
            </div>
          ))}

          {/* Products Dropdown */}
          <div className="overflow-hidden">
            <motion.div
              variants={mobileLinkVars}
              className="border-b border-white/10 pb-2"
            >
              <button
                onClick={() => setShowProducts(!showProducts)}
                className="w-full flex items-center justify-between text-cream text-2xl font-light py-4 hover:text-cream-dim transition-colors"
              >
                <span>Proizvodi i Usluge</span>
                <motion.div
                  animate={{ rotate: showProducts ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <BsChevronDown className="w-6 h-6" />
                </motion.div>
              </button>

              <AnimatePresence>
                {showProducts && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 space-y-2 pt-2 pb-4">
                      {productLinks.map((product, idx) => (
                        <Link
                          key={idx}
                          href={product.href}
                          onClick={closeMenu}
                          className="group block bg-white/5 hover:bg-white/10 rounded-xl p-4 transition-all"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-cream font-light text-lg mb-1">
                                {product.title}
                              </h3>
                              <p className="text-cream-dim text-sm font-light mb-2">
                                {product.description}
                              </p>
                              <p className="text-moss-light text-sm">
                                {product.price}
                              </p>
                            </div>
                            <BsArrowRight className="w-5 h-5 text-cream-dim/60 group-hover:text-cream group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8 space-y-4"
        >
          <Link
            href={route("bookTour")}
            onClick={closeMenu}
            className="block w-full text-center bg-moss text-cream py-4 rounded-full font-medium text-lg hover:bg-moss-deep hover:brightness-110 active:scale-[0.98]"
          >
            Rezerviraj Obilazak
          </Link>
          <a
            href="https://members.desknco.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center glass-panel text-cream py-4 rounded-full font-light text-lg hover:bg-white/10 active:scale-[0.98]"
          >
            Login
          </a>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center space-y-2"
        >
          <a
            href="mailto:recepcija@desknco.com"
            className="block text-cream-dim hover:text-cream transition-colors text-sm"
          >
            recepcija@desknco.com
          </a>
          <a
            href="tel:+38517730093"
            className="block text-cream-dim hover:text-cream transition-colors text-sm"
          >
            +385 1 7730 093
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default MobileMenu;

type MobileNavLinkProps = {
  title: string;
  href: string;
  closeMobMenu: () => void;
};

const MobileNavLink = ({ title, href, closeMobMenu }: MobileNavLinkProps) => {
  return (
    <motion.div
      variants={mobileLinkVars}
      className="text-2xl text-cream font-light border-b border-white/10"
    >
      <Link
        onClick={closeMobMenu}
        href={href}
        className="block py-4 hover:text-cream-dim transition-colors"
      >
        {title}
      </Link>
    </motion.div>
  );
};

const mobileLinkVars: Variants = {
  initial: {
    y: "30vh",
    transition: {
      duration: 0.5,
      ease: [0.37, 0, 0.63, 1],
    },
  },
  open: {
    y: 0,
    transition: {
      ease: [0, 0.55, 0.45, 1],
      duration: 0.7,
    },
  },
};
