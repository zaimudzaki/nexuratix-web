import FunIcon from "@/components/FunIcon";
import { pains } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Masalah yang diselesaikan (konten sama dengan A). Desain B: kartu "tiket" terang bernomor,
 * masalah dalam serif besar, jawabannya di sobekan bawah kartu yang menyala lime saat di-hover.
 */
export default function Pains() {
  return (
    <section id="masalah" className="bp b-grey" data-tone="light">
      <div className="wrap">
        <header className="b-head">
          <p className="lbl"><i className="lbl-o" />{String(pains.length).padStart(2, "0")} · {t("masalah", "problems")}</p>
          <h2 className="b-h2" data-split>{t("Masalah yang kami selesaikan", "Problems we solve")}</h2>
          <p className="b-sub">{t("Titik paling rawan ada di tahap jualan untuk event creator dan checkout untuk pembeli.", "The riskiest points are selling for event creators and checkout for buyers.")}</p>
        </header>
        <ol className="bp-grid" data-cards>
          {pains.map((p, i) => (
            <li key={p.pain} className="bp-card">
              <div className="bp-top">
                <FunIcon id={(["bell", "people", "clipboard", "deck", "chat", "wifi-off"] as const)[i % 6]} i={i} />
                <small>{String(i + 1).padStart(2, "0")} · {p.who}</small>
              </div>
              <p className="pain">{p.pain}</p>
              <a href={p.href} className="bp-fix"><span>{t("Jawabannya", "The answer")}</span><b>{p.fix}</b><i aria-hidden="true">→</i></a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
