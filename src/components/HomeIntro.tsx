import Logo from "./Logo";
import { home } from "@/lib/content";

/**
 * Pembuka Home: "Lebih dari Sekadar Platform Tiket". Kiri: empat alasan bernomor.
 * Kanan: diagram ekosistem (Nexuratix di tengah, promotor/partner/penonton di cincin dalam,
 * jenis event berputar pelan di cincin luar).
 */
export default function HomeIntro() {
  const x = home.intro;
  return (
    <section id="about" className="intro2 wrap" aria-labelledby="intro-title">
      <div className="intro2-copy">
        <p className="kicker rv">{x.kicker}</p>
        <h2 id="intro-title" className="rv">{x.title[0]} <em>{x.title[1]}</em></h2>
        <p className="intro2-text rv">{x.text}</p>
        <ol className="intro2-points">
          {x.points.map((pt, i) => (
            <li key={pt.h} className="rv"><span>{i + 1}</span><div><b>{pt.h}</b><p>{pt.p}</p></div></li>
          ))}
        </ol>
      </div>
      <figure className="orbit rv" aria-label={`${x.hub.join(", ")}; ${x.orbit.join(", ")}`}>
        <div className="orbit-ring outer" aria-hidden="true">
          {x.orbit.map((o, i) => (
            <span key={o} className={i % 2 ? "orbit-pill in" : "orbit-pill"} style={{ "--a": `${(360 / x.orbit.length) * i - 90}deg` } as React.CSSProperties}><i>{o}</i></span>
          ))}
        </div>
        <div className="orbit-ring inner" aria-hidden="true" />
        <div className="orbit-core" aria-hidden="true"><Logo /></div>
        <span className="orbit-hub h0" aria-hidden="true">{x.hub[0]}</span>
        <span className="orbit-hub h1" aria-hidden="true">{x.hub[1]}</span>
        <span className="orbit-hub h2" aria-hidden="true">{x.hub[2]}</span>
        <figcaption>{x.foot}</figcaption>
      </figure>
    </section>
  );
}
