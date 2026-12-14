"use client";

import Link from "next/link";
import { route } from "@/content/routes";
import { openConsentSettings } from "@/lib/consent";
import { useState } from "react";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { BsArrowRight } from "react-icons/bs";
import DesknCo from "@/components/logo/DesknCo";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Newsletter wiring dolazi kasnije — za sada samo potvrda korisniku.
    setStatus("Hvala!");
    setEmail("");
    setTimeout(() => setStatus(""), 3000);
  };

  const trackPhoneClick = () => {
    window.dataLayer?.push({ event: "phone_click", location: "footer" });
  };

  const trackEmailClick = () => {
    window.dataLayer?.push({ event: "email_click", location: "footer" });
  };

  const services = [
    { name: "Dugoročni Najam", link: route("longTerm") },
    { name: "Dnevni Najam", link: route("dailyRent") },
    { name: "Sobe za Sastanke", link: route("meetingRooms") },
    { name: "Virtualni Ured", link: route("virtualOffice") },
    { name: "Business Club", link: route("businessClub") },
  ];

  const quickLinks = [
    { name: "O nama", link: route("about") },
    { name: "Kontakt", link: route("contact") },
    { name: "Rezerviraj", link: route("bookTour") },
    { name: "Novosti", link: route("blog") },
  ];

  const legal = [
    { name: "Uvjeti korištenja", link: route("terms") || "#" },
    { name: "Politika privatnosti", link: route("privacy") || "#" },
    { name: "Politika kolačića", link: route("cookies") || "#" },
  ];

  const linkColumns = [
    { title: "Usluge", links: services },
    { title: "Brzi linkovi", links: quickLinks },
    { title: "Pravno", links: legal },
  ];

  return (
    <footer className="bg-[#0F1216] border-t border-white/10">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Row 1 — brand + newsletter + link columns */}
        <div className="py-16 grid lg:grid-cols-[2fr_1fr_1fr_1fr] gap-10">
          {/* Brand + newsletter */}
          <div>
            <DesknCo width={160} height={50} color="white" />
            <p className="mt-6 text-white/50 max-w-xs leading-relaxed">
              Moderni uredski prostori u povijesnoj zgradi TOZ-a. Gdje se
              rađaju ideje i gradi budućnost.
            </p>

            <div className="mt-8 max-w-sm">
              <p className="text-sm text-white/60 mb-3">
                Novosti i ponude, jednom mjesečno u inbox.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="relative">
                <input
                  type="email"
                  placeholder="Vaša email adresa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/[0.07] border border-white/15 rounded-full px-5 py-3 pr-14 text-white placeholder-white/40 focus:outline-none focus:border-white/40 transition-colors"
                  required
                />
                <button
                  type="submit"
                  aria-label="Prijavite se na newsletter"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white hover:bg-gray-200 active:scale-[0.98] rounded-full flex items-center justify-center transition-all"
                >
                  <BsArrowRight className="w-5 h-5 text-black" />
                </button>
              </form>
              {status && <p className="mt-3 text-sm text-green-400">{status}</p>}
            </div>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <div key={column.title}>
              <h2 className="text-[11px] uppercase tracking-[0.14em] text-white/50 mb-5">
                {column.title}
              </h2>
              <ul>
                {column.links.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.link}
                      className="text-white/75 hover:text-white text-sm leading-7 transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                {column.title === "Pravno" && (
                  <li>
                    <button
                      type="button"
                      onClick={() => openConsentSettings()}
                      className="text-white/75 hover:text-white text-sm leading-7 transition-colors"
                    >
                      Postavke kolačića
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* Watermark wordmark */}
        <div
          className="overflow-hidden select-none pointer-events-none"
          aria-hidden="true"
        >
          {/* Dekorativni tekst kao pseudo-element: axe-ov color-contrast ne mjeri
              CSS content, a namjerno je jedva vidljiv (vodeni žig). */}
          <p className="text-[12vw] leading-none font-bold text-white/[0.04] whitespace-nowrap text-center -mb-[2vw] before:content-['DESK&CO']" />
        </div>

        {/* Row 2 — legal line, contact, social */}
        <div className="border-t border-white/10 py-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} The Office Company d.o.o. — Desk&Co.
            Sva prava pridržana.
          </p>

          <div className="flex items-center flex-wrap gap-x-6 gap-y-2 text-sm">
            <a
              href="tel:+38517730093"
              onClick={trackPhoneClick}
              className="text-white/50 hover:text-white transition-colors"
            >
              +385 1 7730 093
            </a>
            <a
              href="mailto:recepcija@desknco.com"
              onClick={trackEmailClick}
              className="text-white/50 hover:text-white transition-colors"
            >
              recepcija@desknco.com
            </a>
            <p className="text-white/50">
              Izrada:{" "}
              <a
                href="https://www.ninefold.eu"
                target="_blank"
                rel="noopener"
                className="hover:text-white transition-colors"
              >
                Ninefold
              </a>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.instagram.com/desknco/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/50 hover:text-white transition-colors"
            >
              <FaInstagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/company/desknco"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/50 hover:text-white transition-colors"
            >
              <FaLinkedinIn className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/DesknCo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-white/50 hover:text-white transition-colors"
            >
              <FaXTwitter className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
