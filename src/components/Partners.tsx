import { home, partnerLogos } from "@/lib/content";

type Logo = (typeof partnerLogos)[number];

function Row({ items, reverse = false, speed }: { items: Logo[]; reverse?: boolean; speed: number }) {
  const twice = [...items, ...items];
  return (
    <div className="net-row">
      <div className={`net-track${reverse ? " rev" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {twice.map((p, i) => (
          <span key={i} className={`net-logo${p.dark ? " dark" : ""}`} aria-hidden={i >= items.length}>
            <img src={p.src} alt={i < items.length ? p.name : ""} loading="lazy" decoding="async" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Our Network: logo asli partner Nexuratix (event, company, radio, media, community) dalam tiga pita berjalan. */
export default function Partners() {
  const e = partnerLogos.filter((p) => p.group === "event");
  const a = partnerLogos.filter((p) => p.group === "company" || p.group === "radio");
  const b = partnerLogos.filter((p) => p.group === "media" || p.group === "community");
  return (
    <section className="net" aria-labelledby="net-title">
      <header className="net-head wrap rv">
        <h2 id="net-title">{home.partnersLabel}</h2>
        <p className="mono-sub">{Object.values(home.partnerGroups).join(" · ")}</p>
      </header>
      <Row items={e} speed={75} />
      <Row items={a} speed={90} reverse />
      <Row items={b} speed={80} />
    </section>
  );
}
