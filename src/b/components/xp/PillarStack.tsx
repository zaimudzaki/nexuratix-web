import { useState } from "react";
import { ecosystem, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Tiga pilar + fondasi AI desain B (isi sama dengan A: judul, teks, solusi, jumlah fitur, meter live).
 * Bukan kartu bertumpuk: daftar judul raksasa di kiri (hover/klik memilih), panel isi di kanan
 * yang berganti dengan transisi geser, ala daftar layanan sinii + tab gsap.
 */
export default function PillarStack() {
  const cards = [
    ...ecosystem.pillars.map((p) => ({ no: p.no, title: p.title, text: p.text, ids: p.solutions })),
    { no: "AI", title: ecosystem.base.title, text: ecosystem.base.text, ids: [ecosystem.base.solution] },
  ];
  const [on, setOn] = useState(0);
  return (
    <section className="bps" data-tone="light" aria-labelledby="stack-title">
      <div className="wrap">
        <header className="b-head">
          <p className="lbl"><i className="lbl-o" />{t("Arahkan ke tiap lapisan", "Point at each layer")}</p>
          <h2 id="stack-title" className="b-h2" data-split>{t("Tiga pilar, satu fondasi AI", "Three pillars, one AI foundation")}</h2>
        </header>
        <div className="bps-grid">
          <div className="bps-list" role="tablist" aria-label={t("Pilar Nexuraverse", "Nexuraverse pillars")}>
            {cards.map((c, i) => (
              <button key={c.no} type="button" role="tab" aria-selected={on === i} className={`bps-tab${on === i ? " on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
                <small>{c.no}</small><span>{c.title}</span><i aria-hidden="true">→</i>
              </button>
            ))}
          </div>
          {cards.map((c, i) => {
            const sols = c.ids.map((id) => solutions.find((s) => s.slug === id)!).filter(Boolean);
            return (
              <div key={c.no} role="tabpanel" className={`bps-panel${on === i ? " on" : ""}${i === 3 ? " ai" : ""}`} aria-hidden={on !== i}>
                <p className="bps-count">{c.no} · {sols.reduce((n, s) => n + s.features.length, 0)} {t("fitur", "features")}</p>
                <h3>{c.title}</h3>
                <p className="bps-text">{c.text}</p>
                <div className="bps-sols">
                  {sols.map((s) => {
                    const live = s.features.filter((f) => f.status === "live").length;
                    return (
                      <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="bps-sol" data-fx={s.title} tabIndex={on === i ? 0 : -1}>
                        <b>{s.title} <span aria-hidden="true">↗</span></b>
                        <span>{s.usp[0]?.h}</span>
                        <i className="bps-meter" aria-label={t(`${live} dari ${s.features.length} fitur sudah live`, `${live} of ${s.features.length} features live`)}><em style={{ width: `${Math.round((live / s.features.length) * 100)}%` }} /></i>
                        <small>{live} {t("fitur live", "features live")}</small>
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
