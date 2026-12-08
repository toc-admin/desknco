import { pageMetadata } from "@/lib/seo";
import BookTourPage from "@/components/pages/BookTourPage";

export const metadata = pageMetadata("bookTour", "hr", {
  title: "Rezervirajte Obilazak - Desk&Co | Book a Tour",
  description:
    "Zakažite razgledavanje naših uredskih prostora u povijesnoj zgradi TOZ-a. Pogledajte naše urede uživo i pronađite savršen prostor za vaš tim.",
});

export default function Page() {
  return <BookTourPage />;
}
