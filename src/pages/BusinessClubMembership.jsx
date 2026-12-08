import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { FaCheck, FaUsers, FaCalendarAlt, FaNetworkWired } from 'react-icons/fa';
import { BsWifi, BsClock, BsCup, BsArrowRight } from 'react-icons/bs';
import { MdOutlineMeetingRoom, MdEventAvailable } from 'react-icons/md';
import { HiOutlineUserGroup, HiOutlineLightningBolt } from 'react-icons/hi';
import { RiCommunityLine } from 'react-icons/ri';
import businessClubImage from "../assets/images/businessClub.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const BusinessClubMembership = () => {
  const benefits = [
    {
      icon: MdEventAvailable,
      title: "Fleksibilan pristup",
      description: "Koristite prostor kada vam odgovara"
    },
    {
      icon: FaNetworkWired,
      title: "Networking",
      description: "Proširite svoju poslovnu mrežu"
    },
    {
      icon: MdOutlineMeetingRoom,
      title: "Popusti",
      description: "Povoljniji najam soba za sastanke"
    },
    {
      icon: BsCup,
      title: "Oprema",
      description: "Kava, čaj i kuhinja"
    }
  ];

  const included = [
    "Pristup coworking prostoru od 08:00 - 17:00",
    "Brzi internet (1 Gbps)",
    "Networking događaji i radionice",
    "Popusti na sobe za sastanke",
    "Kava i čaj",
    "Printer i skener"
  ];

  const perfectFor = [
    {
      title: "Freelancere",
      description: "Profesionalan prostor umjesto kućnog ureda",
      icon: HiOutlineUserGroup
    },
    {
      title: "Startupe",
      description: "Fleksibilan prostor koji raste s vama",
      icon: HiOutlineLightningBolt
    },
    {
      title: "Digitalne nomade",
      description: "Stabilna baza dok putujete",
      icon: BsWifi
    },
    {
      title: "Konzultante",
      description: "Profesionalan prostor za rad s klijentima",
      icon: MdOutlineMeetingRoom
    },
    {
      title: "Remote radnike",
      description: "Promjena okruženja i networking",
      icon: RiCommunityLine
    },
    {
      title: "Poduzetnike",
      description: "Zajednica i poslovne veze",
      icon: FaNetworkWired
    }
  ];

  const membershipTiers = [
    {
      name: "Flex",
      price: "110",
      period: "/ mjesečno",
      description: "Za povremene korisnike",
      features: [
        "Pristup radnim danima 8-17h",
        "Networking događaji",
        "Kava i čaj",
        "10% popust na sobe za sastanke"
      ],
      popular: false
    }
  ];

  const events = [
    {
      title: "Networking večeri",
      description: "Neformalno druženje članova",
      frequency: "2x mjesečno"
    },
    {
      title: "Stručne radionice",
      description: "Marketing, prodaja, financije",
      frequency: "1x mjesečno"
    },
    {
      title: "Pitch evenings",
      description: "Prezentirajte svoj startup",
      frequency: "Kvartalno"
    },
    {
      title: "Guest speakers",
      description: "Iskusni poduzetnici dijele znanje",
      frequency: "Mjesečno"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Business Club Membership Zagreb - Od 110€/mj | Desk&Co Coworking</title>
        <meta
          name="description"
          content="Business Club membership u Zagrebu od 110€/mjesečno. Ekskluzivan coworking prostor, networking događaji, popusti na sastanke. Pridružite se zajednici u TOZ-u."
        />
        <meta
          name="keywords"
          content="business club zagreb, coworking membership, networking zagreb, coworking space, fleksibilni uredski prostor, business community zagreb, shared workspace"
        />
        <link rel="canonical" href="https://www.desknco.com/business-club-membership" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Business Club Membership Zagreb - Od 110€/mj | Desk&Co" />
        <meta property="og:description" content="Ekskluzivan coworking prostor i networking događaji za poduzetnike u centru Zagreba." />
        <meta property="og:image" content="https://www.desknco.com/og-business-club.jpg" />
        <meta property="og:url" content="https://www.desknco.com/business-club-membership" />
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
            src={businessClubImage}
            alt="Business Club Membership Zagreb"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Business Club Membership
            </span>
          </motion.div>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Više od radnog prostora - poslovna zajednica
          </motion.h1>

          <motion.p 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Ekskluzivan pristup coworking prostoru, networking događajima i zajednici poduzetnika
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.BOOKING}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Pridruži se
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 110€</span>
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

      {/* Benefits Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Zašto Business Club?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kombinirajte fleksibilnost, zajednicu i profesionalnost
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-all"
              >
                <benefit.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Odaberite membership
            </h2>
            <p className="text-xl text-gray-600">
              Fleksibilne opcije za različite potrebe
            </p>
          </div>

          <div className="grid md:grid-cols-1 gap-8 max-w-5xl mx-auto">
            {membershipTiers.map((tier, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 hover:ring-2 hover:ring-black hover:shadow-2xl ${
                  tier.popular ? 'ring-2 ring-black shadow-2xl transform md:scale-105' : 'shadow-lg'
                }`}
              >
                {tier.popular && (
                  <span className="inline-block px-4 py-1 bg-black text-white text-sm font-semibold rounded-full mb-4">
                    Najpopularnije
                  </span>
                )}
                <h3 className="text-3xl font-bold text-gray-900 mb-2">
                  {tier.name}
                </h3>
                <p className="text-gray-600 mb-6">{tier.description}</p>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold text-gray-900">{tier.price}€</span>
                  <span className="text-gray-500">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FaCheck className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={ROUTES.BOOKING} className="block">
                  <button className={`w-full py-4 rounded-full font-semibold transition-all ${
                    tier.popular
                      ? 'bg-black text-white hover:bg-black'
                      : 'bg-black text-white hover:text-white hover:bg-black/80'
                  }`}>
                    Pridruži se
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sve što trebate za uspješan rad
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Profesionalan prostor i oprema za produktivnost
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

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={businessClubImage}
                  alt="Business Club space"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating stats card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <FaUsers className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Aktivni članovi</p>
                    <p className="text-2xl font-bold text-gray-900">50+</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Networking događaji
            </h2>
            <p className="text-xl text-gray-600">
              Redoviti eventi za širenje poslovne mreže
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900">
                    {event.title}
                  </h3>
                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600 whitespace-nowrap">
                    {event.frequency}
                  </span>
                </div>
                <p className="text-gray-600">
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Perfect For Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Savršeno za
            </h2>
            <p className="text-xl text-gray-600">
              Zajednica raznolikih profesionalaca i poduzetnika
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {perfectFor.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 hover:bg-gray-100 transition-colors"
              >
                <item.icon className="w-10 h-10 text-gray-900 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {/* <section className="py-24 md:py-32 bg-gradient-to-br from-black to-black/50 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaUsers className="w-16 h-16 mx-auto mb-8 text-white/80" />
            <blockquote className="text-2xl md:text-3xl font-medium mb-8 italic">
              "Business Club je više od radnog prostora - ovdje sam upoznao svoje sadašnje poslovne 
              partnere i ostvario kontakte koji su bili ključni za rast moje tvrtke."
            </blockquote>
            <p className="text-white/70 text-lg">- Član Business Cluba od 2024</p>
          </motion.div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-black text-white relative overflow-hidden">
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
            Pridružite se zajednici
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Zakažite razgledavanje i upoznajte našu zajednicu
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
                Kontaktiraj nas
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
            Često postavljana pitanja
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Moram li rezervirati radno mjesto?",
                a: "Ne, membership vam daje fleksibilan pristup - dođite kada želite bez rezervacije. Mjesta su uvijek dostupna za članove."
              },
              {
                q: "Mogu li dovesti goste?",
                a: "Da, članovi mogu povremeno dovesti goste uz prethodnu najavu na recepciji. Idealno za sastanke ili pokazivanje prostora potencijalnim partnerima."
              },
              {
                q: "Koliko često se organiziraju networking eventi?",
                a: "Organiziramo najmanje 1-2 događaja mjesečno - od neformalnih networking večeri do stručnih radionica i predavanja."
              },
              {
                q: "Je li membership uključuje pristup 0-24?",
                a: "Business Club je dostupan radnim danima od 8:00 do 17:00h. Za pristup 0-24, preporučujemo dugoročni najam privatnog ureda."
              },
              {
                q: "Mogu li otkazati membership?",
                a: "Da, membership možete otkazati s otkaznim rokom od 30 dana. Nema skrivenih troškova ili penala."
              },
              {
                q: "Što ako trebam privatan prostor za sastanak?",
                a: "Članovi Business Cluba imaju popuste na najam soba za sastanke."
              }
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
                <p className="text-gray-600 leading-relaxed">
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default transition(BusinessClubMembership);