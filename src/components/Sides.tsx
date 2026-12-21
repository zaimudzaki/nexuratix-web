import Plate from "./Plate";
import { home } from "@/lib/content";

/** Dua pintu masuk sesuai sitemap: sisi buyer (Nexuratix) dan sisi creator (Nexuraverse). */
export default function Sides() {
  return (
    <section id="sisi" className="block wrap">
      <header className="block-head rv">
        <h2>{home.sidesTitle}</h2>
        <p className="mono-sub">{home.sidesSub}</p>
      </header>
      <div className="sides">
        {home.sides.map((s, i) => (
          <article key={s.who} className={`side bcard rv rv-box${i ? " cre" : ""}`}>
            {"scene" in s ? <Plate scene={s.scene} className="plate side-plate" /> : <Plate motif={s.motif} seed={s.seed} className="plate side-plate" />}
            <div className="side-body">
              <p className="side-who">{s.who}</p>
              <h3 className="side-title">{s.title}</h3>
              <ul>
                {s.items.map((it) => (
                  <li key={it.label}><a href={it.href}><span>{it.label}</span><span aria-hidden="true">→</span></a></li>
                ))}
              </ul>
              <a className={`btn-frame${i ? " solid" : ""}`} href={s.cta.href}>{s.cta.label}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
