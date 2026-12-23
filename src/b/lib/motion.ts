import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);
export { gsap, ScrollTrigger, SplitText };

/**
 * Bahasa gerak desain B, diturunkan dari studi referensi:
 * - ease utama cubic-bezier(.22,1,.36,1) / power3.out, "pop" back.out(1.3–1.7), chip elastic.out(1,.75)
 * - teks muncul dari blur(6px) + y, baris list masuk dari kiri berurutan (stagger .055)
 * - judul besar dipecah per huruf/kata dan naik dari balik masker
 * - paragraf penting "terisi" warnanya per kata mengikuti scroll
 */
export const EASE = "power3.out";
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/** Scroll halus (Lenis) yang disinkronkan dengan ScrollTrigger. */
export function startLenis() {
  if (reduced() || lenis) return;
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
}

export function scrollToEl(el: Element | number, offset = -96) {
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset, duration: 1.3 });
  else if (typeof el === "number") scrollTo({ top: el, behavior: "smooth" });
  else scrollTo({ top: (el as HTMLElement).getBoundingClientRect().top + scrollY + offset, behavior: "smooth" });
}

/** Pasang seluruh animasi scroll halaman. Dipanggil sekali setelah halaman terpasang. */
export function mountMotion(root: HTMLElement) {
  const ctx = gsap.context(() => {
    const rm = reduced();
    document.documentElement.classList.add("vb-motion");
    if (rm) { document.documentElement.classList.add("vb-still"); return; }

    // 1) elemen .rv bawaan komponen: blur + naik, dikelompokkan supaya berurutan
    ScrollTrigger.batch(root.querySelectorAll(".rv:not([data-rows] .rv):not([data-cards] .rv)"), {
      start: "top 88%",
      once: true,
      onEnter: (els) => {
        els.forEach((e) => e.classList.add("in"));
        gsap.fromTo(els, { autoAlpha: 0, y: 26, filter: "blur(6px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: EASE, stagger: 0.07, clearProps: "filter,transform,opacity,visibility" });
      },
    });

    // 2) baris list ala daftar layanan: masuk dari kiri, satu per satu
    root.querySelectorAll<HTMLElement>("[data-rows]").forEach((list) => {
      const kids = Array.from(list.children) as HTMLElement[];
      kids.forEach((k) => k.classList.add("in"));
      gsap.fromTo(kids, { autoAlpha: 0, x: -26 }, { autoAlpha: 1, x: 0, duration: 0.6, ease: "power3.out", stagger: 0.055, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: list, start: "top 85%", once: true } });
    });

    // 3) kartu: naik + membesar sedikit dengan pantulan
    root.querySelectorAll<HTMLElement>("[data-cards]").forEach((list) => {
      const kids = Array.from(list.children) as HTMLElement[];
      kids.forEach((k) => k.classList.add("in"));
      gsap.fromTo(kids, { autoAlpha: 0, y: 34, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: "back.out(1.3)", stagger: 0.07, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: list, start: "top 86%", once: true } });
    });

    // 4) logo / chip kecil: "pop"
    root.querySelectorAll<HTMLElement>("[data-pop]").forEach((list) => {
      gsap.fromTo(list.children, { autoAlpha: 0, scale: 0.55 }, { autoAlpha: 1, scale: 1, duration: 0.55, ease: "back.out(1.7)", stagger: 0.035, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: list, start: "top 88%", once: true } });
    });

    // 5) judul besar: per kata naik dari balik masker baris
    root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
      const s = SplitText.create(el, { type: "lines,words", mask: "lines", linesClass: "sl", wordsClass: "sw" });
      gsap.from(s.words, { yPercent: 118, rotate: 4, duration: 1, ease: "power4.out", stagger: 0.045, scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });

    // 6) paragraf yang terisi per kata mengikuti scroll
    root.querySelectorAll<HTMLElement>("[data-fill]").forEach((el) => {
      const s = SplitText.create(el, { type: "words", wordsClass: "fw" });
      gsap.fromTo(s.words, { opacity: 0.16 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: 0.6 } });
    });

    // 7) angka menghitung naik + garis bawah terisi
    root.querySelectorAll<HTMLElement>("[data-count]").forEach((el, idx) => {
      const raw = el.dataset.count ?? el.textContent ?? "";
      const m = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
      if (!m) return;
      const [, pre, num, post] = m;
      const dec = num.includes(",") && !num.includes(".") ? "," : ".";
      const clean = Number(num.replace(dec === "," ? /\./g : /,/g, "").replace(",", "."));
      if (!isFinite(clean)) return;
      const digits = (num.split(/[.,]/)[1] ?? "").length;
      const grouped = /[.,]\d{3}/.test(num) && digits === 3;
      const fmt = (v: number) => {
        if (grouped) return Math.round(v).toLocaleString("id-ID");
        return digits ? v.toFixed(digits).replace(".", dec) : String(Math.round(v));
      };
      const o = { v: 0 };
      el.textContent = pre + fmt(0) + post;
      gsap.to(o, { v: grouped ? clean * 1000 : clean, duration: 1.4, ease: "power3.out", delay: 0.1 + (idx % 4) * 0.09, onUpdate: () => { el.textContent = pre + fmt(o.v) + post; }, onComplete: () => { el.textContent = raw; }, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    root.querySelectorAll<HTMLElement>("[data-bar]").forEach((el, idx) => {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power3.out", delay: 0.3 + (idx % 4) * 0.09, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
    });

    // 8) parallax ringan
    root.querySelectorAll<HTMLElement>("[data-speed]").forEach((el) => {
      const k = Number(el.dataset.speed) || 0.2;
      gsap.to(el, { yPercent: -k * 100, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    // 9) panel membulat yang "menutup" saat masuk (sudut melebar → rata)
    root.querySelectorAll<HTMLElement>("[data-round]").forEach((el) => {
      gsap.fromTo(el, { "--rr": "0px", "--inset": "0px" }, { "--rr": "36px", "--inset": "clamp(10px,1.6vw,22px)", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 40%", scrub: true } });
    });

    // 10) chip miring yang melompat masuk (elastic)
    root.querySelectorAll<HTMLElement>("[data-chip]").forEach((el, i) => {
      gsap.from(el, { autoAlpha: 0, yPercent: 120, rotate: i % 2 ? 14 : -14, duration: 1, ease: "elastic.out(1,0.75)", delay: (i % 4) * 0.12, scrollTrigger: { trigger: el, start: "top 92%", once: true } });
    });

    // 11) tumpukan chip yang jatuh dari atas dan memantul (bounce) satu per satu
    root.querySelectorAll<HTMLElement>("[data-pile]").forEach((el) => {
      gsap.from(el.children, { y: () => -el.offsetHeight * 0.9, rotate: () => gsap.utils.random(-50, 50), autoAlpha: 0, duration: 1.3, ease: "bounce.out", stagger: { each: 0.07, from: "random" }, scrollTrigger: { trigger: el, start: "top 75%", once: true } });
    });
  }, root);

  // tombol magnet
  const off: (() => void)[] = [];
  if (!reduced() && matchMedia("(pointer: fine)").matches) {
    root.ownerDocument.querySelectorAll<HTMLElement>("[data-magnet]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const mv = (e: PointerEvent) => { const r = el.getBoundingClientRect(); xTo((e.clientX - r.left - r.width / 2) * 0.3); yTo((e.clientY - r.top - r.height / 2) * 0.35); };
      const lv = () => { xTo(0); yTo(0); };
      el.addEventListener("pointermove", mv); el.addEventListener("pointerleave", lv);
      off.push(() => { el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", lv); });
    });
  }
  // gambar & font selesai dimuat → hitung ulang posisi trigger
  const refresh = () => ScrollTrigger.refresh();
  addEventListener("load", refresh);
  document.fonts?.ready.then(refresh);
  const t = setTimeout(refresh, 1200);
  return () => { ctx.revert(); off.forEach((f) => f()); removeEventListener("load", refresh); clearTimeout(t); };
}
