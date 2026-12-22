import { tools } from "@/lib/guide";

/** Gambar garis sederhana untuk tiap alat (viewBox 200×130). */
const ART: Record<string, React.ReactNode> = {
  scanner: (
    <>
      <path className="t-fill" d="M62 22h62a10 10 0 0 1 10 10v34H52V32a10 10 0 0 1 10-10z" />
      <path d="M62 22h62a10 10 0 0 1 10 10v34H52V32a10 10 0 0 1 10-10zM52 66h82l-14 14H66zM74 80l-8 38h24l6-38" />
      <rect x="64" y="32" width="58" height="24" rx="3" />
      <path className="t-beam" d="M134 44l44-14M134 44l44 14" />
      <path d="M150 104h34v18h-34zM154 108v10M158 108v10M163 108v10M166 108v10M171 108v10M176 108v10M180 108v10" />
    </>
  ),
  device: (
    <>
      <rect className="t-fill" x="28" y="18" width="98" height="96" rx="10" />
      <rect x="28" y="18" width="98" height="96" rx="10" />
      <path d="M40 32h74v58H40zM70 102h14M48 44h30M48 54h56M48 64h44M48 76h20" />
      <rect x="138" y="40" width="40" height="76" rx="8" />
      <path d="M146 52h24v42h-24zM155 106h6M150 60h16M150 68h10M150 80h16" />
    </>
  ),
  band: (
    <>
      <path d="M40 66c0-26 27-44 60-44s60 18 60 44-27 44-60 44-60-18-60-44z" />
      <path d="M52 66c0-19 21-32 48-32s48 13 48 32-21 32-48 32-48-13-48-32z" />
      <rect className="t-fill" x="74" y="50" width="52" height="32" rx="6" />
      <rect x="74" y="50" width="52" height="32" rx="6" />
      <path className="t-beam" d="M136 30c6 4 9 9 9 16M144 22c9 6 13 14 13 24M152 14c12 8 17 19 17 32" />
      <path d="M86 66h28M92 60h16M92 72h16" />
    </>
  ),
};

/** Alat pendukung hari-H yang disediakan Nexuratix: scanner, device operasional, wristband RFID/NFC. */
export default function Tools({ compact = false }: { compact?: boolean }) {
  return (
    <section id="alat" className={`block wrap${compact ? " tight" : ""}`} aria-labelledby="tools-title">
      <header className={compact ? "rv" : "block-head rv"}>
        <h2 id="tools-title" className={compact ? "sec-title" : undefined}>{tools.title}</h2>
        {!compact && <p className="mono-sub">{tools.sub}</p>}
      </header>
      <ul className="tools">
        {tools.items.map((t) => (
          <li key={t.id} className="tool rv rv-box">
            <svg className="tool-art" viewBox="0 0 200 130" aria-hidden="true">{ART[t.id]}</svg>
            <h3>{t.title}</h3>
            <p className="tool-lead">{t.lead}</p>
            <ul>{t.uses.map((u) => <li key={u}>{u}</li>)}</ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
