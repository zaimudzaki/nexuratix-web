import FunIcon from "@/components/FunIcon";
import { eventTypes as e } from "@/lib/guide";
import { t } from "@/lib/i18n";

/**
 * Semua jenis event (8 tipe + "Juga bisa jual"), konten sama dengan A.
 * Desain B: daftar baris besar ala menu layanan (ikon, judul besar, keterangan mono di kanan),
 * baris menyorot & ikon bergeser saat di-hover. Chip "juga bisa jual" miring & melompat masuk.
 */
export default function EventTypes() {
  return (
    <section className="bt b-grey" data-tone="light" aria-labelledby="types-title">
      <div className="wrap">
        <header className="b-head">
          <p className="lbl"><i className="lbl-o" />{t("Jenis event", "Event types")} · {String(e.items.length).padStart(2, "0")}</p>
          <h2 id="types-title" className="b-h2" data-split>{e.title}</h2>
          <p className="b-sub">{e.sub}</p>
        </header>
        <ul className="rows" data-rows>
          {e.items.map((it, i) => (
            <li key={it.title} className="row">
              <span className="row-hand" aria-hidden="true">☞</span>
              <FunIcon id={it.icon} i={i} />
              <h3 className="row-title">{it.title}</h3>
              <p className="row-text">{it.text}</p>
            </li>
          ))}
        </ul>
        <div className="bt-also">
          <b>{t("Juga bisa jual:", "Also sell:")}</b>
          {e.alsoSell.map((x) => <span key={x} className="chip" data-chip>{x}</span>)}
        </div>
      </div>
    </section>
  );
}
