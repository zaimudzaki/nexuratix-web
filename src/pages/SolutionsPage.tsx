import LimeCta from "@/components/xp/LimeCta";
import { limeCta } from "@/lib/content";
import Shell from "@/components/Shell";
import BigMarquee from "@/components/xp/BigMarquee";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import SolutionCards from "@/components/SolutionCards";
import { creator, sitemap, solutions } from "@/lib/content";
import Seo from "@/components/Seo";

export default function SolutionsPage() {
  return (
    <Shell xp="pro" current="solutions" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title="6 Solutions | Nexuraverse" description={creator.solutionsSub} />
      <PageHead crumbs={[{ label: sitemap.creator.label, href: "/nexuraverse" }, { label: "6 Solutions" }]} title="6 Solutions" sub={creator.solutionsSub} />
      <BigMarquee items={solutions.map((s) => s.title)} tone="dark" />
      <SubNav side="creator" current="solutions" />
      <section className="block wrap tight">
        <SolutionCards />
      </section>
      <LimeCta {...limeCta} />
    </Shell>
  );
}
