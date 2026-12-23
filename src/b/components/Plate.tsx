import type { Motif, SceneId } from "@/lib/content";
import { t } from "@/lib/i18n";
import { at, Browser, Channels, Chat, Growth, Leader, Network, Passport, Payout, Poster, Referral, Sales, Scan, Stage, Steps, Tiers, Toast, Ticket } from "../chrome/Mock";

/**
 * Desain B: "Plate" bukan lagi ilustrasi canvas kota, tapi panggung mockup UI produk
 * sesuai solusi/tahap (e-ticket, scan gate, leaderboard, link agent, chat AI, dst).
 */
export default function Plate({ scene, motif, className = "plate" }: { scene?: SceneId; motif?: Motif; seed?: number; className?: string }) {
  const k = scene ?? "poster";
  return <Stage tone={TONE[k] ?? "lime"} className={`${className} mk-plate p-${k}`}>{(SCENE[k] ?? SCENE.poster)(motif)}</Stage>;
}

const TONE: Record<string, "lime" | "ink" | "mist"> = {
  ticketing: "lime", gamification: "ink", marketing: "mist", pentahelix: "lime", cocreate: "ink", ai: "mist",
  rancang: "mist", jual: "lime", tumbuh: "ink", poster: "lime",
};

const SCENE: Record<string, (m?: Motif) => React.ReactNode> = {
  ticketing: () => <>
    <Ticket s={at(8, 10, -5, 1.4, 44)} />
    <Scan s={at(56, 6, 4, 0.8, 36)} />
    <Payout s={at(40, 70, -2, 1.8, 54)} />
  </>,
  gamification: () => <>
    <Leader s={at(8, 10, -3, 1.2, 48)} />
    <Passport s={at(58, 14, 5, 0.8, 36)} lime />
    <Toast s={at(46, 66, -2, 1.7, 48)} ico="★" a={t("Quest selesai: Bawa 3 teman", "Quest done: Bring 3 friends")} b="+300 poin · merch unlocked" />
  </>,
  marketing: () => <>
    <Referral s={at(6, 12, -3, 1.4, 54)} />
    <Channels s={at(58, 8, 4, 0.9, 36)} dark />
    <Toast s={at(28, 70, 2, 1.8, 50)} ico="↗" a="Meta & TikTok Pixel" b={t("Konversi tercatat otomatis", "Conversions tracked automatically")} lime />
  </>,
  pentahelix: () => <>
    <Network s={at(18, 8, -2, 1.1, 64)} dark />
    <Toast s={at(4, 72, -4, 1.8, 42)} ico="✦" a="Sponsor quest" b={t("Booth ramai, laporan otomatis", "Busy booth, auto report")} />
  </>,
  cocreate: () => <>
    <Steps s={at(8, 8, -3, 1.2, 46)} title="Event OS Lite" items={[[t("Konsep & IP", "Concept & IP"), true], ["Venue", true], [t("Rundown & RAB", "Rundown & budget"), true], ["Lineup", false], [t("Multi-kota", "Multi-city"), false]]} />
    <Growth s={at(58, 16, 4, 0.8, 36)} lime />
    <Toast s={at(36, 74, -2, 1.7, 46)} ico="⌘" a={t("Tim produksi terhubung", "Production team linked")} b={t("12 vendor · 3 kota", "12 vendors · 3 cities")} />
  </>,
  ai: () => <>
    <Chat s={at(6, 8, -2, 1.3, 56)} dark />
    <Sales s={at(64, 12, 5, 0.8, 30)} label={t("Insight", "Insight")} value="19.00" delta={t("jam ramai", "peak hour")} lime />
    <Toast s={at(48, 74, -3, 1.8, 46)} ico="AI" a={t("Microsite dari poster", "Microsite from poster")} b={t("Selesai dalam 40 detik", "Done in 40 seconds")} />
  </>,
  rancang: () => <>
    <Tiers s={at(8, 10, -3, 1.2, 56)} />
    <Toast s={at(46, 70, 3, 1.8, 48)} ico="✓" a={t("Modul dipilih", "Modules picked")} b="Ticketing · Referral · Scan" dark />
  </>,
  jual: () => <>
    <Browser s={at(6, 8, -2, 1.1, 60)} />
    <Toast s={at(52, 62, 4, 1.8, 44)} ico="%" a={t("Presale dibuka", "Presale open")} b={t("312 tiket di jam pertama", "312 tickets in hour one")} dark />
  </>,
  tumbuh: () => <>
    <Growth s={at(8, 10, -3, 1.2, 52)} />
    <Sales s={at(56, 30, 4, 0.8, 38)} label={t("Pembeli kembali", "Returning buyers")} value="41%" delta="+12" lime />
  </>,
  poster: (m) => <>
    <Poster s={at(10, 8, -6, 1.2, 46)} cat={CAT[m ?? "stage"]} title={t("Malam ini", "Tonight")} meta="Jakarta · 19.00" />
    <Poster s={at(50, 22, 5, 0.8, 42)} cat="Fun run" title="10K" meta="GBK · 05.30" dark />
    <Toast s={at(20, 74, -2, 1.8, 50)} ico="✓" a={t("Tiket aman", "Ticket secured")} b={t("Masuk My Tickets", "Saved to My Tickets")} lime />
  </>,
};
const CAT: Record<Motif, string> = { stage: "Konser", road: "Lari", mic: "Komedi", screen: "Esports", tent: "Festival", wheel: "Pameran", cup: "Expo" };

