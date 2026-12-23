import Plate from "@/components/Plate";
import { creator, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * 6 Solutions (konten sama dengan A). Desain B: kartu "proyek" besar dua kolom,
 * ilustrasi solusi di jendela membulat yang membesar saat di-hover, judul + nomor + teks di bawahnya.
 */
export default function Solutions() {
  return (
    <section id="solusi" className="bso" data-tone="dark">
      <div className="wrap">
        <header className="b-head split">
          <div>
            <p className="lbl"><i className="lbl-o" />Nexuraverse · 06</p>
            <h2 className="b-h2 xl" data-split>{creator.solutionsTitle}</h2>
          </div>
          <p className="b-sub">{creator.solutionsSub}</p>
        </header>
        <div className="bso-grid" data-cards>
          {creator.solutions.map((s) => (
            <a key={s.no} href={`/nexuraverse/solutions/${solutions[Number(s.no) - 1].slug}`} className="bso-card" data-cursor={t("Lihat", "View")} data-fx={s.title}>
              <div className="bso-win"><Plate scene={s.scene} /></div>
              <div className="bso-cap">
                <span className="bso-no">{s.no}</span>
                <h3>{s.title}</h3>
                <i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i>
              </div>
              <p>{s.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
