import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, reduced } from "../../lib/motion";

/**
 * Pita marquee raksasa (item sama dengan A). Desain B: huruf Archivo ramping super besar di pita lime
 * yang sedikit miring; kecepatan & arah ikut scroll (makin cepat scroll makin kencang, berbalik saat scroll naik).
 */
export default function BigMarquee({ items, tone = "lime" }: { items: string[]; tone?: "lime" | "dark" }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || reduced()) return;
    let x = 0, dir = -1, boost = 0;
    const st = ScrollTrigger.create({ trigger: el, start: "top bottom", end: "bottom top", onUpdate: (s) => { dir = s.direction > 0 ? -1 : 1; boost = Math.min(30, Math.abs(s.getVelocity()) / 90); } });
    const tick = () => {
      if (!st.isActive) return;
      boost *= 0.94;
      x += dir * (0.7 + boost);
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      gsap.set(el, { x });
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  }, []);
  const row = items.map((t, i) => <span key={i}>{t}<i aria-hidden="true">✦</i></span>);
  return (
    <section className={`bmq bmq-${tone}`} data-tone={tone === "lime" ? "lime" : "dark"} aria-label={items.join(", ")}>
      <div className="bmq-band">
        <div className="bmq-track" ref={track} aria-hidden="true">{row}{row}</div>
      </div>
    </section>
  );
}
