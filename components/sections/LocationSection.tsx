"use client";

import { motion } from "motion/react";
import type { IconType } from "react-icons";
import { AiOutlineCar } from "react-icons/ai";
import { MdOutlinePedalBike } from "react-icons/md";
import { PiShowerLight } from "react-icons/pi";
import { HiOutlineUserGroup } from "react-icons/hi";
import { BsGeoAlt } from "react-icons/bs";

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
    <section className="py-24 md:py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Lokacija
            </span>

            <h2 className="font-display font-medium text-4xl md:text-5xl lg:text-6xl text-ink mb-6 leading-[1.1]">
              Zapad Zagreba
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Naši uredski prostori nalaze se u <strong>Tvornici Olovaka Zagreb (TOZ)</strong> -
              legendarnoj zgradi s bogatom industrijskom poviješću. Samo 5 minuta hoda od
              Ilice, s odličnom povezanošću javnim prijevozom.
            </p>

            {/* Address */}
            <div className="flex items-start gap-3 mb-8 p-4 bg-gray-50 rounded-xl">
              <BsGeoAlt className="w-6 h-6 text-gray-900 flex-shrink-0 mt-1" />
              <div>
                <p className="font-bold text-gray-900">Poljačka 56</p>
                <p className="text-gray-600">10000 Zagreb, Hrvatska</p>
              </div>
            </div>

            {/* Transport */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Javni prijevoz
              </h3>
              <div className="flex gap-4">
                {transport.map((item, index) => (
                  <div key={index} className="bg-black text-white px-4 py-3 rounded-xl">
                    <div className="text-2xl font-bold mb-1">{item.line}</div>
                    <div className="text-xs">{item.type}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Dodatni sadržaji
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                    <amenity.icon className="w-5 h-5 text-gray-900" />
                    <span className="text-sm font-medium text-gray-700">{amenity.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[600px]"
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
