import { useEffect, useRef, useState } from "react";

/**
 * Micro-move saat scroll (semua halaman):
 * ticket rail di tepi kiri (hanya halaman utama tertentu),
 * coretan tangan di kata terakhir judul section, dan tepi section yang melengkung lalu rata saat masuk layar.
 */
export default function Micro({ rail = false }: { side: "pro" | "home"; rail?: boolean }) {
  const [marks, setMarks] = useState<number[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  // posisi tiap section (0..1) untuk titik-titik di rail
  useEffect(() => {
    if (!rail) return;
    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main > *")).filter((e) => e.offsetHeight > 200);
      setMarks(max > 0 ? secs.map((e) => Math.min(1, Math.max(0, (e.getBoundingClientRect().top + scrollY - innerHeight * 0.4) / max))) : []);
    };
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(measure, 250); });
    ro.observe(document.body);
    measure();
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [rail]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const curves = Array.from(document.querySelectorAll<HTMLElement>("[data-curve]"));
    const rl = railRef.current;
    const dots = Array.from(rl?.querySelectorAll<HTMLElement>(".rail-dot") ?? []);
    const num = rl?.querySelector<HTMLElement>(".rail-stub b");

    let ticking = false;
    const run = () => {
      ticking = false;
      const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
      const k = max > 0 ? scrollY / max : 0;
      if (rl) {
        rl.style.setProperty("--k", k.toFixed(4));
        let cur = 0;
        dots.forEach((d, i) => { const on = k >= marks[i] - 0.002; d.classList.toggle("on", on); if (on) cur = i; });
        if (num) num.textContent = `${String(cur + 1).padStart(2, "0")}/${String(dots.length).padStart(2, "0")}`;
      }
      if (reduce) return;
      for (const c of curves) {
        const r = c.getBoundingClientRect();
        const q = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
        c.style.setProperty("--curve", (1 - q).toFixed(3));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    addEventListener("scroll", onScroll, { passive: true });
    run();

    // coretan tangan di bawah kata terakhir tiap judul section (setelah hidrasi)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("drawn"), io.unobserve(e.target))), { rootMargin: "0px 0px -15% 0px" });
    const scribble = () => {
      document.querySelectorAll<HTMLElement>("main .block-head h2, main .phead h1").forEach((h, i) => {
        if (h.querySelector(".scrib") || h.closest(".line")) return;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", `scrib s${i % 3}`);
        svg.setAttribute("viewBox", "0 0 200 24");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("aria-hidden", "true");
        svg.innerHTML = i % 3 === 1
          ? '<path d="M4 16 C 40 4, 90 22, 130 10 S 180 6, 196 14" pathLength="1"/>'
          : i % 3 === 2
          ? '<path d="M6 12 C 50 20, 120 2, 194 12 M 20 18 C 80 14, 140 22, 186 16" pathLength="1"/>'
          : '<path d="M3 14 C 30 22, 70 4, 110 14 S 170 20, 197 8" pathLength="1"/>';
        h.appendChild(svg);
        io.observe(h);
      });
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(scribble, { timeout: 700 }) : setTimeout(scribble, 250));
    if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [marks]);

  return (
    <>
    <div className="micro" ref={layer} aria-hidden="true">
      {rail && marks.length > 1 && (
        <div className="rail" ref={railRef}>
          <i className="rail-fill" />
          {marks.map((m, i) => <i key={i} className="rail-dot" style={{ top: `${m * 100}%` }} />)}
          <span className="rail-stub"><b>01/{String(marks.length).padStart(2, "0")}</b></span>
        </div>
      )}
    </div>
    </>
  );
}
