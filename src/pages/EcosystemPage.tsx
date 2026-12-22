import JourneyPath from "@/components/xp/JourneyPath";
import LimeCta from "@/components/xp/LimeCta";
import { limeCta } from "@/lib/content";
import Shell from "@/components/Shell";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import EcoDiagram from "@/components/EcoDiagram";
import Line from "@/components/Line";
import { creator, ecosystem, sitemap } from "@/lib/content";
import Seo from "@/components/Seo";
import { t } from "@/lib/i18n";

export default function EcosystemPage() {
  return (
    <Shell xp="pro" current="ecosystem" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title="Ecosystem Nexuraverse | Nexuratix" description={ecosystem.tagline} />
      <PageHead crumbs={[{ label: sitemap.creator.label, href: "/nexuraverse" }, { label: "Ecosystem" }]} title={ecosystem.title} sub={ecosystem.tagline} />
      <SubNav side="creator" current="ecosystem" />
      <section className="block wrap tight">
        <p className="lede rv">{ecosystem.intro}</p>
        <EcoDiagram detail />
      </section>
      <section className="block wrap tight">
        <header className="block-head rv">
          <h2>{t("Perjalanan event creator", "The event creator journey")}</h2>
          <p className="mono-sub">{t("Enam tahap, dari memilih platform sampai evaluasi, dan fitur yang menjawab tiap tahap.", "Six stages, from choosing a platform to the post-event review, and the features that answer each one.")}</p>
        </header>
        <JourneyPath steps={ecosystem.journey} />
      </section>
      <Line id="ecosystem" title={creator.ecoTitle} stages={creator.stages} signs={creator.signs} />
      <LimeCta {...limeCta} />
    </Shell>
  );
}
