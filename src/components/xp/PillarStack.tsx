import { ecosystem, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";

/**
 * Kartu bertumpuk (sticky) untuk tiga pilar + fondasi AI.
 * Tiap kartu menimpa kartu sebelumnya sambil menjelaskan solusi dan status fiturnya.
 */
export default function PillarStack() {
  const cards = [
    ...ecosystem.pillars.map((p) => ({ no: p.no, title: p.title, text: p.text, ids: p.solutions })),
    { no: "AI", title: ecosystem.base.title, text: ecosystem.base.text, ids: [ecosystem.base.solution] },
  ];
  return (
    <section className="stack wrap" aria-labelledby="stack-title">
      <header className="block-head rv">
        <h2 id="stack-title">{t("Tiga pilar, satu fondasi AI", "Three pillars, one AI foundation")}</h2>
        <p className="mono-sub">{t("Scroll untuk membuka tiap lapisan", "Scroll to open each layer")}</p>
      </header>
      <ol className="stack-list">
        {cards.map((c, i) => {
          const sols = c.ids.map((id) => solutions.find((s) => s.slug === id)!).filter(Boolean);
          return (
            <li key={c.no} className={`stack-card sc-${i}`} style={{ ["--i" as string]: i }}>
              <div className="sc-top">
                <span className="sc-no">{c.no}</span>
                <span className="sc-count">{sols.reduce((n, s) => n + s.features.length, 0)} {t("fitur", "features")}</span>
              </div>
              <h3>{c.title}</h3>
              <p className="sc-text">{c.text}</p>
              <div className="sc-sols">
                {sols.map((s) => {
                  const live = s.features.filter((f) => f.status === "live").length;
                  return (
                    <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="sc-sol" data-fx={s.title}>
                      <b>{s.title}</b>
                      <span>{s.usp[0]?.h}</span>
                      <i className="sc-meter" aria-label={t(`${live} dari ${s.features.length} fitur sudah live`, `${live} of ${s.features.length} features live`)}>
                        <em style={{ width: `${Math.round((live / s.features.length) * 100)}%` }} />
                      </i>
                      <small>{live} {t("fitur live", "features live")}</small>
                    </a>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
