import FunIcon from "./FunIcon";
import { pains } from "@/lib/content";

/** Masalah nyata event creator, pembeli, dan crew gate, dengan solusi yang menjawabnya. */
export default function Pains() {
  return (
    <section id="masalah" className="block wrap">
      <header className="block-head rv">
        <h2>Masalah yang kami selesaikan</h2>
        <p className="mono-sub">Titik paling rawan ada di tahap jualan untuk event creator dan checkout untuk pembeli.</p>
      </header>
      <ol className="pains">
        {pains.map((p, i) => (
          <li key={p.pain} className="rv rv-box">
            <FunIcon id={(["bell", "people", "clipboard", "deck", "chat", "wifi-off"] as const)[i % 6]} i={i} />
            <small>/{String(i + 1).padStart(2, "0")} · {p.who}</small>
            <p className="pain">{p.pain}</p>
            <a href={p.href}><span>Jawabannya</span>{p.fix} →</a>
          </li>
        ))}
      </ol>
    </section>
  );
}
