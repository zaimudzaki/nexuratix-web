import { useLayoutEffect, useRef } from "react";
import { gsap, reduced } from "../lib/motion";

/**
 * Cincin orbit elips miring (bahasa visual baru B): garis tergambar saat muncul,
 * lalu tiga "planet" (bintang lime, titik biru, titik putih) berputar pelan di jalurnya.
 * Dengan `follow`, cincin sedikit mengikuti posisi mouse.
 */
export default function Orbit({ className = "", tilt = -9, follow = false, draw = true, ry = 150 }: { className?: string; tilt?: number; follow?: boolean; draw?: boolean; ry?: number }) {
  const box = useRef<SVGSVGElement>(null);
  useLayoutEffect(() => {
    const svg = box.current!;
    const ring = svg.querySelector<SVGEllipseElement>(".ob-ring")!;
    const dots = Array.from(svg.querySelectorAll<SVGGElement>(".ob-dot"));
    const rx = 480, cx = 500, cy = ry + 50;
    const st = { a: 0 };
    const place = () => dots.forEach((d, i) => {
      const a = st.a + (i * Math.PI * 2) / dots.length + [0, 2.3, 4.1][i] * 0.2;
      d.setAttribute("transform", `translate(${cx + Math.cos(a) * rx} ${cy + Math.sin(a) * ry})`);
      d.style.opacity = Math.sin(a) < -0.35 ? "0.35" : "1"; // di belakang judul: redup
    });
    place();
    if (reduced()) return;
    const ctx = gsap.context(() => {
      if (draw) {
        const len = ring.getTotalLength();
        gsap.fromTo(ring, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: "power3.inOut", delay: 0.1, clearProps: "strokeDasharray,strokeDashoffset" });
        gsap.from(dots, { scale: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(2)", stagger: 0.12, delay: 1 });
      }
      gsap.to(st, { a: Math.PI * 2, duration: 38, repeat: -1, ease: "none", onUpdate: place });
    }, svg);
    let off = () => {};
    if (follow && matchMedia("(pointer: fine)").matches) {
      const xTo = gsap.quickTo(svg, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(svg, "y", { duration: 0.7, ease: "power3.out" });
      const mv = (e: PointerEvent) => { xTo((e.clientX / innerWidth - 0.5) * 28); yTo((e.clientY / innerHeight - 0.5) * 18); };
      addEventListener("pointermove", mv, { passive: true });
      off = () => removeEventListener("pointermove", mv);
    }
    return () => { ctx.revert(); off(); };
  }, [follow, draw, ry]);
  return (
    <svg ref={box} className={`orbit-b ${className}`} viewBox={`0 0 1000 ${ry * 2 + 100}`} style={{ rotate: `${tilt}deg` }} aria-hidden="true">
      <ellipse className="ob-ring" cx="500" cy={ry + 50} rx="480" ry={ry} />
      <g className="ob-dot d0"><path d="M0-13L3.4-3.4 13 0 3.4 3.4 0 13-3.4 3.4-13 0-3.4-3.4z" /></g>
      <g className="ob-dot d1"><circle r="8" /></g>
      <g className="ob-dot d2"><circle r="6" /><circle r="11" className="halo" /></g>
    </svg>
  );
}
