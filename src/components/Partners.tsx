import { home } from "@/lib/content";

/** Pita nama partner yang berjalan, dibingkai garis tipis. */
export default function Partners() {
  const row = [...home.partners, ...home.partners];
  return (
    <section className="partners" aria-label="Partner">
      <p className="mono-sub">{home.partnersLabel}</p>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((p, i) => (
            <span key={i} aria-hidden={i >= home.partners.length}>{p}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}
