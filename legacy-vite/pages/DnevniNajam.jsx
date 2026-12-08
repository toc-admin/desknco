import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsWifi, BsClock, BsArrowRight } from 'react-icons/bs';
import { HiOutlineUserGroup } from 'react-icons/hi';
import { FaCheck } from 'react-icons/fa';
import { MdEventAvailable } from 'react-icons/md';
import { AiOutlineCar } from 'react-icons/ai';
import dnevniImage from "../assets/images/longTerm.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const DnevniNajam = () => {
  const features = [
    {
      icon: HiOutlineUserGroup,
      title: "1-7 osoba",
      description: "Fleksibilan kapacitet prema vašim potrebama"
    },
    {
      icon: BsWifi,
      title: "1 Gbps Internet",
      description: "Brza i stabilna veza za sve potrebe"
    },
    {
      icon: BsClock,
      title: "8:00 - 17:00h",
      description: "Radno vrijeme tijekom radnih dana"
    },
    {
      icon: MdEventAvailable,
      title: "Bez obveza",
      description: "Rezervirajte samo kada vam treba"
    }
  ];

  const included = [
    "Recepcija i concierge usluge",
    "Pristup business clubu",
    "Brzi internet (1 Gbps)",
    "Mogućnost parkirnog mjesta",
    "Potpuno opremljen prostor",
    "Čišćenje i održavanje"
  ];

  const useCases = [
    {
      title: "Projektni timovi",
      description: "Trebate prostor za intenzivan rad na projektu nekoliko dana?"
    },
    {
      title: "Sastanci s klijentima",
      description: "Impresionrajte klijente profesionalnim prostorom"
    },
    {
      title: "Remote radnici",
      description: "Povremeno trebate ured umjesto rada od kuće?"
    },
    {
      title: "Privremeni poslovi",
      description: "Radite na kratkoročnom projektu u Zagrebu?"
    },
    {
      title: "Business putovanja",
      description: "Trebate ured dok ste poslovno u gradu?"
    },
    {
      title: "Event organizacija",
      description: "Prostor za pripremu ili koordinaciju događaja"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dnevni Najam Ureda Zagreb - Od 60€ po Danu | Desk&Co</title>
        <meta
          name="description"
          content="Dnevni najam ureda u Zagrebu od 60€. Privatni ured na dan bez obveze - idealno za privremeni rad, projektne timove ili fleksibilno korištenje uredskog prostora."
        />
        <meta
          name="keywords"
          content="dnevni najam ureda zagreb, najam ureda na dan, privremeni ured zagreb, kratkoročni najam ureda, fleksibilni uredski prostor, ured po danu zagreb, coworking zagreb"
        />
        <link rel="canonical" href="https://www.desknco.com/dnevni-najam" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Dnevni Najam Ureda Zagreb - Od 60€ po Danu | Desk&Co" />
        <meta property="og:description" content="Dnevni najam ureda u Zagrebu od 60€. Privatni ured na dan bez obveze." />
        <meta property="og:image" content="https://www.desknco.com/og-dnevni-najam.jpg" />
        <meta property="og:url" content="https://www.desknco.com/dnevni-najam" />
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
            src={dnevniImage}
            alt="Dnevni najam ureda Zagreb"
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
              Dnevni Najam Ureda
            </span>
          </motion.div>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Privatni ured kada vam treba
          </motion.h1>

          <motion.p 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Fleksibilan najam bez dugoročnih obveza - idealno za projektni rad i privremene potrebe
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.OFFICE}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Rezerviraj sada
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 60€</span>
              <span className="text-lg text-white/70">/ dan</span>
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
              Sve što trebate za produktivan dan
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Potpuno opremljen prostor spreman za vaš tim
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
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Idealno za razne situacije
            </h2>
            <p className="text-xl text-gray-600">
              Dnevni najam ureda savršen je za mnoge poslovne scenarije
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
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {useCase.title}
                </h3>
                <p className="text-gray-600">
                  {useCase.description}
                </p>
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
                Bez skrivenih troškova - sve što trebate za produktivan radni dan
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
                  src={dnevniImage}
                  alt="Office space"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <MdEventAvailable className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Dostupno danas</p>
                    <p className="text-lg font-bold text-gray-900">Rezerviraj odmah</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Zašto dnevni najam?
            </h2>
            <p className="text-xl text-gray-600">
              Fleksibilnost bez kompromisa
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Dnevni najam</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FaCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Plaćate samo dane koje koristite</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Bez dugoročnih obveza</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Rezervacija 24h unaprijed</span>
                </li>
                <li className="flex items-start gap-3">
                  <FaCheck className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Fleksibilno otkazivanje</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gray-100 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-400 mb-6">Dugoročni najam</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-gray-400">✗ Minimalno 1 mjesec obveze</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-400">✗ Plaćate cijeli mjesec</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-400">✗ Ugovor potreban</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-400">✗ Otkazni rok</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Kako funkcionira rezervacija?
            </h2>
            <p className="text-xl text-gray-600">
              Jednostavno i brzo do vašeg ureda
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Odaberite ured online",
                description: "Odaberite datum i ured online"
              },
              {
                step: "02",
                title: "Plaćanje",
                description: "Jednostavno online plaćanje putem kartice"
              },
              {
                step: "03",
                title: "Dođite i radite",
                description: "Sve je spremno - samo dođite i započnite s radom"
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
            Trebate ured danas?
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
            <Link to={ROUTES.OFFICE}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Rezerviraj odmah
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
                q: "Koliko unaprijed moram rezervirati?",
                a: "Preporučujemo rezervaciju barem 24 sata unaprijed kako bismo osigurali dostupnost, ali često možemo prihvatiti i rezervacije za isti dan ovisno o zauzetosti."
              },
              {
                q: "Mogu li produžiti rezervaciju?",
                a: "Da, možete produžiti rezervaciju na licu mjesta ili nas kontaktirati ako je prostor dostupan. Cijena ostaje ista - 60€ po dodatnom danu."
              },
              {
                q: "Što ako trebam otkazati rezervaciju?",
                a: "Otkazivanja su moguća uz obavijest najmanje 24 sata unaprijed bez dodatnih troškova. Za otkazivanja u kraćem roku možemo naplatiti 50% iznosa."
              },
              {
                q: "Da li je parking uključen?",
                a: "Parking je dostupan uz dodatnu naknadu ili možete koristiti javna parkirališta u blizini. Javite nam unaprijed ako trebate parkirno mjesto."
              },
              {
                q: "Mogu li koristiti sobe za sastanke?",
                a: "Da, kao korisnik dnevnog najma imate popust na najam soba za sastanke ako vam zatreba prostor za klijente."
              },
              {
                q: "Koje su dodatne mogućnosti uz dnevni najam?",
                a: "Dostupni su: topli i hladni napitci, catering, printanje."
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

export default transition(DnevniNajam);