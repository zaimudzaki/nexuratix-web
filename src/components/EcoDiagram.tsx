import Icon from "./Icon";
import { ecosystem, solutions } from "@/lib/content";

const title = (slug: string) => solutions.find((s) => s.slug === slug)?.title ?? slug;

/** Diagram ekosistem persis seperti sitemap: tiga pilar di atas fondasi AI Partner. */
export default function EcoDiagram({ detail = false }: { detail?: boolean }) {
  return (
    <div className={`eco${detail ? " detail" : ""}`}>
      <div className="eco-top rv">
        <b>{ecosystem.title}</b>
        <span>{ecosystem.tagline}</span>
      </div>
      <div className="eco-pillars">
        {ecosystem.pillars.map((p) => (
          <article key={p.id} className="eco-pillar rv rv-box">
            <small>{p.no}</small>
            <Icon id={p.icon} />
            <h3>{p.title}</h3>
            {detail && <p>{p.text}</p>}
            {detail && (
              <ul>
                {p.solutions.map((s) => <li key={s}><a href={`/nexuraverse/solutions/${s}`}>{title(s)} →</a></li>)}
              </ul>
            )}
          </article>
        ))}
      </div>
      <a className="eco-base rv" href={`/nexuraverse/solutions/${ecosystem.base.solution}`}>
        <span><Icon id="spark" />{ecosystem.base.title}</span>
        {detail && <em>{ecosystem.base.text}</em>}
      </a>
    </div>
  );
}
