import { pageMetadata } from "@/lib/seo";
import BookOfficePage from "@/components/pages/BookOfficePage";

export const metadata = pageMetadata("bookOffice", "hr", {
  title: "Rezerviraj Ured - Desk&Co | Privatni Uredi Zagreb",
  description:
    "Rezervirajte privatne urede u Desk&Co. Moderni uredski prostori za timove od 1-12 osoba u povijesnoj zgradi TOZ-a. Fleksibilno rezerviranje po satu ili danu.",
});

export default function Page() {
  return <BookOfficePage />;
}
