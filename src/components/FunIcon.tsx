import { untr } from "@/lib/i18n";
/**
 * Set icon bertema event yang fun, digambar sendiri untuk Nexuratix.
 * Gaya stiker: garis gelap tebal, satu bidang isian (lime / biru / amber / putih), sudut membulat.
 * Dipilih otomatis dari nama fitur lewat funIconFor().
 */
export type FunId =
  | "ticket" | "puzzle" | "tag" | "browser" | "wifi-off" | "coins" | "gate" | "band" | "badge" | "gift" | "trophy"
  | "share" | "passport" | "quest" | "seat" | "heart" | "megaphone" | "brush" | "link" | "chat" | "rocket" | "chart"
  | "pixel" | "qr" | "dm" | "star" | "gov" | "cap" | "handshake" | "people" | "mic" | "bulb" | "clipboard" | "network"
  | "bell" | "magic" | "robot" | "bot-chat" | "deck" | "confetti" | "pin" | "wallet" | "calendar";

// isian (f) digambar dulu, lalu garis (s). Koordinat 24×24.
export const ICONS: Record<FunId, { f?: string; s: string }> = {
  ticket: { f: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z", s: "M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM15 7v10" },
  puzzle: { f: "M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z", s: "M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4zM4 14h3" },
  tag: { f: "M3 12V4h8l10 10-8 8z", s: "M3 12V4h8l10 10-8 8zM7.5 7.5h.01M14 11l-4 4" },
  browser: { f: "M3 5h18v4H3z", s: "M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01M7 13h6M7 16h10" },
  "wifi-off": { f: "M9 17.5a3 3 0 0 1 6 0z", s: "M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01M3 3l18 18" },
  coins: { f: "M5 9a6 3 0 1 0 12 0a6 3 0 1 0-12 0", s: "M5 9a6 3 0 1 0 12 0a6 3 0 1 0-12 0M5 9v4c0 1.7 2.7 3 6 3s6-1.3 6-3V9M9 18c.6 1.2 2.9 2 5 2 3.3 0 6-1.3 6-3v-4" },
  gate: { f: "M5 21V9a7 7 0 0 1 14 0v12h-4v-8a3 3 0 0 0-6 0v8z", s: "M5 21V9a7 7 0 0 1 14 0v12h-4v-8a3 3 0 0 0-6 0v8zM3 21h18" },
  band: { f: "M4 10h16v4H4z", s: "M4 10h16v4H4zM9 10v4M15 10v4M6 10c0-3 2.7-5 6-5s6 2 6 5M6 14c0 3 2.7 5 6 5s6-2 6-5" },
  badge: { f: "M6 4h12v16H6z", s: "M6 4h12v16H6zM10 4V2h4v2M12 9.5a2 2 0 1 0 0 .01M9 16c.5-1.7 1.6-2.5 3-2.5s2.5.8 3 2.5" },
  gift: { f: "M4 10h16v4H4z", s: "M4 10h16v4H4zM5 14h14v7H5zM12 10v11M12 10c-2-3-6-3-5-.5M12 10c2-3 6-3 5-.5" },
  trophy: { f: "M7 3h10v5a5 5 0 0 1-10 0z", s: "M7 3h10v5a5 5 0 0 1-10 0zM7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4M12 13v4M8 21h8l-1-4H9z" },
  share: { f: "M6 9a2.5 2.5 0 1 0 0 .01M18 4a2.5 2.5 0 1 0 0 .01M18 15a2.5 2.5 0 1 0 0 .01", s: "M6 9a2.5 2.5 0 1 0 0 .01M18 4a2.5 2.5 0 1 0 0 .01M18 15a2.5 2.5 0 1 0 0 .01M8.2 10.2l7.6 4.3M15.8 5.5l-7.6 3.8" },
  passport: { f: "M5 3h12a2 2 0 0 1 2 2v16H5z", s: "M5 3h12a2 2 0 0 1 2 2v16H5zM12 8.5a2.5 2.5 0 1 0 0 .01M9 15h6M9 18h4" },
  quest: { f: "M4 4h16v6l-8 10-8-10z", s: "M4 4h16v6l-8 10-8-10zM9 9h.01M15 9h.01M12 12v.01" },
  seat: { f: "M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7H6z", s: "M6 5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7H6zM4 12h16v4H4zM6 16v5M18 16v5" },
  heart: { f: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11", s: "M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11M16 3l1 2M19 5l-2 1" },
  megaphone: { f: "M3 10h4l10-5v14L7 14H3z", s: "M3 10h4l10-5v14L7 14H3zM7 14l1.5 6h3L10 15M20 9.5v5" },
  brush: { f: "M13 11l7-7 0 0a2 2 0 0 1 0 3l-7 7z", s: "M13 11l7-7a2 2 0 0 1 0 3l-7 7M13 11l0 3M9 13c-3 0-5 2-5 5 0 1-1 2-1 2h6c2 0 4-2 4-4z" },
  link: { f: "M9 15l6-6", s: "M10 6l1-1a4 4 0 0 1 6 6l-1 1M14 18l-1 1a4 4 0 0 1-6-6l1-1M9 15l6-6" },
  chat: { f: "M4 4h16v11H9l-5 4z", s: "M4 4h16v11H9l-5 4zM8 9h8M8 12h5" },
  rocket: { f: "M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5z", s: "M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5zM8 10H4l3-3h4M14 16v4l3-3v-4M15.5 8.5h.01M5 19c0-2 1-3 2-3s2 1 2 2-1 2-4 1" },
  chart: { f: "M7 13h3v7H7zM14 9h3v11h-3z", s: "M4 20h16M7 13h3v7H7zM14 9h3v11h-3zM5 8l5-4 4 3 6-4" },
  pixel: { f: "M5 5h5v5H5zM14 14h5v5h-5z", s: "M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" },
  qr: { f: "M4 4h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2z", s: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14v2M14 18v2h2M18 18h2v2h-2z" },
  dm: { f: "M3 6h18v12H3z", s: "M3 6h18v12H3zM3 6l9 7 9-7" },
  star: { f: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z", s: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" },
  gov: { f: "M3 9l9-5 9 5z", s: "M3 9l9-5 9 5zM5 9v8M9.5 9v8M14.5 9v8M19 9v8M3 20h18M3 17h18" },
  cap: { f: "M2 9l10-5 10 5-10 5z", s: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" },
  handshake: { f: "M8 12l3-3 4 1 4 3-5 5z", s: "M2 10l4-4 5 3M22 10l-4-4-4 2-3 3 1.5 1.5 2.5-2 5 4M8 12l-2 2 1.5 1.5M9.5 13.5l2 2M11.5 15.5l2 2M14 18l-1-1" },
  people: { f: "M9 8a3 3 0 1 0 0 .01M17 9a2.5 2.5 0 1 0 0 .01", s: "M9 8a3 3 0 1 0 0 .01M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M17 9a2.5 2.5 0 1 0 0 .01M16 14c3 0 5 2 5 5" },
  mic: { f: "M9 3h6v10H9z", s: "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0zM5 11a7 7 0 0 0 14 0M12 18v3M8 21h8" },
  bulb: { f: "M8 14a6 6 0 1 1 8 0v2H8z", s: "M8 14a6 6 0 1 1 8 0v2H8zM9 19h6M10 22h4M12 2V1M4 9H3M21 9h-1" },
  clipboard: { f: "M8 3h8v3H8z", s: "M8 3h8v3H8zM6 5H5v16h14V5h-1M8 11l2 2 4-4M8 17h8" },
  network: { f: "M10 10h4v4h-4z", s: "M10 10h4v4h-4zM4 4h3v3H4zM17 4h3v3h-3zM4 17h3v3H4zM17 17h3v3h-3zM7 7l3 3M17 7l-3 3M7 17l3-3M17 17l-3-3" },
  bell: { f: "M6 16V11a6 6 0 0 1 12 0v5z", s: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4M19 4l1.5-1.5M5 4L3.5 2.5" },
  magic: { f: "M3 21l11-11 3 3L6 24z", s: "M3 21l11-11 3 3L6 24M14 10l3 3M16 3v3M19 6h-3M20 11h3M21.5 9.5v3M9 4h2M10 3v2" },
  robot: { f: "M5 8h14v11H5z", s: "M5 8h14v11H5zM12 8V4M12 4h.01M9 12.5h.01M15 12.5h.01M9 16h6M3 12v3M21 12v3" },
  "bot-chat": { f: "M4 4h16v11H10l-5 4z", s: "M4 4h16v11H10l-5 4zM9 9.5h.01M15 9.5h.01M10 12c1 .7 3 .7 4 0" },
  deck: { f: "M4 4h16v11H4z", s: "M4 4h16v11H4zM12 15v3M8 21l4-3 4 3M8 11l3-3 2 2 3-3" },
  confetti: { f: "M3 21l4-12 8 8z", s: "M3 21l4-12 8 8zM14 4l1 2M18 3v3M20 8h-3M18 12l2 1M11 6c1-1 2-1 3 0" },
  pin: { f: "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12", s: "M12 21s-7-6-7-12a7 7 0 0 1 14 0c0 6-7 12-7 12M12 9.5a2 2 0 1 0 0 .01" },
  wallet: { f: "M3 7h18v13H3z", s: "M3 7h18v13H3zM3 7l13-4v4M16 13.5h.01M21 11h-4a2.5 2.5 0 0 0 0 5h4" },
  calendar: { f: "M3 6h18v4H3z", s: "M3 6h18v15H3zM3 10h18M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2" },
};

/** Fitur → icon. Nama persis dulu, lalu kata kunci. */
const BY_NAME: Record<string, FunId> = {
  "Modular Modules": "puzzle", "Paid Add-ons": "gift", "Smart Pricing": "tag", "Free Microsite": "browser",
  "Offline Check-in": "wifi-off", "Finance & Payout D+1": "coins", "OTS di Gate": "gate", "Wristband per Kategori": "band",
  "Crew Pass & Accreditation": "badge", "Referral Rewards": "gift", "Referral & Agent Leaderboard": "trophy",
  "SIM Share Card": "share", "Digital Passport": "passport", "Sponsor/Tenant Quests": "quest", "3D Venue & Seating": "seat",
  "Promo di Kanal Nexuratix": "megaphone", "Desain Materi Promo": "brush",
  "Agent & Affiliate Links": "link", "Pre-registration & Presale": "rocket",
  "Agent Dashboard": "chart", "Meta & TikTok Pixel": "pixel", "Tracking Links & QR": "qr", "IG Comment-to-DM": "dm",
  "KOL & Ads Management": "star", "Abandoned Cart Recovery": "bell", "Promo Code & Special Offer": "tag", "Laporan Detail & Export": "chart", Government: "gov", Academia: "cap", "Sponsor & Tenant": "handshake", Community: "people",
  Media: "mic", "IP & Concept Development": "bulb", "Event OS Lite": "clipboard", "Production Network": "network",
  "AI Microsite Builder": "magic", "AI Admin": "robot", "AI Event Assistant": "bot-chat",
};
const KEYS: [RegExp, FunId][] = [
  [/tiket|ticket/i, "ticket"], [/bayar|pay|qris|wallet|dana/i, "wallet"], [/qr|scan|gate/i, "qr"], [/referral|teman|poin/i, "gift"],
  [/promo|jual|market/i, "megaphone"], [/jadwal|tanggal|kalender/i, "calendar"], [/lokasi|kota|venue/i, "pin"], [/komunitas|creator/i, "people"],
  [/ai\b/i, "robot"], [/laporan|report|data/i, "chart"], [/cari|explore|temukan/i, "star"],
];
export function funIconFor(name: string): FunId {
  return BY_NAME[name] ?? BY_NAME[untr(name)] ?? KEYS.find(([r]) => r.test(name))?.[1] ?? "confetti";
}

const TONES = ["lime", "blue", "amber", "paper"] as const;

/** Icon stiker. tone otomatis dari urutan supaya grid terasa ramai tapi rapi. */
export default function FunIcon({ id, i = 0, tone }: { id: FunId; i?: number; tone?: (typeof TONES)[number] }) {
  const ic = ICONS[id];
  return (
    <span className={`funico t-${tone ?? TONES[i % TONES.length]}`} aria-hidden="true">
      <svg viewBox="0 0 24 24">
        {ic.f && <path className="fi-f" d={ic.f} />}
        <path className="fi-s" d={ic.s} />
      </svg>
    </span>
  );
}
