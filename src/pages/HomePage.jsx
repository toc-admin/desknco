import HeroSection from "../sections/HeroSection";
import FeaturedServices from "../sections/FeaturedServices";
import OurSpaces from "../sections/OurSpaces";
import WhyChooseUs from "../sections/WhyChooseUs";
import TOZStory from "../sections/TOZStory";
import LocationSection from "../sections/LocationSection";
import CTASection from "../sections/CTASection";
import MarketInsights from "../sections/MarketInsights";
import transition from "../transition";
import { Helmet } from "react-helmet";

const HomePage = () => {
  return (
    <>
      <Helmet>
        <title>Desk&Co - Premium Uredski Prostori Zagreb | TOZ Coworking</title>
        <meta
          name="description"
          content="Moderni coworking i privatni uredi u povijesnoj zgradi TOZ-a u Zagrebu. Potpuno opremljeni prostori, recepcija 24/7, sobe za sastanke."
        />
        <meta
          name="keywords"
          content="coworking zagreb, najam ureda zagreb, privatni uredi zagreb, toz zgrada, uredski prostor zagreb, desk&co, business club zagreb"
        />
        <link rel="canonical" href="https://desknco.com" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://desknco.com" />
        <meta
          property="og:title"
          content="Desk&Co - Premium Uredski Prostori Zagreb"
        />
        <meta
          property="og:description"
          content="Moderni coworking i privatni uredi u povijesnoj zgradi TOZ-a u Zagrebu. Potpuno opremljeni prostori, recepcija 24/7, sobe za sastanke."
        />
        <meta property="og:image" content="https://desknco.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Desk&Co - Premium Uredski Prostori Zagreb"
        />
        <meta
          name="twitter:description"
          content="Moderni coworking i privatni uredi u povijesnoj zgradi TOZ-a"
        />
        <meta name="twitter:image" content="https://desknco.com/og-image.jpg" />
      </Helmet>

      <HeroSection />
      <FeaturedServices />
      <OurSpaces />
      <WhyChooseUs />
      <TOZStory />
      <LocationSection />
      <MarketInsights />
      <CTASection />
    </>
  );
};

export default transition(HomePage);
