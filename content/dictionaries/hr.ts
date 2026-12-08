/**
 * HR copy — izvor istine za sav marketinški sadržaj.
 * Po stranici jedan export; `common` dijele sve stranice.
 * Tekstovi se pune tijekom portanja stranica iz legacy-vite/.
 */

export const common = {
  nav: {
    home: "Naslovna",
    about: "O Nama",
    services: "Proizvodi i Usluge",
    contact: "Kontakt",
    bookTour: "Rezerviraj Obilazak",
  },
  contact: {
    email: "recepcija@desknco.com",
    phone: "+385 1 7730 093",
    phoneHref: "tel:+38517730093",
    address: "Poljačka 56, 10000 Zagreb",
    company: "The Office Company d.o.o.",
  },
  pricing: {
    longTerm: "od 560€/mjesečno",
    dailyRent: "od 60€/dan",
    meetingRooms: "od 40€/sat",
    virtualOffice: "od 55€/mjesečno",
    businessClub: "od 110€/mjesečno",
  },
} as const;
