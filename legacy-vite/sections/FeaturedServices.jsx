import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsArrowRight } from "react-icons/bs";

// Import images
import longTermImage from "../assets/images/longTerm.webp";
import dayRentImage from "../assets/images/dayRent.webp";
import meetingRoomImage from "../assets/images/meetingRoom.webp";
import virtualOfficeImage from "../assets/images/reception.webp";
import businessClubImage from "../assets/images/businessClub.webp";

const FeaturedServices = () => {
  const services = [
    {
      title: "Dugoročni Najam",
      subtitle: "Privatni uredi za timove ili pojedince",
      price: "od 560€/mj",
      image: longTermImage,
      link: ROUTES.LONG
    },
    {
      title: "Dnevni Najam",
      subtitle: "Fleksibilan uredski prostor",
      price: "od 60€/dan",
      image: dayRentImage,
      link: ROUTES.DAY
    },
    {
      title: "Sobe za Sastanke",
      subtitle: "Kapacitet do 8 osoba",
      price: "od 40€/sat",
      image: meetingRoomImage,
      link: ROUTES.MEETING
    },
    {
      title: "Virtualni Ured",
      subtitle: "Poslovna adresa u Desk&Co",
      price: "od 55€/mj",
      image: virtualOfficeImage,
      link: ROUTES.VIRTUAL
    },
    {
      title: "Business Club",
      subtitle: "Coworking membership",
      price: "od 110€/mj",
      image: businessClubImage,
      link: ROUTES.BUSINESS_CLUB
    }
  ];

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4"
          >
            Naše usluge
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 max-w-2xl mx-auto"
          >
            Od privatnih ureda do coworking prostora - pronađite savršeno rješenje
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="space-y-6">
          {/* First Row - 2 items */}
          <div className="grid md:grid-cols-2 gap-6">
            {services.slice(0, 2).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={service.link}
                  className="group block relative rounded-2xl overflow-hidden h-96 hover:shadow-2xl transition-all duration-500"
                >
                  {/* Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/80 text-sm font-medium mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="text-white font-bold text-2xl mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90 font-semibold">
                        {service.price}
                      </span>
                      <BsArrowRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Second Row - 3 items */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(2).map((service, index) => (
              <motion.div
                key={index + 2}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 2) * 0.1 }}
              >
                <Link
                  to={service.link}
                  className="group block relative rounded-2xl overflow-hidden h-96 hover:shadow-2xl transition-all duration-500"
                >
                  {/* Image */}
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-white/80 text-sm font-medium mb-2">
                      {service.subtitle}
                    </p>
                    <h3 className="text-white font-bold text-2xl mb-2">
                      {service.title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-white/90 font-semibold">
                        {service.price}
                      </span>
                      <BsArrowRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;