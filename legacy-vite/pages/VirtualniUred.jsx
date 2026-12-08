import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { FaCheck, FaMapMarkerAlt, FaEnvelopeOpenText, FaPhone, FaRegBuilding } from 'react-icons/fa';
import { BsWifi, BsBuilding, BsArrowRight } from 'react-icons/bs';
import { MdOutlineMeetingRoom, MdBusinessCenter } from 'react-icons/md';
import { HiOutlineOfficeBuilding } from 'react-icons/hi';
import virtualImage from "../assets/images/reception.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const VirtualniUred = () => {
  const benefits = [
    {
      icon: FaMapMarkerAlt,
      title: "Poslovna adresa",
      description: "Poslovna adresa u zapadnom dijelu Zagreba"
    },
    {
      icon: FaEnvelopeOpenText,
      title: "Upravljanje poštom",
      description: "Primanje, skeniranje i prosljeđivanje vaše poslovne pošte"
    },
    {
      icon: MdOutlineMeetingRoom,
      title: "Sobe za sastanke",
      description: "Popust na najam soba za sastanke kada trebate prostor"
    },
  ];

  const included = [
    "Poslovna adresa u Desk&Co",
    "Primanje i prosljeđivanje pošte",
    "Recepcija i concierge usluge",
    "Popusti na sobe za sastanke",
  ];

  const idealFor = [
    {
      title: "Startupe",
      description: "Profesionalna adresa bez visokih troškova ureda"
    },
    {
      title: "Remote timove",
      description: "Poslovna prisutnost bez fizičkog prostora"
    },
    {
      title: "Freelancere",
      description: "Odvojite privatnu od poslovne adrese"
    },
    {
      title: "Međunarodne tvrtke",
      description: "Lokalna prisutnost u Hrvatskoj"
    },
    {
      title: "Digitalne nomade",
      description: "Stabilna baza dok putujete"
    },
    {
      title: "Konzultante",
      description: "Profesionalna reputacija s prestižnom adresom"
    }
  ];

  const plans = [
    {
      name: "Basic",
      price: "55",
      features: [
        "Poslovna adresa",
        "Primanje pošte",
        "Opcija prosljeđivanja pošte",
      ],
      popular: false
    },
    {
      name: "Professional",
      price: "85",
      features: [
        "Sve iz Basic paketa",
        "Opcija prosljeđivanja pošte",
        "10% popusta na sobe za sastanke"
      ],
      popular: true
    },
  ];

  return (
    <>
      <Helmet>
        <title>Virtualni Ured Zagreb - Poslovna Adresa od 55€ | Desk&Co TOZ</title>
        <meta
          name="description"
          content="Virtualni ured u Zagrebu od 55€/mjesečno. Prestižna poslovna adresa u TOZ-u, primanje pošte, telefonski broj. Idealno za startupe i remote timove."
        />
        <meta
          name="keywords"
          content="virtualni ured zagreb, poslovna adresa zagreb, virtualni office, najam poslovne adrese, registrirani ured zagreb, sjedište firme zagreb, virtual office croatia"
        />
        <link rel="canonical" href="https://www.desknco.com/virtualni-ured" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Virtualni Ured Zagreb - Poslovna Adresa od 55€ | Desk&Co" />
        <meta property="og:description" content="Profesionalna poslovna adresa i podrška bez fizičkog ureda. Prestižna lokacija TOZ na Ilici." />
        <meta property="og:image" content="https://www.desknco.com/og-virtual-office.jpg" />
        <meta property="og:url" content="https://www.desknco.com/virtualni-ured" />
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
            src={virtualImage}
            alt="Virtualni ured Zagreb"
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
              Virtualni Ured
            </span>
          </motion.div>

          <motion.h1 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Poslovna prisutnost bez fizičkog ureda
          </motion.h1>

          <motion.p 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Poslovna adresa i profesionalna podrška na zapadu Zagreba
          </motion.p>

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.CONTACT}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Pošalji upit
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">od 55€</span>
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
              Sve prednosti fizičkog ureda, bez troškova
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionalna prisutnost koja raste s vašim biznisom
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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

      {/* Pricing Plans */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Odaberite paket za vaše potrebe
            </h2>
            <p className="text-xl text-gray-600">
              Fleksibilni planovi za svaki obujam poslovanja
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`bg-white rounded-2xl p-8 ${
                  plan.popular ? 'ring-2 ring-black shadow-2xl transform md:scale-105' : 'shadow-lg'
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-4 py-1 bg-black text-white text-sm font-semibold rounded-full mb-4">
                    Najpopularnije
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-5xl font-bold text-gray-900">
                    {plan.price === "Kontakt" ? plan.price : `${plan.price}€`}
                  </span>
                  {plan.price !== "Kontakt" && (
                    <span className="text-gray-500">/ mj</span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <FaCheck className="w-4 h-4 text-green-600 flex-shrink-0 mt-1" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={ROUTES.CONTACT} className="block">
                  <button className={`w-full py-4 rounded-full font-semibold transition-all ${
                    plan.popular
                      ? 'bg-black text-white hover:bg-gray-800'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}>
                    {plan.price === "Kontakt" ? "Kontaktirajte nas" : "Počni odmah"}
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
                Što dobivate s virtualnim uredom?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Sve potrebno za profesionalnu poslovnu prisutnost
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
                  src={virtualImage}
                  alt="Virtual office reception"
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
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <HiOutlineOfficeBuilding className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">TOZ Building</p>
                    <p className="text-lg font-bold text-gray-900">Poljačka 56, Zagreb</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Idealno za
            </h2>
            <p className="text-xl text-gray-600">
              Virtualni ured savršen je za razne vrste poslovanja
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {idealFor.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 hover:shadow-lg transition-shadow"
              >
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

      {/* How It Works */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Kako usluga funkcionira?
            </h2>
            <p className="text-xl text-gray-600">
              Od upita do poslovne adrese u 3 jednostavna koraka
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Odaberite paket",
                description: "Kontaktirajte nas i odaberite paket koji vam odgovara"
              },
              {
                step: "02",
                title: "Potpišite ugovor",
                description: "Brza online procedura - sve riješeno za nekoliko minuta"
              },
              {
                step: "03",
                title: "Počnite koristiti",
                description: "Vaša adresa je aktivna za 24h - odmah možete registrirati tvrtku"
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
            Započnite s virtualnim uredom danas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Prestižna poslovna adresa dostupna za 24 sata
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link to={ROUTES.CONTACT}>
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Saznaj više
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <a href="mailto:recepcija@desknco.com">
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all">
                Pošalji upit
              </button>
            </a>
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
                q: "Kako funkcionira primanje pošte?",
                a: "Za vas primamo svu poštu i pakete. Obavijestimo vas o svakom primitku a vi birate hoćete li poštu preusmjeriti na drugu adresu ili ćete ju osobno doći pokupiti. Trošak preusmjeravanja pošte plaćate prema cjeniku pružatelja usluge."
              },
              {
                q: "Imam li popust na sobe za sastanke?",
                a: "Da, korisnici virtualnog ureda imaju posebne popuste na najam soba za sastanke kada im zatreba fizički prostor za klijente ili tim."
              },
              {
                q: "Koliko brzo mogu početi koristiti uslugu?",
                a: "Vaša poslovna adresa može biti aktivna u roku od 24 sata nakon potpisa ugovora i plaćanja prve mjesečne rate."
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

export default transition(VirtualniUred);