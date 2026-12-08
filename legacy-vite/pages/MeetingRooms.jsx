import { useEffect } from "react";
import transition from "../transition";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { BsDisplay, BsClock, BsCheckCircle } from "react-icons/bs";
import { HiOutlineUserGroup } from "react-icons/hi";
import { BsCalendar3 } from "react-icons/bs";
import { TbPresentation } from "react-icons/tb";
import { FaCoffee } from "react-icons/fa";

const MeetingRooms = () => {
  useEffect(() => {
    const handleResize = () => {
      const iframe = document.querySelector('iframe');
      if (iframe && window.innerHeight) {
        iframe.style.height = `${window.innerHeight - 200}px`;
      }
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const features = [
    {
      icon: BsDisplay,
      title: "Full HD ekran",
      description: "Za prezentacije"
    },
    {
      icon: TbPresentation,
      title: "Bijela ploča",
      description: "Za brainstorming"
    },
    {
      icon: FaCoffee,
      title: "Catering opcija",
      description: "Kava, voda, zalogaji"
    }
  ];

  const capacity = [
    {
      icon: HiOutlineUserGroup,
      title: "Do 8 osoba",
      description: "Idealno za sastanke"
    },
    {
      icon: BsClock,
      title: "Od 40€/sat",
      description: "Fleksibilno po satu"
    },
    {
      icon: BsCheckCircle,
      title: "Sve uključeno",
      description: "Oprema i internet"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Rezerviraj Sobe za Sastanke - Desk&Co | Meeting Rooms Zagreb</title>
        <meta
          name="description"
          content="Rezervirajte profesionalne sobe za sastanke u Desk&Co. Potpuno opremljene prostorije do 8 osoba, Full HD ekran, bijela ploča, catering. Rezervacija online."
        />
        <meta
          name="keywords"
          content="rezervacija meeting room zagreb, sobe za sastanke online, book meeting room, desk&co sastanci"
        />
        <link rel="canonical" href="https://www.desknco.com/sobe-za-sastanke-rezervacija" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="inline-block px-4 py-2 bg-black/5 rounded-full text-sm font-medium text-gray-700 mb-6">
              Rezervacija meeting prostorija
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Rezervirajte sobu za sastanak
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Profesionalno opremljene sobe za sastanke do 8 osoba. Rezervirajte po satu.
            </p>
          </motion.div>

          {/* Capacity Info */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {capacity.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm"
              >
                <item.icon className="w-10 h-10 text-gray-900 mx-auto mb-3" />
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Equipment Features */}
          <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
            <h3 className="text-center text-lg font-bold text-gray-900 mb-4">
              Što je uključeno?
            </h3>
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <feature.icon className="w-8 h-8 text-gray-900 mx-auto mb-2" />
                  <p className="font-semibold text-sm text-gray-900">{feature.title}</p>
                  <p className="text-xs text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking System Section */}
      <section className="pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="bg-gray-50 rounded-3xl p-6 md:p-8 shadow-xl"
          >
            <div className="text-center mb-6">
              <BsCalendar3 className="w-10 h-10 text-gray-900 mx-auto mb-3" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Odaberite datum i vrijeme
              </h2>
              <p className="text-gray-600">
                Provjerite dostupnost i rezervirajte trenutno
              </p>
            </div>

            {/* iframe Container */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg" style={{ minHeight: '700px' }}>
              <iframe
                title="Meeting Rooms Booking"
                width="100%"
                height="700px"
                src="https://e-commerce.officernd.com/deskandco/search-results?type=meeting_room&listingType=resource&minPrice=0&maxPrice=500&periodStart=2025-10-17T06%3A30%3A00.000Z&periodEnd=2025-10-17T07%3A30%3A00.000Z&language=en-us"
                allow="geolocation; payment"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals allow-popups-to-escape-sandbox"
                crossOrigin="anonymous"
                className="border-0 w-full"
                style={{ minHeight: '700px' }}
              />
            </div>

            {/* Help Text */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-gray-700 text-center">
                💡 <strong>Savjet:</strong> Minimalno trajanje rezervacije je 1 sat. 
                Za sastanke duže od 4 sata preporučujemo catering. 
                Kontakt: <a href="tel:+38517730093" className="text-blue-600 hover:underline">+385 1 7730 093</a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Dodatne informacije
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Radno vrijeme
              </h3>
              <p className="text-gray-600">
                Sobe za sastanke dostupne su radnim danima od 8:00 do 17:00h.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Otkazivanje
              </h3>
              <p className="text-gray-600">
                Besplatno otkazivanje uz obavijest 4 sata unaprijed.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Catering
              </h3>
              <p className="text-gray-600">
                Naručite prilikom rezervacije ili dan unaprijed.
              </p>
            </div>
          </div>

          {/* Contact CTA */}
          <div className="mt-8 bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">
              Trebate pomoć pri rezervaciji?
            </h3>
            <p className="text-white/80 mb-6">
              Naša recepcija dostupna je za sva pitanja
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:+38517730093">
                <button className="bg-white text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                  Nazovi nas
                </button>
              </a>
              <a href="mailto:recepcija@desknco.com">
                <button className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-black transition-all">
                  Pošalji email
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default transition(MeetingRooms);