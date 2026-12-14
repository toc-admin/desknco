import type { IconType } from "react-icons";
import {
  BsBuilding,
  BsBriefcase,
  BsClock,
  BsEnvelope,
  BsLaptop,
  BsPeople,
  BsStar,
} from "react-icons/bs";
import { route, type PageId } from "./routes";

/**
 * Jedini izvor istine o uslugama: vodi NavBar dropdown, Footer kolonu,
 * "Povezane usluge" blokove i CTA na blogu. Cijene moraju pratiti one
 * na samim stranicama usluga.
 */
export type ServiceItem = {
  pageId: PageId;
  title: string;
  price: string;
  description: string;
  icon: IconType;
  link: string;
};

export const SERVICES: ServiceItem[] = [
  {
    pageId: "longTerm",
    title: "Dugoročni najam ureda",
    price: "od 560 € / mjesečno",
    description: "Privatni uredi za timove od 2+ osoba",
    icon: BsBuilding,
    link: route("longTerm"),
  },
  {
    pageId: "servicedOffices",
    title: "Servisirani uredi",
    price: "od 560 € / mjesečno",
    description: "Potpuno opremljen flex office s uslugama uključenima u cijenu",
    icon: BsBriefcase,
    link: route("servicedOffices"),
  },
  {
    pageId: "coworking",
    title: "Coworking Zagreb",
    price: "od 110 € / mjesečno",
    description: "Fleksibilno radno mjesto u Business Clubu zgrade TOZ-a",
    icon: BsLaptop,
    link: route("coworking"),
  },
  {
    pageId: "dailyRent",
    title: "Dnevni najam ureda",
    price: "od 60 € / dan",
    description: "Privatni ured na dan, bez ugovorne obveze",
    icon: BsClock,
    link: route("dailyRent"),
  },
  {
    pageId: "meetingRooms",
    title: "Sobe za sastanke",
    price: "od 40 € / sat",
    description: "Opremljena soba za sastanke do 8 osoba",
    icon: BsPeople,
    link: route("meetingRooms"),
  },
  {
    pageId: "virtualOffice",
    title: "Virtualni ured",
    price: "od 55 € / mjesečno",
    description: "Profesionalna poslovna adresa i podrška",
    icon: BsEnvelope,
    link: route("virtualOffice"),
  },
  {
    pageId: "businessClub",
    title: "Business Club Membership",
    price: "od 110 € / mjesečno",
    description: "Ekskluzivan pristup coworking prostoru",
    icon: BsStar,
    link: route("businessClub"),
  },
];

export function serviceItem(pageId: PageId): ServiceItem {
  const item = SERVICES.find((s) => s.pageId === pageId);
  if (!item) throw new Error(`Nepoznata usluga: ${pageId}`);
  return item;
}

/**
 * Kurirane srodne usluge po stranici — redoslijed je namjeran (najbliža
 * alternativa prva). Svaka usluga prima barem 2 dolazna linka.
 */
export const RELATED_SERVICES: Record<string, PageId[]> = {
  longTerm: ["servicedOffices", "dailyRent", "meetingRooms"],
  servicedOffices: ["longTerm", "coworking", "virtualOffice"],
  coworking: ["businessClub", "dailyRent", "servicedOffices"],
  dailyRent: ["coworking", "meetingRooms", "longTerm"],
  meetingRooms: ["dailyRent", "businessClub", "virtualOffice"],
  virtualOffice: ["servicedOffices", "meetingRooms", "businessClub"],
  businessClub: ["coworking", "dailyRent", "meetingRooms"],
};
