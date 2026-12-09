import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";
import officeDetailImage from "@/assets/images/dnc-05.webp";
import receptionImage from "@/assets/images/reception.webp";

const SLUG = "sobe-za-sastanke-zagreb";

export const metadata: Metadata = {
  title: "Soba za sastanke Zagreb — od 40 €/sat | Desk&Co",
  description:
    "Opremljena soba za sastanke do 8 osoba u zgradi TOZ-a: ekran, ploča, catering po dogovoru i parking u blizini. Od 40 €/sat — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function SobeZaSastankeZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={meetingRoomImage}
        imageAlt="Soba za sastanke u Zagrebu — Desk&Co"
        title={
          <>
            Soba za{" "}
            <em className="font-editorial italic font-medium">sastanke</em> u
            Zagrebu — od 40 €/sat
          </>
        }
        bullets={[
          "Do 8 osoba, ekran i ploča",
          "Catering po dogovoru",
          "Parking u blizini",
        ]}
        price="40 €"
        priceUnit="/ sat"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Soba za sastanke"
      />

      <LpProof
        items={[
          {
            title: "Ekran i ploča",
            description:
              "Sve za prezentacije, radionice i online sastanke — dođete, spojite laptop i krećete.",
          },
          {
            title: "Catering",
            description:
              "Kava, voda ili ručak za sudionike — organiziramo po dogovoru, prije termina.",
          },
          {
            title: "Besplatno otkazivanje",
            description:
              "Termin otkažete do 4 sata ranije bez naplate — planirajte bez rizika.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: meetingRoomImage,
            alt: "Opremljena soba za sastanke Desk&Co",
            caption: "Sobe za sastanke do 8 osoba",
          },
          {
            src: officeDetailImage,
            alt: "Detalj prostora Desk&Co",
            caption: "Profesionalan ambijent za klijente i tim",
          },
          {
            src: receptionImage,
            alt: "Recepcija Desk&Co dočekuje goste",
            caption: "Recepcija dočekuje vaše goste na ulazu",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Što je uključeno u cijenu sobe?",
            answer:
              "Opremljena soba s ekranom i pločom, brzi internet te kava i voda za sudionike. Catering (npr. ručak) organiziramo po dogovoru uz doplatu.",
          },
          {
            question: "Mogu li otkazati rezervaciju?",
            answer:
              "Da — termin otkažete besplatno do 4 sata prije početka. Za kasnija otkazivanja termin se naplaćuje.",
          },
          {
            question: "Gdje mogu parkirati?",
            answer:
              "Parking je dostupan u blizini zgrade TOZ-a, a za sudionike sastanka parking možemo organizirati po dogovoru — napišite to u upit.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Rezervirajte termin za svoj sljedeći sastanak."
        subheading="Pošaljite upit s datumom i brojem osoba — potvrdu šaljemo isti radni dan."
      />
    </>
  );
}
