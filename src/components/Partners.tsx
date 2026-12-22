import { home, partnerLogos } from "@/lib/content";

type Logo = (typeof partnerLogos)[number];

function Row({ items, reverse = false, speed }: { items: Logo[]; reverse?: boolean; speed: number }) {
  const twice = [...items, ...items];
  return (
    <div className="net-row">
      <div className={`net-track${reverse ? " rev" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {twice.map((p, i) => (
          <span key={i} className={`net-logo${p.dark ? " dark" : ""}`} aria-hidden={i >= items.length}>
            <img src={p.src} alt={i < items.length ? p.name : ""} loading="lazy" decoding="async" draggable={false} />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Our Creator: logo event creator (organizer terverifikasi) yang berjualan di Nexuratix. Pita terus berjalan. */
export function Creators() {
  const e = partnerLogos.filter((p) => p.group === "event");
  const half = Math.ceil(e.length / 2);
  return (
    <section className="net creators" aria-labelledby="creators-title">
      <header className="net-head wrap rv">
        <h2 id="creators-title">{home.creatorsLabel}</h2>
        <p className="mono-sub">{home.creatorsSub}</p>
      </header>
      <Row items={e.slice(0, half)} speed={60} />
      <Row items={e.slice(half)} speed={66} reverse />
    </section>
  );
}

/** Our Network: logo partner company, radio & news, media, dan community dalam dua pita berjalan. */
export default function Partners() {
  const a = partnerLogos.filter((p) => p.group === "company" || p.group === "radio");
  const b = partnerLogos.filter((p) => p.group === "media" || p.group === "community");
  return (
    <section className="net" aria-labelledby="net-title">
      <header className="net-head wrap rv">
        <h2 id="net-title">{home.partnersLabel}</h2>
        <p className="mono-sub">{Object.values(home.partnerGroups).join(" · ")}</p>
      </header>
      <Row items={a} speed={90} />
      <Row items={b} speed={80} reverse />
    </section>
  );
}
