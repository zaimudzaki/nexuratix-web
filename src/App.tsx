import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "@/pages/HomePage";
import EventsPage from "@/pages/EventsPage";
import EventMicrositePage from "@/pages/EventMicrositePage";
import TicketsPage from "@/pages/TicketsPage";
import CheckoutPage from "@/pages/CheckoutPage";
import NexuraversePage from "@/pages/NexuraversePage";
import EcosystemPage from "@/pages/EcosystemPage";
import SolutionsPage from "@/pages/SolutionsPage";
import SolutionDetailPage from "@/pages/SolutionDetailPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import DemoPage from "@/pages/DemoPage";
import FaqPage from "@/pages/FaqPage";
import LegalPage from "@/pages/LegalPage";
import MotionKitPage from "@/pages/MotionKitPage";
import NotFoundPage from "@/pages/NotFoundPage";

/**
 * Peta URL → halaman, mengikuti sitemap Nexuratix.
 * Link di situs memakai <a href> biasa (muat ulang halaman penuh) supaya preloader & tirai transisi
 * di components/xp/PageFx.tsx berjalan persis seperti desainnya.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* sisi buyer */}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:slug" element={<EventMicrositePage />} />
        <Route path="/tickets" element={<TicketsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        {/* sisi creator: Nexuraverse */}
        <Route path="/nexuraverse" element={<NexuraversePage />} />
        <Route path="/nexuraverse/ecosystem" element={<EcosystemPage />} />
        <Route path="/nexuraverse/solutions" element={<SolutionsPage />} />
        <Route path="/nexuraverse/solutions/:slug" element={<SolutionDetailPage />} />
        {/* halaman footer */}
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/demo" element={<DemoPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/legal" element={<LegalPage />} />
        {/* spesifikasi motion untuk tim desain & engineering */}
        <Route path="/motion" element={<MotionKitPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
