import RingStats from "@/components/xp/RingStats";
import LimeCta from "@/components/xp/LimeCta";
import { limeCta } from "@/lib/content";
import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import SubNav from "@/components/SubNav";
import Intro from "@/components/Intro";
import EcoDiagram from "@/components/EcoDiagram";
import Solutions from "@/components/Solutions";
import Line from "@/components/Line";
import How from "@/components/How";
import Pains from "@/components/Pains";
import BecomeCreator from "@/components/BecomeCreator";
import BigMarquee from "@/components/xp/BigMarquee";
import PillarStack from "@/components/xp/PillarStack";
import { creator, creatorRings, ecosystem } from "@/lib/content";
import Seo from "@/components/Seo";
import { t } from "@/lib/i18n";

// Solution · Nexuraverse · sisi event creator
export default function CreatorHome() {
  return (
    <Shell xp="pro" current="creator" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title="Nexuraverse | Event Experience & Tech Solutions" description="The tech partner for creator experience and growth: ticketing, gamification, marketing, pentahelix, co-create, and AI Partner." />
      <Hero title={creator.heroTitle} variant="creator" />
      <SubNav side="creator" />
      <Intro text={creator.intro} />
      <BigMarquee items={["Event Management", "Marketing & Selling", "Customer Experience", "AI Partner"]} />
      <RingStats {...creatorRings} />
      <Pains />
      <section id="ecosystem-map" className="block wrap">
        <header className="block-head rv">
          <h2>{ecosystem.title}</h2>
          <p className="mono-sub">{ecosystem.tagline}</p>
        </header>
        <EcoDiagram />
        <p className="center-cta rv"><a className="btn-frame" href="/nexuraverse/ecosystem">{t("Pelajari ecosystem", "Explore the ecosystem")} →</a></p>
      </section>
      <PillarStack />
      <Solutions />
      <p className="center-cta rv"><a className="btn-frame solid" href="/nexuraverse/solutions">{t("Lihat semua fitur 6 Solutions", "See all features of the 6 Solutions")}</a></p>
      <Line id="ecosystem" title={creator.ecoTitle} stages={creator.stages} signs={creator.signs} />
      <How />
      <BecomeCreator />
      <LimeCta {...limeCta} />
    </Shell>
  );
}
