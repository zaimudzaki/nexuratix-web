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
 * Seperti A, ada "emoji" bentuk datar (tiket, bintang, lingkaran) yang melompat masuk lalu melayang
 * di sekitar logo; posisinya diacak sedikit tiap transisi.
 */
const TIX = "M6 4h40a6 6 0 0 0 0 12v0a6 6 0 0 0 0 12H6a6 6 0 0 0 0-12a6 6 0 0 0 0-12Z";
const STAR = "M24 2l5.6 14.4L44 18l-11 9.6L36.4 44 24 35.6 11.6 44 15 27.6 4 18l14.4-1.6Z";
const BITS: { x: number; y: number; r: number; s: number; k: "tix" | "star" | "dot"; c: string }[] = [
  { x: 28, y: 30, r: -16, s: 1.9, k: "tix", c: "#000" },
  { x: 70, y: 26, r: 12, s: 1.6, k: "star", c: "#2588ff" },
  { x: 50, y: 16, r: 0, s: 0.75, k: "dot", c: "#000" },
  { x: 30, y: 74, r: 0, s: 0.95, k: "dot", c: "#fff" },
  { x: 72, y: 72, r: -10, s: 1.6, k: "tix", c: "#fff" },
  { x: 47, y: 84, r: 8, s: 1.15, k: "star", c: "#000" },
  { x: 86, y: 50, r: 20, s: 0.9, k: "star", c: "#fff" },
  { x: 13, y: 52, r: 0, s: 0.6, k: "dot", c: "#2588ff" },
];
export default function Curtain() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    const panel = el.querySelector<HTMLElement>(".cur-panel")!;
    const name = el.querySelector<HTMLElement>(".cur-name")!;
    const num = el.querySelector<HTMLElement>(".cur-num")!;
    const rm = reduced();
    const bits = el.querySelectorAll<HTMLElement>(".cur-bit");
    gsap.set(bits, { scale: 0 });
    const pop = (delay = 0) => {
      bits.forEach((b) => { b.style.setProperty("--jx", `${gsap.utils.random(-4, 4)}vw`); b.style.setProperty("--jy", `${gsap.utils.random(-4, 4)}vh`); });
      gsap.fromTo(bits, { scale: 0, rotate: () => gsap.utils.random(-120, 120) }, { scale: 1, rotate: 0, duration: 0.7, ease: "back.out(2.2)", stagger: { each: 0.05, from: "random" }, delay });
    };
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

    // tirai sudah terpasang: lapisan lime sementara dari <head> (menutup halaman sejak frame pertama) boleh dilepas
    requestAnimationFrame(() => h.classList.remove("fx-boot"));
    if (rm) { el.classList.remove("on"); h.classList.remove("fx-cover"); }
    else if (from) { el.classList.add("on"); name.textContent = from.n ?? ""; gsap.set(panel, { yPercent: 0 }); gsap.set(bits, { scale: 1 }); lift(0.15); }
    else if (first) {
      el.classList.add("on", "pre");
      gsap.set(panel, { yPercent: 0 });
      pop(0.2);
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
      const tx = a.dataset.fx || (() => { const c = a.cloneNode(true) as HTMLElement; c.querySelectorAll("small").forEach((x) => x.remove()); return c.textContent || ""; })();
      // judul saja: tanpa "Sebelumnya/Berikutnya" (di <small>) dan tanpa nomor urut di depan
      const n = tx.replace(/[→↗←]/g, "").replace(/^\s*\d+\.\s*/, "").trim().slice(0, 40);
      try { sessionStorage.setItem(KEY, JSON.stringify({ n })); } catch { /* */ }
      el.classList.add("on");
      name.textContent = n;
      pop(0.35);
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
        {BITS.map((b, i) => (
          <i key={i} className={`cur-bit ${b.k}`} style={{ left: `${b.x}%`, top: `${b.y}%`, "--r": `${b.r}deg`, "--s": b.s, "--i": i, color: b.c } as React.CSSProperties}>
            {b.k === "dot" ? <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="currentColor" stroke="#000" strokeWidth="3" /></svg>
              : <svg viewBox={b.k === "tix" ? "-2 0 56 32" : "0 0 48 48"}><path d={b.k === "tix" ? TIX : STAR} fill="currentColor" stroke="#000" strokeWidth={b.c === "#000" ? 0 : 3} strokeLinejoin="round" /></svg>}
          </i>
        ))}
        <svg className="cur-mark" viewBox={MARK_VB}><path d={MARK_D} fill="currentColor" /></svg>
        <p className="cur-name" />
        <p className="cur-pre"><span className="cur-num">000</span><small>{t("Menyiapkan panggung", "Setting the stage")}</small></p>
      </div>
    </div>
  );
}
