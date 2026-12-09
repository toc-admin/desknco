import { pageMetadata } from "@/lib/seo";
import ServicedOfficesPage from "@/components/pages/ServicedOfficesPage";

export const metadata = pageMetadata("servicedOffices", "hr", {
  title: "Servisirani Uredi Zagreb — Flex Office od 560 € | Desk&Co",
  description:
    "Servisirani uredi u Zagrebu: potpuno opremljeni, režije i čišćenje uključeni, recepcija i sobe za sastanke. Useljenje odmah, fleksibilni ugovori. Od 560 €/mj.",
});

export default function Page() {
  return <ServicedOfficesPage />;
}
