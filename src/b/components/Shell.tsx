import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/stix-two-text/wght-italic.css";
import "@fontsource-variable/stix-two-text/wght.css";
import "@fontsource/space-mono/400.css";
import "@fontsource/space-mono/700.css";
import "../b.css";
import { useEffect, useLayoutEffect, useRef } from "react";
import Mast from "./Mast";
import Street from "./Street";
import Curtain from "../chrome/Curtain";
import Cursor from "../chrome/Cursor";
import { mountMotion, startLenis } from "../lib/motion";

/** Section bawaan A yang tampil terang di desain B (sisanya gelap). */
const LIGHT = ".prose, .legal-docs, :has(.prose), :has(.legal-docs), :has(.contact-list), :has(.gb-start), :has(.bsc), :has(.feat-grid), .gb, :has(.guide-link)";
const GREY = ":has(.gb-start), :has(.guide-link)";

type StreetProps = { title: string; cta: string; href: string };
export type Xp = "pro" | "home";

/**
 * Kerangka halaman desain B: navbar pil mengambang, isi, footer orbit + jalan raya,
 * scroll halus, bahasa gerak GSAP, kursor, dan tirai transisi antarhalaman.
 * Props sama persis dengan Shell desain A supaya semua halaman bisa dipakai bersama.
 */
export default function Shell({ children, current, cta, street, xp = "home" }: { children: React.ReactNode; current?: string; cta?: { label: string; href: string }; street: StreetProps; xp?: Xp }) {
  const root = useRef<HTMLDivElement>(null);
  // section isi halaman bawaan A: tentukan terang/gelap sebelum tampil (tanpa kedip)
  useLayoutEffect(() => {
    const main = root.current?.querySelector("main");
    if (!main) return;
    main.querySelectorAll<HTMLElement>(":scope > section").forEach((s) => {
      if (s.dataset.tone) return;
      const light = s.matches(LIGHT);
      if (light) s.classList.add(s.matches(GREY) ? "b-grey" : "b-light");
      s.dataset.tone = light ? "light" : "dark";
    });
  }, []);
  useEffect(() => {
    startLenis();
    let undo: (() => void) | undefined;
    // tunggu satu frame supaya semua anak (termasuk canvas) sudah terpasang
    const id = requestAnimationFrame(() => { if (root.current) undo = mountMotion(root.current); });
    return () => { cancelAnimationFrame(id); undo?.(); };
  }, []);
  return (
    <div ref={root} className={`vb-root xp-${xp}`} data-page={current}>
      <a className="vb-skip" href="#main">Skip to content</a>
      <Mast current={current} cta={cta} />
      <main id="main">{children}</main>
      <Street {...street} />
      <div className="vb-grain" aria-hidden="true" />
      <Cursor />
      <Curtain />
    </div>
  );
}
