import transition from "../transition";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import {
  BsArrowRight,
  BsEnvelope,
  BsTelephone,
  BsGeoAlt,
} from "react-icons/bs";
import ContactForm from "../components/ContactForm";
import heroImg from "../assets/images/heroImage.webp";
import ctaImage from "../assets/images/ctaBackground.webp";

const ContactPage = () => {
  const contactInfo = [
    {
      icon: BsEnvelope,
      title: "Email",
      content: "recepcija@desknco.com",
      link: "mailto:recepcija@desknco.com",
    },
    {
      icon: BsTelephone,
      title: "Telefon",
      content: "+385 1 7730 093",
      link: "tel:+38517730093",
    },
    {
      icon: BsGeoAlt,
      title: "Adresa",
      content: "Poljačka 56, 10000 Zagreb",
      link: "https://www.google.com/maps/place/Desk%26Co/@45.8100994,15.9121235,17z/data=!3m1!4b1!4m6!3m5!1s0x4765d120c219c8b9:0xc66cfb2dca595e0b!8m2!3d45.8100995!4d15.9169944!16s%2Fg%2F11mk9gp1xh?entry=ttu&g_ep=EgoyMDI1MTAyMC4wIKXMDSoASAFQAw%3D%3D",
    },
  ];

  const faqs = [
    {
      id: 1,
      question: "Koje vrste ureda nudite?",
      answer:
        "Nudimo privatne urede za timove od 2+ osoba s dugoročnim najmom, dnevni najam privatnih ureda, profesionalne sobe za sastanke do 8 osoba, virtualni ured i Business Club membership.",
    },
    {
      id: 2,
      question: "Što je uključeno u cijenu najma?",
      answer:
        "Cijena uključuje potpuno opremljene urede, recepciju, pristup business clubu, brzu internet vezu (1 Gbps), redovito čišćenje i održavanje te sve režijske troškove.",
    },
    {
      id: 4,
      question: "Postoji li mogućnost parkinga?",
      answer:
        "Da, dostupan je privatni parking u sklopu objekta uz prethodnu najavu, te javna parkirališta u neposrednoj blizini (zona 1).",
    },
    {
      id: 5,
      question: "Kakvi su uvjeti najma?",
      answer:
        "Za dugoročni najam minimalno trajanje je 1 mjesec. Za dnevni najam i sobe za sastanke možete rezervirati po potrebi bez dugoročne obveze. Business Club membership nema obveze.",
    },
    {
      id: 6,
      question: "Mogu li razgledati prostor prije rezervacije?",
      answer:
        "Naravno! Pozivamo vas da zakažete razgledavanje prostora kako biste vidjeli naše urede uživo i osjetili atmosferu. Rezervirajte online ili nas kontaktirajte.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Kontakt - Desk&Co | Poslovni Prostori Zagreb</title>
        <meta
          name="description"
          content="Kontaktirajte Desk&Co za rezervaciju ureda u povijesnoj zgradi TOZ-a u Zagrebu. Dostupni smo za sva pitanja o našim uredskim prostorima."
        />
        <meta
          name="keywords"
          content="kontakt desk&co, najam ureda zagreb kontakt, uredski prostor zagreb, toz zagreb, poslovni prostor kontakt"
        />
        <link rel="canonical" href="https://www.desknco.com/kontakt" />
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
            src={heroImg}
            alt="Kontakt Desk&Co"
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
              Kontaktirajte nas
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Pronađimo zajedno savršen prostor
          </motion.h1>

          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto"
          >
            Imate pitanja? Želite razgledati prostore? Tu smo da vam pomognemo
          </motion.p>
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

      {/* Contact Info Cards */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.title === "Adresa" ? "_blank" : "_self"}
                rel={info.title === "Adresa" ? "noopener noreferrer" : ""}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-all"
              >
                <info.icon className="w-12 h-12 text-gray-900 mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {info.title}
                </h3>
                <p className="text-gray-600 group-hover:text-gray-900 transition-colors">
                  {info.content}
                </p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left - Info */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Pošaljite nam upit
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Popunite formu i javit ćemo vam se u najkraćem mogućem roku.
                Obično odgovaramo u roku od nekoliko sati.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      Pošaljite upit
                    </h3>
                    <p className="text-gray-600">
                      Ispunite kontakt formu s vašim podacima
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      Odgovorimo brzo
                    </h3>
                    <p className="text-gray-600">
                      Javit ćemo vam se u roku od nekoliko sati
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">
                      Zakažite razgledavanje
                    </h3>
                    <p className="text-gray-600">
                      Dođite i pogledajte prostor uživo
                    </p>
                  </div>
                </div>
              </div>

              {/* Additional CTA */}
              <div className="mt-12 p-6 bg-white rounded-2xl">
                <p className="text-sm text-gray-600 mb-4">
                  Preferirate direktan razgovor?
                </p>
                <a
                  href="tel:+38517730093"
                  className="inline-flex items-center gap-2 text-gray-900 font-semibold hover:gap-3 transition-all"
                >
                  Nazovite nas odmah
                  <BsArrowRight />
                </a>
              </div>
            </div>

            {/* Right - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 md:p-12 shadow-xl"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Posjetite nas
            </h2>
            <p className="text-xl text-gray-600">
              TOZ - Tvornica olovaka Zagreb, samo 5 minuta od Trga
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.057870306277!2d15.91212349221859!3d45.81009939651833!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4765d120c219c8b9%3A0xc66cfb2dca595e0b!2sDesk%26Co!5e0!3m2!1sen!2shr!4v1761210443947!5m2!1sen!2shr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              title="Desk&Co Location"
            ></iframe>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <h3 className="font-bold text-gray-900 mb-2">Javni prijevoz</h3>
              <p className="text-gray-600">Stanica za vlak udaljena 300 m</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-gray-900 mb-2">Parking</h3>
              <p className="text-gray-600">Privatni + javna parkirališta</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-gray-900 mb-2">Pješice</h3>
              <p className="text-gray-600">5 min od Ilice</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-16 text-center">
            Često postavljana pitanja
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {faq.question}
                </h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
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

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Još imate pitanja?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Kontaktirajte nas direktno ili zakažite razgledavanje
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="mailto:recepcija@desknco.com">
              <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all flex items-center gap-2">
                Pošalji email
                <BsArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
            <a href="tel:+38517730093">
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all">
                Nazovi nas
              </button>
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default transition(ContactPage);
