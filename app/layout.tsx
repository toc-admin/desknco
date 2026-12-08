import type { Metadata } from "next";
import localFont from "next/font/local";
import { Fraunces } from "next/font/google";
import { SITE_URL } from "@/content/routes";
import "./globals.css";

const satoshi = localFont({
  src: "../assets/fonts/Satoshi-Variable.woff2",
  display: "swap",
  variable: "--font-satoshi",
});

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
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
    <html lang="hr" className={`${satoshi.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
