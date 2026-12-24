import Icon from "@/components/Icon";
import { ecosystem, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

const title = (slug: string) => solutions.find((s) => s.slug === slug)?.title ?? slug;

/**
 * Diagram ekosistem desain B (isi sama: nama ekosistem + tagline, 3 pilar, fondasi AI Partner).
 * Format pohon seperti A (kotak ekosistem di atas, garis cabang ke 3 pilar, fondasi AI di bawah),
 * gaya B: kartu putih bergaris hitam tebal dengan bayangan datar, ikon lingkaran berwarna,
 * garis cabang tergambar saat terlihat, kartu terangkat & berganti lime saat di-hover.
 */
export default function EcoDiagram({ detail = false }: { detail?: boolean }) {
  return (
    <div className={`beco${detail ? " detail" : ""}`}>
      <div className="beco-top rv"><b>{ecosystem.title}</b><span>{ecosystem.tagline}</span></div>
      <div className="beco-wire rv" aria-hidden="true"><i /><i /><i /></div>
      <div className="beco-cols" data-cards>
        {ecosystem.pillars.map((p, i) => (
          <article key={p.id} className="beco-col">
            <p className="beco-no"><span>{p.no}</span></p>
            <span className={`bico k${i % 4}`} aria-hidden="true"><Icon id={p.icon} /></span>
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
