import { pageMetadata } from "@/lib/seo";
import DailyRentalPage from "@/components/pages/DailyRentalPage";

export const metadata = pageMetadata("dailyRent", "hr", {
  title: "Dnevni Najam Ureda Zagreb - Od 60€ po Danu | Desk&Co",
  description:
    "Dnevni najam ureda u Zagrebu od 60€. Privatni ured na dan bez obveze - idealno za privremeni rad, projektne timove ili fleksibilno korištenje uredskog prostora.",
});

export default function Page() {
  return <DailyRentalPage />;
}
