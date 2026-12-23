const Ar = () => <i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i>;

/**
 * Penutup lime (judul, kicker, teks, dua tombol), konten sama dengan A.
 * Desain B: panel lime membulat yang melebar saat masuk layar, judul hitam raksasa,
 * kicker serif miring, potongan tiket melayang pelan, tombol pil hitam bermagnet.
 */
export default function LimeCta({ title, kicker, text, primary, secondary }: { title: string; kicker: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="blc" data-tone="dark">
      <div className="blc-panel" data-round data-tone="lime">
        <div className="blc-fall" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => <i key={i} className={`lf lf${i % 3}`} style={{ left: `${(i * 11.3 + 4) % 100}%`, animationDelay: `${(i * 1.1) % 8}s`, animationDuration: `${9 + (i % 4) * 2}s` }} />)}
        </div>
        <div className="blc-in wrap">
          <p className="lbl"><i className="lbl-o" />Nexuraverse</p>
          <h2 className="blc-title" data-split>{title}</h2>
          <div className="blc-row">
            <p className="blc-kick" dangerouslySetInnerHTML={{ __html: kicker }} />
            <div>
              <p className="blc-text">{text}</p>
              <p className="b-ctas">
                <a className="pill ink big" href={primary.href} data-magnet><span>{primary.label}</span><Ar /></a>
                {secondary && <a className="pill ink-o big" href={secondary.href} target={secondary.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{secondary.label}{secondary.href.startsWith("http") ? " ↗" : ""}</a>}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
