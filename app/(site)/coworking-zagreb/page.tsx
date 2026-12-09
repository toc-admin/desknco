import { pageMetadata } from "@/lib/seo";
import CoworkingPage from "@/components/pages/CoworkingPage";

export const metadata = pageMetadata("coworking", "hr", {
  title: "Coworking Zagreb — Business Club od 110 €/mj | Desk&Co",
  description:
    "Coworking u Zagrebu u zgradi TOZ-a: fiksni i flex stolovi, 1 Gbps internet, networking događaji, kava uključena. Business Club članstvo od 110 €/mjesečno.",
});

export default function Page() {
  return <CoworkingPage />;
}
