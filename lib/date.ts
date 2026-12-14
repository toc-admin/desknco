/**
 * Deterministično formatiranje datuma za SSR + hidrataciju.
 *
 * Vremenska zona mora biti fiksna: server (Vercel, UTC) i browser
 * (posjetitelj, Europe/Zagreb) inače mogu ispisati različit dan za isti
 * timestamp, što ruši React hidrataciju (error #418).
 */
export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("hr-HR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Zagreb",
  });
};
