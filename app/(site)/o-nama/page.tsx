import { pageMetadata } from "@/lib/seo";
import AboutContent from "./AboutContent";

export const metadata = pageMetadata("about", "hr", {
  title: "O Nama - Desk&Co | Coworking Prostori Zagreb",
  description:
    "Desk&Co je moderni coworking prostor u povijesnoj zgradi TOZ-a u Zagrebu. Nudimo privatne urede, sobe za sastanke i business club membership za poduzetnike.",
});

export default function AboutUsPage() {
  return <AboutContent />;
}
