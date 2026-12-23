import Logo from "@/components/Logo";
import { home } from "@/lib/content";

/**
 * Pembuka Home (konten sama dengan A): kicker, judul, teks, empat alasan, diagram ekosistem.
 * Desain B: section terang, judul raksasa, teks yang "terisi" saat di-scroll, alasan sebagai baris bernomor.
 */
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
        <figure className="orbit rv" aria-label={`${x.hub.join(", ")}; ${x.orbit.join(", ")}`}>
          <div className="orbit-ring outer" aria-hidden="true">
            {x.orbit.map((o, i) => (
              <span key={o} className="orbit-pill" style={{ "--a": `${(360 / x.orbit.length) * i - 90}deg` } as React.CSSProperties}><i>{o}</i></span>
            ))}
          </div>
          <div className="orbit-ring inner" aria-hidden="true" />
          <div className="orbit-core" aria-hidden="true"><Logo /></div>
          <span className="orbit-hub h0" aria-hidden="true">{x.hub[0]}</span>
          <span className="orbit-hub h1" aria-hidden="true">{x.hub[1]}</span>
          <span className="orbit-hub h2" aria-hidden="true">{x.hub[2]}</span>
          <figcaption>{x.foot}</figcaption>
        </figure>
      </div>
    </section>
  );
}
