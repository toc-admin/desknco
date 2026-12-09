import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import DailyRentalPage from "@/components/pages/DailyRentalPage";

const DESCRIPTION =
  "Dnevni najam ureda u Zagrebu od 60€. Privatni ured na dan bez obveze - idealno za privremeni rad, projektne timove ili fleksibilno korištenje uredskog prostora.";

export const metadata = pageMetadata("dailyRent", "hr", {
  title: "Dnevni Najam Ureda Zagreb - Od 60€ po Danu | Desk&Co",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("dailyRent");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Dnevni najam ureda u Zagrebu",
          description: DESCRIPTION,
          price: 60,
          unitText: "dan",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Dnevni najam ureda", url: canonical },
        ])}
      />
      <DailyRentalPage />
    </>
  );
}
