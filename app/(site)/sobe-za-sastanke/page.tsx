import { pageMetadata } from "@/lib/seo";
import MeetingRoomsInfoPage from "@/components/pages/MeetingRoomsInfoPage";

export const metadata = pageMetadata("meetingRooms", "hr", {
  title: "Sobe za Sastanke Zagreb - Najam od 40€/sat | Desk&Co TOZ",
  description:
    "Najam soba za sastanke u Zagrebu od 40€/sat. Opremljene meeting prostorije do 8 osoba, Full HD ekran, bijela ploča, catering. Rezervirajte online u TOZ-u.",
});

export default function Page() {
  return <MeetingRoomsInfoPage />;
}
