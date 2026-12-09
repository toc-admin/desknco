import { pageMetadata } from "@/lib/seo";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import HeroSection from "@/components/sections/HeroSection";
import FeaturedServices from "@/components/sections/FeaturedServices";
import OurSpaces from "@/components/sections/OurSpaces";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import TOZStory from "@/components/sections/TOZStory";
import Testimonials from "@/components/sections/Testimonials";
import LocationSection from "@/components/sections/LocationSection";
import MarketInsights from "@/components/sections/MarketInsights";
import CTASection from "@/components/sections/CTASection";

export const revalidate = 3600;

export const metadata = pageMetadata("home", "hr", {
  title: "Desk&Co - Premium Uredski Prostori Zagreb | TOZ Coworking",
  description:
    "Moderni coworking i privatni uredi u povijesnoj zgradi TOZ-a u Zagrebu. Potpuno opremljeni prostori, recepcija 24/7, sobe za sastanke.",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <HeroSection />
      <FeaturedServices />
      <OurSpaces />
      <WhyChooseUs />
      <Testimonials />
      <TOZStory />
      <LocationSection />
      <MarketInsights />
      <CTASection />
    </>
  );
}
