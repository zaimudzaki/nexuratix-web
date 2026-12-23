import { home } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Fakta platform (6 angka, sama dengan A) sebagai "kartu terminal": header status LIVE,
 * angka besar menyala yang menghitung naik, garis bawah berwarna yang terisi.
 */
export default function Facts() {
  const tones = ["lime", "blue", "white", "lime", "blue", "white"];
  return (
    <section className="bfx" data-tone="dark" aria-label={t("Fakta platform", "Platform facts")}>
      <div className="wrap">
        <div className="bfx-card rv">
          <p className="bfx-bar"><span>NEXURATIX/STAT-01 · {t("Fakta platform", "Platform facts")}</span><span className="live"><i />LIVE</span></p>
          <div className="bfx-grid">
            {home.facts.map((f, i) => (
              <div key={f.big} className="bfx-it">
                <b className={f.big.length > 5 ? "long" : undefined} data-count={/\d/.test(f.big) && f.big.length <= 5 ? f.big : undefined}>{f.big}</b>
                <span>{f.text}</span>
                <i className={`bfx-line t-${tones[i]}`} data-bar />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
