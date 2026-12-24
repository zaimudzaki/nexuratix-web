import Logo from "@/components/Logo";
import { home } from "@/lib/content";
import TagRide from "./TagRide";

/**
 * Pembuka Home (konten & format sama dengan A): kiri kicker, judul, teks, empat alasan bernomor;
 * kanan diagram orbit: jenis event berputar di cincin luar, Promotor/Partner/Penonton di cincin dalam,
 * logo Nexuratix di inti. Desain B: lingkaran abu bertitik, chip berwarna bergaris hitam (tetap tegak saat berputar).
 */
const HUB = [-90, 150, 30];
export default function HomeIntro() {
  const x = home.intro;
  return (
    <>
    <TagRide />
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
        <figure className="bi-orb rv" aria-label={`${x.hub.join(", ")}; ${x.orbit.join(", ")}`}>
          <div className="bi-orb-box" aria-hidden="true">
            <div className="bi-ring">
              <div className="bi-slots">
                {x.orbit.map((o, i) => (
                  <i key={o} className="bi-slot" style={{ "--a": `${(i / x.orbit.length) * 360}deg` } as React.CSSProperties}>
                    <span className="bi-up"><b className={`chip c${i % 4}`}>{o}</b></span>
                  </i>
                ))}
              </div>
            </div>
            <div className="bi-hring">
              {x.hub.map((h, i) => <i key={h} className="bi-slot" style={{ "--a": `${HUB[i]}deg` } as React.CSSProperties}><b className="bi-hp">{h}</b></i>)}
            </div>
            <div className="bi-core"><Logo /></div>
          </div>
          <figcaption>{x.foot}</figcaption>
        </figure>
      </div>
    </section>
    </>
  );
}
