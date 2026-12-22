import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import Facts from "@/components/Facts";
import Partners, { Creators } from "@/components/Partners";
import { home, pages } from "@/lib/content";
import Seo from "@/components/Seo";

export default function About() {
  return (
    <Shell current="about" street={home.street}>
      <Seo title="About | Nexuratix" description={pages.about.lead} />
      <PageHead crumbs={[{ label: "About" }]} title={pages.about.title} sub={pages.about.lead} />
      <section className="block wrap tight prose">
        {pages.about.body.map((p) => <p key={p} className="rv">{p}</p>)}
      </section>
      <Facts />
      <Creators />
      <Partners />
    </Shell>
  );
}
