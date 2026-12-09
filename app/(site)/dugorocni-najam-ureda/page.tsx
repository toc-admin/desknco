import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import LongTermRentalPage from "@/components/pages/LongTermRentalPage";

const DESCRIPTION =
  "Dugoročni najam ureda u Zagrebu od 560€/mjesečno. Privatni uredi za timove 2+ osoba u povijesnoj zgradi TOZ-a. Uključuje recepciju, parking i business club.";

export const metadata = pageMetadata("longTerm", "hr", {
  title: "Najam Ureda Zagreb - Dugoročni Najam od 560€ | Desk&Co",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("longTerm");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Dugoročni najam ureda u Zagrebu",
          description: DESCRIPTION,
          price: 560,
          unitText: "mjesec",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Dugoročni najam ureda", url: canonical },
        ])}
      />
      <LongTermRentalPage />
    </>
  );
}
