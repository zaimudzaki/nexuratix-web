import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import KitPlay from "@/components/xp/KitPlay";
import RingStats from "@/components/xp/RingStats";
import LimeCta from "@/components/xp/LimeCta";
import { creatorRings, home } from "@/lib/content";
import Seo from "@/components/Seo";

const transitions = [
  {
    k: "tear", name: "Ticket Tear", when: "Pindah antar fitur di sisi yang sama (Explore → Microsite, Solution → Solution, halaman footer).",
    frames: ["Klik link", "Dua sobekan tiket menutup dari atas & bawah, label tujuan di stub", "Halaman baru: tiket sobek ke atas & bawah"],
    spec: "Tutup 0,55 s · buka 0,8 s · cubic-bezier(.76,0,.24,1)", label: "Event Microsite",
  },
  {
    k: "fun", name: "Logo Pop", when: "Masuk ke sisi buyer dari sisi lain.",
    frames: ["Klik link", "Lingkaran lime membesar dari titik klik, logo Nexuratix memantul masuk + stiker kecil", "Halaman baru: logo mengecil, lingkaran menyusut ke tengah"],
    spec: "Tutup 0,58 s · buka 0,75 s · cubic-bezier(.7,0,.25,1) + pantulan logo", label: "",
  },
  {
    k: "pro", name: "Rounded Panel", when: "Masuk ke sisi creator (Nexuraverse) dari sisi lain.",
    frames: ["Klik link", "Panel gelap bersudut bulat naik membawa nama halaman", "Halaman baru: panel terus naik keluar layar"],
    spec: "Tutup 0,62 s · buka 0,9 s · cubic-bezier(.76,0,.24,1)", label: "Nexuraverse",
  },
];

const micro = [
  ["Ticket rail", "Rel perforasi tipis di tepi kiri terisi lime mengikuti scroll; stub tiket menunjukkan nomor section. Hanya di Home, Nexuraverse, Ecosystem, Explore."],
  ["Live activity toast", "Notifikasi aktivitas nyata (checkout, payout, check-in, event baru) muncul bergantian di pojok kiri bawah sebagai social proof; bisa ditutup."],
  ["Coretan tangan", "Garis tangan tergambar di bawah judul section saat judul masuk layar."],
  ["Tepi melengkung", "Section penting masuk dengan tepi cembung yang merata saat di-scroll (contoh: angka bercincin, penutup lime)."],
  ["Cincin angka", "Cincin progres tergambar saat terlihat; hover memutar icon keluar dan icon kedua masuk."],
  ["Jalur journey", "Garis perjalanan creator tergambar mengikuti scroll, titik tiap tahap menyala saat dilewati."],
  ["Wordmark footer", "NEXURATIX garis tepi; cahaya lime-biru mengikuti kursor di footer."],
  ["Preloader", "Kunjungan pertama: wordmark terisi lime dari kiri sambil persen naik, lalu layar terangkat."],
];

const colors = [
  { name: "Ink", hex: "#070A06", role: "Latar utama. Hitam dengan rona hijau, bukan hitam murni.", share: 62 },
  { name: "Ink 2", hex: "#0C110B", role: "Kartu, panel, section kedua.", share: 14 },
  { name: "Paper", hex: "#F4F6EC", role: "Teks utama & kartu terang sesekali.", share: 10 },
  { name: "Lime", hex: "#BBF213", role: "Aksen: kata kunci di judul, tombol utama, cincin, penutup halaman.", share: 9 },
  { name: "Moss", hex: "#8E9A86", role: "Teks pendukung & label mono.", share: 3 },
  { name: "Amber", hex: "#F0BC55", role: "Pendukung: status Segera, presale, peringatan lembut.", share: 1 },
  { name: "Blue", hex: "#2588FF", role: "Pendukung: AI Partner & info sistem.", share: 1 },
];

// Halaman internal: template motion & warna sebelum diterapkan ke seluruh web
export default function MotionKit() {
  return (
    <Shell xp="home" street={home.street}>
      <Seo title="Motion Kit — Nexuratix" description="Template transisi, micro-move saat scroll, dan aturan warna untuk website Nexuratix." />
      <PageHead crumbs={[{ label: "Home", href: "/" }, { label: "Motion Kit" }]} title="Motion Kit" sub="Template transisi, micro-move, dan aturan warna yang dipakai di seluruh web Nexuratix." />

      <section className="block wrap kit">
        <header className="block-head rv"><h2>Template transisi</h2><p className="mono-sub">Tiga transisi halaman, satu aturan kapan dipakai</p></header>
        <div className="kit-grid">
          {transitions.map((t) => (
            <article key={t.k} className="kit-card rv">
              <header><h3>{t.name}</h3><KitPlay k={t.k} label={t.label} /></header>
              <ol className={`kit-board kb-${t.k}`}>
                {t.frames.map((f, i) => (
                  <li key={i}><span className={`kb-frame f${i}`} aria-hidden="true"><i /><i /><b /></span><small>{String(i + 1).padStart(2, "0")}</small> {f}</li>
                ))}
              </ol>
              <p className="kit-when">{t.when}</p>
              <p className="kit-spec">{t.spec}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block wrap kit">
        <header className="block-head rv"><h2>Micro-move saat scroll</h2><p className="mono-sub">Elemen pendukung yang bergerak pelan</p></header>
        <ol className="kit-micro">
          {micro.map(([n, d], i) => <li key={n} className="rv"><small>{String(i + 1).padStart(2, "0")}</small><b>{n}</b><span>{d}</span></li>)}
        </ol>
      </section>

      <RingStats {...creatorRings} title="Contoh: cincin angka" kicker="<b>Hover</b> untuk melihat transisi icon" />

      <section className="block wrap kit">
        <header className="block-head rv"><h2>Permainan warna</h2><p className="mono-sub">Hitam-hijau dominan, lime sebagai aksen</p></header>
        <div className="kit-share rv" aria-label="Proporsi warna">
          {colors.map((c) => <span key={c.name} style={{ flex: c.share, background: c.hex }} title={`${c.name} ${c.share}%`} />)}
        </div>
        <ul className="kit-colors">
          {colors.map((c) => (
            <li key={c.name} className="rv"><i style={{ background: c.hex }} /><b>{c.name}</b><code>{c.hex}</code><span>{c.role}</span><small>{c.share}%</small></li>
          ))}
        </ul>
      </section>

      <LimeCta title="Contoh: penutup lime" kicker="<b>Tepi</b> melengkung merata saat di-scroll" text="Section penutup memakai lime penuh dengan teks hitam, jadi satu-satunya bidang lime besar di halaman." primary={{ label: "Kembali ke Home", href: "/" }} />
    </Shell>
  );
}
