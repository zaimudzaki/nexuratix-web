import Plate from "./Plate";
import { creator, solutions } from "@/lib/content";

export default function Solutions() {
  return (
    <section id="solusi" className="block wrap">
      <header className="block-head rv">
        <h2>{creator.solutionsTitle}</h2>
        <p className="mono-sub">{creator.solutionsSub}</p>
      </header>
      <div className="bento three">
        {creator.solutions.map((s) => (
          <a key={s.no} href={`/nexuraverse/solutions/${solutions[Number(s.no.slice(1)) - 1].slug}`} className="bcard bcard-link rv rv-box">
            <div className="bcard-head">
              <h3><small>{s.no}</small> {s.title}</h3>
              <p>{s.text}</p>
            </div>
            <Plate scene={s.scene} />
          </a>
        ))}
      </div>
    </section>
  );
}
