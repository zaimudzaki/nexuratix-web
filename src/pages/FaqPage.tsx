import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import Faq from "@/components/Faq";
import { home } from "@/lib/content";
import Seo from "@/components/Seo";

export default function FaqPage() {
  return (
    <Shell current="faq" street={home.street}>
      <Seo title="FAQ — Nexuratix" description={home.faqSub} />
      <PageHead crumbs={[{ label: "FAQ" }]} title="FAQ" sub={home.faqSub} />
      <Faq />
    </Shell>
  );
}
