// Konten tambahan Nexuraverse: jenis event, alat pendukung, Guidebook, mockup dashboard,
// dan template event untuk alur Book a Demo. Copy tanpa tanda pisah panjang.
import type { FunId } from "@/components/FunIcon";
import type { SolutionSlug } from "./content";

/* ───────────── Untuk semua jenis event ───────────── */

export const eventTypes = {
  title: "Dibuat untuk semua jenis event",
  sub: "Dari pentas kampus 50 orang sampai festival puluhan ribu penonton, satu platform yang sama.",
  items: [
    { title: "Konser & festival", text: "Single show, festival multi-hari, area VIP, dan tenant.", icon: "mic" as FunId },
    { title: "Fun run & olahraga", text: "Kategori jarak, race pack, BIB, dan check-in peserta.", icon: "rocket" as FunId },
    { title: "Combat sports", text: "Fight card, ringside, kursi bernomor, dan crew pass.", icon: "trophy" as FunId },
    { title: "Kampus & pensi", text: "Harga pelajar, access code BEM/OSIS, dan distribusi lewat sekolah.", icon: "cap" as FunId },
    { title: "Konferensi & seminar", text: "Tiket bernama, sesi, workshop, dan sertifikat.", icon: "badge" as FunId },
    { title: "Komunitas & workshop", text: "Kelas rutin, meetup, RSVP gratis, dan membership.", icon: "people" as FunId },
    { title: "Pameran & expo", text: "Tiket harian, tiket terusan, booth sponsor, dan quest.", icon: "pin" as FunId },
    { title: "Teater & pertunjukan", text: "Denah kursi per tier, jadwal pertunjukan, dan add-on program.", icon: "seat" as FunId },
  ],
  alsoSell: ["parkir", "merchandise", "race pack", "voucher F&B", "shuttle", "loker", "meet & greet", "upgrade tiket"],
};

/* ───────────── Alat pendukung hari-H ───────────── */

export const tools = {
  title: "Alat pendukung hari-H",
  sub: "Selain sistemnya, kami siapkan perangkatnya. Tim kamu tinggal fokus ke penonton.",
  items: [
    {
      id: "scanner", title: "Scanner tiket & QR", lead: "Scan e-ticket dan wristband di gate.",
      uses: ["Scan QR e-ticket dan kode booking", "Validasi tiket langsung di layar, anti-duplikat", "Tetap jalan offline, sinkron saat online lagi"],
    },
    {
      id: "device", title: "Device operasional", lead: "HP dan tablet siap pakai untuk crew.",
      uses: ["Check-in peserta dari beberapa gate", "Jual tiket OTS dan add-on dengan QRIS", "Pantau data peserta dan transaksi di lapangan"],
    },
    {
      id: "band", title: "Wristband RFID/NFC", lead: "Gelang pintar per kategori tiket.",
      uses: ["Tap masuk dan keluar zona tanpa antre", "Warna dan akses berbeda per kategori", "Bisa dipakai untuk crew pass dan akreditasi"],
    },
  ],
};

/* ───────────── Guidebook ───────────── */

export type Guide = { slug: SolutionSlug; for: string; steps: { h: string; p: string }[]; benefits: Record<string, string>; faq: { q: string; a: string }[] };

export const guidebook = {
  title: "Guidebook",
  lead: "Cara kerja setiap solusi dan fitur Nexuraverse, langkah demi langkah, plus manfaatnya untuk event kamu. Baca di sini dulu sebelum tanya ke tim kami.",
  manual: "https://nexuratix.com/manual-book-creator",
  start: [
    { h: "Daftar akun creator", p: "Buat akun di creator.nexuratix.com dan lengkapi profil brand supaya terverifikasi." },
    { h: "Pilih template event", p: "Mulai dari template sesuai jenis event, lalu isi detail, lokasi, dan tiket." },
    { h: "Pilih paket solusi", p: "Aktifkan solusi yang kamu butuhkan. Solusi lain bisa ditambahkan kapan saja." },
    { h: "Publish & pantau", p: "Event tayang di nexuratix.com, penjualan dan check-in terpantau di satu dashboard." },
  ],
  guides: [
    {
      slug: "ticketing", for: "Semua event yang menjual tiket atau registrasi, dari 50 orang sampai festival.",
      steps: [
        { h: "Atur tiket & add-on", p: "Buat kategori tiket, kuota, harga bertahap, dan add-on berbayar dari dashboard." },
        { h: "Microsite tayang", p: "Halaman event otomatis jadi, lengkap dengan line-up, sponsor, galeri, dan FAQ." },
        { h: "Check-in hari-H", p: "Crew scan QR di beberapa gate, online maupun offline, dengan petunjuk wristband per kategori." },
        { h: "Laporan & payout", p: "Rekap penjualan real-time, export Excel, dan dana cair D+1." },
      ],
      benefits: {
        "Modular Modules": "Dashboard tidak penuh fitur yang tidak kamu pakai.",
        "Paid Add-ons": "Pendapatan tambahan dari merch, parkir, atau ringside tanpa sistem terpisah.",
        "Smart Pricing": "Penjualan awal lebih cepat lewat early bird dan bundling.",
        "Free Microsite": "Tidak perlu bayar vendor website.",
        "Offline Check-in": "Antrean gate tetap jalan walau sinyal hilang.",
        "Finance & Payout D+1": "Arus kas lebih sehat, dana tidak tertahan lama.",
        "OTS di Gate": "Kuota online dan offline tidak bentrok.",
        "Wristband per Kategori": "Crew tidak salah memberi gelang.",
        "Crew Pass & Accreditation": "Akses crew dan vendor tercatat rapi per zona.",
      },
      faq: [
        { q: "Berapa biaya untuk creator?", a: "Ticketing fee ditanggung pembeli, jadi tiket dan add-on diterima 100% oleh creator. Event gratis Rp0." },
        { q: "Bisa jual tiket di pintu?", a: "Bisa, lewat OTS di Gate dengan QRIS, memakai kuota yang sama dengan penjualan online." },
      ],
    },
    {
      slug: "gamification", for: "Event yang ingin penonton mengajak teman dan kembali di edisi berikutnya.",
      steps: [
        { h: "Nyalakan referral", p: "Tentukan target ajakan dan hadiahnya: cashback, voucher, atau upgrade." },
        { h: "Bagikan kartu share", p: "Pembeli mendapat SIM Share Card personal untuk IG Story dan WhatsApp." },
        { h: "Main di venue", p: "Penonton scan QR di booth sponsor, kumpulkan poin dan cap paspor." },
        { h: "Lihat peringkat", p: "Leaderboard pengajak dan agent, lalu bagikan hadiah ke yang teratas." },
      ],
      benefits: {
        "Referral Rewards": "Setiap pembeli bisa jadi penjual tiket berikutnya.",
        "Referral & Agent Leaderboard": "Kompetisi sehat yang mendorong penjualan.",
        "SIM Share Card": "Promosi organik dari pembeli sendiri.",
        "Digital Passport": "Alasan kuat untuk datang ke edisi berikutnya.",
        "Sponsor/Tenant Quests": "Sponsor dapat traffic dan data yang terukur.",
        "3D Venue & Seating": "Pembeli lebih yakin memilih kursi dan area.",
      },
      faq: [
        { q: "Siapa yang menanggung hadiah referral?", a: "Hadiah diambil dari sebagian harga tiket teman yang sudah dibayar, jadi tidak ada biaya di muka." },
      ],
    },
    {
      slug: "marketing", for: "Event yang butuh bantuan jualan dan ingin tahu kanal mana yang paling menghasilkan.",
      steps: [
        { h: "Buat link per kanal", p: "Setiap KOL, agent, komunitas, poster, dan iklan mendapat link atau QR sendiri." },
        { h: "Promosi bareng", p: "Tim Nexuratix ikut mempromosikan lewat Instagram, email blast, dan jaringan agent." },
        { h: "Pulihkan pembeli", p: "Promo code untuk segmen tertentu dan pengingat untuk checkout yang belum selesai." },
        { h: "Ukur hasilnya", p: "Laporan kunjungan, order, dan revenue per kanal, bisa diekspor kapan saja." },
      ],
      benefits: {
        "Promo di Kanal Nexuratix": "Jangkauan ke database pembeli Nexuratix.",
        "Desain Materi Promo": "Materi siap pakai tanpa menyewa desainer.",
        "Agent & Affiliate Links": "Komisi agent dihitung otomatis.",
        "Pre-registration & Presale": "Demand terukur sebelum tiket dibuka.",
        "Agent Dashboard": "Agent memantau penjualan sendiri tanpa tanya admin.",
        "Meta & TikTok Pixel": "Iklan lebih tepat sasaran dan hemat budget.",
        "Tracking Links & QR": "Tahu persis kanal mana yang menghasilkan tiket.",
        "IG Comment-to-DM": "Komentar langsung jadi calon pembeli.",
        "KOL & Ads Management": "Satu tim mengurus KOL dan iklan untukmu.",
        "Abandoned Cart Recovery": "Penjualan yang hampir hilang bisa kembali.",
        "Promo Code & Special Offer": "Harga khusus tanpa mengganggu harga umum.",
        "Laporan Detail & Export": "Data siap untuk laporan ke sponsor dan tim.",
      },
      faq: [
        { q: "Apakah wajib memakai jasa promosi Nexuratix?", a: "Tidak. Fitur tracking bisa dipakai sendiri, layanan promosi bisa ditambahkan kapan saja." },
      ],
    },
    {
      slug: "pentahelix", for: "Event yang butuh sponsor, izin, media, kampus, atau komunitas.",
      steps: [
        { h: "Ceritakan kebutuhan", p: "Isi profil event dan pihak mana yang ingin dilibatkan." },
        { h: "Dipertemukan", p: "Tim kami menghubungkan dengan sponsor, media, kampus, komunitas, dan dinas terkait." },
        { h: "Jalankan bersama", p: "Checklist izin, distribusi tiket kampus, dan aktivasi komunitas dipantau di satu tempat." },
        { h: "Laporan untuk partner", p: "Sponsor menerima laporan hasil supaya lebih mungkin kembali tahun depan." },
      ],
      benefits: {
        Government: "Perizinan lebih cepat dan jelas langkahnya.",
        Academia: "Penjualan ke pelajar dan mahasiswa lewat jalur resmi kampus.",
        "Sponsor & Tenant": "Pendanaan event dari sponsor yang cocok.",
        Community: "Penonton inti dari komunitas yang relevan.",
        Media: "Liputan dan promosi lewat media partner.",
      },
      faq: [
        { q: "Apakah ada biaya untuk pencocokan sponsor?", a: "Skemanya dibahas saat demo, menyesuaikan skala dan kebutuhan event." },
      ],
    },
    {
      slug: "cocreate", for: "Creator yang ingin membangun IP event jangka panjang bersama partner.",
      steps: [
        { h: "Kembangkan konsep", p: "Tentukan positioning, audiens, nama, dan identitas event bersama tim kami." },
        { h: "Rencanakan angka", p: "RAB per tipe event dan break-even yang ter-update dari penjualan." },
        { h: "Produksi", p: "Vendor dan produksi dari jaringan partner, rundown dan checklist di satu tempat." },
        { h: "Roll-out", p: "Edisi berikutnya dan multi-kota memakai playbook yang sama, dengan bagi hasil." },
      ],
      benefits: {
        "IP & Concept Development": "Event punya identitas yang kuat sejak awal.",
        "Event OS Lite": "Tahu kapan event mulai untung.",
        "Production Network": "Vendor terpercaya tanpa mencari dari nol.",
      },
      faq: [
        { q: "Bagaimana skema bagi hasilnya?", a: "Nexuratix ikut menanggung risiko lewat revenue share. Detailnya disepakati per proyek." },
      ],
    },
    {
      slug: "ai", for: "Semua creator, sebagai asisten di setiap solusi.",
      steps: [
        { h: "Beri perintah", p: "Ketik kebutuhanmu, misalnya buat voucher 20% untuk komunitas lari." },
        { h: "Cek preview", p: "AI menyiapkan draft perubahan beserta dampaknya." },
        { h: "Setujui", p: "Perubahan baru berlaku setelah kamu approve, sesuai role user." },
        { h: "Pembeli dilayani 24 jam", p: "AI Event Assistant menjawab pertanyaan pembeli di WhatsApp dan microsite." },
      ],
      benefits: {
        "AI Microsite Builder": "Halaman event siap dalam hitungan menit.",
        "AI Admin": "Pekerjaan admin berkurang, keputusan tetap di tanganmu.",
        "AI Event Assistant": "CS tidak kewalahan saat penjualan ramai.",
      },
      faq: [
        { q: "Apakah AI bisa memindahkan uang?", a: "Tidak. AI hanya bekerja sesuai izin role user dan tidak pernah memindahkan dana." },
      ],
    },
  ] as Guide[],
};

/* ───────────── Template event untuk Book a Demo ───────────── */

export type EventTemplate = { id: string; title: string; text: string; icon: FunId; tickets: string[]; addons: string[]; suggest: SolutionSlug[] };

export const templates: EventTemplate[] = [
  { id: "concert", title: "Konser", text: "Satu malam, satu panggung.", icon: "mic", tickets: ["Presale", "Reguler", "VIP"], addons: ["Merchandise", "Parkir"], suggest: ["ticketing", "marketing"] },
  { id: "festival", title: "Festival multi-hari", text: "Day pass, weekend pass, tenant.", icon: "confetti", tickets: ["Day pass", "Weekend pass", "VIP"], addons: ["Parkir", "Loker", "Voucher F&B"], suggest: ["ticketing", "gamification", "marketing", "pentahelix"] },
  { id: "run", title: "Fun run", text: "Kategori jarak dan race pack.", icon: "rocket", tickets: ["5K", "10K", "Half marathon"], addons: ["Jersey", "Race pack delivery"], suggest: ["ticketing", "gamification", "marketing"] },
  { id: "combat", title: "Combat sports", text: "Fight card dan ringside.", icon: "trophy", tickets: ["Tribun", "Ringside", "VIP table"], addons: ["Meet & greet", "Merchandise"], suggest: ["ticketing", "marketing"] },
  { id: "campus", title: "Pensi & event kampus", text: "Harga pelajar dan access code.", icon: "cap", tickets: ["Pelajar", "Umum", "Presale"], addons: ["Merchandise"], suggest: ["ticketing", "pentahelix", "gamification"] },
  { id: "conference", title: "Konferensi & seminar", text: "Tiket bernama dan workshop.", icon: "badge", tickets: ["Early bird", "Reguler", "Workshop"], addons: ["Sertifikat", "Makan siang"], suggest: ["ticketing", "ai"] },
  { id: "community", title: "Komunitas & workshop", text: "RSVP gratis atau kelas berbayar.", icon: "people", tickets: ["RSVP gratis", "Kelas"], addons: ["Kit workshop"], suggest: ["ticketing", "gamification"] },
  { id: "expo", title: "Pameran & expo", text: "Tiket harian dan booth sponsor.", icon: "pin", tickets: ["Harian", "Terusan"], addons: ["Parkir", "Audio guide"], suggest: ["ticketing", "gamification", "pentahelix"] },
  { id: "theater", title: "Teater & pertunjukan", text: "Kursi bernomor per tier.", icon: "seat", tickets: ["Balkon", "Mezzanine", "Orchestra"], addons: ["Buku program"], suggest: ["ticketing", "marketing"] },
];

/* ───────────── Mockup dashboard per solusi ───────────── */

export const dashIntro = {
  title: "Dashboard yang kamu dapat",
  sub: "Gambaran tampilan dashboard creator untuk solusi ini. Angka hanya contoh.",
};
