import type { Metadata } from "next";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import NotFoundContent from "./NotFoundContent";

export const metadata: Metadata = {
  title: "404 - Stranica nije pronađena | Desk&Co",
  description:
    "Stranica koju tražite ne postoji. Povratite se na početnu stranicu Desk&Co ili istražite naše usluge.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <NavBar />
      <div className="bg-white" id="main-container">
        <NotFoundContent />
        <div className="-z-10">
          <Footer />
        </div>
      </div>
    </>
  );
}
