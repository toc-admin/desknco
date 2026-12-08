import { pageMetadata } from "@/lib/seo";
import KontaktContent from "./KontaktContent";

export const metadata = pageMetadata("contact", "hr", {
  title: "Kontakt - Desk&Co | Poslovni Prostori Zagreb",
  description:
    "Kontaktirajte Desk&Co za rezervaciju ureda u povijesnoj zgradi TOZ-a u Zagrebu. Dostupni smo za sva pitanja o našim uredskim prostorima.",
});

export default function ContactPage() {
  return <KontaktContent />;
}
