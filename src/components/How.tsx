import Plate from "./Plate";
import { creator } from "@/lib/content";

export default function How() {
  return (
    <section id="cara-kerja" className="block wrap">
      <header className="block-head rv">
        <h2>{creator.howTitle}</h2>
        <p className="mono-sub">{creator.howSub}</p>
      </header>
      <div className="bento how">
        {creator.how.map((s) => (
          <article key={s.no} className={`bcard rv rv-box${s.wide ? " wide" : ""}`}>
            <div className="bcard-head">
              <h3><small>{s.no}</small> {s.title}</h3>
              <p>{s.text}</p>
            </div>
            <Plate scene={s.scene} />
          </article>
        ))}
      </div>
    </section>
  );
}
