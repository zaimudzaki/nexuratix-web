import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import Seo from "@/components/Seo";
import { home, links } from "@/lib/content";
import { t } from "@/lib/i18n";

/** 404: alamat tidak cocok dengan halaman mana pun. */
export default function NotFoundPage() {
  return (
    <Shell current="404" street={home.street}>
      <Seo title={t("Halaman tidak ditemukan | Nexuratix", "Page not found | Nexuratix")} />
      <PageHead crumbs={[{ label: "404" }]} title={t("Halaman tidak ditemukan", "Page not found")} sub={t("Alamat ini nggak ada atau sudah dipindah. Balik ke Home atau cari event lain.", "This address does not exist or has moved. Go back Home or find another event.")} />
      <p className="center-cta"><a className="btn-frame solid" href="/">{t("Kembali ke Home", "Back to Home")}</a> <a className="btn-frame" href={links.explore} target="_blank" rel="noopener noreferrer">Explore Events ↗</a></p>
    </Shell>
  );
}
