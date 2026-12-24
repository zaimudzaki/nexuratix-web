const TIX = "M6 4h40a6 6 0 0 0 0 12v0a6 6 0 0 0 0 12H6a6 6 0 0 0 0-12a6 6 0 0 0 0-12Z";
const STAR = "M24 2l5.6 14.4L44 18l-11 9.6L36.4 44 24 35.6 11.6 44 15 27.6 4 18l14.4-1.6Z";
const Ar = () => <i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i>;

/**
 * Penutup lime (judul, kicker, teks, dua tombol), konten sama dengan A.
 * Desain B: panel lime membulat yang melebar saat masuk layar, judul hitam raksasa,
 * kicker serif miring, hujan tiket/bintang/titik bergaya B (sama dengan transisi halaman) yang jatuh sambil berputar, tombol pil hitam bermagnet.
 */
export default function LimeCta({ title, kicker, text, primary, secondary }: { title: string; kicker: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="blc" data-tone="dark">
      <div className="blc-panel" data-round data-tone="lime">
        <div className="blc-fall" aria-hidden="true">
          {Array.from({ length: 36 }, (_, i) => {
            const k = i % 5 === 2 ? "star" : i % 5 === 4 ? "dot" : "tix", c = ["#000", "#2588ff", "#fff", "#000", "#fff"][i % 5];
            const st = { left: `${(i * 17.3 + 3) % 98}%`, color: c, width: `${k === "tix" ? 40 + (i % 4) * 12 : k === "star" ? 30 + (i % 3) * 10 : 16}px`, animationDelay: `${-((i * 1.7) % 12)}s`, animationDuration: `${8 + (i % 5) * 1.6}s`, "--sp": `${i % 2 ? 1 : -1}` } as React.CSSProperties;
            return <i key={i} className={`lb lb-${k}`} style={st}>{k === "dot" ? null : <svg viewBox={k === "tix" ? "-2 0 56 32" : "0 0 48 48"}><path d={k === "tix" ? TIX : STAR} fill="currentColor" stroke="#000" strokeWidth={c === "#000" ? 0 : 3} strokeLinejoin="round" /></svg>}</i>;
          })}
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
