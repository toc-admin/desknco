/**
 * Opcije za select "Što vas zanima?" na Google Ads landing stranicama.
 * Svaka LP prosljeđuje svoj default kroz prop defaultInterest.
 */
export const INTEREST_OPTIONS = [
  "Privatni ured",
  "Servisirani ured",
  "Business Club / coworking",
  "Virtualni ured",
  "Soba za sastanke",
  "Dnevni najam",
] as const;

export const INTEREST_LIST: string[] = [...INTEREST_OPTIONS];
