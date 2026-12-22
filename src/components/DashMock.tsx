import type { SolutionSlug } from "@/lib/content";
import { dashIntro } from "@/lib/guide";

/**
 * Mockup dashboard creator per solusi: gambaran layar yang didapat creator.
 * Murni HTML/CSS (tanpa gambar), jadi mudah diedit di Figma lewat html.to.design. Angka hanya contoh.
 */

const MENU = ["Ringkasan", "Tiket & add-on", "Referral & quest", "Marketing", "Partner", "Perencanaan", "AI Partner", "Laporan"];
const ACTIVE: Record<SolutionSlug, number> = { ticketing: 1, gamification: 2, marketing: 3, pentahelix: 4, cocreate: 5, ai: 6 };

const Stat = ({ k, v, d, up }: { k: string; v: string; d?: string; up?: boolean }) => (
  <div className="dm-stat"><small>{k}</small><b>{v}</b>{d && <em className={up ? "up" : undefined}>{d}</em>}</div>
);

/** Grafik batang sederhana. */
function Bars({ data, labels, hi }: { data: number[]; labels?: string[]; hi?: number }) {
  const max = Math.max(...data);
  return (
    <div className="dm-bars" role="img" aria-label="Grafik contoh">
      {data.map((x, i) => (
        <span key={i} className={i === hi ? "hi" : undefined} style={{ height: `${(x / max) * 100}%` }}>{labels && <i>{labels[i]}</i>}</span>
      ))}
    </div>
  );
}

const Prog = ({ v }: { v: number }) => <span className="dm-prog"><i style={{ width: `${v}%` }} /></span>;

function Body({ slug }: { slug: SolutionSlug }) {
  switch (slug) {
    case "ticketing":
      return (
        <>
          <div className="dm-stats">
            <Stat k="Tiket terjual" v="3.482" d="+214 hari ini" up />
            <Stat k="Pendapatan tiket" v="Rp1,56 M" d="100% ke creator" />
            <Stat k="Add-on" v="Rp84 jt" d="merch, parkir" />
            <Stat k="Check-in" v="2.910" d="4 gate · offline siap" />
          </div>
          <div className="dm-grid">
            <div className="dm-card wide"><p className="dm-h">Penjualan 14 hari terakhir</p><Bars data={[120, 180, 140, 220, 260, 210, 300, 280, 340, 310, 420, 380, 460, 520]} hi={13} /></div>
            <div className="dm-card"><p className="dm-h">Payout</p><b className="dm-big">Rp412 jt</b><p className="dm-note">Cair besok (D+1) ke BCA •••• 2211</p><span className="dm-btn">Lihat laporan</span></div>
            <div className="dm-card wide">
              <p className="dm-h">Kategori tiket</p>
              <table className="dm-tbl"><tbody>
                <tr><td>Presale</td><td>1.250 / 1.250</td><td><Prog v={100} /></td><td><span className="dm-tag">Sold out</span></td></tr>
                <tr><td>Reguler</td><td>1.820 / 2.500</td><td><Prog v={73} /></td><td><span className="dm-tag on">Dijual</span></td></tr>
                <tr><td>VIP</td><td>412 / 500</td><td><Prog v={82} /></td><td><span className="dm-tag on">Dijual</span></td></tr>
              </tbody></table>
            </div>
            <div className="dm-card"><p className="dm-h">Gate live</p><ul className="dm-list"><li>Gate A<b>1.204</b></li><li>Gate B<b>986</b></li><li>VIP<b>402</b></li><li>OTS QRIS<b>318</b></li></ul></div>
          </div>
        </>
      );
    case "gamification":
      return (
        <>
          <div className="dm-stats">
            <Stat k="Pengajak aktif" v="642" d="+38 minggu ini" up />
            <Stat k="Tiket dari referral" v="1.204" d="34% penjualan" />
            <Stat k="Cap paspor" v="3.870" d="3 edisi" />
            <Stat k="Quest discan" v="5.112" d="12 booth" />
          </div>
          <div className="dm-grid">
            <div className="dm-card wide">
              <p className="dm-h">Leaderboard pengajak</p>
              <table className="dm-tbl"><tbody>
                {[["1", "Rara A.", "48 tiket", 100], ["2", "Komunitas Lari Selatan", "41 tiket", 85], ["3", "Dimas P.", "33 tiket", 69], ["4", "Agent Kampus B", "29 tiket", 60], ["5", "Sinta W.", "24 tiket", 50]].map(([n, a, b, v]) => (
                  <tr key={n as string}><td className="dm-rank">{n}</td><td>{a}</td><td>{b}</td><td><Prog v={v as number} /></td></tr>
                ))}
              </tbody></table>
            </div>
            <div className="dm-card">
              <p className="dm-h">Hadiah referral</p>
              <ul className="dm-list tiers"><li>Tier 1 · 2 tiket<b>Cashback 10%</b></li><li>Tier 2 · 5 tiket<b>Cashback 30%</b></li><li>Tier 3 · 8 tiket<b>Tiket gratis</b></li></ul>
            </div>
          </div>
        </>
      );
    case "marketing":
      return (
        <>
          <div className="dm-stats">
            <Stat k="Kunjungan" v="48.210" d="+12% minggu ini" up />
            <Stat k="Order" v="3.482" d="konversi 7,2%" />
            <Stat k="Cart dipulihkan" v="214" d="Rp96 jt kembali" up />
            <Stat k="Promo code dipakai" v="1.031" d="6 kode aktif" />
          </div>
          <div className="dm-grid">
            <div className="dm-card wide">
              <p className="dm-h">Performa per kanal</p>
              <table className="dm-tbl"><thead><tr><th>Kanal</th><th>Kunjungan</th><th>Order</th><th>Revenue</th></tr></thead><tbody>
                {[["Instagram Nexuratix", "14.820", "1.102", "Rp496 jt"], ["KOL · @rara.lari", "9.410", "804", "Rp361 jt"], ["Agent · Komunitas Lari", "6.200", "622", "Rp279 jt"], ["Meta Ads", "11.300", "540", "Rp243 jt"], ["Poster QR · kampus", "6.480", "414", "Rp186 jt"]].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c}>{c}</td>)}</tr>
                ))}
              </tbody></table>
            </div>
            <div className="dm-card">
              <p className="dm-h">Promo code</p>
              <ul className="dm-list"><li>LARI20<b>312×</b></li><li>KAMPUS15<b>288×</b></li><li>GRUP5<b>174×</b></li><li>SPONSORVIP<b>40×</b></li></ul>
              <span className="dm-btn">Export Excel</span>
            </div>
          </div>
        </>
      );
    case "pentahelix":
      return (
        <>
          <div className="dm-stats">
            <Stat k="Partner terhubung" v="18" d="5 pihak pentahelix" />
            <Stat k="Nilai sponsor" v="Rp320 jt" d="4 deal" up />
            <Stat k="Kampus" v="7" d="access code aktif" />
            <Stat k="Izin" v="5 / 6" d="1 menunggu" />
          </div>
          <div className="dm-kanban">
            {[
              ["Dihubungi", [["Sponsor", "Brand minuman"], ["Media", "Radio lokal"], ["Komunitas", "Klub sepeda"]]],
              ["Negosiasi", [["Sponsor", "Bank daerah"], ["Akademisi", "Kampus A"]]],
              ["Deal", [["Pemerintah", "Dinas Pariwisata"], ["Media", "Portal berita"], ["Sponsor", "Brand apparel"]]],
            ].map(([col, cards]) => (
              <div key={col as string} className="dm-col">
                <p className="dm-h">{col as string}<b>{(cards as string[][]).length}</b></p>
                {(cards as string[][]).map(([t, n]) => <div key={n} className="dm-kcard"><small>{t}</small>{n}</div>)}
              </div>
            ))}
            <div className="dm-col">
              <p className="dm-h">Checklist izin</p>
              <ul className="dm-check"><li className="ok">Izin keramaian</li><li className="ok">Izin venue</li><li className="ok">Rekomendasi dinas</li><li className="ok">Asuransi</li><li className="ok">Damkar & medis</li><li>Izin kepolisian</li></ul>
            </div>
          </div>
        </>
      );
    case "cocreate":
      return (
        <>
          <div className="dm-stats">
            <Stat k="Total RAB" v="Rp1,2 M" />
            <Stat k="Break-even" v="2.680 tiket" d="tercapai H-21" up />
            <Stat k="Proyeksi profit" v="Rp410 jt" d="bagi hasil 70 / 30" />
            <Stat k="Checklist" v="42 / 56" d="75% siap" />
          </div>
          <div className="dm-grid">
            <div className="dm-card wide">
              <p className="dm-h">Penjualan vs break-even</p>
              <div className="dm-be"><Bars data={[300, 520, 760, 980, 1300, 1720, 2150, 2600, 3050, 3482]} hi={9} /><i className="dm-line" style={{ bottom: "77%" }}><span>Break-even</span></i></div>
            </div>
            <div className="dm-card">
              <p className="dm-h">RAB</p>
              <ul className="dm-list"><li>Venue<b>Rp280 jt</b></li><li>Produksi<b>Rp410 jt</b></li><li>Talent<b>Rp350 jt</b></li><li>Marketing<b>Rp160 jt</b></li></ul>
            </div>
            <div className="dm-card wide">
              <p className="dm-h">Rundown hari-H</p>
              <ul className="dm-run"><li><b>14.00</b>Gate dibuka</li><li><b>16.00</b>Opening act</li><li><b>19.30</b>Main stage</li><li><b>22.30</b>Closing</li></ul>
            </div>
          </div>
        </>
      );
    case "ai":
      return (
        <div className="dm-grid">
          <div className="dm-card wide dm-chat">
            <p className="dm-h">AI Admin</p>
            <p className="dm-msg me">Buat voucher 20% untuk komunitas lari, kuota 100, sampai akhir bulan.</p>
            <div className="dm-msg ai">
              <span>Draft siap. Cek dulu sebelum aktif:</span>
              <dl className="dm-draft"><dt>Kode</dt><dd>LARI20</dd><dt>Diskon</dt><dd>20% · kategori Reguler</dd><dt>Kuota</dt><dd>100 pemakaian</dd><dt>Berlaku</dt><dd>s.d. 31 Jan</dd></dl>
              <p className="dm-acts"><span className="dm-btn solid">Approve</span><span className="dm-btn">Ubah</span></p>
            </div>
          </div>
          <div className="dm-card">
            <p className="dm-h">AI Event Assistant</p>
            <ul className="dm-list"><li>Pertanyaan dijawab<b>1.284</b></li><li>Diteruskan ke admin<b>37</b></li><li>Link checkout dikirim<b>412</b></li></ul>
            <p className="dm-msg wa">Parkir motor ada di mana kak?</p>
            <p className="dm-msg ai small">Parkir motor di Gate C, Rp5.000. Mau sekalian beli tiket parkir?</p>
          </div>
        </div>
      );
  }
}

export default function DashMock({ slug }: { slug: SolutionSlug }) {
  return (
    <section className="dash-sec rv" aria-labelledby="dash-title">
      <h2 id="dash-title" className="sec-title">{dashIntro.title}</h2>
      <p className="dash-sub">{dashIntro.sub}</p>
      <div className="dm" aria-hidden="true">
        <div className="dm-top"><i /><i /><i /><span>creator.nexuratix.com/dashboard</span></div>
        <div className="dm-main">
          <nav className="dm-side">
            <b className="dm-logo">NX</b>
            {MENU.map((m, i) => <span key={m} className={i === ACTIVE[slug] ? "on" : undefined}>{m}</span>)}
          </nav>
          <div className="dm-body">
            <p className="dm-title">Soundwave Fest 2027<small>14–15 Mar · Ancol Beach City</small></p>
            <Body slug={slug} />
          </div>
        </div>
      </div>
    </section>
  );
}
