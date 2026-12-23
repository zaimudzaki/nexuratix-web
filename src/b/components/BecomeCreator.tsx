import FunIcon from "@/components/FunIcon";
import { becomeCreator as b } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Jadi creator (langkah, manfaat, modul manual book, dua CTA), konten sama dengan A.
 * Desain B: tiga langkah sebagai kartu linimasa dengan label waktu, manfaat sebagai baris,
 * daftar modul dalam kartu terminal gelap.
 */
export default function BecomeCreator() {
  return (
    <section id="jadi-creator" className="bbc b-grey" data-tone="light">
      <div className="wrap">
        <header className="b-head">
          <p className="lbl"><i className="lbl-o" />Creator</p>
          <h2 className="b-h2" data-split>{b.title}</h2>
          <p className="b-sub">{b.sub}</p>
        </header>
        <ol className="bbc-steps" data-cards>
          {b.steps.map((s) => (
            <li key={s.no}>
              <p className="bbc-top"><small>STEP {s.no}</small><span className="bbc-time">{s.time}</span></p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <ul className="bbc-ben" data-rows>
          {b.benefits.map((x, i) => (
            <li key={x.title}><FunIcon id={(["rocket", "wallet", "chart", "people", "megaphone", "heart"] as const)[i % 6]} i={i} /><b>{x.title}</b><span>{x.text}</span></li>
          ))}
        </ul>
        <div className="bbc-manual rv" data-tone="dark">
          <div>
            <p className="bfx-bar"><span>Manual Book Creator · {b.modules.length} modul</span></p>
            <p className="bbc-mtext">{t("Panduan resmi dari membuat event sampai mencairkan dana.", "The official guide, from creating an event to withdrawing funds.")}</p>
          </div>
          <ol>{b.modules.map((m, i) => <li key={m}><span>{String(i + 1).padStart(2, "0")}</span>{m}</li>)}</ol>
        </div>
        <p className="b-ctas">
          <a className="pill solid" href={b.register} target="_blank" rel="noopener noreferrer" data-magnet>{t("Daftar jadi creator", "Sign up as a creator")} ↗</a>
          <a className="pill ink-o" href={b.manual} target="_blank" rel="noopener noreferrer">{t("Buka Manual Book", "Open the Manual Book")} ↗</a>
        </p>
      </div>
    </section>
  );
}
