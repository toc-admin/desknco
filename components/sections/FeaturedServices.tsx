import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { route } from "@/content/routes";
import { BsArrowRight } from "react-icons/bs";

// Import images
import longTermImage from "@/assets/images/longTerm.webp";
import servicedOfficesImage from "@/assets/images/office.webp";
import coworkingImage from "@/assets/images/dnc-13.webp";
import dayRentImage from "@/assets/images/dayRent.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import virtualOfficeImage from "@/assets/images/reception.webp";
import businessClubImage from "@/assets/images/businessClub.webp";

type Service = {
  title: string;
  subtitle: string;
  price: string;
  unit: string;
  image: StaticImageData;
  link: string;
};

const FeaturedServices = () => {
  const services: Service[] = [
    {
      title: "Dugoročni Najam",
      subtitle: "Privatni uredi za timove ili pojedince",
      price: "od 560 €",
      unit: "/mj",
      image: longTermImage,
      link: route("longTerm"),
    },
    {
      title: "Servisirani Uredi",
      subtitle: "Potpuno opremljen flex office, sve uključeno",
      price: "od 560 €",
      unit: "/mj",
      image: servicedOfficesImage,
      link: route("servicedOffices"),
    },
    {
      title: "Coworking",
      subtitle: "Fleksibilno radno mjesto u Business Clubu",
      price: "od 110 €",
      unit: "/mj",
      image: coworkingImage,
      link: route("coworking"),
    },
    {
      title: "Dnevni Najam",
      subtitle: "Fleksibilan uredski prostor",
      price: "od 60 €",
      unit: "/dan",
      image: dayRentImage,
      link: route("dailyRent"),
    },
    {
      title: "Sobe za Sastanke",
      subtitle: "Kapacitet do 8 osoba",
      price: "od 40 €",
      unit: "/sat",
      image: meetingRoomImage,
      link: route("meetingRooms"),
    },
    {
      title: "Virtualni Ured",
      subtitle: "Poslovna adresa u Desk&Co",
      price: "od 55 €",
      unit: "/mj",
      image: virtualOfficeImage,
      link: route("virtualOffice"),
    },
    {
      title: "Business Club",
      subtitle: "Coworking membership",
      price: "od 110 €",
      unit: "/mj",
      image: businessClubImage,
      link: route("businessClub"),
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="w-[min(92%,1800px)] mx-auto">
        {/* Header row */}
        <div
          className="mb-6 flex items-center gap-4"
          aria-hidden="true"
        >
          <span className="text-[11px] uppercase tracking-[0.18em] text-gray-500">
            Ponuda
          </span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 md:mb-20">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900">
            Naše <span className="font-editorial italic font-medium">usluge</span>
          </h2>
          <p className="text-lg text-gray-500 md:max-w-xs md:text-right">
            Bez skrivenih troškova — režije, čišćenje i internet uključeni.
          </p>
        </div>

        {/* Price-list rows */}
        <div>
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.link}
              className="group flex items-center gap-5 md:gap-8 border-t border-gray-200 last:border-b py-7 md:py-8 px-2 md:px-4 hover:bg-gray-50 transition-colors duration-300"
            >
              {/* Name + description */}
              <div className="flex-1 min-w-0">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="hidden md:block mt-1 text-gray-500">
                  {service.subtitle}
                </p>
              </div>

              {/* Price */}
              <div className="shrink-0 text-right">
                <span className="text-xl font-bold text-gray-900">
                  {service.price}
                </span>
                <span className="ml-1 text-sm text-gray-500">{service.unit}</span>
              </div>

              {/* Hover thumbnail */}
              <div className="hidden lg:block relative w-28 h-20 rounded-xl overflow-hidden shrink-0 opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              {/* Arrow */}
              <BsArrowRight className="w-6 h-6 text-gray-900 shrink-0 group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;
