import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import ServicedOfficesPage from "@/components/pages/ServicedOfficesPage";

const DESCRIPTION =
  "Servisirani uredi u Zagrebu: potpuno opremljeni, režije i čišćenje uključeni, recepcija i sobe za sastanke. Useljenje odmah, fleksibilni ugovori. Od 560 €/mj.";

export const metadata = pageMetadata("servicedOffices", "hr", {
  title: "Servisirani Uredi Zagreb — Flex Office od 560 € | Desk&Co",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("servicedOffices");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Servisirani uredi u Zagrebu",
          description: DESCRIPTION,
          price: 560,
          unitText: "mjesec",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Servisirani uredi", url: canonical },
        ])}
      />
      <ServicedOfficesPage />
    </>
  );
}
