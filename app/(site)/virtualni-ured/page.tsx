import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import VirtualOfficePage from "@/components/pages/VirtualOfficePage";

const DESCRIPTION =
  "Virtualni ured u Zagrebu od 55€/mjesečno. Prestižna poslovna adresa u TOZ-u, primanje pošte, telefonski broj. Idealno za startupe i remote timove.";

export const metadata = pageMetadata("virtualOffice", "hr", {
  title: "Virtualni Ured Zagreb - Poslovna Adresa od 55€ | Desk&Co TOZ",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("virtualOffice");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Virtualni ured u Zagrebu",
          description: DESCRIPTION,
          price: 55,
          unitText: "mjesec",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Virtualni ured", url: canonical },
        ])}
      />
      <VirtualOfficePage />
    </>
  );
}
