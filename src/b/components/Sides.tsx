import Plate from "@/components/Plate";
import { home } from "@/lib/content";

const ext = (h: string) => (h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
const Ar = () => <i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i>;

/**
 * Dua pintu masuk (Buy Tickets / Build Your Event), konten sama dengan A.
 * Desain B: dua panel membulat besar (gelap & lime) dengan ilustrasi panggung A sebagai "jendela",
 * link sebagai baris yang bergeser saat di-hover, dan tombol pil berpanah.
 */
export default function Sides() {
  return (
    <section id="sisi" className="bs b-light" data-tone="light">
      <div className="wrap">
        <header className="b-head center">
          <h2 className="b-h2" data-split>{home.sidesTitle}</h2>
          <p className="b-sub">{home.sidesSub}</p>
        </header>
        <div className="bs-grid" data-cards>
          {home.sides.map((s, i) => (
            <article key={s.who} className={`bs-card ${i ? "lime" : "ink"}`} data-tone={i ? "lime" : "dark"}>
              <div className="bs-win" data-cursor={s.who}>
                {"scene" in s ? <Plate scene={s.scene} className="plate" /> : <Plate motif={s.motif} seed={s.seed} className="plate" />}
                <span className="bs-no">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="bs-body">
                <p className="lbl"><i className="lbl-o" />{s.who}</p>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((it) => (
                    <li key={it.label}><a href={it.href} {...ext(it.href)}><span>{it.label}</span><span aria-hidden="true">{it.href.startsWith("http") ? "↗" : "→"}</span></a></li>
                  ))}
                </ul>
                <a className={`pill ${i ? "ink" : "solid"}`} href={s.cta.href} {...ext(s.cta.href)} data-magnet><span>{s.cta.label}</span><Ar /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
