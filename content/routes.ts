export type Locale = "hr" | "en";

export type PageId =
  | "home"
  | "about"
  | "longTerm"
  | "servicedOffices"
  | "coworking"
  | "dailyRent"
  | "meetingRooms"
  | "virtualOffice"
  | "businessClub"
  | "bookOffice"
  | "bookMeetingRoom"
  | "bookTour"
  | "contact"
  | "blog"
  | "privacy"
  | "terms"
  | "cookies";

/**
 * Jedina istina o URL-ovima. HR slugovi su byte-identični starom (Vite) webu —
 * ne mijenjati bez 301 redirecta. Vodi navigaciju, locale switcher, hreflang i sitemap.
 */
export const ROUTES: Record<PageId, Record<Locale, string>> = {
  home: { hr: "/", en: "/en" },
  about: { hr: "/o-nama", en: "/en/about-us" },
  longTerm: { hr: "/dugorocni-najam-ureda", en: "/en/long-term-office-rental" },
  servicedOffices: { hr: "/servisirani-uredi-zagreb", en: "/en/serviced-offices-zagreb" },
  coworking: { hr: "/coworking-zagreb", en: "/en/coworking-zagreb" },
  dailyRent: { hr: "/dnevni-najam-ureda", en: "/en/daily-office-rental" },
  meetingRooms: { hr: "/sobe-za-sastanke", en: "/en/meeting-rooms" },
  virtualOffice: { hr: "/virtualni-ured", en: "/en/virtual-office" },
  businessClub: { hr: "/business-club-membership", en: "/en/business-club" },
  bookOffice: { hr: "/rezerviraj-ured", en: "/en/book-an-office" },
  bookMeetingRoom: { hr: "/rezerviraj-sobu-za-sastanke", en: "/en/book-a-meeting-room" },
  bookTour: { hr: "/rezerviraj-obilazak", en: "/en/book-a-tour" },
  contact: { hr: "/kontakt", en: "/en/contact" },
  blog: { hr: "/novosti", en: "/en/news" },
  privacy: { hr: "/politika-privatnosti", en: "/en/privacy-policy" },
  terms: { hr: "/uvjeti-koristenja", en: "/en/terms-of-service" },
  cookies: { hr: "/politika-kolacica", en: "/en/cookie-policy" },
};

export const SITE_URL = "https://www.desknco.com";

export function route(pageId: PageId, locale: Locale = "hr"): string {
  return ROUTES[pageId][locale];
}

export function absoluteUrl(pageId: PageId, locale: Locale = "hr"): string {
  return `${SITE_URL}${route(pageId, locale)}`;
}
