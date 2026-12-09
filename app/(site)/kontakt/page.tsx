import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, localBusinessJsonLd } from "@/lib/jsonld";
import KontaktContent from "./KontaktContent";

export const metadata = pageMetadata("contact", "hr", {
  title: "Kontakt - Desk&Co | Poslovni Prostori Zagreb",
  description:
    "Kontaktirajte Desk&Co za rezervaciju ureda u povijesnoj zgradi TOZ-a u Zagrebu. Dostupni smo za sva pitanja o našim uredskim prostorima.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Kontakt", url: absoluteUrl("contact") },
        ])}
      />
      <KontaktContent />
    </>
  );
}
