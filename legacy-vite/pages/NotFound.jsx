import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsArrowRight, BsHouseDoor } from "react-icons/bs";
import { HiOutlineEmojiSad } from "react-icons/hi";

const NotFound = () => {
  const quickLinks = [
    {
      title: "Naslovna",
      description: "Povratak na početnu stranicu",
      link: ROUTES.HOME
    },
    {
      title: "Dugoročni najam",
      description: "Privatni uredi za timove",
      link: ROUTES.LONG
    },
    {
      title: "Sobe za sastanke",
      description: "Meeting prostorije",
      link: ROUTES.MEETING
    },
    {
      title: "Kontakt",
      description: "Kontaktirajte nas",
      link: ROUTES.CONTACT
    }
  ];

  return (
    <>
      <Helmet>
        <title>404 - Stranica nije pronađena | Desk&Co</title>
        <meta
          name="description"
          content="Stranica koju tražite ne postoji. Povratite se na početnu stranicu Desk&Co ili istražite naše usluge."
        />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-50 to-white">
        <div className="relative z-10 text-center px-4 max-w-5xl py-32">
          {/* 404 Number */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative mb-12"
          >
            <h1 className="text-[150px] md:text-[250px] lg:text-[300px] font-bold text-gray-900 leading-none select-none">
              404
            </h1>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <HiOutlineEmojiSad className="w-24 h-24 md:w-32 md:h-32 text-gray-400" />
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Stranica nije pronađena
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Ups! Izgleda da ste zalutali. Stranica koju tražite ne postoji ili je premještena.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link to={ROUTES.HOME}>
              <button className="group bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all flex items-center gap-2">
                <BsHouseDoor className="w-5 h-5" />
                Povratak na početnu
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to={ROUTES.CONTACT}>
              <button className="border-2 border-black text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-black hover:text-white transition-all">
                Kontaktirajte nas
              </button>
            </Link>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <p className="text-sm text-gray-500 mb-6 uppercase tracking-wider">
              Ili istražite naše usluge
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {quickLinks.map((link, index) => (
                <Link key={index} to={link.link}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="group bg-white border border-gray-200 rounded-2xl p-6 hover:border-black hover:shadow-lg transition-all text-left"
                  >
                    <h3 className="font-bold text-gray-900 mb-2 group-hover:text-black">
                      {link.title}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {link.description}
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-20 left-10 w-32 h-32 bg-gray-200 rounded-full blur-3xl opacity-30"
          />
          <motion.div
            animate={{
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-20 right-10 w-40 h-40 bg-gray-300 rounded-full blur-3xl opacity-30"
          />
          <motion.div
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 right-1/4 w-24 h-24 bg-gray-200 rounded-full blur-3xl opacity-20"
          />
        </div>
      </section>
    </>
  );
};

export default transition(NotFound);