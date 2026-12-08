import { useState, useEffect } from "react";
import DesknCo from "../assets/logo/DesknCo";
import DesknIcon from "../assets/logo/DesknIcon";
import { ROUTES } from "../config/routes";
import { Link } from "react-router-dom";
import { Spiral as Hamburger } from "hamburger-react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// Import your service images
import dugorocniImage from "../assets/images/longTerm.webp";
import dnevniImage from "../assets/images/dayRent.webp";
import sobeImage from "../assets/images/meetingRoom.webp";
import virtualniImage from "../assets/images/reception.webp";
import businessClubImage from "../assets/images/businessClub.webp";

const NavBar = ({ isOpen, setOpen }) => {
  const [showFullLogo, setShowFullLogo] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    // After 3.5 seconds, switch to icon
    const timer = setTimeout(() => {
      setShowFullLogo(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);

  // Handle navbar show/hide on scroll
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    
    // Only hide after scrolling down past 100px
    if (latest > previous && latest > 100) {
      setHidden(true);
      setShowDropdown(false); // Close dropdown when hiding
    } else {
      setHidden(false);
    }
  });

  const services = [
    {
      title: "Dugoročni najam",
      price: "od 560 € / mjesečno",
      description: "Privatni uredi za timove od 2+ osoba",
      image: dugorocniImage,
      link: ROUTES.LONG,
    },
    {
      title: "Dnevni najam",
      price: "od 60 € / dan",
      description: "Dnevni najam ureda",
      image: dnevniImage,
      link: ROUTES.DAY,
    },
    {
      title: "Sobe za sastanke",
      price: "od 40 € / sat",
      description: "Opremljena soba za sastanke do 8 osoba",
      image: sobeImage,
      link: ROUTES.MEETING,
    },
    {
      title: "Virtualni Ured",
      price: "od 55 € / mjesečno",
      description: "Profesionalna poslovna adresa i podrška",
      image: virtualniImage,
      link: ROUTES.VIRTUAL,
    },
    {
      title: "Business Club Membership",
      price: "od 110 € / mjesečno",
      description: "Ekskluzivan pristup coworking prostoru",
      image: businessClubImage,
      link: ROUTES.BUSINESS_CLUB,
    },
  ];

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      style={{ zIndex: 9999 }}
      className="fixed top-0 w-full flex justify-center"
    >
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex items-start justify-between w-full lg:px-8 px-4 py-6"
      >
        {/* Logo */}
        <div
          className="flex items-center p-4 bg-[#2B2B2B]/65 backdrop-blur-sm border border-[#FFFFFF]/30 rounded-[13px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Link to={ROUTES.HOME}>
            <div className="relative overflow-hidden">
              <motion.div
                key="full-logo"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <DesknCo width={152} height={48} color="white" />
              </motion.div>
            </div>
          </Link>
        </div>

        {/* Navigation Container */}
        <div className={`hidden xl:flex items-center relative`}>
          {/* Navigation Links */}
          <div
            className={`flex items-center justify-center gap-12 font-medium text-sm uppercase tracking-wider p-1 bg-[#2B2B2B]/65 backdrop-blur-sm border-1 border-[#FFFFFF]/30 rounded-[13px]`}
          >
            <Link to={ROUTES.HOME}>
              <button className="text-white hover:text-gray-300 transition-colors pl-4">
                Naslovna
              </button>
            </Link>

            <Link to={ROUTES.ABOUT_US}>
              <button className="text-white hover:text-gray-300 transition-colors pl-4">
                O Nama
              </button>
            </Link>

            {/* Products & Services Dropdown */}
            <div
              className=""
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <button className="text-white hover:text-gray-300 transition-colors">
                Proizvodi i Usluge
              </button>

              {/* Dropdown Menu - Positioned Absolutely */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute top-full right-0 mt-2 w-[884px]"
                    style={{ transformOrigin: "top right" }}
                  >
                    <div className="bg-[#2B2B2B]/65 backdrop-blur-md border border-[#FFFFFF]/30 rounded-[13px] p-8">
                      <div className="grid grid-cols-3 gap-4">
                        {services.map((service, index) => (
                          <Link
                            key={index}
                            to={service.link}
                            className="group"
                            onClick={() => setShowDropdown(false)}
                          >
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.05 }}
                              className="rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                            >
                              {/* Image with Text Overlay */}
                              <div className="relative h-40 overflow-hidden">
                                <img
                                  src={service.image}
                                  alt={service.title}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                {/* Dark gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

                                {/* Text Content Over Image */}
                                <div className="absolute bottom-0 left-0 right-0 p-4">
                                  <h4 className="text-white font-bold text-sm mb-1 drop-shadow-lg">
                                    {service.title}
                                  </h4>
                                  <p className="text-[#3446AF] font-semibold text-xs bg-white/90 inline-block px-2 py-1 rounded">
                                    {service.price}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to={ROUTES.CONTACT}>
              <button className="text-white hover:text-gray-300 transition-colors">
                Kontakt
              </button>
            </Link>

            <Link to={ROUTES.BLOG}>
              <button className="text-white hover:text-gray-300 transition-colors">
                Novosti
              </button>
            </Link>

            <div className="flex items-center justify-end gap-3">
              <Link to={ROUTES.BOOKING}>
                <button className="text-white font-medium text-sm">
                  Rezerviraj Obilazak
                </button>
              </Link>

              <Link to={"https://members.desknco.com/login"}>
                <button className="border-1 border-white bg-[#3446AF] text-white rounded-[10px] px-8 py-4 font-semibold uppercase text-sm tracking-wide hover:bg-[#222E72] transition-all">
                  Login
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Hamburger */}
        <div className="xl:hidden flex p-2 bg-[#2B2B2B]/65 backdrop-blur-sm border-1 border-[#FFFFFF]/30 rounded-[13px]">
          <Hamburger
            toggled={isOpen}
            toggle={setOpen}
            direction="right"
            color="#FFFFFF"
          />
        </div>
      </motion.nav>
    </motion.header>
  );
};

export default NavBar;