import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsWifi, BsDisplay, BsClock, BsArrowRight } from 'react-icons/bs';
import { HiOutlineUserGroup } from 'react-icons/hi';
import { FaCheck, FaCoffee } from 'react-icons/fa';
import { TbPresentation } from 'react-icons/tb';
import { AiOutlineCar } from 'react-icons/ai';
import { MdOutlineMeetingRoom } from 'react-icons/md';
import sobeImage from "../assets/images/meetingRoom.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const SobeZaSastanke = () => {
  const equipment = [
    { 
      icon: BsDisplay, 
      title: "Full HD ekran", 
      description: "Prezentacije u visokoj rezoluciji" 
    },
    { 
      icon: TbPresentation, 
      title: "Bijela ploča", 
      description: "Za brainstorming sesije" 
    },
    { 
      icon: FaCoffee, 
      title: "Catering", 
      description: "Kava, voda i grickalice" 
    },
    { 
      icon: BsWifi, 
      title: "1 Gbps Internet", 
      description: "Video pozivi bez problema" 
    },
  ];

  const included = [
    "Full HD ekran i bijela ploča",
    "Recepcija dočekuje vaše goste",
    "Brzi internet (1 Gbps)",
    "Parking dostupan uz najavu",
  ];

  const useCases = [
    {
      title: "Poslovni sastanci",
      description: "Impresionrajte klijente profesionalnim prostorom",
      duration: "1-4h"
    },
    {
      title: "Prezentacije",
      description: "Full HD ekran za efektne prezentacije",
      duration: "2-3h"
    },
    {
      title: "Video konferencije",
      description: "Stabilna veza i odlična akustika",
      duration: "1-2h"
    },
    {
      title: "Workshop sesije",
      description: "Prostor za kreativne timske aktivnosti",
      duration: "4-8h"
    },
    {
      title: "Intervjui",
      description: "Privatnost i profesionalnost",
      duration: "1-2h"
    },
    {
      title: "Team meetings",
      description: "Timski sastanci do 8 osoba",
      duration: "1-3h"
    }
  ];

  // Featured meeting room (you can add more later)
  const meetingRoom = {
    name: "Meeting Room Penkala",
    capacity: "Do 8 osoba",
    size: "25m²",
    hours: "8:00 - 17:00h",
    price: "40€",
    image: sobeImage
  };

  return (
    <>
      <Helmet>
        <title>Sobe za Sastanke Zagreb - Najam od 40€/sat | Desk&Co TOZ</title>
        <meta
          name="description"
          content="Najam soba za sastanke u Zagrebu od 40€/sat. Opremljene meeting prostorije do 8 osoba, Full HD ekran, bijela ploča, catering. Rezervirajte online u TOZ-u."
        />
        <meta
          name="keywords"
          content="sobe za sastanke zagreb, najam meeting room, prostor za sastanke, sala za sastanke zagreb, konferencijska soba najam, meeting room zagreb, poslovni prostor sastanci"
        />
        <link rel="canonical" href="https://www.desknco.com/sobe-za-sastanke" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Sobe za Sastanke Zagreb - Najam od 40€/sat | Desk&Co" />
        <meta property="og:description" content="Profesionalne sobe za sastanke u centru Zagreba. Opremljeno za 8 osoba, Full HD ekran, catering dostupan." />
        <meta property="og:image" content="https://www.desknco.com/og-sobe-sastanke.jpg" />
        <meta property="og:url" content="https://www.desknco.com/sobe-za-sastanke" />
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
            src={sobeImage}
            alt="Sobe za sastanke Zagreb"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50"></div>
        </motion.div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium mb-6">
              Sobe za Sastanke
            </span>
          </motion.div>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Odradite sastanak s lakoćom
          </motion.h1>

          <motion.p 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Potpuno opremljena soba za sastanke do 8 osoba na zapadu Zagreba
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.MEETING_RENT}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Rezerviraj sada
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">40€</span>
              <span className="text-lg text-white/70">/ sat</span>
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

      {/* Meeting Room Showcase */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Naša soba za sastanke
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionalan prostor za sve vaše poslovne potrebe
            </p>
          </div>

          {/* Main Room Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="grid lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-[300px] lg:h-auto">
                <img
                  src={meetingRoom.image}
                  alt={meetingRoom.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-gray-900">
                    Dostupno danas
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  {meetingRoom.name}
                </h3>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <HiOutlineUserGroup className="w-8 h-8 text-gray-900 mb-2" />
                    <p className="text-sm text-gray-600">Kapacitet</p>
                    <p className="font-bold text-gray-900">{meetingRoom.capacity}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <MdOutlineMeetingRoom className="w-8 h-8 text-gray-900 mb-2" />
                    <p className="text-sm text-gray-600">Veličina</p>
                    <p className="font-bold text-gray-900">{meetingRoom.size}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <BsClock className="w-8 h-8 text-gray-900 mb-2" />
                    <p className="text-sm text-gray-600">Radno vrijeme</p>
                    <p className="font-bold text-gray-900">{meetingRoom.hours}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-3xl font-bold text-gray-900 mb-2">{meetingRoom.price}</div>
                    <p className="text-sm text-gray-600">po satu</p>
                  </div>
                </div>

                <Link to={ROUTES.MEETING}>
                  <button className="w-full bg-black text-white py-4 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all">
                    Rezerviraj termin
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Sve što trebate za uspješan sastanak
            </h2>
            <p className="text-xl text-gray-600">
              Potpuno opremljena za profesionalne sastanke
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {equipment.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-2xl p-8 hover:shadow-lg transition-all"
              >
                <item.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform" />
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

      {/* What's Included */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Sve uključeno u cijenu
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Bez skrivenih troškova - sve potrebno za savršen sastanak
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

              <div className="mt-8 p-6 bg-gray-50 rounded-2xl">
                <p className="text-sm text-gray-600 mb-2">💡 Dodatne mogućnosti</p>
                <p className="text-gray-900">
                  Organizacija cateringa, topli i hladni napitci, korištenje printera i rezervacija smještaja za goste.
                </p>
              </div>
            </div>

            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-2xl"
              >
                <img
                  src={sobeImage}
                  alt="Meeting room interior"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Idealno za različite potrebe
            </h2>
            <p className="text-xl text-gray-600">
              Prostor za sve vrste poslovnih sastanaka
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900">
                    {useCase.title}
                  </h3>
                  <span className="text-xs bg-gray-100 px-3 py-1 rounded-full text-gray-600">
                    {useCase.duration}
                  </span>
                </div>
                <p className="text-gray-600">
                  {useCase.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Process */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Jednostavna rezervacija
            </h2>
            <p className="text-xl text-gray-600">
              Od rezervacije do sastanka u 3 koraka
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Odaberite termin",
                description: "Rezervirajte online ili nas kontaktirajte direktno"
              },
              {
                step: "02",
                title: "Potvrdimo dostupnost",
                description: "Javit ćemo vam se u roku od nekoliko sati"
              },
              {
                step: "03",
                title: "Dođite i održite sastanak",
                description: "Sve je spremno - recepcija će dočekati vaše goste"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="inline-block w-16 h-16 bg-black text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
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
            Rezervirajte sobu za sastanak
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Provjerite dostupnost i rezervirajte u nekoliko klikova
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.MEETING_RENT}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Rezerviraj sada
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

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
            Često postavljana pitanja
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "Koliko košta najam sobe za sastanke?",
                a: "Naša soba za sastanke košta 40€ po satu. Cijena uključuje kompletnu opremu, internet i recepciju."
              },
              {
                q: "Koliko unaprijed moram rezervirati?",
                a: "Preporučujemo rezervaciju barem dan unaprijed, ali često možemo prihvatiti i rezervacije za isti dan ovisno o dostupnosti."
              },
              {
                q: "Koje je pravilo otkazivanja?",
                a: "Otkazivanja su moguća bez troškova uz obavijest najmanje 24 sata unaprijed."
              },
              {
                q: "Mogu li naručiti catering?",
                a: "Da, nudimo opcionalnu catering uslugu - od kave i vode do kompletnih zalogaja. Potrebna potvrda rezervacije i cateringa 4 dana unaprijed."
              },
              {
                q: "Je li parking dostupan?",
                a: "Da, parking je dostupan u sklopu objekta uz prethodnu najavu. Javna parkirališta su također u neposrednoj blizini."
              },
              {
                q: "Koliki je kapacitet sobe?",
                a: "Soba je dizajnirana za do 8 osoba, što je idealno za većinu poslovnih sastanaka i prezentacija."
              },
              {
                q: "Mogu li rezervirati sobu za sastanke van radnog vremena?",
                a: "Moguća je rezervacija van radnog vremena i vikendom, za sve detalje pošaljite nam mail na recepcija@desknco.com"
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

export default transition(SobeZaSastanke);