import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { t } from "@/lib/i18n";

/**
 * Mockup UI produk untuk desain B (pengganti ilustrasi canvas kota/panggung desain A).
 * Gaya: kartu UI datar mengambang di atas panggung warna (ala showcase gsap.com / kartu ochi),
 * label mono, angka besar, sedikit miring. Semua dekoratif (aria-hidden); kontennya ada di teks halaman.
 */

type Tone = "lime" | "ink" | "mist" | "paper";

/** Panggung: latar warna + butiran, kartu-kartu bergeser mengikuti pointer (kedalaman per kartu lewat --d). */
export function Stage({ tone = "lime", word, className = "", children }: { tone?: Tone; word?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("on", e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    if (matchMedia("(hover: none)").matches) return () => io.disconnect();
    let raf = 0;
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { el.style.setProperty("--mx", x.toFixed(3)); el.style.setProperty("--my", y.toFixed(3)); });
    };
    const out = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", out);
    return () => { io.disconnect(); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", out); };
  }, []);
  return (
    <div ref={ref} className={`mk-stage s-${tone} ${className}`} aria-hidden="true">
      {word && <span className="mk-word">{word}</span>}
      {children}
    </div>
  );
}

/** Posisi kartu di panggung (persen) + kemiringan + kedalaman parallax. */
const at = (x: number, y: number, r = 0, d = 1, w?: number): CSSProperties =>
  ({ "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}deg`, "--d": d, ...(w ? { "--w": `${w}%` } : {}) }) as CSSProperties;

function Card({ s, dark, lime, className = "", children }: { s: CSSProperties; dark?: boolean; lime?: boolean; className?: string; children: ReactNode }) {
  return <div className={`mk${dark ? " d" : ""}${lime ? " l" : ""} ${className}`} style={s}><div className="mk-in">{children}</div></div>;
}
const Head = ({ a, b }: { a: string; b?: ReactNode }) => <p className="mk-h"><span>{a}</span>{b != null && <span>{b}</span>}</p>;

/** QR deterministik (bukan kode asli). */
function Qr({ seed = 7 }: { seed?: number }) {
  let s = seed;
  const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const n = 11;
  const cells: boolean[] = [];
  for (let i = 0; i < n * n; i++) {
    const x = i % n, y = Math.floor(i / n);
    const eye = (a: number, b: number) => x >= a && x < a + 3 && y >= b && y < b + 3;
    cells.push(eye(0, 0) || eye(n - 3, 0) || eye(0, n - 3) || r() > 0.5);
  }
  return <i className="mk-qr" style={{ "--n": n } as CSSProperties}>{cells.map((c, i) => <b key={i} className={c ? "on" : ""} />)}</i>;
}

const Bars = ({ v, hi = -1 }: { v: number[]; hi?: number }) => (
  <span className="mk-bars">{v.map((h, i) => <i key={i} className={i === hi ? "hi" : ""} style={{ "--h": `${h}%`, "--i": i } as CSSProperties} />)}</span>
);
const Spark = () => (
  <svg className="mk-spark" viewBox="0 0 120 40" preserveAspectRatio="none"><path d="M0 34 L14 30 L26 32 L40 22 L54 25 L68 14 L82 17 L96 8 L120 4" pathLength={1} /></svg>
);
const Tick = () => <svg viewBox="0 0 16 16" className="mk-ok"><path d="M3.5 8.5l3 3 6-7" /></svg>;

/* ── kartu siap pakai ─────────────────────────────────────────────────────── */
export const Ticket = ({ s, title = "Soundwave Fest", tier = "VIP · Day 1", no = "NX-2027-0418", seed = 7 }: { s: CSSProperties; title?: string; tier?: string; no?: string; seed?: number }) => (
  <Card s={s} className="mk-ticket">
    <Head a="E-ticket" b={<em className="mk-pill">{t("Aktif", "Active")}</em>} />
    <b className="mk-big">{title}</b>
    <p className="mk-sub">{tier}</p>
    <div className="mk-tear" />
    <div className="mk-row"><Qr seed={seed} /><p className="mk-meta"><span>{t("Gate", "Gate")} A</span><span>{no}</span><span>14.03.27 · 19.00</span></p></div>
  </Card>
);
export const Scan = ({ s, dark = true }: { s: CSSProperties; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-scan">
    <Head a={t("Scan gate", "Gate scan")} b="Offline ✓" />
    <div className="mk-view"><i /><i /><i /><i /><span className="mk-laser" /></div>
    <p className="mk-valid"><Tick />{t("Valid · masuk", "Valid · in")}</p>
    <p className="mk-sub">1.284 / 1.500 {t("check-in", "checked in")}</p>
  </Card>
);
export const Sales = ({ s, dark, lime, label = t("Tiket terjual", "Tickets sold"), value = "2.418", delta = "+18%" }: { s: CSSProperties; dark?: boolean; lime?: boolean; label?: string; value?: string; delta?: string }) => (
  <Card s={s} dark={dark} lime={lime} className="mk-sales">
    <Head a={label} b={<em className="mk-up">{delta}</em>} />
    <b className="mk-num">{value}</b>
    <Bars v={[28, 40, 34, 56, 48, 70, 62, 88, 76, 96]} hi={9} />
  </Card>
);
export const Payout = ({ s, lime }: { s: CSSProperties; lime?: boolean }) => (
  <Card s={s} lime={lime} className="mk-toast">
    <span className="mk-ico">Rp</span>
    <p><b>{t("Payout D+1 terkirim", "D+1 payout sent")}</b><span>Rp84.700.000 · 100% {t("ke creator", "to creator")}</span></p>
  </Card>
);
export const Toast = ({ s, ico, a, b, dark, lime }: { s: CSSProperties; ico: string; a: string; b: string; dark?: boolean; lime?: boolean }) => (
  <Card s={s} dark={dark} lime={lime} className="mk-toast">
    <span className="mk-ico">{ico}</span>
    <p><b>{a}</b><span>{b}</span></p>
  </Card>
);
export const Chat = ({ s, dark }: { s: CSSProperties; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-chat">
    <Head a="AI Partner" b={<em className="mk-dot">{t("mengetik", "typing")}</em>} />
    <p className="mk-msg me">{t("Bikin voucher 20% buat komunitas lari, kuota 100.", "Create a 20% voucher for running clubs, 100 uses.")}</p>
    <p className="mk-msg ai">{t("Draft siap: RUNCLUB20 · 100 kuota · s.d. 28 Feb.", "Draft ready: RUNCLUB20 · 100 uses · until 28 Feb.")}</p>
    <p className="mk-actions"><span className="mk-btn">{t("Setujui", "Approve")}</span><span className="mk-btn o">{t("Ubah", "Edit")}</span></p>
  </Card>
);
export const Leader = ({ s, dark }: { s: CSSProperties; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-leader">
    <Head a="Leaderboard" b="Quest #3" />
    {[["Rara", 2480], ["Dimas", 2215], ["Sekar", 1960], ["Bayu", 1702]].map(([n, p], i) => (
      <p key={n} className={`mk-lr${i === 0 ? " top" : ""}`}><span className="mk-rank">{i + 1}</span><b>{n}</b><i style={{ "--w": `${(Number(p) / 2480) * 100}%` } as CSSProperties} /><span>{p}</span></p>
    ))}
  </Card>
);
export const Passport = ({ s, lime }: { s: CSSProperties; lime?: boolean }) => (
  <Card s={s} lime={lime} className="mk-pass">
    <Head a={t("Paspor digital", "Digital passport")} b="5/8" />
    <span className="mk-stamps">{Array.from({ length: 8 }, (_, i) => <i key={i} className={i < 5 ? "on" : ""}>{i < 5 ? "✦" : ""}</i>)}</span>
  </Card>
);
export const Referral = ({ s, dark }: { s: CSSProperties; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-ref">
    <Head a={t("Link agent", "Agent link")} b="Rara · KOL" />
    <p className="mk-link"><span>nexuratix.com/e/soundwave?ref=rara</span><em className="mk-btn">{t("Salin", "Copy")}</em></p>
    <p className="mk-sub">+128 {t("tiket lewat link ini", "tickets via this link")}</p>
  </Card>
);
export const Channels = ({ s, dark, lime }: { s: CSSProperties; dark?: boolean; lime?: boolean }) => (
  <Card s={s} dark={dark} lime={lime} className="mk-chan">
    <Head a={t("Kanal penjualan", "Sales channels")} b="7d" />
    {[["Agent", 82], ["KOL", 64], ["Meta Ads", 46], ["TikTok", 38], ["Organik", 24]].map(([n, v]) => (
      <p key={n} className="mk-ch"><span>{n}</span><i style={{ "--w": `${v}%` } as CSSProperties} /><b>{v}%</b></p>
    ))}
  </Card>
);
export const Network = ({ s, dark }: { s: CSSProperties; dark?: boolean }) => {
  const n = [t("Pemerintah", "Government"), t("Akademisi", "Academia"), t("Bisnis", "Business"), t("Komunitas", "Community"), "Media"];
  return (
    <Card s={s} dark={dark} className="mk-net">
      <Head a="Pentahelix" b={t("5 sisi", "5 sides")} />
      <div className="mk-graph">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">{n.map((_, i) => { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; return <line key={i} x1="50" y1="50" x2={50 + Math.cos(a) * 38} y2={50 + Math.sin(a) * 38} />; })}</svg>
        <b className="mk-core">EO</b>
        {n.map((x, i) => { const a = (i / 5) * Math.PI * 2 - Math.PI / 2; return <span key={x} style={{ left: `${50 + Math.cos(a) * 38}%`, top: `${50 + Math.sin(a) * 38}%` }}>{x}</span>; })}
      </div>
    </Card>
  );
};
export const Steps = ({ s, dark, lime, title = "Event OS", items }: { s: CSSProperties; dark?: boolean; lime?: boolean; title?: string; items: [string, boolean][] }) => (
  <Card s={s} dark={dark} lime={lime} className="mk-steps">
    <Head a={title} b={`${items.filter((x) => x[1]).length}/${items.length}`} />
    {items.map(([x, ok]) => <p key={x} className={`mk-st${ok ? " ok" : ""}`}><i>{ok && <Tick />}</i>{x}</p>)}
  </Card>
);
export const Tiers = ({ s, dark }: { s: CSSProperties; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-tiers">
    <Head a={t("Kategori tiket", "Ticket tiers")} b="3" />
    {[["Early Bird", "Rp150K", t("Habis", "Sold out")], [t("Reguler", "Regular"), "Rp220K", "64%"], ["VIP", "Rp450K", "21%"]].map(([n, p, k], i) => (
      <p key={n} className={`mk-tier${i === 1 ? " on" : ""}`}><b>{n}</b><span>{p}</span><em>{k}</em></p>
    ))}
  </Card>
);
export const Browser = ({ s, title = "Soundwave Fest", dark }: { s: CSSProperties; title?: string; dark?: boolean }) => (
  <Card s={s} dark={dark} className="mk-web">
    <p className="mk-bar"><i /><i /><i /><span>nexuratix.com/e/soundwave</span></p>
    <div className="mk-site">
      <b>{title}</b>
      <span>14—15.03.27 · Ancol</span>
      <em className="mk-btn">{t("Beli tiket", "Get tickets")}</em>
    </div>
  </Card>
);
export const Growth = ({ s, dark, lime }: { s: CSSProperties; dark?: boolean; lime?: boolean }) => (
  <Card s={s} dark={dark} lime={lime} className="mk-grow">
    <Head a={t("Edisi ke edisi", "Edition over edition")} b={<em className="mk-up">×2,4</em>} />
    <div className="mk-ed">{[["2025", 38], ["2026", 61], ["2027", 92]].map(([y, h]) => <p key={y}><i style={{ "--h": `${h}%` } as CSSProperties} /><span>{y}</span></p>)}</div>
  </Card>
);
export const Poster = ({ s, cat, title, meta, lime, dark }: { s: CSSProperties; cat: string; title: string; meta: string; lime?: boolean; dark?: boolean }) => (
  <Card s={s} lime={lime} dark={dark} className="mk-poster">
    <Head a={cat} b="↗" />
    <b className="mk-pt">{title}</b>
    <p className="mk-sub">{meta}</p>
  </Card>
);
export const Phone = ({ s, children }: { s: CSSProperties; children: ReactNode }) => (
  <div className="mk mk-phone" style={s}><div className="mk-in"><span className="mk-notch" />{children}</div></div>
);

export { at };
