import Shell from "@/components/Shell";
import SubNav from "@/components/SubNav";
import PageHead from "@/components/PageHead";
import QrBox from "@/components/QrBox";
import { account, buyer, events, sitemap, validateUrl } from "@/lib/content";
import Seo from "@/components/Seo";

// Nexuratix · sisi buyer · My Tickets & Referral
export default function TicketsPage() {
  const ref = account.referral;
  return (
    <Shell xp="fun" current="tickets" street={buyer.street}>
      <Seo title="My Tickets & Referral — Nexuratix" description="E-ticket, digital passport, dan link referral kamu." />
      <PageHead crumbs={[{ label: sitemap.buyer.label, href: "/events" }, { label: "My Tickets & Referral" }]} title={`Halo, ${account.name}`} sub="Semua e-ticket tersimpan di sini dan tetap bisa di-scan walau sinyal hilang. Contoh akun untuk konsep desain." />
      <SubNav side="buyer" current="tickets" />
      <section className="block wrap tight">
        <h2 className="sec-title rv">E-ticket aktif</h2>
        <ul className="etix">
          {account.tickets.map((t) => {
            const e = events.find((x) => x.slug === t.slug)!;
            return (
              <li key={t.code} className="etix-card rv rv-box">
                <div className="etix-main">
                  <small>E-ticket · {t.tier}</small>
                  <b>{e.title}</b>
                  <span>{e.date} · {e.venue}</span>
                  <dl>
                    <div><dt>Gate</dt><dd>{t.gate}</dd></div>
                    <div><dt>Area</dt><dd>{t.seat}</dd></div>
                    <div><dt>Kode</dt><dd>{t.code}</dd></div>
                  </dl>
                </div>
                <div className="etix-stub">
                  <QrBox seed={t.code.length * 7 + e.seed} />
                  <span className="etix-ok">✓ {t.status} · offline</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="block wrap tight">
        <div className="validate rv">
          <div>
            <small>Live ticket verifier</small>
            <h2>Cek tiket kamu</h2>
            <p>Validasi keaslian & status tiket. Bisa pakai QR code, kode booking (contoh: BK-XXXX), atau ID tiket dari email konfirmasi.</p>
          </div>
          <a className="btn-frame solid" href={validateUrl} target="_blank" rel="noopener noreferrer">Verifikasi tiket ↗</a>
        </div>
      </section>
      <section className="block wrap tight">
        <h2 className="sec-title rv">Digital Passport</h2>
        <ul className="passport rv">
          {account.passport.map((p, i) => (
            <li key={p.label} className={p.got ? "got" : undefined}>
              <span>{p.got ? "✓" : String(i + 1).padStart(2, "0")}</span>
              {p.label}
            </li>
          ))}
        </ul>
        <p className="mono-sub left">Kumpulkan 6 stamp untuk tukar merch edisi terbatas.</p>
      </section>
      <section id="referral" className="block wrap tight">
        <h2 className="sec-title rv">Referral</h2>
        <div className="refbox rv">
          <div>
            <small>Link referral kamu</small>
            <p className="ref-link">{ref.link}</p>
            <div className="ref-bar" role="progressbar" aria-valuemin={0} aria-valuemax={ref.goal} aria-valuenow={ref.joined}><i style={{ width: `${(ref.joined / ref.goal) * 100}%` }} /></div>
            <p className="mono-sub left">{ref.joined} dari {ref.goal} teman sudah beli · reward berikutnya {ref.reward}</p>
          </div>
          <ul className="ref-friends">
            {ref.friends.map((f) => <li key={f}><span>{f[0]}</span>{f} sudah beli</li>)}
            <li className="empty-slot"><span>+</span>Undang 2 teman lagi</li>
          </ul>
        </div>
      </section>
    </Shell>
  );
}
