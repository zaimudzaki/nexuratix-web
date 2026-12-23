import { useEffect, useRef } from "react";
import { MARK_D, MARK_VB } from "@/lib/logo";
import { gsap, reduced, scrollToEl } from "../lib/motion";
import { t } from "@/lib/i18n";

const KEY = "nxb-fx";
const PRE = "nxb-pre";

/**
 * Tirai transisi antarhalaman + preloader kunjungan pertama.
 * Klik link internal → panel lime naik menutup layar (logo + nama halaman tujuan) → pindah halaman
 * → di halaman baru panel terangkat ke atas. Kunjungan pertama di sesi: hitungan 0–100 dulu.
 */
export default function Curtain() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const panel = el.querySelector<HTMLElement>(".cur-panel")!;
    const name = el.querySelector<HTMLElement>(".cur-name")!;
    const num = el.querySelector<HTMLElement>(".cur-num")!;
    const rm = reduced();
    const h = document.documentElement;

    // ── masuk halaman ──
    let from: { n?: string } | null = null;
    try { from = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch { /* */ }
    const first = !sessionStorage.getItem(PRE);
    try { sessionStorage.setItem(PRE, "1"); } catch { /* */ }

    const lift = (delay = 0) => gsap.timeline({ delay, onComplete: () => { el.classList.remove("on"); h.classList.remove("fx-cover"); } })
      .to(name, { yPercent: -120, autoAlpha: 0, duration: 0.45, ease: "power3.in" })
      .to(panel, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, "-=0.15")
      .fromTo("#main > *:first-child", { y: 60 }, { y: 0, duration: 1.1, ease: "power3.out", clearProps: "transform" }, "-=0.6");

    if (rm) { el.classList.remove("on"); h.classList.remove("fx-cover"); }
    else if (from) { el.classList.add("on"); name.textContent = from.n ?? ""; gsap.set(panel, { yPercent: 0 }); lift(0.15); }
    else if (first) {
      el.classList.add("on", "pre");
      gsap.set(panel, { yPercent: 0 });
      const o = { v: 0 };
      gsap.timeline()
        .to(o, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: () => { num.textContent = String(Math.round(o.v)).padStart(3, "0"); } })
        .add(() => { el.classList.remove("pre"); name.textContent = "Nexuratix"; })
        .add(() => { lift(0.1); });
    } else { el.classList.remove("on"); h.classList.remove("fx-cover"); }

    // ── keluar halaman ──
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("#")) {
        const tg = document.getElementById(decodeURIComponent(href.slice(1)));
        if (tg) { e.preventDefault(); scrollToEl(tg); history.replaceState(null, "", href); }
        return;
      }
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || /^(mailto|tel):/.test(href)) return;
      if (url.pathname === location.pathname && url.hash) {
        const tg = document.getElementById(decodeURIComponent(url.hash.slice(1)));
        if (tg) { e.preventDefault(); scrollToEl(tg); }
        return;
      }
      if (rm) return;
      e.preventDefault();
      const n = (a.dataset.fx || a.textContent || "").replace(/[→↗←]/g, "").trim().slice(0, 40);
      try { sessionStorage.setItem(KEY, JSON.stringify({ n })); } catch { /* */ }
      el.classList.add("on");
      name.textContent = n;
      gsap.timeline({ onComplete: () => { location.href = url.href; } })
        .fromTo(panel, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "power4.inOut" })
        .fromTo(name, { yPercent: 120, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" }, "-=0.25");
    };
    document.addEventListener("click", click);
    // kembali lewat tombol back (bfcache): pastikan tirai tidak tertinggal menutup layar
    const show = (e: PageTransitionEvent) => { if (e.persisted) { el.classList.remove("on"); gsap.set(panel, { yPercent: 100 }); } };
    addEventListener("pageshow", show);
    return () => { document.removeEventListener("click", click); removeEventListener("pageshow", show); };
  }, []);

  return (
    <div ref={box} className="vb-curtain on" aria-hidden="true">
      <div className="cur-panel">
        <svg className="cur-mark" viewBox={MARK_VB}><path d={MARK_D} fill="currentColor" /></svg>
        <p className="cur-name" />
        <p className="cur-pre"><span className="cur-num">000</span><small>{t("Menyiapkan panggung", "Setting the stage")}</small></p>
      </div>
    </div>
  );
}
