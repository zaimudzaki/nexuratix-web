import { useEffect, useRef } from "react";

/**
 * Marquee raksasa untuk sisi creator. Kecepatannya ikut kecepatan scroll,
 * dan arahnya berbalik saat pengunjung scroll ke atas.
 */
export default function BigMarquee({ items, tone = "lime" }: { items: string[]; tone?: "lime" | "dark" }) {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, dir = -1, last = scrollY, boost = 0, raf = 0, vis = false;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) raf = requestAnimationFrame(loop); });
    const loop = () => {
      const dy = scrollY - last; last = scrollY;
      if (dy) dir = dy > 0 ? -1 : 1;
      boost += (Math.min(40, Math.abs(dy)) - boost) * 0.1;
      x += dir * (0.6 + boost * 0.35);
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
      raf = vis ? requestAnimationFrame(loop) : 0;
    };
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const row = items.map((t, i) => <span key={i}>{t}<i aria-hidden="true">✦</i></span>);
  return (
    <section className={`bigmq bigmq-${tone}`} aria-label={items.join(", ")}>
      <div className="bigmq-track" ref={track} aria-hidden="true">{row}{row}</div>
    </section>
  );
}
