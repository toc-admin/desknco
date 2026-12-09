import type { IconType } from "react-icons";
import { AiOutlineCar } from "react-icons/ai";
import { MdOutlinePedalBike } from "react-icons/md";
import { PiShowerLight } from "react-icons/pi";
import { HiOutlineUserGroup } from "react-icons/hi";
import { BsGeoAlt, BsClock } from "react-icons/bs";
import { MdOutlineTrain } from "react-icons/md";

type Chip = {
  icon: IconType;
  text: string;
};

const LocationSection = () => {
  const chips: Chip[] = [
    { icon: BsGeoAlt, text: "Poljačka 56, 10000 Zagreb" },
    { icon: MdOutlineTrain, text: "Stanica za vlak — 300 m" },
    { icon: BsClock, text: "Ilica — 5 min pješke" },
    { icon: AiOutlineCar, text: "Privatni parking" },
    { icon: MdOutlinePedalBike, text: "Spremište za bicikle" },
    { icon: PiShowerLight, text: "Tuševi" },
    { icon: HiOutlineUserGroup, text: "Event space" },
  ];

  return (
    <section className="bg-white pt-24 md:pt-32">
      <div className="w-[min(92%,1800px)] mx-auto pb-14 md:pb-16">
        {/* Kicker */}
        <div className="mb-6 flex items-center gap-4" aria-hidden="true">
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
            Lokacija
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Zapad <span className="font-editorial italic font-medium">Zagreba</span>
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed lg:max-w-xl">
            Naši uredski prostori nalaze se u{" "}
            <strong className="text-gray-900">Tvornici Olovaka Zagreb (TOZ)</strong> —
            legendarnoj zgradi s bogatom industrijskom poviješću. Samo 5 minuta hoda od
            Ilice, s odličnom povezanošću javnim prijevozom.
          </p>
        </div>

        {/* Address, transport & amenity chips */}
        <div className="mt-10 flex flex-wrap gap-3">
          {chips.map((chip) => (
            <span
              key={chip.text}
              className="inline-flex items-center gap-2 border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700"
            >
              <chip.icon className="w-4 h-4 text-gray-400" aria-hidden="true" />
              {chip.text}
            </span>
          ))}
        </div>
      </div>

      {/* Full-bleed map */}
      <div className="w-full h-[55vh] border-y border-gray-200">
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
      </div>
    </section>
  );
};

export default LocationSection;
