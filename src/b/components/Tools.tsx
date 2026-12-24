import { tools } from "@/lib/guide";
import { at, Sales, Scan, Stage, Tiers } from "../chrome/Mock";

/** Mockup tiap alat (ganti gambar garis desain A). */
const ART: Record<string, React.ReactNode> = {
  scanner: <Stage tone="ink" className="btl-art"><Scan s={at(24, 8, -4, 1, 52)} dark={false} /></Stage>,
  device: <Stage tone="mist" className="btl-art"><Sales s={at(6, 14, -3, 0.8, 54)} label="Gate A · live" value="1.284" delta="87%" /><Tiers s={at(44, 30, 4, 1.4, 52)} dark /></Stage>,
  band: <Stage tone="lime" className="btl-art"><div className="mk mk-band" style={at(8, 34, -8, 1.2, 84)}><div className="mk-in"><span>VIP</span><i>NFC</i><b>NX · 0418</b></div></div></Stage>,
};
const TONE = ["lime", "blue", "white"];

/**
 * Alat hari-H (scanner, device, wristband), konten sama dengan A.
 * Format sama dengan A: tiga kartu berjejer (visual di atas, judul, lead, daftar kegunaan bercentang).
 * Gaya B: kartu warna (lime, biru, putih) bergaris hitam tebal dengan bayangan datar, terangkat saat di-hover.
 */
export default function Tools({ compact = false }: { compact?: boolean }) {
  return (
    <section id="alat" className={`btl${compact ? " compact" : ""}`} data-tone="dark" aria-labelledby="tools-title">
      <div className="wrap">
        <header className="b-head">
          {!compact && <p className="lbl"><i className="lbl-o" />{tools.items.length} tools</p>}
          <h2 id="tools-title" className="b-h2" data-split>{tools.title}</h2>
          {!compact && <p className="b-sub">{tools.sub}</p>}
        </header>
        <ul className="btl-list" data-cards>
          {tools.items.map((it, i) => (
            <li key={it.id} className={`btl-row t-${TONE[i % 3]}`}>
              {ART[it.id]}
              <div className="btl-copy">
                <p className="btl-tag">{String(i + 1).padStart(2, "0")}</p>
                <h3>{it.title}</h3>
                <p className="btl-lead">{it.lead}</p>
              </div>
              <ul className="btl-uses">{it.uses.map((u) => <li key={u}><i aria-hidden="true">✓</i>{u}</li>)}</ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
