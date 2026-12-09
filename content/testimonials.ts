/**
 * Stvarne recenzije s Google Business Profila (maps.google.com — Desk&Co).
 * NIKAD ne izmišljati — dodavati samo doslovne citate stvarnih recenzija.
 * Zadnja provjera: 2026-12-09 · ocjena 4,9 od 5 · 7 recenzija.
 */

export const GOOGLE_RATING = {
  score: "4,9",
  count: 7,
  url: "https://www.google.com/maps/place/Desk%26Co/@45.8100995,15.9169944,17z/data=!4m6!3m5!1s0x4765d120c219c8b9:0xc66cfb2dca595e0b!8m2!3d45.8100995!4d15.9169944!16s%2Fg%2F11mk9gp1xh",
};

export type Testimonial = {
  quote: string;
  author: string;
  source: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Top-class coworking prostor na zapadu Zagreba! Prostor je moderan, čist i dobro organiziran, a internet je brz i stabilan. Atmosfera u coworkingu je vrlo ugodna i poticajna za rad. Posebno bih htjela istaknuti phone booth, koji je idealan za pozive i online sastanke bez ometanja. Veliki plus je i aparat s jako finom kavom. Idealno mjesto za sve koji žele produktivno raditi izvan ureda ili doma. Svakako preporučujem!",
    author: "Taisiya",
    source: "Google recenzija",
    rating: 5,
  },
];
