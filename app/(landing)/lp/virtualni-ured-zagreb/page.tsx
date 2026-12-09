import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import buildingImage from "@/assets/images/building.webp";
import receptionImage from "@/assets/images/reception.webp";
import officeImage from "@/assets/images/office.webp";

const SLUG = "virtualni-ured-zagreb";

export const metadata: Metadata = {
  title: "Virtualni ured Zagreb — poslovna adresa od 55 €/mj | Desk&Co",
  description:
    "Registrirajte sjedište tvrtke na adresi Poljačka 56, Zagreb. Primanje i prosljeđivanje pošte, bez dugoročne obveze. Od 55 €/mj — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function VirtualniUredZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={buildingImage}
        imageAlt="Zgrada TOZ-a u Zagrebu — adresa virtualnog ureda Desk&Co"
        title={
          <>
            Poslovna{" "}
            <em className="font-editorial italic font-medium">adresa</em> u
            Zagrebu od 55 €/mj
          </>
        }
        bullets={[
          "Registracija sjedišta tvrtke na uglednoj adresi",
          "Primanje i prosljeđivanje pošte",
          "Bez dugoročne obveze",
        ]}
        price="55 €"
        priceUnit="/ mj"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Virtualni ured"
      />

      <LpProof
        items={[
          {
            title: "Poljačka 56",
            description:
              "Ugledna adresa u zgradi TOZ-a — sjedište tvrtke koje djeluje ozbiljno na papiru i uživo.",
          },
          {
            title: "Pošta riješena",
            description:
              "Recepcija zaprima vašu poštu i pakete te ih prosljeđuje po dogovoru.",
          },
          {
            title: "Bez obveze",
            description:
              "Fleksibilni uvjeti od mjesec dana — bez dugoročnog ugovora i bez skrivenih troškova.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: receptionImage,
            alt: "Recepcija Desk&Co zaprima poštu",
            caption: "Recepcija zaprima poštu i pakete za vašu tvrtku",
          },
          {
            src: buildingImage,
            alt: "Zgrada TOZ-a, Poljačka 56, Zagreb",
            caption: "Zgrada TOZ-a — adresa vašeg sjedišta",
          },
          {
            src: officeImage,
            alt: "Uredi i sobe za sastanke u Desk&Co",
            caption: "Po potrebi: ured ili soba za sastanke na istoj adresi",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Mogu li registrirati sjedište tvrtke na vašoj adresi?",
            answer:
              "Da — virtualni ured uključuje pravo registracije sjedišta tvrtke na adresi Poljačka 56, Zagreb, uz svu potrebnu dokumentaciju.",
          },
          {
            question: "Što se događa s mojom poštom?",
            answer:
              "Recepcija zaprima vašu poštu i pakete radnim danom, a prosljeđujemo ih po dogovoru — obavijest o prispijeću dobivate odmah.",
          },
          {
            question: "Vežem li se dugoročno?",
            answer:
              "Ne. Uvjeti su fleksibilni, od mjesec dana, bez dugoročne obveze. Ako kasnije trebate pravi ured ili sobu za sastanke, sve je na istoj adresi.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Sjedište tvrtke riješeno u jednom danu."
        subheading="Pošaljite upit — dokumentaciju i ponudu šaljemo isti radni dan."
      />
    </>
  );
}
