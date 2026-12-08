import { useEffect } from "react";
import transition from "../transition";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { BsClock, BsCalendar3, BsCheckCircle } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";

const Booking = () => {
  useEffect(() => {
    // Load Calendly script if not already loaded
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup: remove script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const benefits = [
    {
      icon: BsClock,
      title: "30 minuta",
      description: "Dovoljno vremena za razgledavanje"
    },
    {
      icon: HiOutlineUserGroup,
      title: "Osobni pristup",
      description: "Pokazat ćemo vam sve prostore"
    },
    {
      icon: BsCheckCircle,
      title: "Bez obveze",
      description: "Razgledajte bez pritiska"
    }
  ];

  const whatToExpect = [
    {
      step: "1",
      title: "Dobrodošlica",
      description: "Dočekat ćemo vas na recepciji i ukratko upoznati s objektom"
    },
    {
      step: "2",
      title: "Razgledavanje",
      description: "Pokazat ćemo vam urede, meeting rooms i business club"
    },
    {
      step: "3",
      title: "Q&A sesija",
      description: "Odgovorit ćemo na sva vaša pitanja o prostorima i uvjetima"
    },
    {
      step: "4",
      title: "Sljedeći koraci",
      description: "Pomoći ćemo vam pronaći najbolje rješenje za vaše potrebe"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Rezervirajte Obilazak - Desk&Co | Book a Tour</title>
        <meta
          name="description"
          content="Zakažite razgledavanje naših uredskih prostora u povijesnoj zgradi TOZ-a. Pogledajte naše urede uživo i pronađite savršen prostor za vaš tim."
        />
        <meta
          name="keywords"
          content="rezervacija obilaska, razgledavanje ureda zagreb, desk&co tour, toz razgledavanje"
        />
        <link rel="canonical" href="https://www.desknco.com/rezerviraj-obilazak" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Besplatno razgledavanje
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6">
              Zakažite razgledavanje
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
              Dođite i pogledajte naše prostore uživo. Pokazat ćemo vam sve mogućnosti i pomoći pronaći savršeno rješenje.
            </p>
          </motion.div>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <benefit.icon className="w-12 h-12 text-gray-900 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Calendly Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="bg-gray-50 rounded-3xl p-8 md:p-12 shadow-xl"
          >
            <div className="text-center mb-8">
              <BsCalendar3 className="w-12 h-12 text-gray-900 mx-auto mb-4" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Odaberite termin
              </h2>
              <p className="text-gray-600">
                Pronađite datum i vrijeme koje vam odgovara
              </p>
            </div>

            {/* Calendly Inline Widget */}
            <div 
              className="calendly-inline-widget rounded-2xl overflow-hidden bg-white" 
              data-url="https://calendly.com/recepcija-desknco/30min?hide_gdpr_banner=1&hide_landing_page_details=1&primary_color=000000" 
              style={{ minWidth: '320px', height: '700px' }}
            />
          </motion.div>
        </div>
      </section>

      {/* What to Expect Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Što možete očekivati?
            </h2>
            <p className="text-xl text-gray-600">
              Vaše razgledavanje u 4 jednostavna koraka
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whatToExpect.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-6 h-full">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </div>
                {/* Connector line (hidden on mobile, shown on desktop) */}
                {index < whatToExpect.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-full w-full h-0.5 bg-gray-200 -translate-x-4" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-3xl p-12">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Imate dodatna pitanja?
              </h2>
              <p className="text-xl text-white/80 mb-8">
                Kontaktirajte nas prije razgledavanja ako imate specifična pitanja
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:recepcija@desknco.com">
                  <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors">
                    Pošalji email
                  </button>
                </a>
                <a href="tel:+38517730093">
                  <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-black transition-all">
                    +385 1 7730 093
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Quick Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">
            Brze informacije
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Koliko traje razgledavanje?
              </h3>
              <p className="text-gray-600">
                Razgledavanje obično traje 30 minuta, ali možemo prilagoditi vrijeme prema vašim potrebama.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Trebam li što ponijeti?
              </h3>
              <p className="text-gray-600">
                Ne trebate ništa posebno. Dođite s pitanjima i idejama o vašim potrebama za prostorom.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Mogu li dovesti kolege?
              </h3>
              <p className="text-gray-600">
                Naravno! Dobrodošli ste dovesti kolege ili partnere koji će koristiti prostor.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Gdje se nalazite?
              </h3>
              <p className="text-gray-600">
                TOZ zgrada, Poljačka 56, Zagreb. Samo 5 minuta hoda od Ilice. Parking dostupan.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default transition(Booking);