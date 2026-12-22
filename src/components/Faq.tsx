import { home } from "@/lib/content";

export default function Faq() {
  return (
    <section id="faq" className="block wrap faq">
      <header className="faq-head rv">
        <h2>{home.faqTitle}</h2>
        <p className="mono-sub">{home.faqSub}</p>
        <a className="btn-frame solid faq-cs" href={home.faqCs.href} target="_blank" rel="noopener noreferrer">{home.faqCs.label} ↗</a>
      </header>
      <div className="faq-list rv">
        {home.faq.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary><small>{String(i + 1).padStart(2, "0")}</small>{f.q}</summary>
            <p>{f.a}</p>
            {"cta" in f && f.cta && <p className="faq-a-cta"><a href={home.faqCs.href} target="_blank" rel="noopener noreferrer">{home.faqCs.label} ↗</a></p>}
          </details>
        ))}
      </div>
    </section>
  );
}
