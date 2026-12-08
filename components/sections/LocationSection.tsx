"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { AiOutlineCar } from "react-icons/ai";
import { MdOutlinePedalBike } from "react-icons/md";
import { PiShowerLight } from "react-icons/pi";
import { HiOutlineUserGroup } from "react-icons/hi";

type Amenity = {
  icon: IconType;
  text: string;
};

const LocationSection = () => {
  const amenities: Amenity[] = [
    {
      icon: AiOutlineCar,
      text: "Privatni parking",
    },
    {
      icon: MdOutlinePedalBike,
      text: "Spremište za bicikle",
    },
    {
      icon: PiShowerLight,
      text: "Tuševi",
    },
    {
      icon: HiOutlineUserGroup,
      text: "Event space",
    },
  ];

  const transport = [
    { line: "300 m", type: "Udaljena stanica za vlak" },
    { line: "5 min", type: "Od Ilice pješke" },
  ];

  return (
    <section className="bg-night border-t border-white/10 py-20 md:py-28">
      <div className="shell">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Lijevo — tekst i kontakt */}
          <div>
            <span className="inline-flex items-center gap-2 glass-chip rounded-full px-4 py-1.5 text-xs text-cream-dim mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
              Lokacija
            </span>

            <h2 className="text-4xl md:text-5xl font-light tracking-[-0.02em] text-cream mb-6">
              Zapad Zagreba
            </h2>

            <p className="text-cream-dim font-light leading-relaxed mb-8 [&_strong]:text-cream [&_strong]:font-normal">
              Naši uredski prostori nalaze se u{" "}
              <strong>Tvornici Olovaka Zagreb (TOZ)</strong> - legendarnoj
              zgradi s bogatom industrijskom poviješću. Samo 5 minuta hoda od
              Ilice, s odličnom povezanošću javnim prijevozom.
            </p>

            {/* Kontakt */}
            <div className="flex flex-wrap gap-3 mb-10">
              <span className="glass-chip rounded-full px-5 py-2.5 text-sm text-cream flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                Poljačka 56, 10000 Zagreb
              </span>
              <a
                href="tel:+38517730093"
                className="glass-chip rounded-full px-5 py-2.5 text-sm text-cream flex items-center gap-2.5 hover:bg-white/10 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-moss-light inline-block" />
                +385 1 7730 093
              </a>
            </div>

            {/* Javni prijevoz */}
            <div className="mb-10">
              <h3 className="text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-4">
                Javni prijevoz
              </h3>
              <div className="flex gap-3">
                {transport.map((item) => (
                  <div
                    key={item.type}
                    className="glass-panel rounded-2xl px-5 py-4"
                  >
                    <div className="text-2xl font-light text-cream mb-1">
                      {item.line}
                    </div>
                    <div className="text-xs text-cream-dim">{item.type}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Dodatni sadržaji */}
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.14em] text-cream-dim/70 mb-4">
                Dodatni sadržaji
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((amenity) => (
                  <div
                    key={amenity.text}
                    className="glass-chip rounded-full px-4 py-2.5 flex items-center gap-3"
                  >
                    <amenity.icon className="w-4 h-4 text-moss-light shrink-0" />
                    <span className="text-sm text-cream-dim">
                      {amenity.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Desno — karta */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 h-[420px] lg:h-[600px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.057866583254!2d15.914419476950988!3d45.810099471081756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1760620988344!5m2!1sen!2shr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Desk&Co Location"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
