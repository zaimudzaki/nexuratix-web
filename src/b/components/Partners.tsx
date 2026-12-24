import { home, partnerLogos } from "@/lib/content";
import { logoBg } from "../lib-logo-bg";

/* versi B logo: latar putih dibuang + dipotong rapat (public/partners-b), supaya ukurannya seragam */
const bSrc = (s: string) => s.replace(/partners\//, "partners-b/").replace(/\.(png|jpe?g)$/, ".webp");
const bgOf = (s: string) => logoBg[s.split("/").pop() || ""];

type L = (typeof partnerLogos)[number];

/** Pita logo berjalan (dua arah), sama seperti A tapi di atas "kertas" terang dengan sel bergaris. */
function Row({ items, reverse = false, speed }: { items: L[]; reverse?: boolean; speed: number }) {
  const twice = [...items, ...items];
  return (
    <div className="lw-row">
      <div className={`lw-track${reverse ? " rev" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {twice.map((p, i) => (
          <span key={i} className={`lw-cell${p.dark ? " dark" : ""}${bgOf(p.src) ? " tint" : ""}`} style={bgOf(p.src) ? { background: bgOf(p.src) } : undefined} aria-hidden={i >= items.length}>
            <img src={bSrc(p.src)} alt={i < items.length ? p.name : ""} loading="eager" decoding="async" draggable={false} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Our Creator: logo event creator (dua baris berjalan). */
export function Creators() {
  const e = partnerLogos.filter((p) => p.group === "event");
  const half = Math.ceil(e.length / 2);
  return (
    <section className="lw b-light" data-tone="light" aria-labelledby="creators-title">
      <header className="b-head center wrap">
        <h2 id="creators-title" className="b-h2" data-split>{home.creatorsLabel}</h2>
        <p className="b-sub">{home.creatorsSub}</p>
      </header>
      <Row items={e.slice(0, half)} speed={60} />
      <Row items={e.slice(half)} speed={66} reverse />
    </section>
  );
}

/** Our Network: partner company + radio, lalu media + community. */
export default function Partners() {
  const a = partnerLogos.filter((p) => p.group === "company" || p.group === "radio");
  const b = partnerLogos.filter((p) => p.group === "media" || p.group === "community");
  return (
    <section className="lw b-light lw-net" data-tone="light" aria-labelledby="net-title">
      <header className="b-head center wrap">
        <h2 id="net-title" className="b-h2" data-split>{home.partnersLabel}</h2>
        <p className="b-sub mono">{Object.values(home.partnerGroups).join(" · ")}</p>
      </header>
      <Row items={a} speed={90} />
      <Row items={b} speed={80} reverse />
    </section>
  );
}
