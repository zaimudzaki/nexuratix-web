import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import { home, links } from "@/lib/content";

/** 404: alamat tidak cocok dengan halaman mana pun. */
export default function NotFoundPage() {
  return (
    <Shell current="404" street={home.street}>
      <Seo title="Halaman tidak ditemukan | Nexuratix" />
      <PageHead crumbs={[{ label: "404" }]} title="Halaman tidak ditemukan" sub="Alamat ini nggak ada atau sudah dipindah. Balik ke Home atau cari event lain." />
      <p className="center-cta"><a className="btn-frame solid" href="/">Kembali ke Home</a> <a className="btn-frame" href={links.explore} target="_blank" rel="noopener noreferrer">Explore Events ↗</a></p>
    </Shell>
  );
}
