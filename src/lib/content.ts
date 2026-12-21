// Copy halaman, mengikuti sitemap Nexuratix:
//   /                                  Home
//   Nexuratix · sisi buyer
//     /events                          Explore Events
//     /events/[slug]                   Event Microsite
//     /tickets                         My Tickets & Referral
//     /checkout                        Checkout
//   Solution · Nexuraverse · sisi event creator
//     /nexuraverse                     ringkasan
//     /nexuraverse/ecosystem           Ecosystem Nexuraverse
//     /nexuraverse/solutions           6 Solutions
//     /nexuraverse/solutions/[slug]    detail tiap solusi
//   Footer: /about /contact /demo /faq /legal

export type NavItem = { no: string; label: string; href: string };
export type Stage = { roman: string; name: string; text: string };
export type SignKind = "paper" | "frame" | "dotted" | "glow";
export type Sign = { label: string; stage: number; kind: SignKind; icon: IconId };
export type IconId = "page" | "tag" | "grid" | "scan" | "wallet" | "badge" | "band" | "share" | "chat" | "pixel" | "spark" | "chart" | "search" | "cart" | "ticket" | "heart";
export type SceneId =
  | "ticketing" | "gamification" | "marketing" | "pentahelix" | "cocreate" | "ai"
  | "rancang" | "jual" | "tumbuh";
export type Motif = "stage" | "road" | "mic" | "screen" | "tent" | "wheel" | "cup";

export const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Book a Demo", href: "/demo" },
  { label: "FAQ", href: "/faq" },
  { label: "Legal", href: "/legal" },
];

/** Peta situs persis seperti diagram sitemap: dipakai menu, sub-nav, dan halaman Home. */
export const sitemap = {
  buyer: {
    label: "Nexuratix",
    side: "Sisi Buyer",
    href: "/events",
    pages: [
      { id: "explore", label: "Explore Events", href: "/events", icon: "search" as IconId },
      { id: "microsite", label: "Event Microsite", href: "/events/soundwave-fest", icon: "page" as IconId },
      { id: "tickets", label: "My Tickets & Referral", href: "/tickets", icon: "ticket" as IconId },
      { id: "checkout", label: "Checkout", href: "/checkout", icon: "cart" as IconId },
    ],
  },
  creator: {
    label: "Solution · Nexuraverse",
    side: "Sisi Event Creator",
    href: "/nexuraverse",
    pages: [
      { id: "ecosystem", label: "Ecosystem Nexuraverse", href: "/nexuraverse/ecosystem", icon: "grid" as IconId },
      { id: "solutions", label: "6 Solutions", href: "/nexuraverse/solutions", icon: "spark" as IconId },
    ],
  },
};
export type SitemapPageId = "explore" | "microsite" | "tickets" | "checkout" | "ecosystem" | "solutions";

export const contact = {
  email: "support@nexuratix.com",
  phone: "+62 851-2334-0467",
  address: "CFX Tower, Jl. Gatot Subroto, Jakarta Selatan 12950",
};
export const copyright = "© 2026 Nexuratix — PT Nexa Digital Setya";
export const tagline = "The trusted event ticketing platform for Indonesian communities. Discover, create, and celebrate your best moments.";
/** Topik CS WhatsApp (sumber: widget CS di nexuratix.com). */
export const csTopics = [
  { label: "Tanya soal tiket", note: "Pembelian & e-ticket", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27d%20like%20to%20ask%20about%20tickets." },
  { label: "Masalah pembayaran", note: "Transaksi gagal / belum terkonfirmasi", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27m%20having%20a%20payment%20issue." },
  { label: "Jadi creator", note: "Daftar & buat event di Nexuratix", href: "https://wa.me/6285123340467?text=Hi%20Nexuratix%2C%20I%27m%20interested%20in%20becoming%20a%20Creator." },
];
export const validateUrl = "https://nexuratix.com/validasi-tiket";

/* ───────────── Buyer ───────────── */

export const buyer = {
  nav: [
    { no: "/01", label: "Explore Events", href: "#explore" },
    { no: "/02", label: "Kenapa Nexuratix", href: "#fitur" },
    { no: "/03", label: "Cara beli", href: "#cara-beli" },
  ] as NavItem[],
  switchTo: { label: "Untuk creator", href: "/nexuraverse" },
  home: { label: "Home", href: "/" },
  heroTitle: ["Temukan event yang", "bikin kamu datang lagi"],
  intro:
    "Nexuratix, tempat terbaik untuk mencari tiket event. Temukan konser, fun run, combat sports, sampai pensi kampus. Bayar dengan cara favoritmu, lalu tunjukkan e-ticket di gate, semuanya dari satu akun.",
  exploreTitle: "Explore Events",
  exploreSub: "Lagi rame minggu ini. Cari berdasarkan nama, kota, atau kategori.",
  categories: ["Semua", "Musik", "Lari", "Komedi", "Esports", "Pameran"],
  features: [
    { no: "/01", title: "Event Microsite", text: "Line-up, venue, seat map, dan tiket dalam satu halaman per event.", mock: "microsite", href: "/events/soundwave-fest" },
    { no: "/02", title: "Checkout", text: "Bayar dengan cara favoritmu: ratusan opsi dari QRIS, virtual account seluruh bank, hingga e-wallet populer, semua dalam satu checkout.", mock: "checkout", href: "/checkout" },
    { no: "/03", title: "My Tickets", text: "Semua e-ticket tersimpan dan tetap bisa di-scan walau sinyal hilang.", mock: "tickets", href: "/tickets" },
    { no: "/04", title: "Referral", text: "Bagikan link-mu dan dapat reward setiap teman ikut beli tiket.", mock: "referral", href: "/tickets#referral" },
  ] as { no: string; title: string; text: string; mock: "microsite" | "checkout" | "tickets" | "referral"; href: string }[],
  journeyTitle: "Dari scroll sampai sing-along",
  stages: [
    { roman: "I", name: "Temukan", text: "Cari event dari kota, tanggal, atau artis favoritmu." },
    { roman: "II", name: "Checkout", text: "Pilih kategori tiket, bayar dalam hitungan detik." },
    { roman: "III", name: "Gate", text: "Tunjukkan e-ticket, scan, terima wristband, masuk." },
    { roman: "IV", name: "Kenangan", text: "Kumpulkan stamp passport dan ajak teman ke event berikutnya." },
  ] as Stage[],
  signs: [
    { label: "Explore Events", stage: 0, kind: "paper", icon: "search" },
    { label: "Event Microsite", stage: 0, kind: "paper", icon: "page" },
    { label: "Seat Map 3D", stage: 0, kind: "paper", icon: "grid" },
    { label: "QRIS & E-wallet", stage: 1, kind: "frame", icon: "wallet" },
    { label: "Virtual Account", stage: 1, kind: "frame", icon: "cart" },
    { label: "E-ticket Instan", stage: 1, kind: "frame", icon: "ticket" },
    { label: "Offline Check-in", stage: 2, kind: "dotted", icon: "scan" },
    { label: "Wristband Kategori", stage: 2, kind: "dotted", icon: "band" },
    { label: "OTS di Gate", stage: 2, kind: "dotted", icon: "tag" },
    { label: "Digital Passport", stage: 3, kind: "glow", icon: "badge" },
    { label: "Referral Rewards", stage: 3, kind: "glow", icon: "share" },
    { label: "SIM Share Card", stage: 3, kind: "glow", icon: "heart" },
  ] as Sign[],
  street: { title: "Sampai ketemu di gate", cta: "Cari event", href: "/events#explore" },
  tiers: [
    { id: "presale", name: "Presale", note: "Kuota terbatas, harga terendah.", mult: 1 },
    { id: "reguler", name: "Reguler", note: "Akses festival area.", mult: 1.35 },
    { id: "vip", name: "VIP", note: "Area depan panggung, jalur masuk khusus, merch.", mult: 2.4 },
  ],
};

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

export const creator = {
  nav: [
    { no: "/01", label: "6 Solusi", href: "#solusi" },
    { no: "/02", label: "Ecosystem", href: "#ecosystem" },
    { no: "/03", label: "Cara kerja", href: "#cara-kerja" },
  ] as NavItem[],
  switchTo: { label: "Cari event", href: "/events" },
  heroTitle: ["Partner teknologi untuk", "event yang terus tumbuh"],
  intro:
    "The Tech Partner for Creator Experience and Growth. Nexuraverse membantu event creator (promotor, EO, komunitas, kampus, dan pemilik IP) menjual lebih banyak, menjalankan event lebih ringan, dan membuat penonton kembali lagi.",
  solutionsTitle: "6 Solutions",
  solutionsSub: "Enam solusi modular di tiga pilar: Event Management, Marketing & Selling, dan Customer Experience, dengan AI Partner di dalam semuanya.",
  solutions: [
    { no: "/01", title: "Ticketing Platform", text: "Organizers receive 100%. Tiket modular dari 50 tamu sampai festival, scan tetap jalan saat sinyal hilang.", scene: "ticketing" },
    { no: "/02", title: "Gamification & Experience", text: "Fans that bring fans. Referral, passport, dan quest yang loyalitasnya menempel ke IP event-mu.", scene: "gamification" },
    { no: "/03", title: "Marketing & Selling", text: "We sell with you, not just for you. Setiap KOL, poster, dan agent punya link yang terlacak.", scene: "marketing" },
    { no: "/04", title: "Pentahelix Partnership", text: "A network from day one: pemerintah, akademisi, bisnis, komunitas, dan media.", scene: "pentahelix" },
    { no: "/05", title: "Co-Create Event", text: "A partner with skin in the game. Bangun IP event bersama, dari konsep sampai multi-kota.", scene: "cocreate" },
    { no: "/06", title: "AI Partner", text: "AI does the work, humans approve. Admin dikerjakan AI, keputusan tetap di tim kamu.", scene: "ai" },
  ] as { no: string; title: string; text: string; scene: SceneId }[],
  ecoTitle: "Bagaimana Nexuraverse menumbuhkan event",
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
    { label: "Finance & Payout D+2", stage: 1, kind: "frame", icon: "wallet" },
    { label: "Crew Pass", stage: 1, kind: "frame", icon: "badge" },
    { label: "Referral & Agent", stage: 2, kind: "dotted", icon: "share" },
    { label: "WA Checkout Recovery", stage: 2, kind: "dotted", icon: "chat" },
    { label: "Meta & TikTok Pixel", stage: 2, kind: "dotted", icon: "pixel" },
    { label: "Sponsor/Tenant Quests", stage: 2, kind: "dotted", icon: "badge" },
    { label: "AI Sales Alert", stage: 3, kind: "glow", icon: "spark" },
    { label: "AI Microsite Builder", stage: 3, kind: "glow", icon: "page" },
    { label: "AI Event Assistant", stage: 3, kind: "glow", icon: "chat" },
    { label: "Sponsor Deck & ROI", stage: 3, kind: "glow", icon: "chart" },
  ] as Sign[],
  howTitle: "Cara kerja",
  howSub: "Rancang dulu, jual dengan cepat, lalu tumbuh di atas apa yang sudah jalan.",
  how: [
    { no: "/01", title: "Rancang", text: "Kita mulai dari konsep, kategori tiket, harga, dan partner, lalu susun modul yang pas.", scene: "rancang" },
    { no: "/02", title: "Jual", text: "Microsite tayang, presale dibuka, dan referral jalan sejak hari pertama.", scene: "jual" },
    { no: "/03", title: "Tumbuh", text: "Event pertama tetap jalan sementara edisi berikutnya disiapkan di atas datanya.", scene: "tumbuh", wide: true },
  ] as { no: string; title: string; text: string; scene: SceneId; wide?: boolean }[],
  street: { title: "Bawa event-mu, kami siapkan panggungnya", cta: "Book a Demo", href: "/demo" },
};

/* ───────────── Home ───────────── */

export const home = {
  nav: [
    { no: "/01", label: "Cari event", href: "/events" },
    { no: "/02", label: "Nexuraverse", href: "/nexuraverse" },
    { no: "/03", label: "FAQ", href: "#faq" },
    { no: "/04", label: "Kontak", href: "#kontak" },
  ] as NavItem[],
  heroTitle: ["Your Partner for", "Experience & Growth"],
  intro:
    "The trusted event ticketing platform for Indonesian communities. Penonton menemukan event dan checkout dalam hitungan detik. Event creator menjual lebih banyak dan menjalankan event lebih ringan bersama Nexuraverse dan AI Partner.",
  partnersLabel: "Dipercaya brand, media, dan komunitas partner Nexuratix",
  partners: ["Citilink", "TIKI", "Medikids", "Bobobox", "Domino's Pizza", "Yupi", "Paragon Corp", "SalingJaga", "Tring!", "RCTI+", "iNews", "Trans7", "TransTV", "Sindonews", "MNC University", "Telusur.co.id", "BTV", "Gen FM"],
  sidesTitle: "Dua sisi, satu ekosistem",
  sidesSub: "Nexuratix untuk kamu yang datang ke event. Nexuraverse untuk kamu yang membuatnya.",
  sides: [
    {
      who: "Nexuratix · Sisi buyer",
      title: "Temukan event, amankan tiketmu",
      motif: "stage" as Motif,
      seed: 7,
      items: [
        { label: "Explore Events", href: "/events#explore" },
        { label: "Event Microsite", href: "/events/soundwave-fest" },
        { label: "My Tickets & Referral", href: "/tickets" },
        { label: "Checkout", href: "/checkout" },
      ],
      cta: { label: "Cari event", href: "/events" },
    },
    {
      who: "Nexuraverse · Sisi event creator",
      title: "The Tech Partner for Creator Experience and Growth",
      scene: "cocreate" as SceneId,
      items: [
        { label: "Ecosystem Nexuraverse", href: "/nexuraverse/ecosystem" },
        { label: "6 Solutions", href: "/nexuraverse/solutions" },
        { label: "AI Partner", href: "/nexuraverse/solutions/ai" },
        { label: "Cara kerja", href: "/nexuraverse#cara-kerja" },
      ],
      cta: { label: "Book a Demo", href: "/demo" },
    },
  ],
  facts: [
    { big: "D+2", text: "Payout ke rekeningmu setelah penjualan" },
    { big: "100%", text: "Tiket & add-on untuk event creator, fee ditanggung pembeli" },
    { big: "0 sinyal", text: "Check-in offline tetap jalan di gate" },
    { big: "1 link", text: "Microsite gratis untuk setiap event" },
  ],
  teaserTitle: "Lagi rame minggu ini",
  teaserSub: "Konser, lari, stand-up, sampai pameran.",
  faqTitle: "Pertanyaan yang sering masuk",
  faqSub: "Belum ketemu jawabannya? CS kami siap bantu lewat WhatsApp untuk urusan tiket & pembayaran.",
  faq: [
    { q: "Metode pembayaran apa saja yang tersedia?", a: "QRIS, virtual account dari seluruh bank, dan e-wallet populer. Semua tersedia dalam satu halaman checkout." },
    { q: "Kapan dana penjualan tiket masuk ke rekening creator?", a: "Payout diproses D+2 setelah penjualan melalui modul Finance & Payout." },
    { q: "Apakah check-in tetap bisa jalan tanpa internet?", a: "Bisa. Offline Check-in memungkinkan crew scan tiket di gate walau sinyal hilang, lalu data tersinkron saat online lagi." },
    { q: "Bagaimana cara menjadi creator di Nexuratix?", a: "Daftar akun creator (± 2 menit), buat event dengan poster, lokasi, dan kategori tiket (± 5 menit), lalu publish. Panduan lengkapnya ada di Manual Book Creator. Kalau ingin dibantu memilih modul, book a demo dengan tim Nexuraverse." },
    { q: "Siapa yang menanggung ticketing fee?", a: "Pembeli. Tiket dan add-on diterima 100% oleh event creator, dan event gratis tidak dikenai biaya (Rp0)." },
    { q: "Bagaimana memastikan tiket saya asli?", a: "Gunakan Cek Tiket di nexuratix.com/validasi-tiket. Masukkan QR code, kode booking (contoh: BK-XXXX), atau ID tiket dari email konfirmasi." },
    { q: "Saya punya kendala soal tiket. Hubungi siapa?", a: "CS Nexuratix melayani pertanyaan seputar tiket dan pembayaran lewat WhatsApp. Untuk urusan event atau konten, hubungi admin event terkait." },
    { q: "Apakah semua solusi wajib dipakai?", a: "Tidak. Keenam solusi bersifat modular: mulai dari ticketing, lalu tambahkan marketing, gamification, atau AI Partner saat dibutuhkan." },
  ],
  street: { title: "Bawa event-mu, kami siapkan panggungnya", cta: "Book a Demo", href: "/demo" },
};

/* ───────────── Nexuraverse: Ecosystem & 6 Solutions ─────────────
   Sumber: dokumen Nexuratix Product Hub 2027 (Solution Framework).
   Status fitur: "live" = sudah ada sekarang; "Q1"–"Q4" = roadmap 2027. */

export const ecosystem = {
  title: "Ecosystem Nexuraverse",
  tagline: "The Tech Partner for Creator Experience and Growth",
  intro:
    "Nexuratix membantu event creator (promotor, EO, komunitas, kampus, dan pemilik IP) menjual lebih banyak, menjalankan event lebih ringan, dan membuat penonton kembali lagi. Tiga pilar kerja, satu fondasi AI.",
  pillars: [
    { id: "management", no: "/01", title: "Event Management", icon: "grid" as IconId, text: "Event jalan rapi dari perencanaan sampai pencairan dana.", solutions: ["ticketing", "cocreate"] },
    { id: "marketing", no: "/02", title: "Marketing & Selling", icon: "share" as IconId, text: "Tiket laku lebih cepat, setiap rupiah promo terlacak.", solutions: ["marketing", "pentahelix"] },
    { id: "experience", no: "/03", title: "Customer Experience", icon: "heart" as IconId, text: "Penonton senang, berbagi, dan kembali ke event berikutnya.", solutions: ["gamification"] },
  ],
  base: {
    title: "AI Partner",
    text: "AI yang mengerjakan admin, manusia yang menyetujui. AI Partner bukan pilar keempat: ia bekerja di dalam semua solusi lain.",
    solution: "ai",
  },
  audience: ["Fun run", "Combat sports", "Festival & konser 1.000–20.000 pax", "Event kampus & pensi", "Komunitas", "Pemilik IP event"],
  /** Perjalanan event creator, enam tahap (Product Hub: Organizer journey). */
  journey: [
    { no: "01", stage: "Kenal & pilih platform", doing: "Bandingkan fee, fitur, dan testimoni.", answer: "Rate card yang jelas, SLA support, dan studi kasus." },
    { no: "02", stage: "Rencana event", doing: "RAB, cari venue, izin, dan talent.", answer: "Event OS Lite: RAB, break-even, rundown, checklist izin." },
    { no: "03", stage: "Setup", doing: "Kategori tiket, formulir, add-on, dan microsite.", answer: "Dashboard modular, template per tipe event, AI Microsite Builder." },
    { no: "04", stage: "Jualan", doing: "Promo, KOL, agent, pantau penjualan.", answer: "Referral, WhatsApp checkout recovery, agent dashboard, pixel." },
    { no: "05", stage: "Hari-H", doing: "Check-in, wristband, dan crew.", answer: "Scan multi-gate offline, OTS di gate, crew pass QR." },
    { no: "06", stage: "Setelah event", doing: "Payout, laporan, sponsor, evaluasi.", answer: "Payout D+2, laporan real-time, sponsor report, database penonton." },
  ],
};

/** Masalah yang paling sering dihadapi event creator (Product Hub: pain point exploration). */
export const pains = [
  { who: "Event creator", pain: "Penjualan lambat di minggu awal, baru ketahuan telat.", fix: "AI Sales Alert, referral rewards, WhatsApp recovery", href: "/nexuraverse/solutions/ai" },
  { who: "Event creator", pain: "Jualan sendirian, platform cuma jual tiket.", fix: "Agent dashboard dengan komisi otomatis", href: "/nexuraverse/solutions/marketing" },
  { who: "Event creator", pain: "RAB, rundown, dan checklist izin tersebar di Excel dan grup WA.", fix: "Event OS Lite", href: "/nexuraverse/solutions/cocreate" },
  { who: "Event creator", pain: "Laporan ke sponsor dirakit manual dan telat.", fix: "Sponsor quest + laporan otomatis", href: "/nexuraverse/solutions/gamification" },
  { who: "Pembeli", pain: "Checkout lama, VA kedaluwarsa, keranjang ditinggal.", fix: "WhatsApp checkout recovery", href: "/nexuraverse/solutions/marketing" },
  { who: "Crew gate", pain: "Sinyal hilang di venue, antrean menumpuk.", fix: "Scan multi-gate offline + OTS di gate", href: "/nexuraverse/solutions/ticketing" },
];

/** Mulai jadi creator (sumber: nexuratix.com/become-creator). */
export const becomeCreator = {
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
  register: "https://creator.nexuratix.com/daftar",
  manual: "https://nexuratix.com/manual-book-creator",
  modules: ["Pendaftaran & masuk akun", "Dashboard creator", "Membuat & mengelola event", "Kategori tiket", "Data pengunjung", "Check-in tiket", "Laporan penjualan", "Voucher promosi", "Penarikan dana", "Manajemen staff", "Custom order", "Broadcast email", "Formulir tambahan", "Profil creator"],
};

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

export const statusLabel = (s: FeatureStatus) => (s === "live" ? "Live" : `Segera · ${s} 2027`);

export const solutions: Solution[] = [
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
      { name: "Finance & Payout D+2", text: "Laporan real-time, export Excel, dan payout D+2.", status: "live" },
      { name: "OTS di Gate", text: "Jual di pintu pakai QRIS dari kuota yang sama dengan penjualan online.", status: "Q2" },
      { name: "Wristband per Kategori", text: "Petugas tahu gelang mana yang diberikan langsung di layar scan, plus laporan tiket ditolak per alasan.", status: "Q2" },
      { name: "Crew Pass & Accreditation", text: "Jenis pass, zona, hari, dan log masuk-keluar di scanner yang sama.", status: "Q3" },
    ],
  },
  {
    slug: "gamification", no: "2", title: "Gamification & Experience", pillar: "Customer Experience", scene: "gamification",
    lead: "Penonton ikut “main” sebelum, saat, dan sesudah event, sehingga mereka membawa teman dan kembali ke event berikutnya. Loyalitasnya menempel ke IP event creator, bukan ke platform.",
    usp: [
      { h: "Fans that bring fans", p: "Referral bertingkat yang mengembalikan sebagian harga tiket." },
      { h: "Loyalty owned by the event creator", p: "Paspor, badge, dan membership atas nama brand event." },
      { h: "Sponsor-funded fun", p: "Experience, aktivasi, dan branding yang bisa digarap bersama sponsor sebagai added value." },
    ],
    features: [
      { name: "Referral Rewards", text: "Tiga target, cashback atau voucher otomatis dari order teman yang sudah dibayar.", status: "Q1" },
      { name: "Referral & Agent Leaderboard", text: "Peringkat pengajak dan agent per event, dengan hadiah upgrade atau merch.", status: "Q2" },
      { name: "SIM Share Card", text: "SIM (Surat Izin Mewarnai): kartu share personal berisi nama, kategori tiket, dan warna event untuk IG Story & WA.", status: "Q2" },
      { name: "Digital Passport", text: "Kumpulkan cap per edisi atau roadshow, buka hadiah di target tertentu.", status: "Q3" },
      { name: "Sponsor/Tenant Quests", text: "Scan QR di booth sponsor untuk poin; datanya masuk laporan sponsor.", status: "Q3" },
      { name: "3D Venue & Seating", text: "Denah venue 3D, pilih kursi, dan mockup booth sponsor.", status: "Q4" },
      { name: "Post-event Engagement", text: "Galeri & aftermovie di microsite dan survei kepuasan (live), skor NPS antaredisi (Q3).", status: "live" },
    ],
  },
  {
    slug: "marketing", no: "3", title: "Marketing & Selling", pillar: "Marketing & Selling", scene: "marketing",
    lead: "Nexuratix ikut menjual tiket bersama event creator lewat kanal sendiri, jaringan agent, dan otomasi WhatsApp, dengan setiap kanal terlacak sampai ke penjualan.",
    usp: [
      { h: "We sell with you, not just for you", p: "Promosi di kanal Nexuratix dan jaringan agent/KOL, bukan hanya halaman jualan." },
      { h: "Every rupiah tracked", p: "Setiap KOL, poster, agent, dan iklan punya link sendiri, jadi kelihatan mana yang menghasilkan tiket." },
    ],
    features: [
      { name: "Promo di Kanal Nexuratix", text: "Feed & story Instagram serta email blast ke database pembeli.", status: "live", kind: "Service" },
      { name: "Desain Materi Promo", text: "Banner promo dengan gaya doodle khas Nexuratix.", status: "live", kind: "Service" },
      { name: "Agent & Affiliate Links", text: "Lacak penjualan dari KOL, komunitas, dan agent.", status: "live", kind: "Feature" },
      { name: "WA Checkout Recovery", text: "Pengingat WhatsApp untuk VA/QRIS kedaluwarsa dan keranjang yang ditinggal.", status: "Q1", kind: "Feature" },
      { name: "Pre-registration & Presale", text: "Daftar sejak pengumuman, presale untuk yang terdaftar; total pendaftar jadi patokan demand.", status: "Q1", kind: "Feature" },
      { name: "Agent Dashboard", text: "Pendaftaran agent, link, rekap, dan statement komisi otomatis.", status: "Q2", kind: "Feature" },
      { name: "Meta & TikTok Pixel", text: "Meta pixel + Conversions API dan TikTok pixel; pasang sekali per brand, purchase dikirim dari server.", status: "Q2", kind: "Feature" },
      { name: "Tracking Links & QR", text: "Kunjungan, order, dan revenue per KOL, poster, atau media.", status: "Q2", kind: "Feature" },
      { name: "IG Comment-to-DM", text: "Komentar dengan kata kunci dibalas link tiket lewat DM.", status: "Q3", kind: "Feature" },
      { name: "KOL & Ads Management", text: "Kelola KOL dan iklan berbayar atas nama event creator.", status: "Q2", kind: "Service" },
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
      { name: "Government", text: "Checklist izin keramaian & venue, pendampingan pengurusan, dan hubungan dengan dinas terkait.", status: "Q2", kind: "Service" },
      { name: "Academia", text: "Distribusi tiket lewat kampus/sekolah, access code harga pelajar, kolaborasi BEM/OSIS.", status: "Q1", kind: "Service" },
      { name: "Sponsor & Tenant", text: "Pencocokan sponsor dan tenant, dari proposal sampai laporan hasil.", status: "Q2", kind: "Service" },
      { name: "Community", text: "Aktivasi komunitas dan jaringan agent.", status: "Q2", kind: "Service" },
      { name: "Media", text: "Paket media partner online dan offline.", status: "Q1", kind: "Service" },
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
      { name: "Event OS Lite", text: "RAB per tipe event, break-even live dari penjualan, rundown, checklist dan izin.", status: "Q2", kind: "Feature" },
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
      { name: "AI Sales Alert", text: "Deteksi penjualan yang melambat dan beri saran aksi.", status: "live" },
      { name: "AI Microsite Builder", text: "Brief atau foto poster menjadi landing page siap publish.", status: "Q1" },
      { name: "AI Admin", text: "Tanya penjualan, buat voucher dan access code, ubah kuota & harga, draft broadcast. Semua dengan preview + approve.", status: "Q2" },
      { name: "AI Event Assistant", text: "Chat WhatsApp dan microsite untuk pembeli: FAQ, handoff ke admin, info hotel, parkir, rombongan, sampai link checkout.", status: "Q1" },
      { name: "AI Sponsor Deck & ROI Report", text: "Proposal sponsor per kategori brand dan laporan hasil pasca-event.", status: "Q3" },
    ],
  },
];

/* ───────────── My Tickets & Referral (contoh akun) ───────────── */

export const account = {
  name: "Dita",
  tickets: [
    { slug: "soundwave-fest", tier: "VIP", gate: "Gate B", seat: "Festival · Depan", code: "NX-7Q4K-2291", status: "Siap di-scan" },
    { slug: "jakarta-night-run", tier: "Reguler", gate: "Start Line", seat: "Bib 10K-0457", code: "NX-3M8D-0457", status: "Siap di-scan" },
  ],
  passport: [
    { label: "Soundwave '26", got: true },
    { label: "Night Run '26", got: true },
    { label: "Indie Day", got: true },
    { label: "Esports Cup", got: false },
    { label: "Pasar Malam", got: false },
    { label: "Kopi Nusantara", got: false },
  ],
  referral: { link: "nexuratix.com/r/dita-sw", joined: 3, goal: 5, reward: "Rp 75.000", friends: ["Raka", "Sinta", "Bima"] },
};

/* ───────────── Halaman footer ───────────── */

export const pages = {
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
    lead: "Ceritakan event-mu. Tim Nexuraverse akan menghubungi dalam satu hari kerja untuk sesi demo 30 menit.",
    scales: ["< 500 penonton", "500–5.000", "5.000–20.000", "> 20.000"],
  },
};

/** Angka bercincin (RingStats). Sisi creator: dari Product Hub; sisi buyer: alur pembelian. */
export const creatorRings = {
  title: "Dibangun untuk event yang serius",
  kicker: "<b>Empat</b> angka yang kami pegang",
  items: [
    { value: "100", unit: "%", label: "Pendapatan tiket ke creator", text: "Ticketing fee ditanggung pembeli. Tiket dan add-on 100% ke event creator.", icon: "wallet", alt: "chart", fill: 1, tone: "lime" },
    { value: "D+2", label: "Payout setelah event", text: "Dana cair dua hari kerja setelah event selesai, lengkap dengan laporan.", icon: "badge", alt: "wallet", fill: 0.85, tone: "lime" },
    { value: "6", label: "Solusi dalam satu ekosistem", text: "Ticketing, gamification, marketing, pentahelix, co-create, dan AI Partner.", icon: "grid", alt: "spark", fill: 0.66, tone: "blue" },
    { value: "14", label: "Modul manual book", text: "Panduan langkah demi langkah dari daftar sampai laporan penjualan.", icon: "page", alt: "search", fill: 0.5, tone: "amber" },
  ],
} as const;

export const buyerRings = {
  title: "Beli tiket tanpa drama",
  kicker: "<b>Empat</b> hal yang bikin tenang",
  items: [
    { value: "3", label: "Cara bayar favorit", text: "QRIS, virtual account, atau e-wallet. Pilih yang paling cepat buat kamu.", icon: "wallet", alt: "cart", fill: 0.75, tone: "lime" },
    { value: "15", unit: "mnt", label: "Tiket ditahan saat checkout", text: "Kursi kamu aman selama 15 menit sambil menyelesaikan pembayaran.", icon: "ticket", alt: "badge", fill: 0.6, tone: "amber" },
    { value: "1", label: "Akun untuk semua tiket", text: "E-ticket, riwayat, dan poin referral tersimpan di My Tickets.", icon: "heart", alt: "share", fill: 1, tone: "lime" },
    { value: "QR", label: "Tunjukkan di gate", text: "Tanpa cetak. Scan QR di HP, langsung masuk.", icon: "scan", alt: "band", fill: 0.9, tone: "blue" },
  ],
} as const;
