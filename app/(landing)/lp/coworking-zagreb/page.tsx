import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import heroImage from "@/assets/images/businessClub.webp";
import clubImage from "@/assets/images/dnc-13.webp";
import clubDetailImage from "@/assets/images/dnc-14.webp";
import receptionImage from "@/assets/images/reception.webp";

const SLUG = "coworking-zagreb";

export const metadata: Metadata = {
  title: "Coworking Zagreb — Business Club od 110 €/mj | Desk&Co",
  description:
    "Coworking u zgradi TOZ-a: Business Club članstvo, networking 2× mjesečno, kava i 1 Gbps internet uključeni. Od 110 €/mj — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function CoworkingZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={heroImage}
        imageAlt="Coworking prostor Desk&Co u Zagrebu"
        title={
          <>
            Coworking u Zagrebu koji stvarno{" "}
            <em className="font-editorial italic font-medium">radi</em>
          </>
        }
        bullets={[
          "Business Club članstvo s radnim mjestom u klubu",
          "Networking događanja 2× mjesečno",
          "Kava i 1 Gbps internet uključeni",
        ]}
        price="110 €"
        priceUnit="/ mj"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Business Club / coworking"
      />

      <LpProof
        items={[
          {
            title: "2× mjesečno",
            description:
              "Networking događanja za članove — upoznajte tvrtke i freelancere koji rade u zgradi TOZ-a.",
          },
          {
            title: "Phone booth",
            description:
              "Za pozive i online sastanke bez ometanja — radite koncentrirano i kad je klub pun.",
          },
          {
            title: "Kava uključena",
            description:
              "Aparat s finom kavom i čajne kuhinje, bez doplate. Internet 1 Gbps u cijelom prostoru.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: clubImage,
            alt: "Business Club coworking prostor Desk&Co",
            caption: "Business Club — radna mjesta u zajedničkom prostoru",
          },
          {
            src: clubDetailImage,
            alt: "Detalj coworking prostora Desk&Co",
            caption: "Moderan, čist i dobro organiziran prostor",
          },
          {
            src: receptionImage,
            alt: "Recepcija Desk&Co",
            caption: "Recepcija na ulazu dočekuje vas i vaše goste",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Što uključuje Business Club članstvo?",
            answer:
              "Radno mjesto u klubu, 1 Gbps internet, kavu i čajne kuhinje, phone booth za pozive te networking događanja 2× mjesečno. Sve u jednoj mjesečnoj cijeni od 110 €.",
          },
          {
            question: "Vežem li se dugoročno?",
            answer:
              "Ne — članstvo je fleksibilno, od mjesec dana. Ako vam ne odgovara, jednostavno ne produžite.",
          },
          {
            question: "Mogu li doći pogledati prostor prije učlanjenja?",
            answer:
              "Naravno. Obilaske organiziramo radnim danom od 9 do 16 sati. Pošaljite upit i javljamo se isti radni dan s terminom.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Dosta rada od doma? Probajte klub."
        subheading="Pošaljite upit — isti radni dan dogovaramo obilazak i probni termin."
      />
    </>
  );
}
