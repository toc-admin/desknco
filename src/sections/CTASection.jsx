import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsArrowRight } from "react-icons/bs";
import ctaImage from "../assets/images/ctaBackground.webp"; // Change to your preferred image

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Desk&Co Background"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold mb-6 text-white"
        >
          Spremni ste za svoj novi ured?
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-white/90 mb-12 max-w-2xl mx-auto"
        >
          Rezervirajte besplatan obilazak i otkrijte kako Desk&Co može biti 
          savršeno mjesto za rast vašeg tima
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link to={ROUTES.BOOKING}>
            <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
              Rezervirajte obilazak
              <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
          <Link to={ROUTES.CONTACT}>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all">
              Kontaktirajte nas
            </button>
          </Link>
        </motion.div>

        {/* Quick Contact */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-12 border-t border-white/20"
        >
          <p className="text-white/70 mb-4">Ili nas kontaktirajte direktno</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-white">
            <a href="mailto:recepcija@desknco.com" className="hover:text-white/80 transition-colors">
              recepcija@desknco.com
            </a>
            <span className="hidden sm:inline text-white/40">|</span>
            <a href="tel:+38517730093" className="hover:text-white/80 transition-colors">
              +385 1 7730 093
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;