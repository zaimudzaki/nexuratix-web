import { solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

/** Enam kartu solusi dengan daftar fitur lengkap, seperti kotak "6 Solutions" di sitemap. */
export default function SolutionCards() {
  return (
    <>
      <p className="legend rv"><span><i className="dot live" />{t("Semua fitur live", "All features live")}</span></p>
      <div className="sol-grid">
        {solutions.map((s) => (
          <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="sol-card rv rv-box">
            <span className="sol-no">{s.no}</span>
            <small className="sol-pillar">{s.pillar}</small>
            <h3>{s.title}</h3>
            <p className="sol-usp">{s.usp[0].h}</p>
            <ul>{s.features.map((f) => <li key={f.name}><i className={`dot ${f.status === "live" ? "live" : "soon"}`} />{f.name}</li>)}</ul>
            <span className="sol-more">{t("Lihat detail", "See details")} →</span>
          </a>
        ))}
      </div>
    </>
  );
}
