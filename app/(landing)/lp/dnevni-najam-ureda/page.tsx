import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import heroImage from "@/assets/images/dayRent.webp";
import officeImage from "@/assets/images/office.webp";
import clubDetailImage from "@/assets/images/dnc-14.webp";

const SLUG = "dnevni-najam-ureda";

export const metadata: Metadata = {
  title: "Ured na dan u Zagrebu — od 60 €/dan, bez ugovora | Desk&Co",
  description:
    "Privatni ured od 8:30 do 16:30 h u zgradi TOZ-a: internet, kava i recepcija uključeni, rezervacija moguća isti dan. Od 60 €/dan — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function DnevniNajamUredaLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={heroImage}
        imageAlt="Dnevni najam ureda u Zagrebu — Desk&Co"
        title={
          <>
            Ured na dan u Zagrebu, bez{" "}
            <em className="font-editorial italic font-medium">ugovora</em>
          </>
        }
        bullets={[
          "Privatni ured od 8:30 do 16:30 h",
          "Sve uključeno — internet, kava i recepcija",
          "Rezervacija moguća isti dan",
        ]}
        price="60 €"
        priceUnit="/ dan"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Dnevni najam"
      />

      <LpProof
        items={[
          {
            title: "Isti dan",
            description:
              "Nazovite ili pošaljite upit ujutro — poslijepodne već radite iz svog ureda.",
          },
          {
            title: "8–17 h",
            description:
              "Privatni ured na cijeli radni dan: vaša vrata, vaš mir, bez ometanja.",
          },
          {
            title: "Sve uključeno",
            description:
              "1 Gbps internet, kava i recepcija koja dočekuje vaše goste — bez doplata.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: heroImage,
            alt: "Ured za dnevni najam u Desk&Co",
            caption: "Privatni ured spreman za vaš radni dan",
          },
          {
            src: officeImage,
            alt: "Opremljen privatni ured Desk&Co",
            caption: "Opremljeno radno mjesto — samo donesite laptop",
          },
          {
            src: clubDetailImage,
            alt: "Zajednički prostori Desk&Co",
            caption: "Čajna kuhinja i kava uključene u cijenu",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Trebam li potpisati ugovor za jedan dan?",
            answer:
              "Ne — dnevni najam je bez ugovorne obveze. Rezervirate dan, platite i radite. Ako vam zatreba više dana ili stalni ured, lako prelazite na fleksibilni mjesečni najam.",
          },
          {
            question: "Što je uključeno u cijenu dana?",
            answer:
              "Privatni ured od 8:30 do 16:30 h, 1 Gbps internet, kava i čajna kuhinja te recepcija koja dočekuje vaše goste. Bez skrivenih doplata.",
          },
          {
            question: "Kako rezerviram i koliko brzo mogu useliti?",
            answer:
              "Pošaljite upit ili nazovite — rezervacija je moguća i isti dan, ovisno o raspoloživosti. Recepcija radi radnim danom od 9 do 16 sati.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Trebate ured već danas?"
        subheading="Pošaljite upit ili nazovite — rezervaciju potvrđujemo odmah po raspoloživosti."
      />
    </>
  );
}
