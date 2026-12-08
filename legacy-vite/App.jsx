import { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import MobileMenu from "./components/MobileMenu";
import ScrollToTop from "./config/ScrollToTop";

import { Route, Routes, useLocation } from "react-router-dom";
import { ROUTES } from "./config/routes";

import HomePage from "./pages/HomePage";
import MeetingRooms from "./pages/MeetingRooms";
import SobeZaSastanke from "./pages/SobeZaSastanke";
import DnevniNajam from "./pages/DnevniNajam";
import DugorocniNajam from "./pages/DugorocniNajam";
import BusinessClubMembership from "./pages/BusinessClubMembership";
import VirtualniUred from "./pages/VirtualniUred";
import Offices from "./pages/Offices";
import ContactPage from "./pages/ContactPage";
import CookiePolicy from "./pages/CookiePolicy";
import TermsOfService from "./pages/TermsOfService";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import BlogPage from "./pages/BlogPage";
import BlogDetails from "./pages/BlogDetails";
import NotFound from "./pages/NotFound";
import { AnimatePresence } from "framer-motion";
import Booking from "./pages/Booking";
import AboutUs from "./pages/AboutUs";

function App() {
  const location = useLocation();
  const scrollInstance = useRef(null);

  const [scrollY, setScrollY] = useState(0);
  const [isOpen, setOpen] = useState(false);
  const [navBarColor, setNavBarColor] = useState("white");

  const closeMobileMenu = () => setOpen(false);

  /** Initialize Lenis once */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      smoothTouch: false,
    });

    // Track scroll position
    lenis.on("scroll", ({ scroll }) => {
      setScrollY(scroll);
    });

    // Animation loop
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [location]);

  return (
    <>
      <NavBar scrollY={scrollY} isOpen={isOpen} setOpen={setOpen} />

      <div className="bg-white" id="main-container">
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.ABOUT_US} element={<AboutUs />} />
          <Route path={ROUTES.BLOG} element={<BlogPage />} />
          <Route path={ROUTES.BLOG_DETAILS} element={<BlogDetails />} />
          <Route path={ROUTES.OFFICE} element={<Offices />} />
          <Route path={ROUTES.MEETING_RENT} element={<MeetingRooms />} />
          <Route path={ROUTES.LONG} element={<DugorocniNajam />} />
          <Route path={ROUTES.DAY} element={<DnevniNajam />} />
          <Route path={ROUTES.MEETING} element={<SobeZaSastanke />} />
          <Route path={ROUTES.BUSINESS_CLUB} element={<BusinessClubMembership />} />
          <Route path={ROUTES.VIRTUAL} element={<VirtualniUred />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path={ROUTES.BOOKING} element={<Booking />} />
          <Route path={ROUTES.TERMS} element={<TermsOfService />} />
          <Route path={ROUTES.PRIVACY} element={<PrivacyPolicy />} />
          <Route path={ROUTES.COOKIE} element={<CookiePolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        {isOpen && (
          <AnimatePresence>
            <MobileMenu closeMenu={closeMobileMenu} />
          </AnimatePresence>
        )}

        <div className="-z-10">
        <Footer />
        </div>
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
