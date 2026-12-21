import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Partners from "@/components/Partners";
import Sides from "@/components/Sides";
import Facts from "@/components/Facts";
import Teaser from "@/components/Teaser";
import Faq from "@/components/Faq";
import { home } from "@/lib/content";
import Seo from "@/components/Seo";

// Home (nexuratix.com): pintu masuk ke dua sisi sitemap
export default function Home() {
  return (
    <Shell current="home" street={home.street}>
      <Seo />
      <Hero title={home.heroTitle} variant="home" />
      <Intro text={home.intro} />
      <Partners />
      <Sides />
      <Facts />
      <Teaser />
      <Faq />
    </Shell>
  );
}
