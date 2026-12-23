import { useEffect, useRef } from "react";
import { gsap, reduced } from "../lib/motion";

/**
 * Kursor titik lime yang mengikuti mouse dengan sedikit jeda.
 * Membesar di atas link/tombol, dan menampilkan label (mis. "Lihat") di elemen ber-[data-cursor].
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = dot.current;
    if (!el || reduced() || !matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("vb-cursor");
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const label = el.querySelector("span")!;
    let px = -99, py = -99;
    const look = (t: HTMLElement | null) => {
      if (!t) return;
      const lab = t.closest<HTMLElement>("[data-cursor]");
      const link = t.closest("a,button,summary,[role=tab],label,select,input,textarea");
      el.classList.toggle("is-link", !!link && !lab);
      el.classList.toggle("is-label", !!lab);
      label.textContent = lab?.dataset.cursor ?? "";
      el.classList.toggle("is-dark", !!t.closest("[data-tone=light],[data-tone=lime]"));
    };
    const mv = (e: PointerEvent) => { px = e.clientX; py = e.clientY; xTo(px); yTo(py); look(e.target as HTMLElement); };
    // saat halaman di-scroll tanpa mouse bergerak, elemen di bawah kursor berubah: cek ulang
    let raf = 0;
    const sc = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; look(document.elementFromPoint(px, py) as HTMLElement | null); }); };
    addEventListener("scroll", sc, { passive: true });
    const out = () => el.classList.add("is-out");
    const inn = () => el.classList.remove("is-out");
    addEventListener("pointermove", mv, { passive: true });
    document.addEventListener("pointerleave", out);
    document.addEventListener("pointerenter", inn);
    return () => { removeEventListener("scroll", sc); removeEventListener("pointermove", mv); document.removeEventListener("pointerleave", out); document.removeEventListener("pointerenter", inn); document.documentElement.classList.remove("vb-cursor"); };
  }, []);
  return <div ref={dot} className="vb-cur" aria-hidden="true"><span /></div>;
}
