import { absoluteUrl, SITE_URL } from "@/content/routes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, JsonLd, serviceJsonLd } from "@/lib/jsonld";
import MeetingRoomsInfoPage from "@/components/pages/MeetingRoomsInfoPage";

const DESCRIPTION =
  "Najam soba za sastanke u Zagrebu od 40€/sat. Opremljene meeting prostorije do 8 osoba, Full HD ekran, bijela ploča, catering. Rezervirajte online u TOZ-u.";

export const metadata = pageMetadata("meetingRooms", "hr", {
  title: "Sobe za Sastanke Zagreb - Najam od 40€/sat | Desk&Co TOZ",
  description: DESCRIPTION,
});

export default function Page() {
  const canonical = absoluteUrl("meetingRooms");

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: "Najam soba za sastanke u Zagrebu",
          description: DESCRIPTION,
          price: 40,
          unitText: "sat",
          url: canonical,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Naslovna", url: `${SITE_URL}/` },
          { name: "Sobe za sastanke", url: canonical },
        ])}
      />
      <MeetingRoomsInfoPage />
    </>
  );
}
