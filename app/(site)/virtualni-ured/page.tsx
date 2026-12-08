import { pageMetadata } from "@/lib/seo";
import VirtualOfficePage from "@/components/pages/VirtualOfficePage";

export const metadata = pageMetadata("virtualOffice", "hr", {
  title: "Virtualni Ured Zagreb - Poslovna Adresa od 55€ | Desk&Co TOZ",
  description:
    "Virtualni ured u Zagrebu od 55€/mjesečno. Prestižna poslovna adresa u TOZ-u, primanje pošte, telefonski broj. Idealno za startupe i remote timove.",
});

export default function Page() {
  return <VirtualOfficePage />;
}
