import { pageMetadata } from "@/lib/seo";
import BusinessClubPage from "@/components/pages/BusinessClubPage";

export const metadata = pageMetadata("businessClub", "hr", {
  title: "Business Club Membership Zagreb - Od 110€/mj | Desk&Co Coworking",
  description:
    "Business Club membership u Zagrebu od 110€/mjesečno. Ekskluzivan coworking prostor, networking događaji, popusti na sastanke. Pridružite se zajednici u TOZ-u.",
});

export default function Page() {
  return <BusinessClubPage />;
}
