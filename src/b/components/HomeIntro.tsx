import { home } from "@/lib/content";

/**
 * Pembuka Home (konten sama dengan A): kicker, judul, teks, empat alasan, diagram ekosistem.
 * Desain B: section terang, judul raksasa, teks yang "terisi" saat di-scroll, alasan sebagai baris bernomor,
 * dan jenis event sebagai tumpukan chip miring yang jatuh memantul (ala chip gsap.com).
 */
const PILE: [number, number, number][] = [
  [6, 72, -8], [30, 78, 6], [58, 74, -4], [12, 56, 12], [44, 60, -10], [70, 58, 7], [4, 88, 3], [36, 90, -5], [64, 88, 9], [20, 40, -14], [56, 42, 10],
];
export default function HomeIntro() {
  const x = home.intro;
  return (
    <section id="about" className="bi b-light" data-tone="light" aria-labelledby="intro-title">
      <div className="wrap bi-in">
        <div className="bi-copy">
          <p className="lbl"><i className="lbl-o" />{x.kicker}</p>
          <h2 id="intro-title" className="b-h2" data-split>{x.title[0]} <em>{x.title[1]}</em></h2>
          <p className="bi-text" data-fill>{x.text}</p>
          <ol className="bi-points" data-rows>
            {x.points.map((pt, i) => (
              <li key={pt.h}><span className="no">{String(i + 1).padStart(2, "0")}</span><b>{pt.h}</b><p>{pt.p}</p></li>
            ))}
          </ol>
        </div>
        <figure className="bi-pile" aria-label={`${x.hub.join(", ")}; ${x.orbit.join(", ")}`}>
          <div className="bi-pile-box" aria-hidden="true">
            <p className="bi-hub">{x.hub.map((h) => <span key={h}>{h}</span>)}</p>
            <b className="bi-core">Nexuratix</b>
            <div className="bi-chips" data-pile>
              {x.orbit.map((o, i) => <span key={o} className={`chip c${i % 4}`} style={{ "--x": `${PILE[i % PILE.length][0]}%`, "--y": `${PILE[i % PILE.length][1]}%`, "--r": `${PILE[i % PILE.length][2]}deg` } as React.CSSProperties}>{o}</span>)}
            </div>
          </div>
          <figcaption><span className="cb">{"{"}</span>{x.foot}<span className="cb">{"}"}</span></figcaption>
        </figure>
      </div>
    </section>
  );
}
