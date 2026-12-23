import { solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Enam solusi dengan daftar fitur lengkap (konten sama dengan A). Desain B: daftar baris raksasa;
 * tiap baris: nomor, judul besar, pilar & USP, fitur sebagai chip, panah yang berputar saat di-hover.
 */
export default function SolutionCards() {
  return (
    <div className="bsc">
      <p className="legend rv"><span><i className="dot live" />{t("Semua fitur live", "All features live")}</span></p>
      <div className="bsc-list" data-rows>
        {solutions.map((s) => (
          <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="bsc-row" data-fx={s.title}>
            <span className="sol-no">{s.no}</span>
            <div className="bsc-main">
              <small className="sol-pillar">{s.pillar}</small>
              <h3>{s.title}</h3>
              <p className="sol-usp">{s.usp[0].h}</p>
            </div>
            <ul>{s.features.map((f) => <li key={f.name}><i className={`dot ${f.status === "live" ? "live" : "soon"}`} />{f.name}</li>)}</ul>
            <span className="sol-more">{t("Lihat detail", "See details")} <i aria-hidden="true">→</i></span>
          </a>
        ))}
      </div>
    </div>
  );
}
