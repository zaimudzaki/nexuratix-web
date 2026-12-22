import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Partners from "@/components/Partners";
import Sides from "@/components/Sides";
import Facts from "@/components/Facts";
import Faq from "@/components/Faq";
import EventTypes from "@/components/EventTypes";
import Tools from "@/components/Tools";
import { home } from "@/lib/content";
import Seo from "@/components/Seo";

// Home: pintu masuk untuk pembeli (ke nexuratix.com) dan event creator (Nexuraverse)
export default function Home() {
  return (
    <Shell current="home" street={home.street}>
      <Seo />
      <Hero title={home.heroTitle} variant="home" />
      <Intro text={home.intro} />
      <Facts />
      <EventTypes />
      <Tools />
      <Sides />
      <Faq />
      <Partners />
    </Shell>
  );
}
