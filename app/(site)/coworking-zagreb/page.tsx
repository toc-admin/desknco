import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import CoworkingPage from "@/components/pages/CoworkingPage";

const DESCRIPTION =
  "Coworking u Zagrebu u zgradi TOZ-a: fiksni i flex stolovi, 1 Gbps internet, networking događaji, kava uključena. Business Club članstvo od 110 €/mjesečno.";

export const metadata = pageMetadata("coworking", "hr", {
  title: "Coworking Zagreb — Business Club od 110 €/mj | Desk&Co",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("coworking");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Coworking u Zagrebu",
          description: DESCRIPTION,
          price: 110,
          unitText: "mjesec",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Coworking Zagreb", url: canonical },
        ])}
      />
      <CoworkingPage />
    </>
  );
}
