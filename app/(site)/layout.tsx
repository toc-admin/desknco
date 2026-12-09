import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <NavBar />
      <div className="bg-white" id="main-container">
        {children}
        <div className="-z-10">
          <Footer />
        </div>
      </div>
      <StickyMobileCta />
    </>
  );
}
