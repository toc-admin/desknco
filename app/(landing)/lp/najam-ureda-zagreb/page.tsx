import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import heroImage from "@/assets/images/heroImage.webp";
import officeImage from "@/assets/images/office.webp";
import longTermImage from "@/assets/images/longTerm.webp";
import receptionImage from "@/assets/images/reception.webp";

const SLUG = "najam-ureda-zagreb";

export const metadata: Metadata = {
  title: "Najam ureda u Zagrebu — od 560 €/mj, sve uključeno | Desk&Co",
  description:
    "Useljenje odmah, bez skrivenih troškova: režije, čišćenje i 1 Gbps internet u jednoj cijeni. Fleksibilni ugovori od mjesec dana. Pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function NajamUredaZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={heroImage}
        imageAlt="Najam ureda u Zagrebu — Desk&Co u zgradi TOZ-a"
        title={
          <>
            Najam ureda u Zagrebu bez skrivenih{" "}
            <em className="font-editorial italic font-medium">troškova</em>
          </>
        }
        bullets={[
          "Useljenje odmah — ured je opremljen i spreman",
          "Sve uključeno: režije, čišćenje i 1 Gbps internet",
          "Fleksibilni ugovori već od mjesec dana",
        ]}
        price="560 €"
        priceUnit="/ mj"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Privatni ured"
      />

      <LpProof
        items={[
          {
            title: "55 privatnih ureda",
            description:
              "Uredi različitih veličina u zgradi TOZ-a — kad tim naraste, selite se u veći bez promjene adrese.",
          },
          {
            title: "1 mjesec",
            description:
              "Minimalno trajanje ugovora. Testirate ured u stvarnim uvjetima, bez višegodišnje obveze.",
          },
          {
            title: "Jedna cijena",
            description:
              "Režije, čišćenje, internet i recepcija — sve je u mjesečnoj rati, bez doplata na kraju mjeseca.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: officeImage,
            alt: "Opremljen privatni ured u Desk&Co",
            caption: "Privatni uredi, opremljeni i spremni za rad",
          },
          {
            src: longTermImage,
            alt: "Uredski prostor za dugoročni najam u Zagrebu",
            caption: "Prostori za timove od 1 do 12 osoba",
          },
          {
            src: receptionImage,
            alt: "Recepcija Desk&Co u zgradi TOZ-a",
            caption: "Recepcija dočekuje vaše klijente i poštu",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Što je sve uključeno u cijenu najma?",
            answer:
              "Jedna mjesečna cijena pokriva opremljen ured, sve režije, redovito čišćenje, internet brzine 1 Gbps te recepciju s prijemom pošte. Nema skrivenih stavki ni doplata.",
          },
          {
            question: "Koliko traje minimalni ugovor?",
            answer:
              "Ugovori su fleksibilni — minimalno trajanje je samo mjesec dana. Većina klijenata ostaje dugoročno, ali kratki rok znači da ne preuzimate rizik.",
          },
          {
            question: "Mogu li doći pogledati ured prije odluke?",
            answer:
              "Naravno. Obilaske organiziramo radnim danom od 9 do 16 sati, a parking osiguramo po dogovoru. Pošaljite upit i javljamo se isti radni dan s terminom.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Recite nam što trebate — ponudu šaljemo isti radni dan."
        subheading="Bez skrivenih troškova i bez obveze. Upit vas ne vezuje ni na što."
      />
    </>
  );
}
