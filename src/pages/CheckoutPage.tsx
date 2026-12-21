import Shell from "@/components/Shell";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import Checkout from "@/components/Checkout";
import { buyer, sitemap } from "@/lib/content";
import Seo from "@/components/Seo";

// Nexuratix · sisi buyer · Checkout
export default function CheckoutPage() {
  return (
    <Shell xp="fun" current="checkout" street={buyer.street}>
      <Seo title="Checkout — Nexuratix" description="Bayar tiket dengan QRIS, virtual account, atau e-wallet." />
      <PageHead crumbs={[{ label: sitemap.buyer.label, href: "/events" }, { label: "Checkout" }]} title="Checkout" sub="Bayar dengan cara favoritmu. Ratusan opsi dari QRIS, virtual account seluruh bank, hingga e-wallet populer, semua dalam satu checkout." />
      <SubNav side="buyer" current="checkout" />
      <section className="block wrap tight">
        <Checkout />
      </section>
    </Shell>
  );
}
