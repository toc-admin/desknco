import { pageMetadata } from "@/lib/seo";
import LongTermRentalPage from "@/components/pages/LongTermRentalPage";

export const metadata = pageMetadata("longTerm", "hr", {
  title: "Najam Ureda Zagreb - Dugoročni Najam od 560€ | Desk&Co",
  description:
    "Dugoročni najam ureda u Zagrebu od 560€/mjesečno. Privatni uredi za timove 2+ osoba u povijesnoj zgradi TOZ-a. Uključuje recepciju, parking i business club.",
});

export default function Page() {
  return <LongTermRentalPage />;
}
