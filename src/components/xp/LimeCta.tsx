/**
 * Penutup berwarna lime dengan tepi atas-bawah melengkung yang merata saat masuk layar,
 * dan potongan tiket yang berjatuhan pelan di latar.
 */
export default function LimeCta({ title, kicker, text, primary, secondary }: { title: string; kicker: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } }) {
  return (
    <section className="limecta" data-curve>
      <div className="limecta-fall" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => <i key={i} className={`lf lf${i % 4}`} style={{ left: `${(i * 8.3 + 3) % 100}%`, animationDelay: `${(i * 0.9) % 7}s`, animationDuration: `${7 + (i % 5)}s` }} />)}
      </div>
      <div className="limecta-in wrap">
        <div>
          <h2>{title}</h2>
          <p className="kicker" dangerouslySetInnerHTML={{ __html: kicker }} />
        </div>
        <div>
          <p>{text}</p>
          <p className="limecta-btns">
            <a className="lc-btn" href={primary.href}>{primary.label}</a>
            {secondary && <a className="lc-btn ghost" href={secondary.href} target={secondary.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{secondary.label}</a>}
          </p>
        </div>
      </div>
    </section>
  );
}
