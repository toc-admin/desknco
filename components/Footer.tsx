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
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 lg:py-24">
          {/* Top Section - Brand & Newsletter */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16 pb-16 border-b border-gray-800">
            {/* Left - Brand */}
            <div>
              <div className="mb-6">
                <DesknCo width={160} height={50} color="white" />
              </div>
              <p className="text-xl text-gray-400 mb-8 max-w-md leading-relaxed">
                Moderni uredski prostori u povijesnoj zgradi TOZ-a. Gdje se rađaju ideje i gradi budućnost.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a href="mailto:recepcija@desknco.com" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <BsEnvelope className="w-5 h-5" />
                  <span>recepcija@desknco.com</span>
                </a>
                <a href="tel:+38517730093" className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors">
                  <BsTelephone className="w-5 h-5" />
                  <span>+385 1 7730 093</span>
                </a>
                <div className="flex items-center gap-3 text-gray-400">
                  <BsGeoAlt className="w-5 h-5" />
                  <span>Poljačka 56, 10000 Zagreb</span>
                </div>
              </div>
            </div>

            {/* Right - Newsletter */}
            <div className="lg:ml-auto lg:max-w-[500px]">
              <h3 className="text-2xl font-bold mb-3">Newsletter</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Primajte najnovije vijesti, ponude i savjete za poduzetnike direktno u inbox.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="relative mb-4">
                <input
                  type="email"
                  placeholder="Vaša email adresa"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-full px-6 py-4 pr-14 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white hover:bg-gray-200 rounded-full flex items-center justify-center transition-colors"
                >
                  <BsArrowRight className="w-5 h-5 text-gray-900" />
                </button>
              </form>

              {status && (
                <p className="text-sm text-green-400">{status}</p>
              )}
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {/* Services */}
            <div>
              <h4 className="text-lg font-bold mb-4">Usluge</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href={service.link}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-bold mb-4">Brzi linkovi</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.link}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-lg font-bold mb-4">Pravno</h4>
              <ul className="space-y-3">
                {legal.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.link}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Working Hours */}
            <div>
              <h4 className="text-lg font-bold mb-4">Pratite nas</h4>
              <div className="flex items-center gap-3 mb-6">
                <a
                  href="https://www.instagram.com/desknco/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/company/desknco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
                >
                  <FaLinkedinIn className="w-5 h-5" />
                </a>
                <a
                  href="https://x.com/DesknCo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-colors"
                >
                  <FaXTwitter className="w-5 h-5" />
                </a>
              </div>

              <div>
                <p className="text-sm font-semibold text-white mb-2">Radno vrijeme</p>
                <p className="text-sm text-gray-400">Pon - Pet: 08:00 - 17:00</p>
                <p className="text-sm text-gray-400">Pristup 24/7 za članove</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} Desk&Co. Sva prava pridržana.
            </p>
            <p className="text-sm text-gray-400">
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
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span>Izrađeno s</span>
              <span className="text-red-500">❤</span>
              <span>u Zagrebu</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
