import Icon from "@/components/Icon";
import { ecosystem, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

const title = (slug: string) => solutions.find((s) => s.slug === slug)?.title ?? slug;

/**
 * Diagram ekosistem desain B (isi sama: nama ekosistem + tagline, 3 pilar, fondasi AI Partner).
 * Bukan kotak bergaris gaya A: tiga kolom tipografi raksasa seperti papan tulis gsap,
 * kolom terangkat & berganti lime saat di-hover, fondasi AI sebagai pita lime di bawah semuanya.
 */
export default function EcoDiagram({ detail = false }: { detail?: boolean }) {
  return (
    <div className={`beco${detail ? " detail" : ""}`}>
      <p className="beco-top"><b>{ecosystem.title}</b><span className="cb" aria-hidden="true">{"{"}</span><span>{ecosystem.tagline}</span><span className="cb" aria-hidden="true">{"}"}</span></p>
      <div className="beco-cols" data-cards>
        {ecosystem.pillars.map((p) => (
          <article key={p.id} className="beco-col">
            <p className="beco-no"><span>{p.no}</span><Icon id={p.icon} /></p>
            <h3>{p.title}</h3>
            {detail && <p className="beco-text">{p.text}</p>}
            {detail && (
              <ul>
                {p.solutions.map((s) => <li key={s}><a href={`/nexuraverse/solutions/${s}`} data-fx={title(s)}><span>{title(s)}</span><i aria-hidden="true">↗</i></a></li>)}
              </ul>
            )}
          </article>
        ))}
      </div>
      <a className="beco-base" href={`/nexuraverse/solutions/${ecosystem.base.solution}`} data-fx={ecosystem.base.title}>
        <small>{t("Fondasi", "Foundation")}</small>
        <b><Icon id="spark" />{ecosystem.base.title}</b>
        {detail && <em>{ecosystem.base.text}</em>}
        <i className="pill-ar" aria-hidden="true">↗</i>
      </a>
    </div>
  );
}
