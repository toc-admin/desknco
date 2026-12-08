import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { SITE_URL } from "@/content/routes";
import "./globals.css";

const onest = Onest({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-onest",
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
    <html lang="hr" className={onest.variable}>
      <body>{children}</body>
    </html>
  );
}
