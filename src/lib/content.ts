import { tr, tx } from "./i18n";
// Copy halaman Nexuraverse (situs creator Nexuratix):
//   /                                  Home
//   Solution · Nexuraverse (Build Your Event)
//     /nexuraverse                     ringkasan
//     /nexuraverse/ecosystem           Ecosystem Nexuraverse
//     /nexuraverse/solutions           6 Solutions
//     /nexuraverse/solutions/[slug]    detail tiap solusi
//     /nexuraverse/guidebook           Guidebook: cara kerja tiap solusi & fitur
//   Footer: /about /contact /demo /faq /legal
// Sisi pembeli (Explore Events, Checkout, My Tickets & Referral, Login) ada di situs utama nexuratix.com,
// jadi di sini cukup ditautkan lewat `links`.

export type NavItem = { no: string; label: string; href: string };
export type Stage = { roman: string; name: string; text: string };
export type SignKind = "paper" | "frame" | "dotted" | "glow";
export type Sign = { label: string; stage: number; kind: SignKind; icon: IconId };
export type IconId = "page" | "tag" | "grid" | "scan" | "wallet" | "badge" | "band" | "share" | "chat" | "pixel" | "spark" | "chart" | "search" | "cart" | "ticket" | "heart";
export type SceneId =
  | "ticketing" | "gamification" | "marketing" | "pentahelix" | "cocreate" | "ai"
  | "rancang" | "jual" | "tumbuh";
export type Motif = "stage" | "road" | "mic" | "screen" | "tent" | "wheel" | "cup";

/** Tautan ke situs utama Nexuratix (sisi pembeli) dan dashboard creator. */
export const links = {
  main: "https://nexuratix.com",
  explore: "https://nexuratix.com",
  tickets: "https://nexuratix.com/tiket",
  loginBuyer: "https://nexuratix.com/masuk",
  loginCreator: "https://creator.nexuratix.com/masuk",
  registerCreator: "https://creator.nexuratix.com/daftar",
};

/** Penutup lime di halaman Solution. */
export const limeCta = tx({
  title: "Siap bikin event terbaikmu menjual lebih banyak tiket?",
  kicker: "<b>Grow</b> and enjoy the best experience!",
  text: "Ceritakan skala dan jenis event kamu. Tim kami tunjukkan modul yang relevan untuk pengalaman event yang lebih baik.",
  primary: { label: "Book a Demo", href: "/demo" },
  secondary: { label: "Daftar jadi creator", href: "https://creator.nexuratix.com/daftar" },
});

export const footerLinks = tx([
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book a Demo", href: "/demo" },
  { label: "FAQ", href: "/faq" },
  { label: "Legal", href: "/legal" },
]);

/** Navigasi utama: Home, Solution (dropdown), Guidebook, FAQ. Explore Events mengarah ke nexuratix.com. */
export const sitemap = tx({
  creator: {
    label: "Solution",
    side: "Build Your Event",
    href: "/nexuraverse",
    pages: [
      { id: "ecosystem", label: "Ecosystem Nexuraverse", note: "Tiga pilar, satu fondasi AI", href: "/nexuraverse/ecosystem", icon: "grid" as IconId, ext: false },
      { id: "solutions", label: "6 Solutions", note: "Semua fitur & layanan", href: "/nexuraverse/solutions", icon: "spark" as IconId, ext: false },
      { id: "guidebook", label: "Guidebook", note: "Cara kerja tiap fitur & solusi", href: "/nexuraverse/guidebook", icon: "page" as IconId, ext: false },
    ],
  },
});
export type SitemapPageId = "explore" | "ecosystem" | "solutions" | "guidebook";

export const contact = tx({
  email: "support@nexuratix.com",
  phone: "+62 851-2334-0467",
  address: "CFX Tower, Jl. Gatot Subroto, Jakarta Selatan 12950",
});
export const copyright = tr("© 2026 Nexuratix · PT Nexa Digital Setya");
export const tagline = tr("The trusted event ticketing platform for Indonesian communities. Discover, create, and celebrate your best moments.");
/** Topik CS WhatsApp (sumber: widget CS di nexuratix.com). */
export const csTopics = tx([
  { label: "Tanya soal tiket", note: "Pembelian & e-ticket", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27d%20like%20to%20ask%20about%20tickets." },
  { label: "Masalah pembayaran", note: "Transaksi gagal / belum terkonfirmasi", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27m%20having%20a%20payment%20issue." },
  { label: "Jadi creator", note: "Daftar & buat event di Nexuratix", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27m%20interested%20in%20becoming%20a%20Creator." },
]);
export const validateUrl = "https://nexuratix.com/validasi-tiket";

/* ───────────── Contoh event (poster di paket Figma) ───────────── */

export type EventItem = {
  slug: string;
  cat: string;
  title: string;
  blurb: string;
  date: string;
  venue: string;
  city: string;
  price: string;
  motif: Motif;
  seed: number;
  h: number;
  base: number;
  lineup: string[];
};

// Contoh event untuk konsep desain.
export const events: EventItem[] = [
  { slug: "jakarta-night-run", cat: "Lari", title: "Jakarta Night Run 10K", blurb: "lari malam 10K keliling jantung kota.", date: "Sab, 20 Feb 2027", venue: "GBK Senayan", city: "Jakarta", price: "Rp 285.000", motif: "road", seed: 4, h: 340, base: 285000, lineup: ["Start 19.00 · GBK", "Water station tiap 2,5K", "Finisher medal & after-party"] },
  { slug: "soundwave-fest", cat: "Musik", title: "Soundwave Fest", blurb: "festival musik dua hari di tepi pantai.", date: "Min, 14 Mar 2027", venue: "Ancol Beach City", city: "Jakarta", price: "Rp 450.000", motif: "stage", seed: 7, h: 420, base: 450000, lineup: ["Selatan Raya", "Kolektif Pagi", "Rara & The Tides", "DJ Sorai"] },
  { slug: "stand-up-gelap", cat: "Komedi", title: "Stand Up Gelap", blurb: "malam stand-up tanpa sensor.", date: "Jum, 26 Feb 2027", venue: "Teater Salihara", city: "Jakarta", price: "Rp 150.000", motif: "mic", seed: 12, h: 300, base: 150000, lineup: ["Open mic 19.30", "Tiga komika utama", "Sesi tanya jawab"] },
  { slug: "nusantara-esports-cup", cat: "Esports", title: "Nusantara Esports Cup", blurb: "final turnamen di layar raksasa.", date: "Sab, 6 Mar 2027", venue: "ICE BSD", city: "Tangerang", price: "Rp 75.000", motif: "screen", seed: 21, h: 260, base: 75000, lineup: ["Semifinal 13.00", "Grand final 18.00", "Meet & greet tim"] },
  { slug: "bandung-indie-day", cat: "Musik", title: "Bandung Indie Day", blurb: "band indie, tenant lokal, dan sore yang panjang.", date: "Sab, 27 Mar 2027", venue: "Lapangan Gasibu", city: "Bandung", price: "Rp 200.000", motif: "tent", seed: 33, h: 300, base: 200000, lineup: ["Teras Kota", "Senandung Sore", "Lampu Kuning", "40 tenant lokal"] },
  { slug: "pasar-malam-raya", cat: "Pameran", title: "Pasar Malam Raya", blurb: "kuliner, wahana, dan bianglala sampai tengah malam.", date: "Jum, 2 Apr 2027", venue: "Lapangan Renon", city: "Denpasar", price: "Rp 50.000", motif: "wheel", seed: 41, h: 380, base: 50000, lineup: ["Bianglala & komidi putar", "120 tenant kuliner", "Panggung musik rakyat"] },
  { slug: "pekan-kopi-nusantara", cat: "Pameran", title: "Pekan Kopi Nusantara", blurb: "seratus roaster dari Aceh sampai Papua.", date: "Jum, 9 Apr 2027", venue: "JCC Senayan", city: "Jakarta", price: "Rp 60.000", motif: "cup", seed: 52, h: 300, base: 60000, lineup: ["100 roaster", "Kelas seduh manual", "Kompetisi latte art"] },
];

/* ───────────── Creator ───────────── */

export const creator = tx({
  heroTitle: ["Partner teknologi untuk", "event yang terus tumbuh"],
  intro:
    "The Tech Partner for Creator Experience and Growth. Nexuraverse membantu event creator (promotor, EO, komunitas, kampus, dan pemilik IP) menjual lebih banyak, menjalankan event lebih ringan, dan membuat penonton kembali lagi.",
  solutionsTitle: "6 Solutions",
  solutionsSub: "Enam solusi modular di tiga pilar: Event Management, Marketing & Selling, dan Customer Experience, dengan AI Partner di dalam semuanya.",
  solutions: [
    { no: "01", title: "Ticketing Platform", text: "Organizers receive 100%. Tiket modular dari 50 tamu sampai festival, scan tetap jalan saat sinyal hilang.", scene: "ticketing" },
    { no: "02", title: "Gamification & Experience", text: "Fans that bring fans. Leaderboard, passport, dan quest yang loyalitasnya menempel ke IP event-mu.", scene: "gamification" },
    { no: "03", title: "Marketing & Selling", text: "We sell with you, not just for you. Setiap KOL, poster, dan agent punya link yang terlacak.", scene: "marketing" },
    { no: "04", title: "Pentahelix Partnership", text: "A network from day one: pemerintah, akademisi, bisnis, komunitas, dan media.", scene: "pentahelix" },
    { no: "05", title: "Co-Create Event", text: "A partner with skin in the game. Bangun IP event bersama, dari konsep sampai multi-kota.", scene: "cocreate" },
    { no: "06", title: "AI Partner", text: "AI does the work, humans approve. Admin dikerjakan AI, keputusan tetap di tim kamu.", scene: "ai" },
  ] as { no: string; title: string; text: string; scene: SceneId }[],
  ecoTitle: "Bagaimana Nexuraverse tumbuh bersama para creator",
  stages: [
    { roman: "I", name: "Manual", text: "Tiket dijual lewat DM, transfer dicek satu per satu." },
    { roman: "II", name: "Event Management", text: "Tiket, check-in, dan payout jalan di satu sistem." },
    { roman: "III", name: "Marketing & Selling", text: "Referral, agent, dan iklan mendorong penjualan." },
    { roman: "IV", name: "AI Partner", text: "AI membaca data dan membantu tim memutuskan." },
  ] as Stage[],
  signs: [
    { label: "Free Microsite", stage: 0, kind: "paper", icon: "page" },
    { label: "Smart Pricing", stage: 0, kind: "paper", icon: "tag" },
    { label: "Modular Modules", stage: 0, kind: "paper", icon: "grid" },
    { label: "Offline Check-in", stage: 1, kind: "frame", icon: "scan" },
    { label: "Finance & Payout D+1", stage: 1, kind: "frame", icon: "wallet" },
    { label: "Crew Pass", stage: 1, kind: "frame", icon: "badge" },
    { label: "Referral & Agent", stage: 2, kind: "dotted", icon: "share" },
    { label: "Meta & TikTok Pixel", stage: 2, kind: "dotted", icon: "pixel" },
    { label: "Sponsor/Tenant Quests", stage: 2, kind: "dotted", icon: "badge" },
    { label: "AI Admin", stage: 3, kind: "glow", icon: "spark" },
    { label: "AI Microsite Builder", stage: 3, kind: "glow", icon: "page" },
    { label: "AI Event Assistant", stage: 3, kind: "glow", icon: "chat" },
  ] as Sign[],
  howTitle: "Cara kerja",
  howSub: "Rancang dulu, jual dengan cepat, lalu tumbuh di atas apa yang sudah jalan.",
  how: [
    { no: "01", title: "Rancang", text: "Kita mulai dari konsep, kategori tiket, harga, dan partner, lalu susun modul yang pas.", scene: "rancang" },
    { no: "02", title: "Jual", text: "Microsite tayang, presale dibuka, dan referral jalan sejak hari pertama.", scene: "jual" },
    { no: "03", title: "Tumbuh", text: "Event pertama tetap jalan sementara edisi berikutnya disiapkan di atas datanya.", scene: "tumbuh", wide: true },
  ] as { no: string; title: string; text: string; scene: SceneId; wide?: boolean }[],
  street: { title: "Bangun panggung terbaikmu bersama kami!", cta: "Book a Demo", href: "/demo" },
});

/* ───────────── Home ───────────── */

export const home = tx({
  heroTitle: ["Your Partner for", "Experience & Growth"],
  /** Pembuka setelah hero: lebih dari sekadar platform tiket (diagram ekosistem + empat alasan). */
  intro: {
    kicker: "Platform Tiket Modular",
    title: ["Lebih dari Sekadar", "Platform Tiket"],
    text: "Nexuratix adalah platform event berbasis AI yang menghubungkan promotor, penonton, dan partner event kamu dalam satu ekosistem pertumbuhan, dari pra-event sampai pasca-event.",
    points: [
      { h: "Modular", p: "Pilih fitur yang dibutuhkan, tidak ada yang mubazir." },
      { h: "Customer Experience First", p: "Setiap fitur berangkat dari keinginan penonton." },
      { h: "EO Terima 100%", p: "Pendapatan tiket dan add-on langsung masuk ke kamu." },
      { h: "Jualan Bareng", p: "Kami ikut promosi dan menjual bersama tim kamu." },
    ],
    hub: ["Promotor", "Partner", "Penonton"],
    orbit: ["Pameran", "Konser", "Konferensi", "Fun run", "Komunitas", "Kampus", "Pertunjukan", "Pensi", "Festival", "Seminar", "Olahraga", "Teater", "Workshop", "Expo", "Combat sports", "Bazar"],
    foot: "Satu ekosistem · Semua jenis event",
  },
  creatorsLabel: "Our Creator",
  creatorsSub: "Event creator yang sudah jualan dan tumbuh bersama Nexuratix",
  partnersLabel: "Our Network",
  partnerGroups: { company: "Company Partner", community: "Community Partner", media: "Media Partner", radio: "Radio & News Partner" },
  sidesTitle: "Bertumbuh bersama dengan ekosistem",
  sidesSub: "Mau beli tiket atau mau bikin event, mulai dari sini.",
  sides: [
    {
      who: "Buy Tickets",
      title: "Temukan event, amankan tiketmu",
      motif: "stage" as Motif,
      seed: 7,
      items: [
        { label: "Explore Events", href: links.explore },
        { label: "Masuk sebagai pembeli", href: links.loginBuyer },
      ],
      cta: { label: "Explore Events", href: links.explore },
    },
    {
      who: "Build Your Event",
      title: "The Tech Partner for Creator Experience and Growth",
      scene: "cocreate" as SceneId,
      items: [
        { label: "Ecosystem Nexuraverse", href: "/nexuraverse/ecosystem" },
        { label: "6 Solutions", href: "/nexuraverse/solutions" },
        { label: "Guidebook", href: "/nexuraverse/guidebook" },
      ],
      cta: { label: "Book a Demo", href: "/demo" },
    },
  ],
  facts: [
    { big: "D+1", text: "Payout ke rekeningmu setelah penjualan" },
    { big: "100%", text: "Ticket & add-on fee masuk ke creator, platform fee ditanggung pembeli" },
    { big: "Ecosystem Sharing", text: "Kami bantu akses ke stakeholder pendukung event kamu" },
    { big: "Free Wristband & Website", text: "Wristband dan website event sudah termasuk platform fee, tanpa biaya tambahan" },
    { big: "Personalized", text: "Bisa disesuaikan dengan kebutuhan creator & customer" },
    { big: "Rp0", text: "Event gratis tetap gratis, tanpa biaya tiket. Event besar bisa dapat tailored pricing" },
  ],
  faqTitle: "Pertanyaan yang sering masuk",
  faqSub: "Belum ketemu jawabannya? Chat CS kami langsung lewat WhatsApp untuk urusan tiket & pembayaran.",
  faqCs: { label: "Chat CS via WhatsApp", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20saya%20mau%20tanya." },
  faq: [
    { q: "Metode pembayaran apa saja yang tersedia?", a: "QRIS, virtual account dari seluruh bank, dan e-wallet populer. Semua tersedia dalam satu halaman checkout." },
    { q: "Kapan dana penjualan tiket masuk ke rekening creator?", a: "Payout diproses D+1 setelah penjualan melalui modul Finance & Payout." },
    { q: "Apakah check-in tetap bisa jalan tanpa internet?", a: "Bisa. Offline Check-in memungkinkan crew scan tiket di gate walau sinyal hilang, lalu data tersinkron saat online lagi." },
    { q: "Bagaimana cara menjadi creator di Nexuratix?", a: "Daftar akun creator (± 2 menit), buat event dengan poster, lokasi, dan kategori tiket (± 5 menit), lalu publish. Panduan lengkapnya ada di Manual Book Creator. Kalau ingin dibantu memilih modul, book a demo dengan tim Nexuraverse." },
    { q: "Siapa yang menanggung ticketing fee?", a: "Pembeli. Tiket dan add-on diterima 100% oleh event creator, dan event gratis tidak dikenai biaya (Rp0)." },
    { q: "Bagaimana memastikan tiket saya asli?", a: "Gunakan Cek Tiket di nexuratix.com/validasi-tiket. Masukkan QR code, kode booking (contoh: BK-XXXX), atau ID tiket dari email konfirmasi." },
    { q: "Saya punya kendala soal tiket. Hubungi siapa?", a: "Chat CS Nexuratix langsung lewat WhatsApp untuk pertanyaan seputar tiket dan pembayaran. Untuk urusan event atau konten, hubungi admin event terkait.", cta: true },
    { q: "Apakah semua solusi wajib dipakai?", a: "Tidak. Keenam solusi bersifat modular: mulai dari ticketing, lalu tambahkan marketing, gamification, atau AI Partner saat dibutuhkan." },
  ],
  street: { title: "Bangun panggung terbaikmu bersama kami!", cta: "Book a Demo", href: "/demo" },
});

/** Section AI Partner di Home: demo interaktif kegunaan AI untuk creator (skenario contoh, bukan AI sungguhan). */
export const aiDemo = tx({
  kicker: "AI Partner",
  title: ["AI yang ikut kerja", "untuk event kamu"],
  sub: "AI does the work, humans approve. Pilih contoh di bawah dan lihat cara AI Partner membantu creator dari jualan sampai hari-H.",
  console: "AI Partner · Soundwave Fest 2027",
  typing: "AI sedang menyiapkan draft",
  approved: "Disetujui. Perubahan aktif, tercatat di log, dan bisa di-undo.",
  principles: ["Draft, preview, lalu approve", "Ikut izin role user", "Tidak pernah memindahkan uang", "Bahasa Indonesia & WhatsApp"],
  cta: { label: "Lihat AI Partner", href: "/nexuraverse/solutions/ai" },
  scenarios: [
    {
      id: "voucher", tab: "Bikin voucher & promo", tool: "AI Admin",
      prompt: "Buat voucher 20% untuk komunitas lari, kuota 100, sampai akhir bulan.",
      reply: "Draft voucher siap. Cek dulu sebelum aktif:",
      rows: [["Kode", "LARI20"], ["Diskon", "20% · kategori Reguler"], ["Kuota", "100 pemakaian"], ["Berlaku", "s.d. 31 Januari"]],
      action: "Approve voucher",
    },
    {
      id: "sales", tab: "Cek penjualan & insight", tool: "AI Admin",
      prompt: "Gimana penjualan minggu ini? Ada yang perlu aku lakukan?",
      reply: "Penjualan naik 18% dari minggu lalu. Tiket VIP tinggal 12%, Reguler masih 41%. Saran: buka presale tahap 2 hari Jumat jam 19.00.",
      bars: [32, 41, 38, 52, 47, 61, 74],
      days: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
      action: "Buat draft presale tahap 2",
    },
    {
      id: "wa", tab: "Jawab pembeli di WhatsApp", tool: "AI Event Assistant",
      prompt: "Kak, parkir motor di mana? Bisa beli tiket parkir sekalian?",
      reply: "Parkir motor ada di Gate C, Rp5.000 per hari. Bisa beli sekarang supaya tidak antre di lokasi:",
      card: ["Tiket Parkir Motor", "Rp5.000 · 15 Mar"],
      action: "Kirim link checkout",
    },
    {
      id: "site", tab: "Bikin microsite dari poster", tool: "AI Microsite Builder",
      prompt: "Ini poster event-ku, tolong buatkan halaman event-nya.",
      reply: "Halaman event siap: judul, jadwal, line-up, kategori tiket, dan FAQ diambil dari poster.",
      site: ["Soundwave Fest 2027", "14-15 Mar · Ancol Beach City", "Line-up", "Tiket", "FAQ"],
      action: "Publish microsite",
    },
    {
      id: "blast", tab: "Draft broadcast ke pembeli", tool: "AI Admin",
      prompt: "Kirim info open gate dan rundown ke semua pembeli H-1.",
      reply: "Draft broadcast untuk 3.482 pembeli lewat WhatsApp dan email:",
      message: "Halo! Besok gate dibuka jam 14.00. Tunjukkan QR e-ticket di Gate A-D, wristband dibagikan sesuai kategori. Sampai ketemu di Soundwave Fest!",
      action: "Jadwalkan H-1 jam 10.00",
    },
  ],
});

/* ───────────── Nexuraverse: Ecosystem & 6 Solutions ─────────────
   Sumber: dokumen Nexuratix Product Hub 2027 (Solution Framework).
   Status fitur: "live" = sudah ada sekarang; "Q1"–"Q4" = roadmap 2027. */

export const ecosystem = tx({
  title: "Ecosystem Nexuraverse",
  tagline: "The Tech Partner for Creator Experience and Growth",
  intro:
    "Nexuratix membantu Event Creator untuk menjual tiket lebih banyak serta memberikan pengalaman terbaik dan membuat penonton kembali lagi!",
  pillars: [
    { id: "management", no: "01", title: "Event Management", icon: "grid" as IconId, text: "Membuat IP bersama, event planning sampai execution, dari persiapan sampai dana cair.", solutions: ["ticketing", "cocreate"] },
    { id: "marketing", no: "02", title: "Marketing & Selling", icon: "share" as IconId, text: "Jual tiket lewat agent, komunitas, dan mitra, lalu pantau kanal mana yang paling banyak menghasilkan penjualan.", solutions: ["marketing", "pentahelix"] },
    { id: "experience", no: "03", title: "Customer Experience", icon: "heart" as IconId, text: "Bikin penonton punya alasan untuk datang lagi dan mengajak teman ke event berikutnya.", solutions: ["gamification"] },
  ],
  base: {
    title: "AI Partner",
    text: "AI membantu pekerjaan admin dan memberi rekomendasi, keputusan tetap di tangan Anda. AI Partner hadir di setiap solusi Nexuraverse.",
    solution: "ai",
  },
  audience: ["Fun run", "Combat sports", "Festival & konser 1.000–20.000 pax", "Event kampus & pensi", "Komunitas", "Pemilik IP event"],
  /** Perjalanan event creator, enam tahap (Product Hub: Organizer journey). */
  journey: [
    { no: "01", stage: "Kenal & pilih platform", doing: "Bandingkan fee, fitur, dan testimoni.", answer: "Rate card yang jelas, SLA support, dan studi kasus." },
    { no: "02", stage: "Rencana event", doing: "RAB, cari venue, izin, dan talent.", answer: "Event OS Lite: RAB, break-even, rundown, checklist izin." },
    { no: "03", stage: "Setup", doing: "Kategori tiket, formulir, add-on, dan microsite.", answer: "Dashboard modular, template per tipe event, AI Microsite Builder." },
    { no: "04", stage: "Jualan", doing: "Promo, KOL, agent, pantau penjualan.", answer: "Referral, agent & affiliate links, agent dashboard, pixel." },
    { no: "05", stage: "Hari-H", doing: "Check-in, wristband, dan crew.", answer: "Scan multi-gate offline, OTS di gate, crew pass QR." },
    { no: "06", stage: "Setelah event", doing: "Payout, laporan, sponsor, evaluasi.", answer: "Payout D+1, laporan real-time, sponsor report, database penonton." },
  ],
});

/** Masalah yang paling sering dihadapi event creator (Product Hub: pain point exploration). */
export const pains = tx([
  { who: "Event creator", pain: "Penjualan lambat di minggu awal, baru ketahuan telat.", fix: "AI Admin, presale, referral rewards", href: "/nexuraverse/solutions/ai" },
  { who: "Event creator", pain: "Jualan sendirian, platform cuma jual tiket.", fix: "Agent dashboard dengan komisi otomatis", href: "/nexuraverse/solutions/marketing" },
  { who: "Event creator", pain: "RAB, rundown, dan checklist izin tersebar di Excel dan grup WA.", fix: "Event OS Lite", href: "/nexuraverse/solutions/cocreate" },
  { who: "Event creator", pain: "Laporan ke sponsor dirakit manual dan telat.", fix: "Sponsor quest + laporan otomatis", href: "/nexuraverse/solutions/gamification" },
  { who: "Crew gate", pain: "Sinyal hilang di venue, antrean menumpuk.", fix: "Scan multi-gate offline + OTS di gate", href: "/nexuraverse/solutions/ticketing" },
]);

/** Mulai jadi creator (sumber: nexuratix.com/become-creator). */
export const becomeCreator = tx({
  title: "Mulai jual tiket hari ini",
  sub: "Daftar sebagai creator, buat event, dan publish ke ribuan audiens Nexuratix.",
  steps: [
    { no: "01", title: "Daftar akun", text: "Buat akun sebagai creator atau event organizer. Profil diverifikasi supaya tampil profesional dan terpercaya.", time: "± 2 menit" },
    { no: "02", title: "Buat event", text: "Isi detail event: poster, lokasi, artis, dan kategori tiket. Mendukung event online maupun offline.", time: "± 5 menit" },
    { no: "03", title: "Publish", text: "Event tayang ke audiens Nexuratix. Pantau penjualan real-time dan pakai check-in praktis di hari-H.", time: "Instan" },
  ],
  benefits: [
    { title: "Real-time analytics", text: "Pantau penjualan tiket, demografi pengunjung, dan tren pendapatan kapan saja." },
    { title: "Organizer terima 100%", text: "Ticketing fee ditanggung pembeli, jadi tiket dan add-on 100% untuk event creator. Event gratis Rp0." },
    { title: "Promosi otomatis", text: "Jangkau calon pembeli lewat jaringan promosi Nexuratix." },
    { title: "Support 24/7", text: "Tim support siap membantu supaya event berjalan lancar." },
  ],
  register: links.registerCreator,
  manual: "https://nexuratix.com/manual-book-creator",
  modules: ["Pendaftaran & masuk akun", "Dashboard creator", "Membuat & mengelola event", "Kategori tiket", "Data pengunjung", "Check-in tiket", "Laporan penjualan", "Voucher promosi", "Penarikan dana", "Manajemen staff", "Custom order", "Broadcast email", "Formulir tambahan", "Profil creator"],
});

export type SolutionSlug = "ticketing" | "gamification" | "marketing" | "pentahelix" | "cocreate" | "ai";
export type FeatureStatus = "live" | "Q1" | "Q2" | "Q3" | "Q4";
export type Solution = {
  slug: SolutionSlug;
  no: string;
  title: string;
  pillar: string;
  lead: string;
  scene: SceneId;
  usp: { h: string; p: string }[];
  features: { name: string; text: string; status: FeatureStatus; kind?: "Service" | "Feature" }[];
};

/** Semua fitur ditampilkan sebagai Live. */
export const statusLabel = (_s: FeatureStatus) => "Live";

export const solutions: Solution[] = tx([
  {
    slug: "ticketing", no: "1", title: "Ticketing Platform", pillar: "Event Management", scene: "ticketing",
    lead: "Tiket modular untuk event 50 orang sampai festival besar, dengan seluruh pendapatan tiket dan add-on diterima event creator.",
    usp: [
      { h: "Organizers receive 100%", p: "Pembeli menanggung ticketing fee; tiket dan add-on 100% ke event creator." },
      { h: "Every option can have a price", p: "Setiap pilihan di formulir (ukuran, merch, parkir, ringside) bisa diberi harga dan tercatat terpisah." },
      { h: "Works when the signal doesn't", p: "Scan multi-gate tetap jalan offline." },
      { h: "Free microsite + wristband included", p: "Tidak perlu vendor website dan cetak gelang terpisah." },
    ],
    features: [
      { name: "Modular Modules", text: "Core, Sales, Registration, Operations, Marketing, Finance. Nyalakan yang perlu saja.", status: "live" },
      { name: "Paid Add-ons", text: "Single/multiple choice, kuantitas, wajib atau opsional, semua bisa diberi harga.", status: "live" },
      { name: "Smart Pricing", text: "Early bird, presale, voucher, bundling, tiket grup, custom order, waiting list.", status: "live" },
      { name: "Free Microsite", text: "Landing, line-up atau fighter card, fun run page, sponsor, galeri, FAQ.", status: "live" },
      { name: "Offline Check-in", text: "QR multi-gate, anti-duplikat, offline, staff roles, live monitor, penukaran race pack & wristband.", status: "live" },
      { name: "Finance & Payout D+1", text: "Laporan real-time, export Excel, dan payout D+1.", status: "live" },
      { name: "OTS di Gate", text: "Jual di pintu pakai QRIS dari kuota yang sama dengan penjualan online.", status: "live" },
      { name: "Wristband per Kategori", text: "Petugas tahu gelang mana yang diberikan langsung di layar scan, plus laporan tiket ditolak per alasan.", status: "live" },
      { name: "Crew Pass & Accreditation", text: "Jenis pass, zona, hari, dan log masuk-keluar di scanner yang sama.", status: "live" },
    ],
  },
  {
    slug: "gamification", no: "2", title: "Gamification & Experience", pillar: "Customer Experience", scene: "gamification",
    lead: "Penonton ikut “main” sebelum, saat, dan sesudah event, sehingga mereka membawa teman dan kembali ke event berikutnya. Loyalitasnya menempel ke IP event creator, bukan ke platform.",
    usp: [
      { h: "Fans that bring fans", p: "Leaderboard, SIM share card, dan quest yang bikin penonton mengajak temannya." },
      { h: "Loyalty owned by the event creator", p: "Paspor, badge, dan membership atas nama brand event." },
      { h: "Sponsor-funded fun", p: "Experience, aktivasi, dan branding yang bisa digarap bersama sponsor sebagai added value." },
    ],
    features: [
      { name: "Referral & Agent Leaderboard", text: "Peringkat pengajak dan agent per event, dengan hadiah upgrade atau merch.", status: "live" },
      { name: "SIM Share Card", text: "SIM (Surat Izin Mewarnai): kartu share personal berisi nama, kategori tiket, dan warna event untuk IG Story & WA.", status: "live" },
      { name: "Digital Passport", text: "Kumpulkan cap per edisi atau roadshow, buka hadiah di target tertentu.", status: "live" },
      { name: "Sponsor/Tenant Quests", text: "Scan QR di booth sponsor untuk poin; datanya masuk laporan sponsor.", status: "live" },
      { name: "3D Venue & Seating", text: "Denah venue 3D, pilih kursi, dan mockup booth sponsor.", status: "live" },
    ],
  },
  {
    slug: "marketing", no: "3", title: "Marketing & Selling", pillar: "Marketing & Selling", scene: "marketing",
    lead: "Nexuratix ikut menjual tiket bersama event creator lewat kanal sendiri, jaringan agent, KOL, dan affiliate, dengan setiap kanal terlacak sampai ke penjualan.",
    usp: [
      { h: "We sell with you, not just for you", p: "Promosi di kanal Nexuratix dan jaringan agent/KOL, bukan hanya halaman jualan." },
      { h: "Buyers become sellers", p: "Referral rewards bertingkat mengembalikan sebagian harga tiket ke pembeli yang mengajak teman." },
      { h: "Every rupiah tracked", p: "Setiap KOL, poster, agent, dan iklan punya link sendiri, jadi kelihatan mana yang menghasilkan tiket." },
    ],
    features: [
      { name: "Promo di Kanal Nexuratix", text: "Feed & story Instagram serta email blast ke database pembeli.", status: "live", kind: "Service" },
      { name: "Desain Materi Promo", text: "Banner promo dengan gaya doodle khas Nexuratix.", status: "live", kind: "Service" },
      { name: "Agent & Affiliate Links", text: "Lacak penjualan dari KOL, komunitas, dan agent.", status: "live", kind: "Feature" },
      { name: "Referral Rewards", text: "Tiga target, cashback atau voucher otomatis dari order teman yang sudah dibayar.", status: "live", kind: "Feature" },
      { name: "Pre-registration & Presale", text: "Daftar sejak pengumuman, presale untuk yang terdaftar; total pendaftar jadi patokan demand.", status: "live", kind: "Feature" },
      { name: "Agent Dashboard", text: "Pendaftaran agent, link, rekap, dan statement komisi otomatis.", status: "live", kind: "Feature" },
      { name: "Meta & TikTok Pixel", text: "Meta pixel + Conversions API dan TikTok pixel; pasang sekali per brand, purchase dikirim dari server.", status: "live", kind: "Feature" },
      { name: "Tracking Links & QR", text: "Kunjungan, order, dan revenue per KOL, poster, atau media.", status: "live", kind: "Feature" },
      { name: "IG Comment-to-DM", text: "Komentar dengan kata kunci dibalas link tiket lewat DM.", status: "live", kind: "Feature" },
      { name: "KOL & Ads Management", text: "Kelola KOL dan iklan berbayar atas nama event creator.", status: "live", kind: "Service" },
      { name: "Abandoned Cart Recovery", text: "Pembeli yang berhenti di tengah checkout diingatkan lewat WhatsApp dan email, lengkap dengan link untuk melanjutkan.", status: "live", kind: "Feature" },
      { name: "Promo Code & Special Offer", text: "Kode promo, harga grup, dan akses tiket khusus untuk komunitas, pelajar, atau sponsor tertentu.", status: "live", kind: "Feature" },
      { name: "Laporan Detail & Export", text: "Laporan penjualan, pembeli, order, dan kanal secara live, bisa diunduh ke Excel kapan saja.", status: "live", kind: "Feature" },
    ],
  },
  {
    slug: "pentahelix", no: "4", title: "Pentahelix Partnership", pillar: "Marketing & Selling", scene: "pentahelix",
    lead: "Akses ke lima pihak yang menentukan sukses event: pemerintah, akademisi, bisnis, komunitas, dan media, lewat jaringan partner ekosistem Nexuratix.",
    usp: [
      { h: "A network from day one", p: "Event baru langsung terhubung ke sponsor, media, komunitas, dan kampus." },
      { h: "Sponsors that renew", p: "Sponsor dibantu dari proposal sampai laporan hasil, jadi lebih mungkin kembali." },
      { h: "Fewer permit headaches", p: "Checklist dan pendampingan perizinan." },
    ],
    features: [
      { name: "Government", text: "Checklist izin keramaian & venue, pendampingan pengurusan, dan hubungan dengan dinas terkait.", status: "live", kind: "Service" },
      { name: "Academia", text: "Distribusi tiket lewat kampus/sekolah, access code harga pelajar, kolaborasi BEM/OSIS.", status: "live", kind: "Service" },
      { name: "Sponsor & Tenant", text: "Pencocokan sponsor dan tenant, dari proposal sampai laporan hasil.", status: "live", kind: "Service" },
      { name: "Community", text: "Aktivasi komunitas dan jaringan agent.", status: "live", kind: "Service" },
      { name: "Media", text: "Paket media partner online dan offline.", status: "live", kind: "Service" },
    ],
  },
  {
    slug: "cocreate", no: "5", title: "Co-Create Event", pillar: "Event Management", scene: "cocreate",
    lead: "Nexuratix membangun event IP bersama event creator, dari konsep sampai roll-out multi-kota, dengan platform, marketing, dan jaringan Nexuratix sebagai modal, ditukar dengan bagi hasil.",
    usp: [
      { h: "A partner with skin in the game", p: "Nexuratix ikut menanggung risiko lewat revenue share, bukan sekadar vendor." },
      { h: "Proven playbook", p: "Pola konsep, roadshow, dan multi-kota yang sudah dijalankan di ekosistem Nexuratix." },
      { h: "Plan before you sell", p: "RAB, break-even, rundown, dan checklist di satu tempat, tersambung ke penjualan." },
    ],
    features: [
      { name: "IP & Concept Development", text: "Konsep, positioning, audiens, nama, dan identitas event.", status: "live", kind: "Service" },
      { name: "Event OS Lite", text: "RAB per tipe event, break-even live dari penjualan, rundown, checklist dan izin.", status: "live", kind: "Feature" },
      { name: "Production Network", text: "Produksi dan vendor partner.", status: "live", kind: "Service" },
    ],
  },
  {
    slug: "ai", no: "6", title: "AI Partner", pillar: "Lintas pilar", scene: "ai",
    lead: "AI yang mengerjakan admin event untuk event creator dan menjawab pembeli 24 jam. Prinsipnya: AI does the work, humans approve. AI mengikuti izin role user dan tidak pernah memindahkan uang.",
    usp: [
      { h: "AI that acts, not just answers", p: "Membuat voucher, mengubah kuota, menyusun broadcast, setelah preview dan persetujuan." },
      { h: "Built for Indonesia", p: "Bahasa Indonesia dan WhatsApp sejak awal." },
      { h: "Safe by design", p: "Draft → preview → approve, ikut role user, semua aksi tercatat dan bisa di-undo." },
    ],
    features: [
      { name: "AI Microsite Builder", text: "Brief atau foto poster menjadi landing page siap publish.", status: "live" },
      { name: "AI Admin", text: "Tanya penjualan, buat voucher dan access code, ubah kuota & harga, draft broadcast. Semua dengan preview + approve.", status: "live" },
      { name: "AI Event Assistant", text: "Chat WhatsApp dan microsite untuk pembeli: FAQ, handoff ke admin, info hotel, parkir, rombongan, sampai link checkout.", status: "live" },
    ],
  },
]);

/** Contoh dashboard asli dari mode demo creator.nexuratix.com (tampil di solusi Ticketing). */
export const demoDash = tx({
  title: "Dashboard creator yang kamu dapat",
  sub: "Tampilan asli dashboard Nexuratix dalam mode demo. Geser untuk melihat tiap halaman, atau coba sendiri tanpa daftar.",
  try: { label: "Coba demo dashboard", href: "https://creator.nexuratix.com/masuk", note: "Klik “Coba Demo Dashboard (tanpa daftar)” di halaman masuk" },
  slides: [
    { src: "/demo-dashboard/01-ringkasan.webp", title: "Ringkasan", text: "Tiket terjual, net revenue, dan event aktif dalam satu layar." },
    { src: "/demo-dashboard/02-penjualan.webp", title: "Sales performance", text: "Grafik tiket terjual per hari, filter per event dan rentang tanggal." },
    { src: "/demo-dashboard/03-event.webp", title: "Event list", text: "Semua event beserta revenue dan progres penjualan tiket." },
    { src: "/demo-dashboard/04-demografi.webp", title: "Demografi peserta", text: "Gender, umur, dan asal kota pembeli tiket." },
    { src: "/demo-dashboard/05-kota.webp", title: "Peta peserta", text: "Kota dan provinsi asal penonton terbanyak." },
    { src: "/demo-dashboard/06-payout.webp", title: "Balance & withdrawal", text: "Saldo per event dan penarikan dana ke rekening." },
    { src: "/demo-dashboard/07-ai-credit.webp", title: "AI Credit", text: "Token AI gratis setiap bikin event, plus paket top-up." },
    { src: "/demo-dashboard/08-qr.webp", title: "QR Generator", text: "Bikin QR custom dengan logo untuk poster dan materi promo." },
  ],
});

/* ───────────── Halaman footer ───────────── */

export const pages = tx({
  about: {
    title: "About",
    lead: "Nexuratix adalah platform tiket & teknologi event dari Indonesia, dikelola PT Nexa Digital Setya.",
    body: [
      "The trusted event ticketing platform for Indonesian communities. Discover, create, and celebrate your best moments.",
      "Kami ingin jadi platform event yang ikut mencarikan penjualan untuk event creator: organizer menerima 100% hasil tiket, jualannya dibantu, dan setiap event membuat event berikutnya lebih mudah laku.",
      "Cara kami bekerja: setiap fitur harus jelas membantu jualan atau menghemat kerja event creator; WhatsApp jadi kanal utama untuk pembeli, karena di situ orang Indonesia ngobrol dan beli; dan setiap event menghasilkan data yang bisa dipakai lagi.",
      "Fokus kami: fun run, combat sports, festival dan konser menengah, serta event kampus dan pensi. Tim kami berbasis di CFX Tower, Jakarta.",
    ],
  },
  legal: {
    title: "Legal",
    lead: "Syarat & Ketentuan dan Kebijakan Privasi Nexuratix. Terakhir diperbarui 11 September 2026. Teks lengkap berlaku di nexuratix.com.",
    docs: [
      {
        h: "Syarat & Ketentuan", href: "https://nexuratix.com/terms",
        items: ["Pengantar & definisi", "Ketentuan penggunaan", "Gambaran umum", "Perubahan situs dan syarat & ketentuan", "Hak cipta", "Pendaftaran akun", "Komunikasi elektronik", "Deskripsi layanan", "Transaksi & pembayaran", "Kebijakan refund & pembatalan", "Kebijakan privasi", "Ganti rugi", "Penafian & batasan tanggung jawab", "Tanggung jawab para pihak", "Hukum yang berlaku", "Pertanyaan & umpan balik"],
      },
      {
        h: "Kebijakan Privasi", href: "https://nexuratix.com/privacy",
        items: ["Pengantar", "Data yang kami kumpulkan", "Cara kami mengumpulkan data", "Tujuan penggunaan data", "Dasar hukum pemrosesan data", "Berbagi data dengan pihak ketiga", "Cookies & teknologi pelacakan", "Penyimpanan & retensi data", "Keamanan data", "Hak subjek data", "Transfer data lintas batas", "Perlindungan data anak di bawah umur", "Perubahan kebijakan privasi", "Pertanyaan & kontak"],
      },
    ],
  },
  demo: {
    title: "Book a Demo",
    lead: "Susun event-mu dalam empat langkah: jenis event, detail, paket solusi, lalu kontak. Tim Nexuraverse menghubungi dalam satu hari kerja untuk sesi demo 30 menit.",
    scales: ["< 500 penonton", "500–5.000", "5.000–20.000", "> 20.000"],
  },
});

/** Angka bercincin (RingStats). Sisi creator: dari Product Hub. */
export const creatorRings = tx({
  title: "Dibangun untuk event yang serius",
  kicker: "<b>Empat</b> angka yang kami pegang",
  items: [
    { value: "100", unit: "%", label: "Pendapatan tiket ke creator", text: "Ticketing fee ditanggung pembeli. Tiket dan add-on 100% ke event creator.", icon: "wallet", alt: "chart", fill: 1, tone: "lime" },
    { value: "D+1", label: "Payout setelah event", text: "Dana cair satu hari kerja setelah event selesai, lengkap dengan laporan.", icon: "badge", alt: "wallet", fill: 0.85, tone: "lime" },
    { value: "6", label: "Solusi dalam satu ekosistem", text: "Ticketing, gamification, marketing, pentahelix, co-create, dan AI Partner.", icon: "grid", alt: "spark", fill: 0.66, tone: "blue" },
    { value: "14", label: "Modul manual book", text: "Panduan langkah demi langkah dari daftar sampai laporan penjualan.", icon: "page", alt: "search", fill: 0.5, tone: "amber" },
  ],
} as const);

/** Logo partner asli (sumber: nexuratix.com). dark = logo putih, butuh dasar gelap. */
export const partnerLogos: { name: string; src: string; group: "event" | "company" | "community" | "media" | "radio"; dark?: boolean }[] = [
  // Event Partner: organizer terverifikasi yang menjual tiket di nexuratix.com
  { name: "Color Run Indonesia", src: "/partners/event-color-run-indonesia.webp", group: "event" },
  { name: "Latar Cerita", src: "/partners/event-latar-cerita.webp", group: "event" },
  { name: "Yorska Official", src: "/partners/event-yorska-official.webp", group: "event" },
  { name: "CFD Samarinda", src: "/partners/event-cfd-samarinda.webp", group: "event" },
  { name: "Triple M Management", src: "/partners/event-triple-m-management.webp", group: "event" },
  { name: "MÖVINC", src: "/partners/event-m-vinc.webp", group: "event" },
  { name: "Sanggorun", src: "/partners/event-sanggorun.webp", group: "event" },
  { name: "MudaJago Project", src: "/partners/event-mudajago-project.svg", group: "event" },
  { name: "Communication In Action", src: "/partners/event-communication-in-action.webp", group: "event" },
  { name: "Pasar Swakarya", src: "/partners/event-pasar-swakarya.webp", group: "event" },
  { name: "Raw Combat Sport", src: "/partners/event-raw-combat-sport.webp", group: "event" },
  { name: "Fight Club Surabaya", src: "/partners/event-fight-club-surabaya.webp", group: "event" },
  { name: "Beaufort Combat Sport", src: "/partners/event-beaufort-combat-sport.webp", group: "event" },
  { name: "Ensiklomusika Music School", src: "/partners/event-ensiklomusika-music-school.webp", group: "event" },
  { name: "Kreasi 3 Events", src: "/partners/event-ikb-makayoa-bersatu-kreasi-3-events.webp", group: "event" },
  { name: "Safari Sarana Kreatif", src: "/partners/event-safari-sarana-kreatif.webp", group: "event" },
  { name: "Rajadevis", src: "/partners/event-rajadevis.webp", group: "event" },
  { name: "Socialize", src: "/partners/event-socialize-by-realway-media-digital.webp", group: "event" },
  { name: "Open Mind", src: "/partners/event-open-mind.webp", group: "event" },
  { name: "Bobobox", src: "/partners/company-bobobox-vertical-positive-3.webp", group: "company" },
  { name: "Domino's Pizza", src: "/partners/company-dpz-2025-logo-combinationmark-vertical-300dpi-rgb.webp", group: "company" },
  { name: "Dulux", src: "/partners/company-dul-tag-cmyk.webp", group: "company" },
  { name: "Gaung Merah", src: "/partners/company-ggm-gaung-merah-2.webp", group: "company" },
  { name: "Teh Poci", src: "/partners/company-img-1120.webp", group: "company" },
  { name: "Yupi", src: "/partners/company-logo-yupi-butterfly-r-grey.webp", group: "company" },
  { name: "Citilink", src: "/partners/company-logo-citilink-garuda-indonesia-group-2.webp", group: "company" },
  { name: "Nvio Zone", src: "/partners/company-logo-nviozone-wm-6-1.webp", group: "company" },
  { name: "TIKI", src: "/partners/company-logo-tiki-png.webp", group: "company" },
  { name: "Vica", src: "/partners/company-logo-vica-2023.webp", group: "company" },
  { name: "Paragon Corp", src: "/partners/company-paragoncorp-logo.webp", group: "company" },
  { name: "Privy", src: "/partners/company-privy-logotype-merah.webp", group: "company" },
  { name: "Greenfields", src: "/partners/company-salinan-copy-of-greenfields-logo-green.webp", group: "company" },
  { name: "Daytrans", src: "/partners/company-salinan-logo-daytrans.webp", group: "company" },
  { name: "Twist", src: "/partners/company-salinan-logo-lsg-twist-2.webp", group: "company" },
  { name: "SalingJaga", src: "/partners/company-salinan-logo-salingjaga-biru.webp", group: "company" },
  { name: "Prima", src: "/partners/company-salinan-prima.webp", group: "company" },
  { name: "Seindonesia", src: "/partners/company-seindonesia-logo-full-version-tanpa-apostrophe-bg-hitam.webp", group: "company" },
  { name: "Tring!", src: "/partners/company-tring-horizontal-cmyk-fc-01.webp", group: "company" },
  { name: "Want Want", src: "/partners/company-logo-want-want-vector.webp", group: "company" },
  { name: "Medikids", src: "/partners/company-logo-medikids-red-ori.webp", group: "company" },
  { name: "Teh Botol Sosro", src: "/partners/company-logo-teh-botol-sosro.webp", group: "company" },
  { name: "Mustang 88 FM", src: "/partners/radio-img-3056.webp", group: "radio" },
  { name: "RCTI+", src: "/partners/radio-img-rcti.webp", group: "radio" },
  { name: "iNews", src: "/partners/radio-inews.webp", group: "radio" },
  { name: "Gen 98.7 FM", src: "/partners/radio-logo-gen-putih.webp", group: "radio", dark: true },
  { name: "Mustang 88 FM", src: "/partners/radio-logo-mustang-putih.webp", group: "radio", dark: true },
  { name: "BTV", src: "/partners/radio-logo-btv.webp", group: "radio" },
  { name: "BeritaSatu", src: "/partners/radio-logo-beritasatu.webp", group: "radio" },
  { name: "Jakarta Globe", src: "/partners/radio-logo-jakartaglobeid.webp", group: "radio" },
  { name: "TransTV", src: "/partners/radio-logotranstv.webp", group: "radio" },
  { name: "MNC University", src: "/partners/radio-mnc-university.webp", group: "radio" },
  { name: "Sindonews", src: "/partners/radio-sindonews.webp", group: "radio" },
  { name: "Global Radio", src: "/partners/radio-salinan-logo-global-radio-full-color-jakarta.webp", group: "radio" },
  { name: "V Radio", src: "/partners/radio-salinan-logo-v-radio-full-colour.webp", group: "radio" },
  { name: "Okezone", src: "/partners/radio-salinan-logo-okezone-com-full-color.webp", group: "radio" },
  { name: "Info Panggung", src: "/partners/media-info-panggung-typography-logo-1-1-1.webp", group: "media" },
  { name: "Info Konser", src: "/partners/media-info-konser.webp", group: "media" },
  { name: "Konser Indonesia", src: "/partners/media-konser-indonesia.webp", group: "media" },
  { name: "Konser Jabodetabek", src: "/partners/media-konser-jabodetabek.webp", group: "media" },
  { name: "InfoJKT24", src: "/partners/media-logo-infojkt24.webp", group: "media" },
  { name: "Popbela", src: "/partners/media-popbela-logo.webp", group: "media" },
  { name: "Telusur.co.id", src: "/partners/media-telusur-co-id.webp", group: "media" },
  { name: "Oppal", src: "/partners/media-logo-oppal.webp", group: "media" },
  { name: "Vidio", src: "/partners/media-logo-vidio.webp", group: "media" },
  { name: "Infipop", src: "/partners/media-logo-infipop-blue.svg", group: "media" },
  { name: "Urgenz", src: "/partners/media-urgenz.webp", group: "media" },
  { name: "Waktu Konser", src: "/partners/media-waktu-konser.webp", group: "media" },
  { name: "FOJB Wilayah III", src: "/partners/community-fojb-wilayah-iii.webp", group: "community" },
  { name: "Forum OSIS DKI Jakarta", src: "/partners/community-forum-osis-dki-jakarta.webp", group: "community" },
  { name: "Good News From Indonesia", src: "/partners/community-good-news-from-indonesia.webp", group: "community" },
  { name: "AIESEC Indonesia", src: "/partners/community-logo-aiesec-indonesia.webp", group: "community" },
  { name: "Gensmart", src: "/partners/community-logo-gensmart.webp", group: "community" },
  { name: "LUF Community", src: "/partners/community-luf-community-logo.webp", group: "community" },
  { name: "VDKATE", src: "/partners/community-logo-vdkate.webp", group: "community" },
  { name: "Youth Ranger Indonesia", src: "/partners/community-logo-youth-ranger-indonesia.webp", group: "community" },
  { name: "Persulungan", src: "/partners/community-logo-persulungan.webp", group: "community" },
  { name: "Mutual Friends", src: "/partners/community-mutual-friends-logo.webp", group: "community" },
  { name: "Power Mom", src: "/partners/community-power-mom-powermomcommunity-gmail-com.webp", group: "community" },
  { name: "Provoke! Youth Club", src: "/partners/community-provoke-youth-club-p-yc.webp", group: "community" },
  { name: "Sobat Stranger", src: "/partners/community-sobat-stranger-logo.webp", group: "community" },
  { name: "Teman Baru", src: "/partners/community-teman-baru-logo.webp", group: "community" },
  { name: "Teman Manusia", src: "/partners/community-teman-manusia.webp", group: "community" },
  { name: "WFC Journal", src: "/partners/community-wfc-journal-logo.webp", group: "community" },
  { name: "Generation Girl", src: "/partners/community-logo-generationgirl-vertical.webp", group: "community" },
];
