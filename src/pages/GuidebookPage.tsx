import Shell from "@/components/Shell";
import Seo from "@/components/Seo";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import FunIcon, { funIconFor } from "@/components/FunIcon";
import LimeCta from "@/components/xp/LimeCta";
import { creator, home, limeCta, sitemap, solutions } from "@/lib/content";
import { guidebook as g } from "@/lib/guide";
import { t } from "@/lib/i18n";

/**
 * Guidebook: cara kerja tiap solusi dan fitur, langkah demi langkah, plus manfaatnya.
 * Tujuannya menjawab pertanyaan creator sebelum mereka menghubungi CS.
 */
export default function GuidebookPage() {
  return (
    <Shell xp="pro" current="guidebook" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title="Guidebook | Nexuraverse" description={g.lead} />
      <PageHead crumbs={[{ label: sitemap.creator.label, href: "/nexuraverse" }, { label: g.title }]} title={g.title} sub={g.lead} />
      <SubNav side="creator" current="guidebook" />

      <section className="block wrap tight">
        <h2 className="sec-title rv">{t("Mulai dari sini", "Start here")}</h2>
        <ol className="gb-start">
          {g.start.map((s, i) => (
            <li key={s.h} className="rv rv-box"><small>{String(i + 1).padStart(2, "0")}</small><b>{s.h}</b><p>{s.p}</p></li>
          ))}
        </ol>
      </section>

      <section className="block wrap tight gb">
        <nav className="gb-toc" aria-label={t("Isi Guidebook", "Guidebook contents")}>
          <p>{t("Isi", "Contents")}</p>
          {solutions.map((s) => <a key={s.slug} href={`#${s.slug}`}><small>{s.no}</small>{s.title}</a>)}
          <a href={g.manual} target="_blank" rel="noopener noreferrer" className="gb-manual">Manual Book Creator ↗</a>
        </nav>
        <div className="gb-body">
          {g.guides.map((gd) => {
            const s = solutions.find((x) => x.slug === gd.slug)!;
            return (
              <article key={gd.slug} id={gd.slug} className="gb-sol">
                <header className="rv">
                  <small>{s.no} · {s.pillar}</small>
                  <h2>{s.title}</h2>
                  <p>{s.lead}</p>
                  <p className="gb-for"><b>{t("Cocok untuk", "Best for")}</b>{gd.for}</p>
                </header>
                <h3 className="gb-h rv">{t("Cara kerja", "How it works")}</h3>
                <ol className="gb-steps rv">
                  {gd.steps.map((st, i) => <li key={st.h}><small>{i + 1}</small><b>{st.h}</b><p>{st.p}</p></li>)}
                </ol>
                <h3 className="gb-h rv">{t("Fitur & manfaat", "Features & benefits")}</h3>
                <ul className="gb-feats">
                  {s.features.map((f, k) => (
                    <li key={f.name} className="rv">
                      <FunIcon id={funIconFor(f.name)} i={k} />
                      <div><b>{f.name}{f.kind && <small>{f.kind}</small>}</b><p>{f.text}</p></div>
                      <p className="gb-benefit"><span>{t("Manfaat", "Benefit")}</span>{gd.benefits[f.name]}</p>
                    </li>
                  ))}
                </ul>
                {gd.faq.map((q) => (
                  <details key={q.q} className="gb-faq rv"><summary>{q.q}</summary><p>{q.a}</p></details>
                ))}
                <p className="gb-links rv">
                  <a href={`/nexuraverse/solutions/${s.slug}`}>{t("Lihat", "See")} {s.title}{s.slug === "ticketing" ? " & dashboard" : ""} →</a>
                  <a href="/demo">Book a Demo →</a>
                </p>
              </article>
            );
          })}
          <aside className="gb-help rv">
            <b>{t("Masih ada pertanyaan?", "Still have questions?")}</b>
            <p>{t("Panduan teknis lengkap ada di Manual Book Creator. Untuk urusan tiket & pembayaran, chat CS kami.", "The full technical guide is in the Creator Manual Book. For tickets & payments, chat with our CS.")}</p>
            <p className="gb-links"><a href={g.manual} target="_blank" rel="noopener noreferrer">Manual Book Creator ↗</a><a href={home.faqCs.href} target="_blank" rel="noopener noreferrer">{home.faqCs.label} ↗</a></p>
          </aside>
        </div>
      </section>
      <LimeCta {...limeCta} />
    </Shell>
  );
}
