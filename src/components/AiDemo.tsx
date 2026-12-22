import { useEffect, useRef, useState } from "react";
import { aiDemo as a } from "@/lib/content";
import { t } from "@/lib/i18n";

type Sc = (typeof a.scenarios)[number];

/** Hasil kerja AI per skenario: draft voucher, insight penjualan, chat WhatsApp, microsite, broadcast. */
function Result({ s }: { s: Sc }) {
  if (s.rows) return <dl className="ai-draft">{s.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
  if (s.bars) {
    const max = Math.max(...s.bars);
    return (
      <div className="ai-bars" role="img" aria-label={t("Grafik penjualan tujuh hari", "Seven-day sales chart")}>
        {s.bars.map((b, i) => <span key={i} className={i === s.bars!.length - 1 ? "hi" : undefined} style={{ height: `${(b / max) * 100}%` }}><i>{s.days?.[i]}</i></span>)}
      </div>
    );
  }
  if (s.card) return <p className="ai-card"><b>{s.card[0]}</b><small>{s.card[1]}</small><span>{t("Beli", "Buy")}</span></p>;
  if (s.site) {
    return (
      <div className="ai-site">
        <div className="ai-site-hero"><b>{s.site[0]}</b><small>{s.site[1]}</small></div>
        <p>{s.site.slice(2).map((x) => <span key={x}>{x}</span>)}</p>
      </div>
    );
  }
  if (s.message) return <p className="ai-blast">{s.message}</p>;
  return null;
}

/**
 * AI Partner di Home: pilih kegunaan di kiri, konsol di kanan memutar percakapan contoh
 * (perintah creator → AI mengetik → draft → approve). Berganti sendiri saat terlihat, berhenti saat dipilih.
 */
export default function AiDemo() {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0); // 0 perintah, 1 mengetik, 2 hasil, 3 disetujui
  const [auto, setAuto] = useState(true);
  const box = useRef<HTMLElement>(null);
  const seen = useRef(false);
  const s = a.scenarios[i];

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { seen.current = e.isIntersecting; }, { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  // jalan hanya saat section terlihat: waktu dihitung per langkah, lalu maju ke langkah berikutnya
  useEffect(() => {
    const wait = [700, 1300, 3600, 2400][step];
    let spent = 0;
    const id = setInterval(() => {
      if (!seen.current) return;
      spent += 100;
      if (spent < wait) return;
      clearInterval(id);
      if (step < 2) setStep(step + 1);
      else if (auto && step === 2) setStep(3);
      else if (auto && step === 3) { setI((i + 1) % a.scenarios.length); setStep(0); }
    }, 100);
    return () => clearInterval(id);
  }, [step, i, auto]);

  const pick = (k: number) => { setAuto(false); setI(k); setStep(0); };

  return (
    <section ref={box} id="ai-partner" className="ai-sec wrap" aria-labelledby="ai-title">
      <header className="ai-head rv">
        <p className="ai-kicker"><span className="ai-dot" />{a.kicker}</p>
        <h2 id="ai-title">{a.title[0]} <em>{a.title[1]}</em></h2>
        <p className="ai-sub">{a.sub}</p>
      </header>
      <div className="ai-grid">
        <div className="ai-tabs rv" role="tablist" aria-label={t("Contoh kegunaan AI Partner", "AI Partner use cases")}>
          {a.scenarios.map((x, k) => (
            <button key={x.id} type="button" role="tab" aria-selected={k === i} className={`ai-tab${k === i ? " on" : ""}`} onClick={() => pick(k)}>
              <small>{x.tool}</small>
              <b>{x.tab}</b>
              {k === i && auto && <i className="ai-tab-bar" key={i} />}
            </button>
          ))}
          <a className="btn-frame ai-cta" href={a.cta.href}>{a.cta.label} →</a>
        </div>
        <div className="ai-console rv" role="tabpanel" aria-live="polite">
          <p className="ai-bar"><i /><i /><i /><span>{a.console}</span><em>{s.tool}</em></p>
          <div className="ai-chat" key={s.id}>
            <p className={`ai-msg me${s.id === "wa" ? " wa" : ""}`}>{s.prompt}</p>
            {step === 1 && <p className="ai-msg ai typing"><span>{a.typing}</span><i /><i /><i /></p>}
            {step >= 2 && (
              <div className="ai-msg ai">
                <p>{s.reply}</p>
                <Result s={s} />
                <p className="ai-acts">
                  {step === 3
                    ? <span className="ai-ok">✓ {a.approved}</span>
                    : <><button type="button" className="ai-btn solid" onClick={() => setStep(3)}>{s.action}</button><button type="button" className="ai-btn" onClick={() => setStep(0)}>{t("Ubah", "Edit")}</button></>}
                </p>
              </div>
            )}
          </div>
          <ul className="ai-rules">{a.principles.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
