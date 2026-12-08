import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { AiOutlineCar } from "react-icons/ai";
import { MdOutlinePedalBike, MdOutlineShower } from "react-icons/md";
import { HiOutlineUserGroup } from "react-icons/hi";
import { BsBuilding, BsWifi, BsClock, BsArrowRight } from "react-icons/bs";
import { FaCheck } from "react-icons/fa";
import heroImage from "../assets/images/longTermRent.webp";
import dugorocniImage from "../assets/images/longTerm.webp";
import officeImage1 from "../assets/images/heroImage.webp"; // Add more office images
import officeImage2 from "../assets/images/dayRent.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const DugorocniNajam = () => {
  const features = [
    {
      icon: BsClock,
      title: "Pristup 0-24h",
      description: "Radite kad god vam odgovara, bez ograničenja",
    },
    {
      icon: BsWifi,
      title: "1 Gbps Internet",
      description: "Brza i stabilna veza za sve vaše potrebe",
    },
    {
      icon: HiOutlineUserGroup,
      title: "Business Club",
      description: "Pristup zajedničkim prostorima i događanjima",
    },
    {
      icon: AiOutlineCar,
      title: "Parking",
      description: "Privatni parking u sklopu objekta",
    },
  ];

  const included = [
    "Recepcija i usluge concierge servisa",
    "Potpuno opremljen Haworth namještajem",
    "Redovito čišćenje i održavanje",
    "Svi režijski troškovi uključeni",
    "Potpuno opremljena kuhinja",
    "Spremište za bicikle i tuševi",
    "Predivno uređeni Business Club",
    "Prostor za zajedničke ručkove",
  ];

  const plans = [
    {
      size: "1-2 osobe",
      price: "od 560",
      space: "",
      ideal: "Idealno za pojedinca ili manji tim",
    },
    {
      size: "4-7 osoba",
      price: "od 1,080",
      space: "",
      ideal: "Savršeno za rastuće tvrtke",
    },
    {
      size: "7+ osoba",
      price: "Kontakt",
      space: "",
      ideal: "Prilagođene opcije za veće timove",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Najam Ureda Zagreb - Dugoročni Najam od 560€ | Desk&Co</title>
        <meta
          name="description"
          content="Dugoročni najam ureda u Zagrebu od 560€/mjesečno. Privatni uredi za timove 2+ osoba u povijesnoj zgradi TOZ-a. Uključuje recepciju, parking i business club."
        />
        <meta
          name="keywords"
          content="najam ureda zagreb, uredski prostor zagreb, privatni ured najam, dugoročni najam ureda, najam kancelarija zagreb, poslovni prostor zagreb, coworking zagreb, ured za tim zagreb"
        />
        <link rel="canonical" href="https://www.desknco.com/dugorocni-najam" />

        {/* Open Graph */}
        <meta
          property="og:title"
          content="Najam Ureda Zagreb - Dugoročni Najam od 560€ | Desk&Co"
        />
        <meta
          property="og:description"
          content="Dugoročni najam ureda u Zagrebu od 560€/mjesečno. Privatni uredi za timove 2+ osoba u povijesnoj zgradi TOZ-a."
        />
        <meta
          property="og:image"
          content="https://www.desknco.com/og-dugorocni-najam.jpg"
        />
        <meta
          property="og:url"
          content="https://www.desknco.com/dugorocni-najam"
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={heroImage}
            alt="Dugoročni najam ureda Zagreb"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </motion.div>

        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Dugoročni Najam Ureda
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Uredski prostori stvoreni za produktivnost
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Privatni uredi za pojedince ili timove na lokaciji povijesne zgrade
            TOZ-a
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.BOOKING}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Rezerviraj obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 560€</span>
              <span className="text-lg text-white/70">/ mjesečno</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sve što vam treba za uspješan rad
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionalan prostor opremljen za maksimalnu produktivnost
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-all"
              >
                <feature.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Odaberite veličinu koja vam odgovara
            </h2>
            <p className="text-xl text-gray-600">
              Fleksibilne opcije za timove svake veličine
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 ${
                  index === 1
                    ? "ring-2 ring-black shadow-2xl transform md:scale-105"
                    : "shadow-lg"
                }`}
              >
                {index === 1 && (
                  <span className="inline-block px-4 py-1 bg-black text-white text-sm font-semibold rounded-full mb-4">
                    Najpopularnije
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.size}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price === "Kontakt" ? plan.price : `${plan.price}€`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-gray-500">/ mj</span>
                  )}
                </div>
                <p className="text-gray-600 mb-2">{plan.space}</p>
                <p className="text-sm text-gray-500 mb-6">{plan.ideal}</p>
                <Link to={ROUTES.BOOKING} className="block">
                  <button
                    className={`w-full py-4 rounded-full font-semibold transition-all ${
                      index === 1
                        ? "bg-black text-white hover:bg-gray-800"
                        : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                    }`}
                  >
                    {plan.price === "Kontakt"
                      ? "Kontaktirajte nas"
                      : "Rezervirajte"}
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sve uključeno u cijenu
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Nema skrivenih troškova. Sve što trebate za rad dolazi
                standardno.
              </p>
              <ul className="space-y-4">
                {included.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex-shrink-0 w-6 h-6 bg-green-100 rounded-full flex items-center justify-center mt-1">
                      <FaCheck className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-lg text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="col-span-2 h-64 rounded-2xl overflow-hidden"
              >
                <img
                  src={officeImage1}
                  alt="Office space"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="h-48 rounded-2xl overflow-hidden"
              >
                <img
                  src={officeImage2}
                  alt="Office detail"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="h-48 rounded-2xl overflow-hidden"
              >
                <img
                  src={dugorocniImage}
                  alt="Office amenities"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="bg-gray-300 h-96 rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.0576798808734!2d15.914419476765104!3d45.81010321029227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1772107248794!5m2!1sen!2shr"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  title="TOZ Location"
                ></iframe>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Lokacija u srcu Zagreba
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Povijest susreće inovaciju u legendarnoj zgradi TOZ-a na Ilici
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      minuta od Autobusne stanice Roginina
                    </p>
                    <p className="text-gray-600">
                      Odlična povezanost javnim prijevozom
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">
                      minute od stanice za vlak
                    </p>
                    <p className="text-gray-600">
                      Odlična povezanost javnim prijevozom
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-[#3446AF] text-white relative overflow-hidden">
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

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Spremni za preseliti ured?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Zakažite besplatno razgledavanje i otkrijte savršen prostor za vaš
            tim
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
                Rezerviraj obilazak
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <Link to={ROUTES.CONTACT}>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all">
                Kontaktirajte nas
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
            Često postavljana pitanja
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Koliko košta najam ureda u Zagrebu?",
                a: "Naši dugoročni najam ureda počinje od 560 € mjesečno za prostor od 2+ radnih mjesta. Cijena uključuje sve režijske troškove, internet, čišćenje i dodatne pogodnosti.",
              },
              {
                q: "Koliko je minimalno trajanje najma?",
                a: "Minimalno trajanje najma je samo 1 mjesec, što vam daje fleksibilnost da prilagodite prostor prema potrebama vašeg poslovanja.",
              },
              {
                q: "Što je sve uključeno u cijenu?",
                a: "Uključeno: potpuno opremljen ured s Haworth namještajem, recepcija, pristup business clubu 0-24, brzi internet (1 Gbps), parking, čišćenje, održavanje i svi režijski troškovi.",
              },
              {
                q: "Gdje se nalazite?",
                a: "Nalazimo se u povijesnoj zgradi Tvornice olovaka Zagreb (TOZ), samo minuta hoda od Autobusne stanice Roginina.",
              },
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {faq.q}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default transition(DugorocniNajam);
