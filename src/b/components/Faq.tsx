import { home } from "@/lib/content";

/**
 * FAQ (konten sama dengan A, item pertama terbuka). Desain B: kepala kiri yang menempel (sticky),
 * daftar pertanyaan bergaris dengan tanda + yang berputar jadi ×, jawaban membuka halus.
 */
export default function Faq() {
  return (
    <section id="faq" className="bq b-light" data-tone="light">
      <div className="wrap bq-in">
        <header className="bq-head">
          <p className="lbl"><i className="lbl-o" />FAQ · {String(home.faq.length).padStart(2, "0")}</p>
          <h2 className="b-h2" data-split>{home.faqTitle}</h2>
          <p className="b-sub">{home.faqSub}</p>
          <a className="pill solid" href={home.faqCs.href} target="_blank" rel="noopener noreferrer" data-magnet>{home.faqCs.label} ↗</a>
        </header>
        <div className="bq-list" data-rows>
          {home.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary><small>{String(i + 1).padStart(2, "0")}</small><span>{f.q}</span><i className="bq-x" aria-hidden="true" /></summary>
              <div className="bq-a">
                <p>{f.a}</p>
                {"cta" in f && f.cta && <p className="faq-a-cta"><a href={home.faqCs.href} target="_blank" rel="noopener noreferrer">{home.faqCs.label} ↗</a></p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
