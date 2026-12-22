import Shell from "@/components/Shell";
import Hero from "@/components/Hero";
import HomeIntro from "@/components/HomeIntro";
import Partners, { Creators } from "@/components/Partners";
import Sides from "@/components/Sides";
import Facts from "@/components/Facts";
import Faq from "@/components/Faq";
import AiDemo from "@/components/AiDemo";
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
      <HomeIntro />
      <Facts />
      <AiDemo />
      <EventTypes />
      <Tools />
      <Sides />
      <Faq />
      <Creators />
      <Partners />
    </Shell>
  );
}
