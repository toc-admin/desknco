import Link from "next/link";

import { route, type PageId } from "@/content/routes";
import { K4_FOCUS, K4Label } from "./K4Ui";

type Row = {
  name: string;
  description: string;
  price: string;
  unit: string;
  pageId: PageId;
};

const ROWS: Row[] = [
  {
    name: "Dugoročni najam ureda",
    description: "Privatni servisirani uredi za timove od 1 do 12 osoba, sve uključeno.",
    price: "od 560 €",
    unit: "/ mj",
    pageId: "longTerm",
  },
  {
    name: "Dnevni najam ureda",
    description: "Potpuno opremljen ured na jedan dan — uselite se i radite odmah.",
    price: "od 60 €",
    unit: "/ dan",
    pageId: "dailyRent",
  },
  {
    name: "Sobe za sastanke",
    description: "Sastanci, radionice i prezentacije uz svu potrebnu tehnologiju.",
    price: "od 40 €",
    unit: "/ sat",
    pageId: "meetingRooms",
  },
  {
    name: "Virtualni ured",
    description: "Poslovna adresa u Zagrebu s prijemom pošte i uslugom recepcije.",
    price: "od 55 €",
    unit: "/ mj",
    pageId: "virtualOffice",
  },
  {
    name: "Business club",
    description: "Članstvo s pristupom zajedničkim zonama i poslovnoj zajednici.",
    price: "od 110 €",
    unit: "/ mj",
    pageId: "businessClub",
  },
];

/** Švicarska tablica ponude: 5 redova-linkova između hairline linija, hover boji naziv u taupe. */
export default function K4Pricing() {
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-8 md:pb-28">
      <K4Label className="mb-8">Usluge i cijene</K4Label>

      <div>
        {ROWS.map((row, index) => (
          <Link
            key={row.pageId}
            href={route(row.pageId)}
            className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 border-t border-[#E5E5E5] py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_auto_auto] md:gap-x-10 ${
              index === ROWS.length - 1 ? "border-b" : ""
            } ${K4_FOCUS}`}
          >
            <span className="text-xl font-medium uppercase tracking-tight text-[#121212] transition-colors group-hover:text-[#8A7262] md:text-2xl">
              {row.name}
            </span>
            <span className="col-span-2 row-start-2 max-w-md text-sm leading-relaxed text-[#121212]/60 md:col-span-1 md:row-start-auto">
              {row.description}
            </span>
            <span className="text-right text-3xl font-light tracking-tight text-[#121212] md:text-4xl">
              <span className="uppercase">{row.price}</span>
              <span className="ml-1 text-[12px] uppercase tracking-[0.12em] text-[#121212]/60">
                {row.unit}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="hidden text-lg text-[#121212] transition-transform duration-200 group-hover:-translate-y-[2px] group-hover:translate-x-[2px] md:inline-block"
            >
              ↗
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
