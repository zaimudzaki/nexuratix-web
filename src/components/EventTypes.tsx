import FunIcon from "./FunIcon";
import { eventTypes as e } from "@/lib/guide";
import { t } from "@/lib/i18n";

/** Untuk semua jenis event: delapan tipe event yang didukung, plus hal lain yang bisa dijual. */
export default function EventTypes() {
  return (
    <section className="block wrap" aria-labelledby="types-title">
      <header className="block-head rv">
        <h2 id="types-title">{e.title}</h2>
        <p className="mono-sub">{e.sub}</p>
      </header>
      <ul className="types">
        {e.items.map((t, i) => (
          <li key={t.title} className="type rv rv-box">
            <FunIcon id={t.icon} i={i} />
            <h3>{t.title}</h3>
            <p>{t.text}</p>
          </li>
        ))}
      </ul>
      <p className="types-also rv"><b>{t("Juga bisa jual:", "Also sell:")}</b>{e.alsoSell.map((x) => <span key={x}>{x}</span>)}</p>
    </section>
  );
}
