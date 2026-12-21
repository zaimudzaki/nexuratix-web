import { useEffect, useRef } from "react";

type Step = { no: string; stage: string; doing: string; answer: string };

/** Jalur perjalanan: garis bercahaya tergambar mengikuti scroll, titik tiap tahap menyala saat dilewati. */
export default function JourneyPath({ steps }: { steps: Step[] }) {
  const box = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  useEffect(() => {
    const el = box.current, p = path.current;
    if (!el || !p) return;
    const len = p.getTotalLength();
    p.style.strokeDasharray = `${len}`;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>(".jp-step"));
    let ticking = false;
    const run = () => {
      ticking = false;
      const r = el.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (innerHeight * 0.65 - r.top) / r.height));
      p.style.strokeDashoffset = String(len * (1 - k));
      nodes.forEach((n, i) => n.classList.toggle("on", k >= (i + 0.35) / nodes.length));
    };
    const on = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    addEventListener("scroll", on, { passive: true });
    run();
    return () => removeEventListener("scroll", on);
  }, []);
  // jalur berkelok kiri-kanan, satu belokan per tahap (koordinat 0..100 x 0..steps*100)
  const H = steps.length * 100;
  let d = "M 50 0";
  steps.forEach((_, i) => { const y = i * 100; const x = i % 2 ? 22 : 78; d += ` C ${x} ${y + 30}, ${x} ${y + 70}, 50 ${y + 100}`; });
  return (
    <div className="jpath" ref={box}>
      <svg className="jp-svg" viewBox={`0 0 100 ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <path d={d} className="jp-ghost" vectorEffect="non-scaling-stroke" />
        <path d={d} ref={path} className="jp-line" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol>
        {steps.map((s, i) => (
          <li key={s.no} className={`jp-step ${i % 2 ? "l" : "r"}`}>
            <i className="jp-node" />
            <small>{s.no}</small>
            <h3>{s.stage}</h3>
            <p>{s.doing}</p>
            <p className="jp-fix">{s.answer}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
