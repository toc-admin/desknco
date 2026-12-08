"use client";

import Link from "next/link";
import { route } from "@/content/routes";
import { useState } from "react";
import { FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { BsArrowRight, BsEnvelope, BsTelephone, BsGeoAlt } from "react-icons/bs";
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

  return (
    <footer className="bg-night border-t border-white/10 text-cream">
      <div className="shell">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 lg:py-24">
          {/* Top Section - Brand & Newsletter */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16 pb-16 border-b border-white/10">
            {/* Left - Brand */}
            <div>
              <div className="mb-6">
                <DesknCo width={160} height={50} color="white" />
              </div>
              <p className="text-lg text-cream-dim font-light mb-8 max-w-md leading-relaxed">
                Moderni uredski prostori u povijesnoj zgradi TOZ-a. Gdje se rađaju ideje i gradi budućnost.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:recepcija@desknco.com" className="flex items-center gap-3 text-cream-dim hover:text-cream transition-colors">
                  <BsEnvelope className="w-5 h-5 text-moss-light" />
                  <span>recepcija@desknco.com</span>
                </a>
                <a href="tel:+38517730093" className="flex items-center gap-3 text-cream-dim hover:text-cream transition-colors">
                  <BsTelephone className="w-5 h-5 text-moss-light" />
                  <span>+385 1 7730 093</span>
                </a>
                <div className="flex items-center gap-3 text-cream-dim">
                  <BsGeoAlt className="w-5 h-5 text-moss-light" />
                  <span>Poljačka 56, 10000 Zagreb</span>
                </div>
              </div>
            </div>

            {/* Right - Newsletter */}
            <div className="lg:ml-auto lg:max-w-[500px] lg:w-full">
              <h3 className="text-2xl font-light text-cream mb-3">Newsletter</h3>
              <p className="text-cream-dim font-light mb-6 leading-relaxed">
                Primajte najnovije vijesti, ponude i savjete za poduzetnike direktno u inbox.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="relative mb-4">
                <input
                  type="email"
                  placeholder="Vaša email adresa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="glass-panel w-full rounded-full px-6 py-4 pr-14 text-cream placeholder:text-cream-dim/50 focus:outline-none focus:border-white/25 transition-colors"
                  required
                />
                <button
                  type="submit"
                  aria-label="Prijavi se na newsletter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-moss hover:bg-moss-deep hover:brightness-110 active:scale-[0.98] rounded-full flex items-center justify-center transition-colors"
                >
                  <BsArrowRight className="w-5 h-5 text-cream" />
                </button>
              </form>

              {status && (
                <p className="text-sm text-moss-light">{status}</p>
              )}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Services */}
            <div>
              <h4 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Usluge
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.link}
                      className="text-cream-dim font-light hover:text-cream transition-colors"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Brzi linkovi
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.link}
                      className="text-cream-dim font-light hover:text-cream transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Pravno
              </h4>
              <ul className="space-y-3">
                {legal.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.link}
                      className="text-cream-dim font-light hover:text-cream transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Working Hours */}
            <div>
              <h4 className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Pratite nas
              </h4>
              <div className="flex items-center gap-3 mb-6">
                <a
                  href="https://www.instagram.com/desknco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="glass-panel w-10 h-10 rounded-full flex items-center justify-center text-cream-dim hover:text-cream hover:bg-white/10 transition-colors"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/desknco"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="glass-panel w-10 h-10 rounded-full flex items-center justify-center text-cream-dim hover:text-cream hover:bg-white/10 transition-colors"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/DesknCo"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="glass-panel w-10 h-10 rounded-full flex items-center justify-center text-cream-dim hover:text-cream hover:bg-white/10 transition-colors"
                >
                  <FaXTwitter className="w-5 h-5" />
                </a>
              </div>

              <div>
                <p className="text-sm text-cream mb-2">Radno vrijeme</p>
                <p className="text-sm text-cream-dim font-light">Pon - Pet: 08:00 - 17:00</p>
                <p className="text-sm text-cream-dim font-light">Pristup 24/7 za članove</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-cream-dim/70">
              © {new Date().getFullYear()} Desk&Co. Sva prava pridržana.
            </p>
            <p className="text-sm text-cream-dim/70">
              Izrada:{" "}
              <a
                href="https://www.ninefold.eu"
                target="_blank"
                rel="noopener"
                className="hover:text-cream transition-colors"
              >
                Ninefold
              </a>
            </p>
            <div className="flex items-center gap-2 text-sm text-cream-dim/70">
              <span>Izrađeno s</span>
              <span className="text-red">❤</span>
              <span>u Zagrebu</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
