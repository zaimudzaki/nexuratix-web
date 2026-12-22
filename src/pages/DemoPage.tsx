import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import DemoForm from "@/components/DemoForm";
import EcoDiagram from "@/components/EcoDiagram";
import { creator, pages } from "@/lib/content";
import Seo from "@/components/Seo";

export default function Demo() {
  return (
    <Shell xp="pro" current="demo" cta={{ label: "6 Solutions", href: "/nexuraverse/solutions" }} street={creator.street}>
      <Seo title="Book a Demo | Nexuraverse" description={pages.demo.lead} />
      <PageHead crumbs={[{ label: "Book a Demo" }]} title={pages.demo.title} sub={pages.demo.lead} />
      <section className="block wrap tight demo-wrap">
        <DemoForm />
        <div className="demo-aside rv"><EcoDiagram /></div>
      </section>
    </Shell>
  );
}
