import Shell from "@/components/Shell";
import Seo from "@/components/Seo";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import FunIcon, { funIconFor } from "@/components/FunIcon";
import LimeCta from "@/components/xp/LimeCta";
import { creator, home, limeCta, sitemap, solutions } from "@/lib/content";
import { guidebook as g } from "@/lib/guide";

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
        <h2 className="sec-title rv">Mulai dari sini</h2>
        <ol className="gb-start">
          {g.start.map((s, i) => (
            <li key={s.h} className="rv rv-box"><small>{String(i + 1).padStart(2, "0")}</small><b>{s.h}</b><p>{s.p}</p></li>
          ))}
        </ol>
      </section>

      <section className="block wrap tight gb">
        <nav className="gb-toc" aria-label="Isi Guidebook">
          <p>Isi</p>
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
                  <p className="gb-for"><b>Cocok untuk</b>{gd.for}</p>
                </header>
                <h3 className="gb-h rv">Cara kerja</h3>
                <ol className="gb-steps rv">
                  {gd.steps.map((st, i) => <li key={st.h}><small>{i + 1}</small><b>{st.h}</b><p>{st.p}</p></li>)}
                </ol>
                <h3 className="gb-h rv">Fitur & manfaat</h3>
                <ul className="gb-feats">
                  {s.features.map((f, k) => (
                    <li key={f.name} className="rv">
                      <FunIcon id={funIconFor(f.name)} i={k} />
                      <div><b>{f.name}{f.kind && <small>{f.kind}</small>}</b><p>{f.text}</p></div>
                      <p className="gb-benefit"><span>Manfaat</span>{gd.benefits[f.name]}</p>
                    </li>
                  ))}
                </ul>
                {gd.faq.map((q) => (
                  <details key={q.q} className="gb-faq rv"><summary>{q.q}</summary><p>{q.a}</p></details>
                ))}
                <p className="gb-links rv">
                  <a href={`/nexuraverse/solutions/${s.slug}`}>Lihat {s.title} & dashboard →</a>
                  <a href="/demo">Book a Demo →</a>
                </p>
              </article>
            );
          })}
          <aside className="gb-help rv">
            <b>Masih ada pertanyaan?</b>
            <p>Panduan teknis lengkap ada di Manual Book Creator. Untuk urusan tiket & pembayaran, chat CS kami.</p>
            <p className="gb-links"><a href={g.manual} target="_blank" rel="noopener noreferrer">Manual Book Creator ↗</a><a href={home.faqCs.href} target="_blank" rel="noopener noreferrer">{home.faqCs.label} ↗</a></p>
          </aside>
        </div>
      </section>
      <LimeCta {...limeCta} />
    </Shell>
  );
}
