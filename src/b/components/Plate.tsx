import type { Motif, SceneId } from "@/lib/content";
import { t } from "@/lib/i18n";
import { AiStory, CoStory, GameStory, MktStory, PentaStory, TixStory } from "../chrome/Story";
import { at, Browser, Channels, Chat, Growth, Leader, Network, Passport, Payout, Poster, Referral, Sales, Scan, Stage, Steps, Tiers, Toast, Ticket } from "../chrome/Mock";

/**
 * Desain B: "Plate" bukan lagi ilustrasi canvas kota. Enam solusi memakai adegan animasi otomatis
 * (chrome/Story) yang menceritakan cara kerjanya; tahap & poster memakai panggung mockup UI produk.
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
  ticketing: () => <TixStory />,
  gamification: () => <GameStory />,
  marketing: () => <MktStory />,
  pentahelix: () => <PentaStory />,
  cocreate: () => <CoStory />,
  ai: () => <AiStory />,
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

