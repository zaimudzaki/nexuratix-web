import RingStats from "@/components/xp/RingStats";
import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import SubNav from "@/components/SubNav";
import Intro from "@/components/Intro";
import Explore from "@/components/Explore";
import Features from "@/components/Features";
import Line from "@/components/Line";
import CatMarquee from "@/components/xp/CatMarquee";
import Lineup from "@/components/xp/Lineup";
import { buyer, buyerRings } from "@/lib/content";
import Seo from "@/components/Seo";

// Nexuratix · sisi buyer · Explore Events
export default function ExplorePage() {
  return (
    <Shell xp="fun" current="explore" street={buyer.street}>
      <Seo title="Explore Events — Nexuratix" description="Temukan konser, lari, stand-up, sampai pameran. Checkout dengan QRIS, virtual account, atau e-wallet." />
      <Hero title={buyer.heroTitle} variant="buyer" />
      <SubNav side="buyer" current="explore" />
      <Intro text={buyer.intro} />
      <CatMarquee />
      <Explore />
      <Lineup />
      <RingStats {...buyerRings} />
      <Features />
      <Line id="cara-beli" title={buyer.journeyTitle} stages={buyer.stages} signs={buyer.signs} />
    </Shell>
  );
}
