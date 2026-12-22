import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "@/pages/HomePage";
import GuidebookPage from "@/pages/GuidebookPage";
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
import { links } from "@/lib/content";
import { useEffect } from "react";

/** Halaman pembeli lama pindah ke situs utama nexuratix.com: arahkan ke sana. */
function GoTo({ href }: { href: string }) {
  useEffect(() => { location.replace(href); }, [href]);
  return null;
}

/**
 * Peta URL → halaman. Sisi pembeli (Explore, Checkout, My Tickets) ada di nexuratix.com.
 * Link di situs memakai <a href> biasa (muat ulang halaman penuh) supaya preloader & tirai transisi
 * di components/xp/PageFx.tsx berjalan persis seperti desainnya.
 */
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* sisi pembeli: sudah ada di situs utama */}
        <Route path="/events/*" element={<GoTo href={links.explore} />} />
        <Route path="/checkout" element={<GoTo href={links.explore} />} />
        <Route path="/tickets" element={<GoTo href={links.tickets} />} />
        {/* Solution: Nexuraverse */}
        <Route path="/nexuraverse" element={<NexuraversePage />} />
        <Route path="/nexuraverse/ecosystem" element={<EcosystemPage />} />
        <Route path="/nexuraverse/solutions" element={<SolutionsPage />} />
        <Route path="/nexuraverse/solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="/nexuraverse/guidebook" element={<GuidebookPage />} />
        {/* Event Microsite sekarang bagian dari solusi Ticketing (fitur Free Microsite) */}
        <Route path="/nexuraverse/microsite/*" element={<GoTo href="/nexuraverse/solutions/ticketing" />} />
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
