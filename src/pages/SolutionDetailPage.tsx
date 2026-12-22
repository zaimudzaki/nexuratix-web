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
import DashMock from "@/components/DashMock";
import Tools from "@/components/Tools";
import { creator, ecosystem, sitemap, solutions, statusLabel } from "@/lib/content";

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
          {s.slug === "ai" ? <span>Fondasi semua pilar</span> : pillars.map((p) => <span key={p.id}>Pilar · {p.title}</span>)}
          <span>{s.features.length} fitur · semua live</span>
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
        <h2 className="sec-title rv">Fitur & layanan</h2>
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
        <DashMock slug={s.slug} />
        <p className="guide-link rv">Mau tahu cara kerja tiap fitur? <a href={`/nexuraverse/guidebook#${s.slug}`}>Baca Guidebook {s.title} →</a></p>
        <nav className="pager rv" aria-label="Solusi lain">
          <a href={`/nexuraverse/solutions/${prev.slug}`}><small>← Sebelumnya</small>{prev.no}. {prev.title}</a>
          <a href={`/nexuraverse/solutions/${next.slug}`}><small>Berikutnya →</small>{next.no}. {next.title}</a>
        </nav>
      </section>
      <LimeCta {...limeCta} />
    </Shell>
  );
}
