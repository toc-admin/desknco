import type { Metadata } from "next";
import { Manrope, Fraunces } from "next/font/google";
import { SITE_URL } from "@/content/routes";
import { JsonLd, organizationJsonLd, webSiteJsonLd } from "@/lib/jsonld";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-manrope",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-editorial",
  style: ["italic"],
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Desk&Co - Premium Uredski Prostori Zagreb | TOZ Coworking",
  description:
    "Moderni coworking i privatni uredi u povijesnoj zgradi TOZ-a u Zagrebu. Potpuno opremljeni prostori, recepcija 24/7, sobe za sastanke.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hr" className={`${manrope.variable} ${fraunces.variable}`}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={webSiteJsonLd()} />
        {children}
      </body>
    </html>
  );
}
