import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import heroImage from "@/assets/images/longTermRent.webp";
import officeImage from "@/assets/images/office.webp";
import officeDetailImage from "@/assets/images/dnc-05.webp";
import meetingRoomImage from "@/assets/images/meetingRoom.webp";

const SLUG = "privatni-ured-zagreb";

export const metadata: Metadata = {
  title: "Privatni ured u Zagrebu za 1–12 osoba | Desk&Co",
  description:
    "Privatni ured za vaš tim u zgradi TOZ-a: pristup 24/7, sobe za sastanke u zgradi, sve uključeno u cijenu. Od 560 €/mj — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function PrivatniUredZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={heroImage}
        imageAlt="Privatni ured za tim u Zagrebu — Desk&Co"
        title={
          <>
            Privatni ured za vaš{" "}
            <em className="font-editorial italic font-medium">tim</em> u
            Zagrebu
          </>
        }
        bullets={[
          "Uredi za 1–12 osoba — rastu zajedno s timom",
          "Pristup 24/7, svaki dan u godini",
          "Sobe za sastanke u istoj zgradi",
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
            title: "1–12 osoba",
            description:
              "Uredi različitih veličina u istoj zgradi — prelazak u veći prostor bez selidbe na novu adresu.",
          },
          {
            title: "24/7 pristup",
            description:
              "Kartice za ulaz 0–24. Radite kad vama odgovara, ne kad odgovara zgradi.",
          },
          {
            title: "1 Gbps internet",
            description:
              "Simetrična optička veza i stabilan Wi-Fi uključeni u cijenu, bez doplate.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: officeImage,
            alt: "Privatni ured u Desk&Co",
            caption: "Privatni uredi, opremljeni i spremni za rad",
          },
          {
            src: officeDetailImage,
            alt: "Radno mjesto u privatnom uredu Desk&Co",
            caption: "Ergonomska oprema za svako radno mjesto",
          },
          {
            src: meetingRoomImage,
            alt: "Soba za sastanke u zgradi TOZ-a",
            caption: "Sobe za sastanke na istoj adresi",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Što je uključeno u cijenu privatnog ureda?",
            answer:
              "Opremljen ured, sve režije, redovito čišćenje, 1 Gbps internet, recepcija s prijemom pošte i pristup 24/7. Stanari imaju i povlaštene cijene soba za sastanke.",
          },
          {
            question: "Što kad moj tim naraste?",
            answer:
              "S uredima različitih veličina u zgradi, prelazak u veći prostor obično organiziramo unutar istog mjeseca — bez promjene adrese i bez prekida rada. Ugovori su fleksibilni, od mjesec dana.",
          },
          {
            question: "Mogu li doći na obilazak i gdje parkiram?",
            answer:
              "Obilaske organiziramo radnim danom od 9 do 16 sati, a parking osiguramo po dogovoru. Pošaljite upit i javljamo se isti radni dan.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Vaš tim zaslužuje vlastita vrata."
        subheading="Recite nam koliko vas je — prijedlog ureda šaljemo isti radni dan."
      />
    </>
  );
}
