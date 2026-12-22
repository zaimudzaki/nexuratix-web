import { useParams } from "react-router";
import Seo from "@/components/Seo";
import NotFoundPage from "./NotFoundPage";
import LimeCta from "@/components/xp/LimeCta";
import { limeCta } from "@/lib/content";
import FunIcon, { funIconFor } from "@/components/FunIcon";
import Shell from "@/components/Shell";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import Plate from "@/components/Plate";
import DemoDash from "@/components/DemoDash";
import Tools from "@/components/Tools";
import { creator, ecosystem, sitemap, solutions, statusLabel } from "@/lib/content";
import { t } from "@/lib/i18n";

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const i = solutions.findIndex((x) => x.slug === slug);
  if (i < 0) return <NotFoundPage />;
  const s = solutions[i];
  const prev = solutions[(i + 5) % 6], next = solutions[(i + 1) % 6];
  const pillars = ecosystem.pillars.filter((p) => p.solutions.includes(s.slug));
  return (
    <Shell xp="pro" current="solutions" cta={{ label: "Book a Demo", href: "/demo" }} street={creator.street}>
      <Seo title={`${s.title} | Nexuraverse`} description={s.lead} />
      <PageHead
        crumbs={[{ label: sitemap.creator.label, href: "/nexuraverse" }, { label: "6 Solutions", href: "/nexuraverse/solutions" }, { label: s.title }]}
        title={`${s.no}. ${s.title}`}
        sub={s.lead}
      >
        <p className="phead-tags">
          {s.slug === "ai" ? <span>{t("Fondasi semua pilar", "Foundation of every pillar")}</span> : pillars.map((p) => <span key={p.id}>{t("Pilar", "Pillar")} · {p.title}</span>)}
          <span>{s.features.length} {t("fitur · semua live", "features · all live")}</span>
        </p>
      </PageHead>
      <SubNav side="creator" current="solutions" />
      <section className="block wrap tight">
        <Plate scene={s.scene} className="plate hero-plate rv" />
        <ul className="usp-row">
          {s.usp.map((u) => (
            <li key={u.h} className="usp rv rv-box">
              <b>{u.h}</b>
              <p>{u.p}</p>
            </li>
          ))}
        </ul>
        <h2 className="sec-title rv">{t("Fitur & layanan", "Features & services")}</h2>
        <ol className="feat-grid">
          {s.features.map((f, k) => (
            <li key={f.name} className="feat rv rv-box">
              <FunIcon id={funIconFor(f.name)} i={k} />
              <p className="feat-meta"><small>{String(k + 1).padStart(2, "0")}{f.kind ? ` · ${f.kind}` : ""}</small><span className="badge live">{statusLabel(f.status)}</span></p>
              <h3>{f.name}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
      </section>
      {s.slug === "ticketing" && <Tools compact />}
      <section className="block wrap tight">
        {s.slug === "ticketing" && <DemoDash />}
        <p className="guide-link rv">{t("Mau tahu cara kerja tiap fitur?", "Want to know how each feature works?")} <a href={`/nexuraverse/guidebook#${s.slug}`}>{t("Baca Guidebook", "Read the Guidebook for")} {s.title} →</a></p>
        <nav className="pager rv" aria-label={t("Solusi lain", "Other solutions")}>
          <a href={`/nexuraverse/solutions/${prev.slug}`}><small>← {t("Sebelumnya", "Previous")}</small>{prev.no}. {prev.title}</a>
          <a href={`/nexuraverse/solutions/${next.slug}`}><small>{t("Berikutnya", "Next")} →</small>{next.no}. {next.title}</a>
        </nav>
      </section>
      <LimeCta {...limeCta} />
    </Shell>
  );
}
