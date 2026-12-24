# Nexuratix Web

Website Nexuratix: company profile Nexuratix dan **Nexuraverse**, solusi teknologi untuk event creator. Alur pembeli (explore event, checkout, My Tickets, login) ada di situs utama [nexuratix.com](https://nexuratix.com); website ini hanya menautkan ke sana.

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
| `npm run dev:b` | Server development untuk **desain B** (A/B testing) |
| `npm run build:b` | Build desain B ke `dist-b/` |
| `npm run preview:b` | Jalankan hasil build `dist-b/` secara lokal |
| `npm run figma:export` | Ekspor ilustrasi, ikon, dan logo jadi SVG berlayer untuk Figma (lihat bawah) |

## Halaman (sitemap)

| URL | File | Sisi |
|---|---|---|
| `/` | `src/pages/HomePage.tsx` | Home |
| `/nexuraverse` | `NexuraversePage.tsx` | Creator: Nexuraverse |
| `/nexuraverse/ecosystem` | `EcosystemPage.tsx` | Creator: Ecosystem |
| `/nexuraverse/solutions` | `SolutionsPage.tsx` | Creator: 6 Solutions |
| `/nexuraverse/solutions/:slug` | `SolutionDetailPage.tsx` | Creator: detail solusi |
| `/nexuraverse/guidebook` | `GuidebookPage.tsx` | Creator: Guidebook (cara kerja tiap solusi & fitur) |
| `/nexuraverse/microsite` | `App.tsx` (`GoTo`) | Redirect ke solusi Ticketing (Free Microsite) |
| `/events`, `/events/*`, `/checkout` | `App.tsx` (`GoTo`) | Redirect ke nexuratix.com |
| `/tickets` | `App.tsx` (`GoTo`) | Redirect ke nexuratix.com/tiket |
| `/about`, `/contact`, `/demo`, `/faq`, `/legal` | `AboutPage.tsx` dst. | Halaman footer |
| `/motion` | `MotionKitPage.tsx` | Motion Kit: spesifikasi transisi & micro-motion |
| lainnya | `NotFoundPage.tsx` | 404 |

Routing ada di `src/App.tsx`.

Navbar (`components/Mast.tsx`): Home · Solution ▾ (Ecosystem, 6 Solutions, Guidebook, dan keenam solusi) · Guidebook · FAQ, dengan tombol Explore Events (ke nexuratix.com), Book a Demo, dan Login ▾ (pembeli: nexuratix.com/masuk, creator: creator.nexuratix.com/masuk). Semua URL eksternal ada di `links` di `content.ts`.

## Struktur folder

```
src/
├─ main.tsx              entry: font + CSS global + <App/>
├─ App.tsx               peta URL → halaman
├─ pages/                satu file per halaman
├─ components/           section & UI (Hero, Mast, Partners, Line, Street, …)
│  └─ xp/                lapisan motion & interaksi (transisi, preloader, stiker, smooth scroll, …)
├─ lib/
│  ├─ content.ts         teks & data utama (solusi, FAQ, kontak, sitemap, logo partner)
│  ├─ guide.ts           jenis event, alat pendukung, Guidebook, template event untuk Book a Demo
│  ├─ i18n.ts            bahasa ID/EN: t(), tx(), setLang()
│  ├─ en.ts              kamus English untuk isi content.ts & guide.ts
│  ├─ paint.ts           primitif gambar canvas (langit, bukit, gedung, kerumunan, lampu)
│  ├─ stage.ts           panggung festival (hero & footer)
│  ├─ scenes.ts          ilustrasi kartu solusi & poster event
│  ├─ nx.ts              elemen kota tiket (gate, tram, tower)
│  ├─ landmarks.ts       landmark kota & venue Indonesia (Monas, Gedung Sate, Suramadu, GBK, ICE BSD, …)
│  ├─ useCanvas.ts       hook canvas: ukuran, animasi, pause saat tidak terlihat
│  ├─ fx.ts              script <head> untuk preloader & transisi
│  └─ logo.ts            path SVG logo resmi
└─ styles/globals.css    seluruh styling (palet, layout, motion)
scripts/figma/           ekspor ilustrasi canvas → SVG berlayer untuk Figma
public/                  favicon, logo partner (`partners/`), logo Nexuraverse (`brand/`), aturan redirect hosting
```

## Hal penting untuk engineer

### 1. Konten & data masih contoh
Isi ada di `src/lib/content.ts` dan `src/lib/guide.ts`. Statistik dan percakapan di demo AI Partner (`components/AiDemo.tsx`) masih **data contoh**. Logo partner (`partnerLogos`) diambil dari nexuratix.com; Our Creator berisi organizer terverifikasi yang menjual tiket di sana. Yang perlu disambungkan:

- **Book a Demo** (`components/DemoForm.tsx`): alur 4 langkah (template jenis event → detail event → paket solusi → kontak), lalu layar upgrade/add-on solusi. Sekarang hasilnya dikirim lewat email (`mailto:`). Ganti dengan API / CRM, atau sambungkan ke pembuatan event di creator.nexuratix.com.
- **Dashboard demo** (`components/DemoDash.tsx`, gambar di `public/demo-dashboard/`): screenshot mode demo creator.nexuratix.com, tampil di solusi Ticketing. Ambil ulang screenshot bila tampilan dashboard berubah.
- **Bahasa ID/EN** (`lib/i18n.ts`): pilihan disimpan di localStorage (`nx-lang`), default ID. Isi `content.ts` & `guide.ts` dibungkus `tx()` dan diterjemahkan lewat kamus `lib/en.ts` (kunci = teks Indonesia persis). Teks di komponen memakai `t("Indonesia", "English")`. Kalau mengubah teks Indonesia di file konten, ubah juga kuncinya di `en.ts`, kalau tidak versi English akan tetap tampil Indonesia.
- **Chat CS** di FAQ: link WhatsApp di `home.faqCs`.

### 2. Navigasi sengaja muat ulang halaman penuh
Link memakai `<a href>` biasa, bukan `<Link>` React Router. Ini **disengaja**: preloader, tirai transisi antar halaman (`components/xp/PageFx.tsx`), dan efek scroll dirancang berjalan sekali per pemuatan halaman. Alurnya:

1. Klik link → `PageFx` menutup tirai Logo Pop: logo Nexuratix, atau logo Nexuraverse kalau tujuannya halaman `/nexuraverse/*`.
2. Halaman baru dimuat → `lib/fx.ts` (disisipkan ke `<head>` oleh `vite.config.ts`) langsung menutup layar sebelum React tampil.
3. `PageFx` membuka tirai.

Kalau nanti mau pindah ke navigasi SPA penuh (`<Link>`), efek di `components/xp/*` perlu disesuaikan supaya bisa jalan ulang tiap ganti rute.

### 3. Ilustrasi digambar pakai kode, bukan gambar
Panggung, kota, landmark, kerumunan, antrean gate, poster event, dan ilustrasi solusi digambar di `<canvas>` lewat `lib/paint.ts`, `lib/stage.ts`, `lib/scenes.ts`, `lib/nx.ts`, dan `lib/landmarks.ts`. Hook `useCanvas` mengatur:

- resolusi layar,
- animasi berhenti saat tidak terlihat,
- latar besar (hero & jalan kota) dibatasi 30fps dan istirahat saat di-scroll; ilustrasi solusi tetap jalan 60fps supaya tidak terlihat macet,
- satu frame statis untuk pengguna yang memilih *reduced motion*.

Parallax hero dikerjakan CSS transform (`components/Hero.tsx`).

### 4. Dua pengalaman berbeda
`Shell` menerima `xp`:

- `"pro"`: halaman Nexuraverse. Smooth scroll, judul naik per kata, kartu bertumpuk.
- `"home"`: Home dan halaman footer.

Spesifikasi lengkap ada di halaman `/motion`.

### 5. Desain
- **Palet:** lime `#BBF213` dominan, hitam `#000000`, putih `#FFFFFF`, abu `#D9D9D9`; biru `#2588FF` hanya aksen kecil; latar malam `#070A06`. Semua variabel ada di awal `globals.css`.
- **Font:** Geist, Geist Mono, dan Newsreader, di-host sendiri lewat paket `@fontsource` (tanpa CDN).

## Desain B (A/B testing)

Repo ini berisi dua desain dengan **konten, halaman, dan alur yang sama persis**. Yang beda hanya tampilan dan motion.

- **A** (default): `npm run dev` / `npm run build` → `dist/`
- **B**: `npm run dev:b` / `npm run build:b` → `dist-b/`

Cara kerjanya: di mode `b`, plugin `nx-variant-b` di `vite.config.ts` mengalihkan setiap import `@/components/X` ke `src/b/components/X.tsx` **kalau file itu ada**. Halaman (`src/pages`) dan semua konten (`src/lib`) tetap dipakai bersama, jadi mengubah teks cukup sekali dan berlaku di A maupun B. Komponen yang tidak punya versi B otomatis memakai versi A (dirapikan oleh `src/b/b-legacy.css`).

```
src/b/
  components/   versi B dari komponen A (nama file sama)
  chrome/       Cursor, Curtain (transisi halaman + preloader), Orbit, Mock (mockup UI produk)
  lib/motion.ts GSAP + ScrollTrigger + SplitText + Lenis, dan atribut motion
  b.css         gaya B;  b-mock.css  mockup UI;  b-legacy.css  gaya untuk komponen A yang dipakai ulang
```

B sengaja tidak memakai gaya visual A sama sekali: tidak ada ilustrasi canvas kota/panggung, ikon stiker, atau font A. Visualnya berupa ilustrasi vektor flat (panggung konser beratap lengkung, gate dengan mini game klik penonton, kota landmark Indonesia + kereta, arena; `chrome/Flat.tsx`), adegan animasi otomatis untuk 6 solusi dengan panel langkah yang sinkron (`chrome/Story.tsx`, `components/Plate.tsx`), section tagline geser ke samping di Home (`components/TagRide.tsx`), dan mockup UI produk (`chrome/Mock.tsx`), dengan font Archivo (judul), Inter Tight (teks), Space Mono (label), dan STIX Two Text (aksen miring). Import `@/components/X` dari mana pun, termasuk import relatif antar komponen A, otomatis memakai versi B kalau ada.

Di dalam `src/b`, pakai import relatif untuk sesama file B, atau `@a/components/X` untuk mengambil versi A asli (misalnya ilustrasi canvas kota).

Motion di B dipasang lewat atribut HTML, jadi tidak perlu menulis JS per section: `data-split` (judul muncul per kata), `data-fill` (kata menyala saat scroll), `data-rows`, `data-cards`, `data-pop`, `data-chip` (muncul bertahap), `data-count` (angka menghitung), `data-bar`, `data-speed` (parallax), `data-round`, `data-magnet` (tombol magnet), `data-cursor="Teks"` (label kursor). Tone section diatur dengan `data-tone="light|dark|lime"`, navbar otomatis ganti warna mengikutinya. Semua motion mati untuk pengguna yang mengaktifkan *reduce motion*.

Untuk A/B testing, deploy `dist/` dan `dist-b/` sebagai dua situs (atau dua path), lalu bagi trafik di level hosting/CDN atau tool eksperimen.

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
