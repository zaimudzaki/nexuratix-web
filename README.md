# Nexuratix Web

Website Nexuratix: platform tiket event (sisi **buyer**) dan **Nexuraverse**, solusi teknologi untuk event creator (sisi **creator**).

Dibangun dengan **React 19 + TypeScript + Vite + React Router**. Tidak ada framework server dan tidak butuh backend untuk jalan: hasil build-nya file statis biasa.

## Mulai

Butuh **Node.js 20.19+** (disarankan Node 22 LTS).

```bash
git clone https://github.com/zaimudzaki/nexuratix-web.git
cd nexuratix-web
npm install
npm run dev
```

Buka `http://localhost:5173`. Folder `node_modules` sengaja tidak ikut di repo, jadi `npm install` wajib dijalankan sekali setelah clone.

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server development dengan hot reload |
| `npm run build` | Cek TypeScript lalu build produksi ke `dist/` |
| `npm run preview` | Jalankan hasil build `dist/` secara lokal |
| `npm run typecheck` | Cek TypeScript saja |
| `npm run figma:export` | Ekspor ilustrasi, ikon, dan logo jadi SVG berlayer untuk Figma (lihat bawah) |

## Halaman (sitemap)

| URL | File | Sisi |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Home |
| `/events` | `EventsPage.tsx` | Buyer: Explore Events |
| `/events/:slug` | `EventMicrositePage.tsx` | Buyer: Event Microsite |
| `/tickets` | `TicketsPage.tsx` | Buyer: My Tickets & Referral |
| `/checkout` | `CheckoutPage.tsx` | Buyer: Checkout (`?event=…&tier=…`) |
| `/nexuraverse` | `NexuraversePage.tsx` | Creator: Nexuraverse |
| `/nexuraverse/ecosystem` | `EcosystemPage.tsx` | Creator: Ecosystem |
| `/nexuraverse/solutions` | `SolutionsPage.tsx` | Creator: 6 Solutions |
| `/nexuraverse/solutions/:slug` | `SolutionDetailPage.tsx` | Creator: detail solusi |
| `/about`, `/contact`, `/demo`, `/faq`, `/legal` | `AboutPage.tsx` dst. | Halaman footer |
| `/motion` | `MotionKitPage.tsx` | Motion Kit: spesifikasi transisi & micro-motion |
| lainnya | `NotFoundPage.tsx` | 404 |

Routing ada di `src/App.tsx`.

## Struktur folder

```
src/
├─ main.tsx              entry: font + CSS global + <App/>
├─ App.tsx               peta URL → halaman
├─ pages/                satu file per halaman
├─ components/           section & UI (Hero, Mast, Explore, Checkout, …)
│  └─ xp/                lapisan motion & interaksi (transisi, preloader, stiker, smooth scroll, …)
├─ lib/
│  ├─ content.ts         SEMUA teks & data (event, solusi, FAQ, kontak, sitemap)
│  ├─ paint.ts           primitif gambar canvas (langit, bukit, gedung, kerumunan, lampu)
│  ├─ stage.ts           panggung festival (hero & footer)
│  ├─ scenes.ts          ilustrasi kartu solusi & poster event
│  ├─ nx.ts              elemen kota tiket (gate, tram, tower)
│  ├─ useCanvas.ts       hook canvas: ukuran, animasi, pause saat tidak terlihat
│  ├─ fx.ts              script <head> untuk preloader & transisi
│  └─ logo.ts            path SVG logo resmi
└─ styles/globals.css    seluruh styling (palet, layout, motion)
scripts/figma/           ekspor ilustrasi canvas → SVG berlayer untuk Figma
public/                  favicon, aturan redirect hosting
```

## Hal penting untuk engineer

### 1. Konten & data masih contoh
Semua isi ada di `src/lib/content.ts`. Event, harga, tier tiket, data akun di My Tickets, statistik, dan logo partner masih **data contoh**. Yang perlu disambungkan ke backend Nexuratix:

- **Daftar & detail event**: `events` di `content.ts`, dipakai `Explore`, `Teaser`, `Lineup`, dan `EventMicrositePage`. Ganti dengan fetch ke API event.
- **Checkout** (`components/Checkout.tsx`): form-nya baru validasi di sisi klien lalu menampilkan status sukses. Sambungkan ke payment gateway / API order.
- **My Tickets & Referral** (`pages/TicketsPage.tsx`, `account` di `content.ts`): data user, e-ticket, QR, dan poin masih statis. Butuh login + API tiket.
- **Book a Demo** (`components/DemoForm.tsx`): sekarang membuka email (`mailto:`). Ganti dengan API / CRM.
- **Langganan kabar presale** (`components/xp/StickerPit.tsx`): form belum mengirim ke mana pun.
- **Pencarian event** (`components/Explore.tsx`): filter di sisi klien atas data contoh.

### 2. Navigasi sengaja muat ulang halaman penuh
Link memakai `<a href>` biasa, bukan `<Link>` React Router. Ini **disengaja**: preloader, tirai transisi antar halaman (`components/xp/PageFx.tsx`), dan efek scroll dirancang berjalan sekali per pemuatan halaman. Alurnya:

1. Klik link → `PageFx` menutup tirai (lingkaran lime + logo untuk sisi buyer, panel hitam untuk creator, tiket sobek untuk antar fitur di sisi yang sama).
2. Halaman baru dimuat → `lib/fx.ts` (disisipkan ke `<head>` oleh `vite.config.ts`) langsung menutup layar sebelum React tampil.
3. `PageFx` membuka tirai.

Kalau nanti mau pindah ke navigasi SPA penuh (`<Link>`), efek di `components/xp/*` perlu disesuaikan supaya bisa jalan ulang tiap ganti rute.

### 3. Ilustrasi digambar pakai kode, bukan gambar
Panggung, kota, kerumunan, antrean gate, poster event, dan ilustrasi solusi digambar di `<canvas>` lewat `lib/paint.ts`, `lib/stage.ts`, `lib/scenes.ts`, dan `lib/nx.ts`. Hook `useCanvas` mengatur:

- resolusi layar,
- animasi berhenti saat tidak terlihat,
- fps dibatasi dan animasi istirahat saat di-scroll supaya scroll tetap mulus,
- satu frame statis untuk pengguna yang memilih *reduced motion*.

Parallax hero dikerjakan CSS transform (`components/Hero.tsx`).

### 4. Dua pengalaman berbeda
`Shell` menerima `xp`:

- `"fun"`: sisi buyer. Stiker jatuh yang bisa dilempar, kursor fun, transisi Logo Pop.
- `"pro"`: sisi creator. Smooth scroll, judul naik per kata, kartu bertumpuk.
- `"home"`: netral.

Spesifikasi lengkap ada di halaman `/motion`.

### 5. Desain
- **Palet:** lime `#BBF213` dominan, hitam `#000000`, putih `#FFFFFF`, abu `#D9D9D9`; biru `#2588FF` hanya aksen kecil; latar malam `#070A06`. Semua variabel ada di awal `globals.css`.
- **Font:** Geist, Geist Mono, dan Newsreader, di-host sendiri lewat paket `@fontsource` (tanpa CDN).

## Deploy

`npm run build` menghasilkan folder `dist/` berisi file statis. Karena ini SPA, server harus mengarahkan semua URL ke `index.html`:

- **Vercel**: sudah diatur di `vercel.json`. Tinggal import repo; build command `npm run build`, output `dist`.
- **Netlify / Cloudflare Pages**: sudah diatur di `public/_redirects`.
- **Nginx**: `try_files $uri /index.html;`

## Ekspor ke Figma

`npm run figma:export` merekam semua ilustrasi canvas jadi SVG berlayer di `figma-kit/svg` (tidak di-commit). Butuh `esbuild` dan `playwright`:

```bash
npm i -D esbuild playwright
npx playwright install chromium
npm run figma:export
```

Nama layer di Figma berasal dari panggilan `layer(ctx, "nama")` di kode ilustrasi.
