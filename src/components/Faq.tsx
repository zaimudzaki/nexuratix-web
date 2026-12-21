import { home } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="block wrap faq">
      <header className="faq-head rv">
        <h2>{home.faqTitle}</h2>
        <p className="mono-sub">{home.faqSub}</p>
      </header>
      <div className="faq-list rv">
        {home.faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary><small>/{String(i + 1).padStart(2, "0")}</small>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
