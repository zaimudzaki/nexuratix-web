import { useEffect } from "react";
import { FULL_D, FULL_VB } from "@/lib/logo";

/** Stiker kecil yang ikut muncul di sekitar logo (posisi dalam vmin dari tengah). */
const STICKERS = [
  { x: -34, y: -22, r: -14, c: "tk", d: 0.26 }, { x: 33, y: -26, r: 12, c: "st", d: 0.3 },
  { x: -30, y: 24, r: 8, c: "dot", d: 0.34 }, { x: 36, y: 20, r: -10, c: "tk2", d: 0.28 },
  { x: 2, y: -36, r: 0, c: "dot2", d: 0.36 }, { x: -4, y: 34, r: 6, c: "st2", d: 0.32 },
];
/** Nama halaman tujuan untuk tirai transisi. */
const NAMES: [RegExp, string][] = [
  [/events(\/|--)[a-z0-9-]+/, "Event Microsite"], [/events/, "Explore Events"], [/tickets/, "My Tickets"], [/checkout/, "Checkout"],
  [/nexuraverse(\/|--)ecosystem/, "Ecosystem"], [/nexuraverse(\/|--)guidebook/, "Guidebook"], [/nexuraverse(\/|--)solutions(\/|--)[a-z]+/, ""], [/nexuraverse(\/|--)solutions/, "6 Solutions"], [/nexuraverse/, "Nexuraverse"],
  [/about/, "About"], [/contact/, "Contact"], [/demo/, "Book a Demo"], [/faq/, "FAQ"], [/legal/, "Legal"],
];
/** Markup tirai: statis, tidak dibandingkan React saat hidrasi. */
const FX_HTML =
  `<div class="fx-pop"><div class="fx-pop-in">` +
  STICKERS.map((k) => `<i class="fx-stk fx-${k.c}" style="--sx:${k.x}vmin;--sy:${k.y}vmin;--sr:${k.r}deg;--sd:${k.d}s"></i>`).join("") +
  `<svg class="fx-logo fx-logo-nx" viewBox="${FULL_VB}"><path d="${FULL_D}"/></svg><img class="fx-logo fx-logo-nv" src="/brand/nexuraverse-black.webp" alt="" /></div></div><div class="fx-panel"><span id="fx-label" class="fx-label"></span></div>` +
  `<div class="fx-tear fx-tear-a"><i class="fx-perf"></i><span class="fx-stub"><b>ADMIT ONE</b><em id="fx-tear-label"></em></span></div>` +
  `<div class="fx-tear fx-tear-b"><i class="fx-perf"></i><span class="fx-code">NX · ${"▮▯▮▮▯▮▯▯▮▮▯▮▮▯▮▯▮▮▯▮"}</span></div>`;

const CREATOR = /(^|\/)nexuraverse([\/.?#-]|$)/;


/**
 * Transisi antar halaman: Logo Pop.
 * Lingkaran lime membesar dari titik klik membawa logo + stiker kecil, lalu menyusut membuka halaman baru.
 * Tujuan halaman Nexuraverse/Solution memakai logo Nexuraverse, halaman lain logo Nexuratix.
 */
export default function PageFx() {
  useEffect(() => {
    const root = document.documentElement;
    const fx = document.getElementById("fx");
    const label = document.getElementById("fx-label");
    const tearLabel = document.getElementById("fx-tear-label");
    const setLabel = (t: string) => { if (label) label.textContent = t; if (tearLabel) tearLabel.textContent = t; };
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- masuk: buka tirai
    const raw = sessionStorage.getItem("nx-fx");
    sessionStorage.removeItem("nx-fx");
    if (raw && fx) {
      const d = JSON.parse(raw);
      if (d.intro) sessionStorage.setItem("nx-intro", "1");
      setLabel(d.l || "");
      fx.dataset.k = d.k;
      fx.dataset.logo = d.g || "nx";
      fx.classList.toggle("intro", !!d.intro);
      requestAnimationFrame(() => requestAnimationFrame(() => {
        root.classList.remove("fx-in", "fx-in-fun", "fx-in-pro", "fx-in-tear", "fx-g-nx", "fx-g-nv");
        fx.classList.add("open");
        setTimeout(() => fx.classList.remove("open", "intro"), d.intro ? 1500 : 1000);
      }));
    } else root.classList.remove("fx-in", "fx-in-fun", "fx-in-pro", "fx-in-tear", "fx-g-nx", "fx-g-nv");

    // --- keluar: tutup tirai lalu pindah halaman
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduce || !fx) return;
      const a = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // anchor di halaman sama
      const k = "fun";
      const g = CREATOR.test(url.pathname) ? "nv" : "nx";
      e.preventDefault();
      const named = NAMES.find(([r]) => r.test(url.pathname));
      const own = (a.dataset.fx || a.querySelector("b, h3, strong")?.textContent || a.textContent || "").replace(/\s+/g, " ").trim();
      const l = a.dataset.fx || (named && named[1]) || (url.pathname.replace(/\.html$/, "") === "/" || /index/.test(url.pathname) ? "Home" : own.slice(0, 36));
      sessionStorage.setItem("nx-fx", JSON.stringify({ k, l, g }));
      setLabel(l);
      fx.dataset.k = k;
      fx.dataset.logo = g;
      fx.style.setProperty("--x", `${e.clientX}px`);
      fx.style.setProperty("--y", `${e.clientY}px`);
      fx.classList.add("close");
      setTimeout(() => (location.href = url.href), 560);
    };
    document.addEventListener("click", onClick);
    // dipakai halaman Motion Kit: putar transisi di tempat tanpa pindah halaman
    (window as unknown as { nxFx?: (k: string, l: string, g?: string) => void }).nxFx = (k, l, g = "nx") => {
      if (!fx) return;
      setLabel(l); fx.dataset.k = k; fx.dataset.logo = g;
      fx.style.setProperty("--x", "50vw"); fx.style.setProperty("--y", "50vh");
      fx.classList.remove("open"); fx.classList.add("close");
      setTimeout(() => { fx.classList.remove("close"); fx.classList.add("open"); setTimeout(() => fx.classList.remove("open"), 1000); }, 900);
    };
    // kembali via tombol back (bfcache): pastikan tirai terbuka
    const onShow = (e: PageTransitionEvent) => e.persisted && fx?.classList.remove("close");
    addEventListener("pageshow", onShow);
    return () => { document.removeEventListener("click", onClick); removeEventListener("pageshow", onShow); };
  }, []);

  return <div id="fx" className="fx" aria-hidden="true" dangerouslySetInnerHTML={{ __html: FX_HTML }} suppressHydrationWarning />;
}
