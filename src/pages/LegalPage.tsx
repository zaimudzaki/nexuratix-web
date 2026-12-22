import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import { home, pages } from "@/lib/content";
import Seo from "@/components/Seo";

export default function Legal() {
  return (
    <Shell current="legal" street={home.street}>
      <Seo title="Legal | Nexuratix" description={pages.legal.lead} />
      <PageHead crumbs={[{ label: "Legal" }]} title={pages.legal.title} sub={pages.legal.lead} />
      <section className="block wrap tight legal-docs">
        {pages.legal.docs.map((d) => (
          <article key={d.h} className="legal-doc rv rv-box">
            <h2>{d.h}</h2>
            <ol>{d.items.map((it) => <li key={it}>{it}</li>)}</ol>
            <a className="btn-frame" href={d.href} target="_blank" rel="noopener noreferrer">Baca teks lengkap di nexuratix.com ↗</a>
          </article>
        ))}
      </section>
    </Shell>
  );
}
