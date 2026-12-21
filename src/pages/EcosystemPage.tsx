import JourneyPath from "@/components/xp/JourneyPath";
import LimeCta from "@/components/xp/LimeCta";
import Shell from "@/components/Shell";
import BigMarquee from "@/components/xp/BigMarquee";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import EcoDiagram from "@/components/EcoDiagram";
import Line from "@/components/Line";
import { creator, ecosystem, sitemap } from "@/lib/content";
import Seo from "@/components/Seo";

export default function EcosystemPage() {
  return (
    <Shell xp="pro" current="ecosystem" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title="Ecosystem Nexuraverse — Nexuratix" description={ecosystem.tagline} />
      <PageHead crumbs={[{ label: sitemap.creator.label, href: "/nexuraverse" }, { label: "Ecosystem" }]} title={ecosystem.title} sub={ecosystem.tagline} />
      <BigMarquee items={ecosystem.audience} tone="dark" />
      <SubNav side="creator" current="ecosystem" />
      <section className="block wrap tight">
        <p className="lede rv">{ecosystem.intro}</p>
        <EcoDiagram detail />
        <div className="audience rv">
          <small>Dibangun untuk</small>
          <ul>{ecosystem.audience.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </section>
      <section className="block wrap tight">
        <header className="block-head rv">
          <h2>Perjalanan event creator</h2>
          <p className="mono-sub">Enam tahap, dari memilih platform sampai evaluasi, dan fitur yang menjawab tiap tahap.</p>
        </header>
        <JourneyPath steps={ecosystem.journey} />
      </section>
      <Line id="ecosystem" title={creator.ecoTitle} stages={creator.stages} signs={creator.signs} />
      <LimeCta title="Siap bikin event berikutnya lebih ringan?" kicker="<b>Satu</b> demo, langsung ke intinya" text="Ceritakan skala dan jenis event kamu. Tim kami tunjukkan modul yang relevan, tanpa paket yang tidak kamu perlukan." primary={{ label: "Book a Demo", href: "/demo" }} secondary={{ label: "Daftar jadi creator", href: "https://creator.nexuratix.com/daftar" }} />
    </Shell>
  );
}
