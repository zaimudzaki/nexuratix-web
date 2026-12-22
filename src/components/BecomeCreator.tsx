import FunIcon from "./FunIcon";
import { becomeCreator as b } from "@/lib/content";
import { t } from "@/lib/i18n";

/** Langkah jadi creator + manfaat + modul manual book (konten dari nexuratix.com/become-creator). */
export default function BecomeCreator() {
  return (
    <section id="jadi-creator" className="block wrap">
      <header className="block-head rv">
        <h2>{b.title}</h2>
        <p className="mono-sub">{b.sub}</p>
      </header>
      <ol className="steps">
        {b.steps.map((s) => (
          <li key={s.no} className="rv rv-box">
            <small>STEP {s.no}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="step-time">{s.time}</span>
          </li>
        ))}
      </ol>
      <ul className="benefits">
        {b.benefits.map((x, i) => (
          <li key={x.title} className="rv"><FunIcon id={(["rocket", "wallet", "chart", "people", "megaphone", "heart"] as const)[i % 6]} i={i} /><b>{x.title}</b><span>{x.text}</span></li>
        ))}
      </ul>
      <div className="manual rv">
        <div>
          <small>Manual Book Creator · {b.modules.length} modul</small>
          <p>{t("Panduan resmi dari membuat event sampai mencairkan dana.", "The official guide, from creating an event to withdrawing funds.")}</p>
        </div>
        <ol>{b.modules.map((m, i) => <li key={m}><span>{String(i + 1).padStart(2, "0")}</span>{m}</li>)}</ol>
      </div>
      <p className="center-cta rv">
        <a className="btn-frame solid" href={b.register} target="_blank" rel="noopener noreferrer">{t("Daftar jadi creator", "Sign up as a creator")} ↗</a>{" "}
        <a className="btn-frame" href={b.manual} target="_blank" rel="noopener noreferrer">{t("Buka Manual Book", "Open the Manual Book")} ↗</a>
      </p>
    </section>
  );
}
