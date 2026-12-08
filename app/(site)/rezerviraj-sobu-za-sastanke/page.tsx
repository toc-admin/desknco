import { pageMetadata } from "@/lib/seo";
import BookMeetingRoomPage from "@/components/pages/BookMeetingRoomPage";

export const metadata = pageMetadata("bookMeetingRoom", "hr", {
  title: "Rezerviraj Sobe za Sastanke - Desk&Co | Meeting Rooms Zagreb",
  description:
    "Rezervirajte profesionalne sobe za sastanke u Desk&Co. Potpuno opremljene prostorije do 8 osoba, Full HD ekran, bijela ploča, catering. Rezervacija online.",
});

export default function Page() {
  return <BookMeetingRoomPage />;
}
