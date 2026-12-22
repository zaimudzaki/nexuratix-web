import { useEffect, useRef, useState } from "react";
import { demoDash as d } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Slider tampilan asli dashboard creator (mode demo creator.nexuratix.com) + tombol coba demo.
 * Geser dengan tombol, titik, swipe, atau tombol panah keyboard.
 */
export default function DemoDash() {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const n = d.slides.length;
  const go = (k: number) => setI(((k % n) + n) % n);

  // swipe di layar sentuh
  useEffect(() => {
    const el = track.current!;
    let x0 = 0;
    const down = (e: PointerEvent) => { x0 = e.clientX; };
    const up = (e: PointerEvent) => { const dx = e.clientX - x0; if (Math.abs(dx) > 50) setI((k) => (((dx < 0 ? k + 1 : k - 1) % n) + n) % n); };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointerup", up);
    return () => { el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up); };
  }, [n]);

  const s = d.slides[i];
  return (
    <section className="dd rv" aria-labelledby="dd-title" aria-roledescription="carousel">
      <header className="dd-head">
        <div>
          <h2 id="dd-title" className="sec-title">{d.title}</h2>
          <p className="dash-sub">{d.sub}</p>
        </div>
        <p className="dd-try">
          <a className="btn-frame solid" href={d.try.href} target="_blank" rel="noopener noreferrer">{d.try.label} ↗</a>
          <small>{d.try.note}</small>
        </p>
      </header>
      <div className="dd-frame" tabIndex={0} onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}>
        <p className="dd-bar"><i /><i /><i /><span>creator.nexuratix.com</span><em>{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</em></p>
        <div className="dd-view" ref={track}>
          <div className="dd-track" style={{ transform: `translateX(${-i * 100}%)` }}>
            {d.slides.map((x, k) => (
              <figure key={x.src} className="dd-slide" aria-hidden={k !== i} aria-roledescription="slide" aria-label={`${k + 1} / ${n}: ${x.title}`}>
                <img src={x.src} alt={`${t("Dashboard creator Nexuratix", "Nexuratix creator dashboard")}: ${x.title}`} loading={k < 2 ? "eager" : "lazy"} decoding="async" draggable={false} width={1600} height={1000} />
              </figure>
            ))}
          </div>
          <button type="button" className="dd-arrow prev" onClick={() => go(i - 1)} aria-label={t("Sebelumnya", "Previous")}>←</button>
          <button type="button" className="dd-arrow next" onClick={() => go(i + 1)} aria-label={t("Berikutnya", "Next")}>→</button>
        </div>
      </div>
      <div className="dd-foot">
        <p className="dd-cap" aria-live="polite"><b>{s.title}</b>{s.text}</p>
        <div className="dd-dots" role="tablist">
          {d.slides.map((x, k) => (
            <button key={x.src} type="button" role="tab" aria-selected={k === i} aria-label={x.title} className={k === i ? "on" : undefined} onClick={() => go(k)} />
          ))}
        </div>
      </div>
      <ul className="dd-thumbs">
        {d.slides.map((x, k) => (
          <li key={x.src}><button type="button" className={k === i ? "on" : undefined} onClick={() => go(k)}>{x.title}</button></li>
        ))}
      </ul>
    </section>
  );
}
