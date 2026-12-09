import type { Metadata } from "next";
import { JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import { INTEREST_LIST } from "@/components/lp/interests";
import LpHero from "@/components/lp/LpHero";
import LpProof from "@/components/lp/LpProof";
import LpGallery from "@/components/lp/LpGallery";
import LpFaq from "@/components/lp/LpFaq";
import LpFinal from "@/components/lp/LpFinal";
import officeImage from "@/assets/images/office.webp";
import officeDetailImage from "@/assets/images/dnc-05.webp";
import receptionImage from "@/assets/images/reception.webp";
import clubImage from "@/assets/images/dnc-13.webp";

const SLUG = "servisirani-uredi-zagreb";

export const metadata: Metadata = {
  title: "Servisirani uredi Zagreb — uselite se odmah | Desk&Co",
  description:
    "Potpuno opremljen ured s Haworth namještajem u zgradi TOZ-a. Jedna mjesečna cijena, recepcija i prijem pošte. Od 560 €/mj — pošaljite upit.",
  robots: { index: false, follow: false },
  alternates: { canonical: `https://www.desknco.com/lp/${SLUG}` },
};

export default function ServisiraniUrediZagrebLp() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />

      <LpHero
        image={officeImage}
        imageAlt="Servisirani uredi u Zagrebu — Desk&Co u zgradi TOZ-a"
        title={
          <>
            Servisirani uredi u Zagrebu — uselite se{" "}
            <em className="font-editorial italic font-medium">odmah</em>
          </>
        }
        bullets={[
          "Potpuno opremljeno — Haworth namještaj od prvog dana",
          "Jedna mjesečna cijena, bez skrivenih troškova",
          "Recepcija i prijem pošte uključeni",
        ]}
        price="560 €"
        priceUnit="/ mj"
        lpSlug={SLUG}
        interestOptions={INTEREST_LIST}
        defaultInterest="Servisirani ured"
      />

      <LpProof
        items={[
          {
            title: "Odmah useljivo",
            description:
              "Ured je opremljen, internet radi, recepcija je upoznata s vašim timom — donesete laptope i radite isti dan.",
          },
          {
            title: "Haworth oprema",
            description:
              "Ergonomske stolice i radni stolovi premium kvalitete, bez početnog troška opremanja.",
          },
          {
            title: "Recepcija",
            description:
              "Naš tim dočekuje vaše klijente te zaprima poštu i pakete dok ste na sastanku.",
          },
        ]}
      />

      <LpGallery
        photos={[
          {
            src: officeDetailImage,
            alt: "Detalj opremljenog servisiranog ureda u Desk&Co",
            caption: "Uredi opremljeni Haworth namještajem",
          },
          {
            src: receptionImage,
            alt: "Recepcija Desk&Co",
            caption: "Recepcija i prijem pošte uključeni u cijenu",
          },
          {
            src: clubImage,
            alt: "Zajednički prostori Desk&Co",
            caption: "Čajne kuhinje i zajednički prostori na svakoj etaži",
          },
        ]}
      />

      <LpFaq
        items={[
          {
            question: "Što je sve uključeno u cijenu servisiranog ureda?",
            answer:
              "Jedna mjesečna cijena pokriva potpuno opremljen ured s Haworth namještajem, sve režije, redovito čišćenje, internet brzine 1 Gbps, recepciju s prijemom pošte te čajne kuhinje. Bez doplata.",
          },
          {
            question: "Koliko traje minimalni ugovor?",
            answer:
              "Minimalno trajanje najma je samo mjesec dana. Ugovori su fleksibilni, pa ured testirate u stvarnim uvjetima bez dugoročne obveze.",
          },
          {
            question: "Kako izgleda useljenje?",
            answer:
              "Nakon potpisa ugovora dobivate ključeve i kartice za pristup 0–24. Ured je već opremljen i internet radi — realno počnete raditi isti dan. Obilazak prije odluke organiziramo radnim danom od 9 do 16 sati.",
          },
        ]}
      />

      <LpFinal
        lpSlug={SLUG}
        heading="Ured spreman za rad — bez opremanja i bez čekanja."
        subheading="Pošaljite upit i isti radni dan dobivate ponudu s terminom obilaska."
      />
    </>
  );
}
