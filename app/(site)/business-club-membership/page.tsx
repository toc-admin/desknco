import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import BusinessClubPage from "@/components/pages/BusinessClubPage";

const DESCRIPTION =
  "Business Club membership u Zagrebu od 110€/mjesečno. Ekskluzivan coworking prostor, networking događaji, popusti na sastanke. Pridružite se zajednici u TOZ-u.";

export const metadata = pageMetadata("businessClub", "hr", {
  title: "Business Club Membership Zagreb - Od 110€/mj | Desk&Co Coworking",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("businessClub");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Business Club membership u Zagrebu",
          description: DESCRIPTION,
          price: 110,
          unitText: "mjesec",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Business Club membership", url: canonical },
        ])}
      />
      <BusinessClubPage />
    </>
  );
}
