import NavBar from "@/components/NavBarGlass";
import Footer from "@/components/Footer";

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
    </>
  );
}
