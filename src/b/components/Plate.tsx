import { useEffect, useRef, useState } from "react";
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
  const stage = <Stage tone={TONE[k] ?? "lime"} className={`${className.replace(/\brv\b/, "")} mk-plate p-${k}`}>{(SCENE[k] ?? SCENE.poster)(motif)}</Stage>;
  const steps = STEPS[k];
  if (!steps || !className.includes("hero-plate")) return stage;
  return <Show k={k} steps={steps} rv={/\brv\b/.test(className)}>{stage}</Show>;
}

/** Adegan + panel 3 langkah di sampingnya; langkah aktif mengikuti tahap animasi (data-s pada .st). */
function Show({ k, steps, rv, children }: { k: string; steps: Step[]; rv: boolean; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const st = box.current!.querySelector<HTMLElement>(".st");
    if (!st) return;
    const read = () => setCur(PHASE[k](+(st.dataset.s ?? 0)));
    read();
    const mo = new MutationObserver(read);
    mo.observe(st, { attributes: true, attributeFilter: ["data-s"] });
    return () => mo.disconnect();
  }, [k]);
  return (
    <div ref={box} className={`sol-show t-${TONE[k]}${rv ? " rv" : ""}`}>
      {children}
      <aside className="sol-steps" aria-label={t("Cara kerjanya", "How it works")}>
        <p className="lbl"><i className="lbl-o" />{t("Cara kerjanya", "How it works")}</p>
        <ol>
          {steps.map((x, i) => (
            <li key={x.h} className={i === cur ? "on" : i < cur ? "done" : ""}>
              <span className="sol-no">{i < cur ? "✓" : i + 1}</span>
              <div><b>{x.h}</b><p>{x.p}</p></div>
              <i className="sol-bar" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </aside>
    </div>
  );
}

type Step = { h: string; p: string };
const PHASE: Record<string, (s: number) => number> = {
  ticketing: (s) => (s <= 1 ? 0 : s === 2 ? 1 : 2),
  gamification: (s) => (s <= 5 ? 0 : s === 6 ? 1 : 2),
  marketing: (s) => (s === 0 ? 0 : s <= 4 ? 1 : 2),
  pentahelix: (s) => (s <= 1 ? 0 : s <= 3 ? 1 : 2),
  cocreate: (s) => (s <= 5 ? 0 : s === 6 ? 1 : 2),
  ai: (s) => (s <= 1 ? 0 : s <= 3 ? 1 : 2),
};
const STEPS: Record<string, Step[]> = {
  ticketing: [
    { h: t("Pembeli checkout", "Buyers check out"), p: t("QRIS, virtual account, dan e-wallet di satu halaman.", "QRIS, virtual accounts and e-wallets on one page.") },
    { h: t("Scan di gate", "Scan at the gate"), p: t("QR dicek langsung, anti duplikat, tetap jalan offline.", "QR checked instantly, no duplicates, works offline.") },
    { h: t("Dana cair D+1", "Paid out D+1"), p: t("Pendapatan tiket masuk ke rekening creator.", "Ticket revenue lands in the creator's account.") },
  ],
  gamification: [
    { h: t("Kumpulkan stempel", "Collect stamps"), p: t("Penonton mampir ke booth, paspor digitalnya terisi.", "Fans visit booths and fill their digital passport.") },
    { h: t("Naik leaderboard", "Climb the leaderboard"), p: t("Poin dari quest bikin penonton balapan seru.", "Quest points turn the crowd into a friendly race.") },
    { h: t("Quest selesai", "Quest complete"), p: t("Hadiah dan merch terbuka, penonton mau balik lagi.", "Rewards and merch unlock, fans want to come back.") },
  ],
  marketing: [
    { h: t("Bagikan link", "Share the link"), p: t("Tiap penonton, KOL, dan agent punya link referral sendiri.", "Every fan, KOL and agent gets their own referral link.") },
    { h: t("Teman ikut beli", "Friends buy in"), p: t("Setiap pembelian lewat link tercatat otomatis.", "Every purchase through the link is tracked automatically.") },
    { h: t("Reward terbuka", "Rewards unlock"), p: t("Yang mengajak dapat reward, creator tahu kanal terlaris.", "Referrers earn rewards, creators see the best channels.") },
  ],
  pentahelix: [
    { h: t("Hubungkan 5 pihak", "Connect 5 parties"), p: t("Pemerintah, akademisi, bisnis, komunitas, dan media.", "Government, academia, business, communities and media.") },
    { h: t("Bagi peran", "Share the roles"), p: t("Ada yang bawa izin, talenta, dana, massa, atau liputan.", "Permits, talent, funding, crowds or coverage, each brings one.") },
    { h: t("Event jalan bareng", "Run it together"), p: t("Satu jaringan dari hari pertama, tidak kerja sendirian.", "One network from day one, never working alone.") },
  ],
  cocreate: [
    { h: t("Rancang bareng", "Plan together"), p: t("Konsep, venue, RAB, rundown, sampai lineup dicentang bersama.", "Concept, venue, budget, rundown and lineup, ticked off together.") },
    { h: t("Tim produksi terhubung", "Production team linked"), p: t("Vendor dan kota dikoordinasikan dalam satu rencana.", "Vendors and cities coordinated in one plan.") },
    { h: t("Tumbuh tiap edisi", "Grow every edition"), p: t("Jumlah penonton naik dari edisi ke edisi.", "Audiences grow edition after edition.") },
  ],
  ai: [
    { h: t("Minta lewat chat", "Ask in chat"), p: t("Tulis kebutuhanmu, misal voucher untuk komunitas lari.", "Type what you need, like a voucher for a running club.") },
    { h: t("AI menyiapkan draft", "AI drafts it"), p: t("AI membaca data event lalu menyusun draft voucher.", "AI reads your event data and drafts the voucher.") },
    { h: t("Kamu yang approve", "You approve"), p: t("Tidak ada yang aktif sebelum kamu setujui.", "Nothing goes live until you approve it.") },
  ],
};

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

