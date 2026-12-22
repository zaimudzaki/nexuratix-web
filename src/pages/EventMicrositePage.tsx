import { useParams } from "react-router";
import Seo from "@/components/Seo";
import NotFoundPage from "./NotFoundPage";
import Shell from "@/components/Shell";
import SubNav from "@/components/SubNav";
import Plate from "@/components/Plate";
import { buyer, events, links, sitemap } from "@/lib/content";
import { rupiah, tierPrice } from "@/lib/format";

// Solution · Event Microsite: contoh halaman event gratis yang didapat setiap event di Nexuratix
export default function EventMicrositePage() {
  const { slug = "soundwave-fest" } = useParams();
  const e = events.find((x) => x.slug === slug);
  if (!e) return <NotFoundPage />;
  return (
    <Shell xp="pro" current="microsite" street={{ title: "Bangun panggung terbaikmu bersama kami!", cta: "Book a Demo", href: "/demo" }}>
      <Seo title="Event Microsite | Nexuraverse" description="Contoh microsite gratis untuk setiap event di Nexuratix: tiket, line-up, venue, dan info penting dalam satu halaman." />
      <section className="ms-hero">
        <Plate motif={e.motif} seed={e.seed} className="ms-hero-media" />
        <div className="ms-hero-copy wrap">
          <ol className="crumbs" aria-label="Breadcrumb">
            <li><a href="/">Home</a></li>
            <li><a href={sitemap.creator.href}>{sitemap.creator.label}</a></li>
            <li><span aria-current="page">Event Microsite</span></li>
          </ol>
          <span className="tile-cat static">{e.cat}</span>
          <h1>{e.title}</h1>
          <p className="ms-hero-meta">{e.date} · {e.venue}, {e.city}</p>
        </div>
      </section>
      <SubNav current="microsite" />
      <div className="wrap"><p className="ms-demo rv"><b>Contoh Event Microsite.</b> Setiap event di Nexuratix dapat halaman seperti ini gratis: tiket, line-up, denah venue, dan info penting dalam satu link. Tombol beli mengarah ke checkout di nexuratix.com.</p></div>
      <div className="ms-layout wrap">
        <div className="ms-main">
          <nav className="ms-tabbar" aria-label="Bagian halaman event">
            <a href="#tiket">Tiket</a><a href="#lineup">Line-up</a><a href="#venue">Venue</a><a href="#info">Info</a>
          </nav>
          <section id="tiket" className="ms-sec rv">
            <h2>Pilih tiket</h2>
            <ul className="tiers">
              {buyer.tiers.map((t, i) => (
                <li key={t.id} className={i === 0 ? "hot" : undefined}>
                  <div>
                    <b>{t.name}</b>
                    <span>{t.note}</span>
                  </div>
                  <strong>{rupiah(tierPrice(e.base, t.mult))}</strong>
                  <a className={`btn-frame${i === 0 ? " solid" : ""}`} href={links.explore} target="_blank" rel="noopener noreferrer">Pilih</a>
                </li>
              ))}
            </ul>
          </section>
          <section id="lineup" className="ms-sec rv">
            <h2>Line-up & acara</h2>
            <ol className="lineup">{e.lineup.map((l, i) => <li key={l}><small>{String(i + 1).padStart(2, "0")}</small>{l}</li>)}</ol>
          </section>
          <section id="venue" className="ms-sec rv">
            <h2>Venue · {e.venue}</h2>
            <div className="seatmap" aria-label="Denah venue">
              <div className="sm-stage">PANGGUNG</div>
              <div className="sm-zone vip">VIP</div>
              <div className="sm-zone reg">Reguler</div>
              <div className="sm-zone pre">Presale</div>
              <div className="sm-gate">GATE A</div>
              <div className="sm-gate b">GATE B</div>
            </div>
          </section>
          <section id="info" className="ms-sec rv">
            <h2>Info penting</h2>
            <ul className="info-list">
              <li>E-ticket dikirim ke email dan tersimpan di My Tickets.</li>
              <li>Scan di gate tetap jalan tanpa sinyal (Offline Check-in).</li>
              <li>Tukar e-ticket dengan wristband sesuai kategori.</li>
              <li>Refund mengikuti kebijakan penyelenggara.</li>
            </ul>
          </section>
        </div>
        <aside className="ms-side">
          <div className="ms-card">
            <small>Mulai dari</small>
            <b>{rupiah(e.base)}</b>
            <p>{e.date}<br />{e.venue}, {e.city}</p>
            <a className="btn-frame solid" href={links.explore} target="_blank" rel="noopener noreferrer">Beli tiket ↗</a>
          </div>
          <div className="ms-card ref">
            <small>Ajak teman, dapat reward</small>
            <p>Bagikan link referral-mu dari halaman ini. Setiap teman yang beli, kamu dapat poin.</p>
            <a className="btn-frame" href={links.tickets} target="_blank" rel="noopener noreferrer">Lihat referral-ku ↗</a>
          </div>
        </aside>
      </div>
      <section className="block wrap tight ms-cta rv">
        <h2>Mau microsite seperti ini untuk event-mu?</h2>
        <p><a className="btn-frame solid" href="/demo">Book a Demo</a> <a className="btn-frame" href="/nexuraverse/solutions/ticketing">Lihat Ticketing Platform</a></p>
      </section>
    </Shell>
  );
}
