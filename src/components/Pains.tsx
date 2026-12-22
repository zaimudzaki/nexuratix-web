import FunIcon from "./FunIcon";
import { pains } from "@/lib/content";
import { t } from "@/lib/i18n";

/** Masalah nyata event creator, pembeli, dan crew gate, dengan solusi yang menjawabnya. */
export default function Pains() {
  return (
    <section id="masalah" className="block wrap">
      <header className="block-head rv">
        <h2>{t("Masalah yang kami selesaikan", "Problems we solve")}</h2>
        <p className="mono-sub">{t("Titik paling rawan ada di tahap jualan untuk event creator dan checkout untuk pembeli.", "The riskiest points are selling for event creators and checkout for buyers.")}</p>
      </header>
      <ol className="pains">
        {pains.map((p, i) => (
          <li key={p.pain} className="rv rv-box">
            <FunIcon id={(["bell", "people", "clipboard", "deck", "chat", "wifi-off"] as const)[i % 6]} i={i} />
            <small>{String(i + 1).padStart(2, "0")} · {p.who}</small>
            <p className="pain">{p.pain}</p>
            <a href={p.href}><span>Jawabannya</span>{p.fix} →</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
