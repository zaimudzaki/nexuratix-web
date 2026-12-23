import Plate from "@/components/Plate";
import { creator } from "@/lib/content";

/**
 * Cara kerja (Rancang → Jual → Tumbuh, konten sama dengan A). Desain B: linimasa bernomor
 * dengan lingkaran & garis penghubung; tahap terakhir disorot lime, tiap tahap punya jendela ilustrasi.
 */
export default function How() {
  return (
    <section id="cara-kerja" className="bhw b-light" data-tone="light">
      <div className="wrap">
        <header className="b-head">
          <p className="lbl"><i className="lbl-o" />{String(creator.how.length).padStart(2, "0")} steps</p>
          <h2 className="b-h2" data-split>{creator.howTitle}</h2>
          <p className="b-sub">{creator.howSub}</p>
        </header>
        <ol className="bhw-line" data-cards>
          {creator.how.map((s, i) => (
            <li key={s.no} className={`bhw-step${s.wide ? " hi" : ""}`}>
              <p className="bhw-dot"><span>{s.no}</span><i /></p>
              <h3>{s.title}</h3>
              <p className="bhw-text">{s.text}</p>
              <div className="bhw-win"><Plate scene={s.scene} /></div>
              {i < creator.how.length - 1 && <span className="bhw-arrow" aria-hidden="true">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
