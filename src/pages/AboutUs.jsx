import { Helmet } from "react-helmet";
import transition from "../transition";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ROUTES } from "../config/routes";
import { BsArrowRight, BsBuilding, BsPeople, BsAward } from "react-icons/bs";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { RiCommunityLine } from "react-icons/ri";
import { MdOutlineHistoryEdu } from "react-icons/md";
import aboutImage from "../assets/images/heroImage.webp"; // Use your TOZ building image
import tozHistoryImage from "../assets/images/businessClub.webp"; // Add appropriate image
import ctaImage from "../assets/images/ctaBackground.webp"; // Add appropriate image

const AboutUs = () => {
  const values = [
    {
      icon: HiOutlineLightningBolt,
      title: "Inovacija",
      description: "Spojimo povijest TOZ-a s modernim pristupom radu",
    },
    {
      icon: RiCommunityLine,
      title: "Zajednica",
      description: "Gradimo mrežu poduzetnika koji se međusobno podržavaju",
    },
    {
      icon: BsAward,
      title: "Kvaliteta",
      description: "Premium prostori i usluge za zahtjevne profesionalce",
    },
    {
      icon: BsPeople,
      title: "Fleksibilnost",
      description: "Prilagođavamo se potrebama modernog načina rada",
    },
  ];

  const stats = [
    {
      number: "2300+",
      label: "m² prostora",
    },
    {
      number: "55",
      label: "Privatnih ureda",
    },
    {
      number: "50+",
      label: "Zadovoljnih klijenata",
    },
    {
      number: "24/7",
      label: "Pristup prostorima",
    },
  ];

  const timeline = [
    {
      year: "1937",
      title: "TOZ - Tvornica olovaka Zagreb",
      description: "Zgrada TOZ-a postaje ikona zagrebačke industrijske baštine",
    },
    {
      year: "2024",
      title: "Obnova zgrade",
      description:
        "Povijesna zgrada dobiva novi život kao moderni poslovni prostor",
    },
    {
      year: "2025",
      title: "Desk&Co osnivanje",
      description:
        "Otvaramo vrata i kreiramo prostor za novu generaciju poduzetnika",
    },
    {
      year: "2025",
      title: "Rast zajednice",
      description: "Postajemo dom za 50+ tvrtki i stotine profesionalaca",
    },
  ];

  const team = [
    {
      name: "Recepcija",
      role: "Tu smo za vas",
      description: "Naš tim na recepciji dostupan je za sva pitanja i potrebe.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>O Nama - Desk&Co | Coworking Prostori Zagreb</title>
        <meta
          name="description"
          content="Desk&Co je moderni coworking prostor u povijesnoj zgradi TOZ-a u Zagrebu. Nudimo privatne urede, sobe za sastanke i business club membership za poduzetnike."
        />
        <meta
          name="keywords"
          content="o nama desk&co, toz zgrada zagreb, coworking zagreb povijest, uredski prostor toz, desk and co about"
        />
        <link rel="canonical" href="https://www.desknco.com/o-nama" />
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
            src={aboutImage}
            alt="O nama Desk&Co"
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
              O Nama
            </span>
          </motion.div>

          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-3xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight"
          >
            Gdje povijest susreće budućnost
          </motion.h1>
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

      {/* Stats Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-gray-900 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Naša priča
              </h2>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  <strong>
                    Zapadni dio Zagreba konačno je dobio moderni uredski prostor
                    koji zaslužuje.
                  </strong>{" "}
                  Desk&Co je nastao iz vizije spajanja bogate povijesti
                  zagrebačke industrije s potrebama modernog načina rada.
                  Smješteni u kultnoj zgradi <strong>TOZ-a</strong> (Tvornica
                  olovaka Zagreb), osnovanoj 1937. godine, nudimo više od
                  uredskog prostora.
                </p>
                <p>
                  Vjerujemo da radni prostor ne bi trebao biti samo mjesto gdje
                  provodite 8 sati dnevno. To je mjesto gdje se rađaju ideje,
                  gdje se gradi zajednica i gdje svaki dan dolazite s
                  entuzijazmom.
                </p>
                <p>
                  U povijesnim zidovima TOZ-a stvorili smo fleksibilni prostor
                  koji odgovara potrebama startupa, freelancera, malih i
                  srednjih tvrtki. Od privatnih ureda do coworking prostora,
                  svaki detalj osmišljen je s jednim ciljem -
                  <strong> vaš uspjeh</strong>.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={tozHistoryImage}
                  alt="TOZ zgrada"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs">
                <BsBuilding className="w-8 h-8 text-gray-900 mb-2" />
                <p className="text-sm text-gray-600">
                  Povijesna zgrada TOZ-a danas je dom modernih poduzetnika
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Naše vrijednosti
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Principi koji nas vode u svemu što radimo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-all"
              >
                <value.icon className="w-12 h-12 text-gray-900 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Naša povijest
            </h2>
            <p className="text-xl text-gray-600">
              Od industrijske ikone do modernog coworking prostora
            </p>
          </div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="flex gap-8 items-start">
                  <div className="flex-shrink-0 w-24 h-24 bg-black text-white rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold">{item.year}</span>
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
                {index < timeline.length - 1 && (
                  <div className="absolute left-12 top-24 w-0.5 h-12 bg-gray-200" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Naš tim
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Posvećeni smo vašem uspjehu i tu smo za sve što trebate
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl p-8 text-center"
              >
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                  <BsPeople className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-gray-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600">{member.description}</p>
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

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Postanite dio naše priče
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-white/80 mb-12"
          >
            Zakažite razgledavanje i otkrijte kako Desk&Co može biti savršeno
            mjesto za vaš rast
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
                Zakažite razgledavanje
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
    </>
  );
};

export default transition(AboutUs);
