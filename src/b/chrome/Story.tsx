import { useEffect, useRef, type CSSProperties } from "react";
import { t } from "@/lib/i18n";
import { gsap, reduced } from "../lib/motion";

/**
 * Visual 6 halaman solusi desain B: tiap solusi diceritakan sebagai adegan kecil yang berjalan sendiri
 * (animasi otomatis, berulang, berhenti saat tidak terlihat). Langkah-langkah adegan diatur lewat
 * kelas/atribut; transisinya di b-story.css. Reduced motion: langsung tampil di langkah terakhir.
 * Semua dekoratif (aria-hidden); penjelasan solusinya ada di teks halaman.
 */

type Q = (s: string) => HTMLElement[];

/** Jalankan langkah 0..n-1 bergiliran selama terlihat. */
function useSteps(durs: number[], on: (s: number, q: Q, el: HTMLElement) => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const q: Q = (s) => Array.from(el.querySelectorAll<HTMLElement>(s));
    const last = durs.length - 1;
    if (reduced()) { for (let k = 0; k <= last; k++) on(k, q, el); el.dataset.s = String(last); return; }
    let i = 0, timer = 0, vis = false;
    const go = () => {
      el.dataset.s = String(i);
      on(i, q, el);
      timer = window.setTimeout(() => { i = (i + 1) % durs.length; timer = 0; if (vis) go(); }, durs[i] * 1000);
    };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !timer) go(); }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return ref;
}

const fmt = (n: number) => Math.round(n).toLocaleString("id-ID");
function count(el: HTMLElement | undefined, from: number, to: number, pre = "", dur = 1.2) {
  if (!el) return;
  const o = { v: from };
  if (reduced()) { el.textContent = pre + fmt(to); return; }
  gsap.to(o, { v: to, duration: dur, ease: "power2.out", onUpdate: () => { el.textContent = pre + fmt(o.v); } });
}
const tog = (els: HTMLElement[], c: string, v: boolean | ((i: number) => boolean)) => els.forEach((e, i) => e.classList.toggle(c, typeof v === "function" ? v(i) : v));
const Ok = () => <svg viewBox="0 0 16 16" className="st-ok"><path d="M3.5 8.5l3 3 6-7" /></svg>;

/* ── 1. Ticketing: jual → scan → cair ───────────────────────────────────── */
export function TixStory() {
  const ref = useSteps([1.2, 1.6, 1.8, 1.8, 2.2], (s, q) => {
    tog(q(".sc-a"), "hi", s === 1); tog(q(".sc-b"), "hi", s === 2); tog(q(".sc-c"), "hi", s >= 3);
    tog(q(".st-bar"), "full", s >= 1); tog(q(".st-valid"), "on", s >= 2);
    q(".st-tk")[0]?.style.setProperty("--p", String(s <= 1 ? 0 : s === 2 ? 0.5 : 1));
    if (s === 0) { q(".n-pay")[0].textContent = "Rp0"; q(".n-sold")[0].textContent = "2.417"; }
    if (s === 3) { count(q(".n-pay")[0], 0, 84700000, "Rp"); count(q(".n-sold")[0], 2417, 2418, "", 0.4); }
  });
  return (
    <div ref={ref} className="st st-tix" aria-hidden="true">
      <div className="sc sc-a"><p className="sc-h">01 · Checkout</p><b className="sc-big">Rp250.000</b>
        <p className="st-pays"><i>QRIS</i><i>VA</i><i>e-wallet</i></p><i className="st-bar"><b /></i><span className="st-btn">{t("Bayar", "Pay")}</span></div>
      <div className="sc sc-b dk"><p className="sc-h">02 · {t("Scan gate", "Gate scan")}</p><div className="st-vf"><i /><i /><i /><i /><span /></div>
        <p className="st-valid"><Ok />{t("Valid · masuk", "Valid · in")}</p></div>
      <div className="sc sc-c"><p className="sc-h">03 · Payout D+1</p><b className="sc-big n-pay">Rp0</b><p className="sc-sub">100% {t("ke rekening creator", "to the creator's account")}</p></div>
      <div className="st-track"><span className="st-tk"><b>E-TICKET</b><i /><i /><i /></span></div>
      <p className="st-foot">{t("Tiket terjual", "Tickets sold")} <b className="n-sold">2.418</b></p>
    </div>
  );
}

/* ── 2. Gamification: stempel paspor, naik peringkat, quest selesai ─────── */
export function GameStory() {
  const ref = useSteps([1, 0.7, 0.7, 0.7, 0.7, 0.7, 1.6, 1.8, 2.2], (s, q) => {
    tog(q(".st-slot"), "on", (i) => i < 3 + Math.min(s, 5));
    tog(q(".st-lb"), "up", s >= 6);
    tog(q(".st-quest"), "on", s >= 7);
    if (s === 0) q(".n-pt")[0].textContent = "1.702";
    if (s === 6) count(q(".n-pt")[0], 1702, 2600, "", 1);
  });
  const rows: [string, string][] = [["Rara", "2.480"], ["Dimas", "2.215"], ["Sekar", "1.960"]];
  return (
    <div ref={ref} className="st st-game" aria-hidden="true">
      <div className="sc sc-pass lm"><p className="sc-h">{t("Paspor digital", "Digital passport")}<span>8 booth</span></p>
        <div className="st-slots">{Array.from({ length: 8 }, (_, i) => <i key={i} className="st-slot"><b>✦</b></i>)}</div></div>
      <div className="sc sc-lb"><p className="sc-h">Leaderboard<span>Quest #3</span></p>
        <ol className="st-lb">
          {rows.map(([n, p], i) => <li key={n} style={{ "--r": i } as CSSProperties}><span>{i + 1}</span><b>{n}</b><em>{p}</em></li>)}
          <li className="me" style={{ "--r": 3 } as CSSProperties}><span>★</span><b>{t("Kamu", "You")}</b><em className="n-pt">2.600</em></li>
        </ol></div>
      <div className="sc sc-quest dk st-quest"><span className="st-ico">★</span><p><b>{t("Quest selesai: Bawa 3 teman", "Quest done: Bring 3 friends")}</b><span>+300 {t("poin", "points")} · merch unlocked</span></p></div>
      <span className="st-plus">+300</span>
    </div>
  );
}

/* ── 3. Marketing: link referral menyebar, teman beli, kanal terlacak ──── */
export function MktStory() {
  const ref = useSteps([1, 0.9, 0.9, 0.9, 0.9, 1.8, 2.2], (s, q) => {
    tog(q(".st-fr"), "on", (i) => i < Math.min(s, 4));
    q(".st-prog")[0]?.style.setProperty("--p", String(Math.min(s, 4) / 5));
    q(".n-fr")[0].textContent = String(Math.min(s, 4));
    tog(q(".st-reward"), "on", s >= 5);
    tog(q(".st-ch"), "go", s >= 1);
    tog(q(".st-copy"), "tap", s === 0);
  });
  const fr = ["Raka", "Sinta", "Bima", "Nadia"];
  const ch: [string, number][] = [["Instagram", 42], ["TikTok", 28], ["WhatsApp", 18], ["Agent", 12]];
  return (
    <div ref={ref} className="st st-mkt" aria-hidden="true">
      <div className="sc sc-link"><p className="sc-h">{t("Link referral kamu", "Your referral link")}</p><b className="st-url">nexuratix.com/r/dita</b>
        <span className="st-copy">{t("Salin", "Copy")}</span>
        <i className="st-prog"><b /></i><p className="sc-sub"><b className="n-fr">0</b>/5 {t("teman sudah beli", "friends bought")}</p></div>
      <ul className="st-frs">{fr.map((n, i) => <li key={n} className="st-fr" style={{ "--i": i } as CSSProperties}><i>{n[0]}</i><span>{n} {t("sudah beli", "bought")}</span><Ok /></li>)}</ul>
      <div className="sc sc-ch dk"><p className="sc-h">{t("Kanal penjualan", "Sales channels")}</p>
        {ch.map(([n, v], i) => <p key={n} className="st-ch" style={{ "--v": v / 42, "--i": i } as CSSProperties}><span>{n}</span><i><b /></i><em>{v}%</em></p>)}</div>
      <div className="sc sc-reward lm st-reward"><span className="st-ico">Rp</span><p><b>Reward Rp75.000</b><span>{t("terbuka untuk Dita", "unlocked for Dita")}</span></p></div>
    </div>
  );
}

/* ── 4. Pentahelix: lima pihak terhubung ke event ───────────────────────── */
const PH: [string, string, string][] = [
  ["Pemerintah", "Government", "izin & venue|permits & venues"],
  ["Akademisi", "Academia", "talenta & riset|talent & research"],
  ["Bisnis", "Business", "sponsor & tenant|sponsors & tenants"],
  ["Komunitas", "Community", "penonton pertama|first audience"],
  ["Media", "Media", "liputan & promosi|coverage & promo"],
];
export function PentaStory() {
  const ref = useSteps([1.6, 1.6, 1.6, 1.6, 1.6], (s, q) => {
    tog(q(".st-node"), "on", (i) => i === s);
    tog(q(".st-wire"), "on", (i) => i === s);
    tog(q(".st-cap"), "on", (i) => i === s);
  });
  const pts = PH.map((_, i) => { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; return [50 + Math.cos(a) * 36, 50 + Math.sin(a) * 36]; });
  return (
    <div ref={ref} className="st st-penta" aria-hidden="true">
      <div className="st-netbox">
      <svg viewBox="0 0 100 100" className="st-net">
        {pts.map(([x, y], i) => (
          <g key={i}>
            <line className="st-wire" x1="50" y1="50" x2={x} y2={y} />
            <circle r="1.4" className="st-pulse"><animateMotion dur={`${1.6 + i * 0.2}s`} repeatCount="indefinite" path={`M${x} ${y} L50 50`} /></circle>
          </g>
        ))}
        <circle cx="50" cy="50" r="11" className="st-hub" />
        <text x="50" y="51.6" textAnchor="middle" className="st-hubt">EVENT</text>
      </svg>
      {PH.map(([id, en], i) => <span key={id} className="st-node" style={{ left: `${pts[i][0]}%`, top: `${pts[i][1]}%` }}>{t(id, en)}</span>)}
      </div>
      <div className="st-caps">{PH.map(([id, en, d]) => { const [a, b] = d.split("|"); return <p key={id} className="st-cap"><b>{t(id, en)}</b> · {t(a, b)}</p>; })}</div>
    </div>
  );
}

/* ── 5. Co-create: checklist rencana tercentang, edisi demi edisi tumbuh ── */
export function CoStory() {
  const ref = useSteps([1, 0.8, 0.8, 0.8, 0.8, 0.8, 1.8, 2.2], (s, q) => {
    tog(q(".st-step"), "on", (i) => i < Math.min(s, 5));
    q(".st-pbar")[0]?.style.setProperty("--p", String(Math.min(s, 5) / 5));
    q(".n-pc")[0].textContent = `${Math.min(s, 5) * 20}%`;
    tog(q(".st-ed"), "go", s >= 6);
    tog(q(".st-team"), "on", s >= 6);
  });
  const steps = [t("Konsep & IP", "Concept & IP"), "Venue", t("Rundown & RAB", "Rundown & budget"), "Lineup", t("Multi-kota", "Multi-city")];
  const eds: [string, number, string][] = [["Ed. 1", 0.18, "1,2k"], ["Ed. 2", 0.46, "3,4k"], ["Ed. 3", 1, "8,1k"]];
  return (
    <div ref={ref} className="st st-co" aria-hidden="true">
      <div className="sc sc-plan"><p className="sc-h">Event OS Lite<span className="n-pc">0%</span></p><i className="st-pbar"><b /></i>
        <ul>{steps.map((x) => <li key={x} className="st-step"><i><Ok /></i>{x}</li>)}</ul></div>
      <div className="sc sc-ed lm"><p className="sc-h">{t("Penonton per edisi", "Audience per edition")}</p>
        <div className="st-eds">{eds.map(([n, v, l], i) => <p key={n} className="st-ed" style={{ "--v": v, "--i": i } as CSSProperties}><em>{l}</em><i /><span>{n}</span></p>)}</div></div>
      <div className="sc sc-team dk st-team"><span className="st-ico">⌘</span><p><b>{t("Tim produksi terhubung", "Production team linked")}</b><span>{t("12 vendor · 3 kota", "12 vendors · 3 cities")}</span></p></div>
    </div>
  );
}

/* ── 6. AI Partner: minta, AI menyiapkan draft, kamu setujui ─────────────── */
export function AiStory() {
  const ref = useSteps([0.9, 1.4, 1.2, 1.4, 1.4, 1, 2.4], (s, q) => {
    tog(q(".st-me"), "on", s >= 1); tog(q(".st-typing"), "on", s === 2); tog(q(".st-ai"), "on", s >= 3);
    tog(q(".st-draft"), "on", s >= 4); tog(q(".st-cur"), "on", s === 5); tog(q(".st-ok-btn"), "done", s >= 6);
  });
  return (
    <div ref={ref} className="st st-ai" aria-hidden="true">
      <div className="sc sc-chat"><p className="sc-h">AI Partner<span>Soundwave Fest 2027</span></p>
        <p className="st-msg st-me">{t("Bikin voucher 20% buat komunitas lari, kuota 100.", "Create a 20% voucher for running clubs, 100 uses.")}</p>
        <p className="st-msg st-typing"><i /><i /><i /></p>
        <p className="st-msg st-ai">{t("Draft siap. Cek dulu sebelum aktif ya.", "Draft ready. Check it before it goes live.")}</p>
      </div>
      <div className="sc sc-draft lm st-draft"><p className="sc-h">{t("Draft voucher", "Voucher draft")}<span>AI</span></p><b className="sc-big">RUNCLUB20</b>
        <p className="sc-sub">20% · 100 {t("kuota", "uses")} · {t("s.d. 28 Feb", "until 28 Feb")}</p>
        <p className="st-acts"><span className="st-ok-btn"><em>{t("Setujui", "Approve")}</em><em><Ok />{t("Aktif", "Live")}</em></span><span className="st-edit">{t("Ubah", "Edit")}</span></p></div>
      <svg className="st-cur" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z" /></svg>
    </div>
  );
}
