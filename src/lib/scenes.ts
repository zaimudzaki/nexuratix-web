// Ilustrasi kecil (plate) untuk kartu solusi, cara kerja, dan poster event.
// Tiap scene: bg() digambar sekali ke layer statis, fg() digambar tiap frame.
import {
  C, beam, building, fam, crowd, drawPhones, drawStars, hill, lamp, makeStars, moon, offscreen, rays, rng, sky, stringLights, tree,
  type Ctx,
} from "./paint";
import type { Motif, SceneId } from "./content";

export type PlateScene = {
  bg: (ctx: Ctx, w: number, h: number) => unknown;
  fg: (ctx: Ctx, w: number, h: number, t: number, data: any) => void;
};


/** Latar malam standar: langit, sinar, bintang, bukit berbutir. */
function night(ctx: Ctx, w: number, h: number, seed: number, ground = 0.74, raysAt?: [number, number]) {
  sky(ctx, w, h, [[0, "#000"], [0.55, "#0a1603"], [1, "#1d3300"]]);
  if (raysAt) rays(ctx, raysAt[0], raysAt[1], h * 1.3, 22, 0.07);
  drawStars(ctx, makeStars(w, h * 0.6, Math.round(w / 12), seed));
  hill(ctx, w, h, { y: h * ground, amp: h * 0.03, freq: 0.02, phase: seed, seed, ds: 1.6, density: 0.9 });
}

const ease = (x: number) => 0.5 - Math.cos(Math.min(1, Math.max(0, x)) * Math.PI) / 2;

function ticketShape(ctx: Ctx, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = C.white;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 4);
  ctx.fill();
  ctx.fillStyle = C.lime;
  ctx.fillRect(x + w * 0.72, y, w * 0.28, h);
  ctx.fillStyle = "#000";
  ctx.beginPath();
  ctx.arc(x + w * 0.72, y, 3, 0, 7);
  ctx.arc(x + w * 0.72, y + h, 3, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#c9ced8";
  ctx.fillRect(x + 6, y + h * 0.3, w * 0.45, 2.5);
  ctx.fillRect(x + 6, y + h * 0.55, w * 0.3, 2.5);
  ctx.fillStyle = "#000";
  const r = rng(4);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (r() < 0.6) ctx.fillRect(x + w * 0.77 + i * 3, y + h * 0.25 + j * 3, 2.4, 2.4);
}

/** Sorot lampu panggung dari titik (x,y) ke arah sudut a. */
function light(ctx: Ctx, x: number, y: number, a: number, len: number, wid: number, rgb: string, alpha: number) {
  beam(ctx, x, y, a, len, wid, rgb, alpha);
  ctx.fillStyle = `rgba(${rgb},.95)`;
  ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
}

/** Orang siluet kecil; hold = benda di tangan (warna), arm = angkat tangan. */
function person(ctx: Ctx, x: number, base: number, s: number, color = "#000", hold?: string, arm = 0) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, base - 17 * s, 3.6 * s, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.roundRect(x - 3.4 * s, base - 13 * s, 6.8 * s, 13 * s, 2 * s); ctx.fill();
  if (arm) { ctx.fillRect(x + 2.4 * s, base - 13 * s - arm * 7 * s, 1.8 * s, 7 * s); }
  if (hold) { ctx.fillStyle = hold; ctx.fillRect(x + 3 * s, base - (11 + arm * 7) * s, 3 * s, 4.5 * s); }
}

/** Ikon bulat berwarna untuk diagram jaringan & pentahelix. */
type Glyph = "kol" | "aff" | "agent" | "kom" | "ads" | "gov" | "aka" | "spo" | "med";
function glyph(ctx: Ctx, kind: Glyph, x: number, y: number, r: number, fill: string, ink = "#070a06") {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineWidth = Math.max(1.2, r * 0.12); ctx.lineCap = "round";
  const u = r / 10;
  ctx.beginPath();
  switch (kind) {
    case "kol": // orang + bintang
      ctx.arc(x - 1.5 * u, y - 2.5 * u, 2.6 * u, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x - 5.5 * u, y + 1 * u, 8 * u, 5 * u, 2 * u); ctx.fill();
      ctx.beginPath();
      for (let i = 0; i < 10; i++) { const rr = i % 2 ? 1.2 * u : 2.8 * u, a = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(x + 4.6 * u + Math.cos(a) * rr, y - 4 * u + Math.sin(a) * rr); }
      ctx.closePath(); ctx.fill(); break;
    case "aff": // rantai link
      ctx.lineWidth = 1.8 * u;
      ctx.beginPath(); ctx.roundRect(x - 6 * u, y - 2.6 * u, 7 * u, 5.2 * u, 2.6 * u); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(x - 1 * u, y - 2.6 * u, 7 * u, 5.2 * u, 2.6 * u); ctx.stroke(); break;
    case "agent": // toko dengan kanopi
      ctx.fillRect(x - 5.5 * u, y - 1 * u, 11 * u, 6.5 * u);
      ctx.beginPath(); ctx.moveTo(x - 6.5 * u, y - 1 * u); ctx.lineTo(x - 5 * u, y - 5.5 * u); ctx.lineTo(x + 5 * u, y - 5.5 * u); ctx.lineTo(x + 6.5 * u, y - 1 * u); ctx.fill();
      ctx.fillStyle = fill; ctx.fillRect(x - 1.6 * u, y + 1.6 * u, 3.2 * u, 3.9 * u); break;
    case "kom": // tiga kepala
      for (const [dx, k] of [[-4.2, 0.8], [4.2, 0.8], [0, 1]] as [number, number][]) {
        ctx.beginPath(); ctx.arc(x + dx * u, y - 2.6 * u, 2.2 * u * k, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.roundRect(x + dx * u - 3 * u * k, y + 0.6 * u, 6 * u * k, 4.6 * u, 2 * u); ctx.fill();
      } break;
    case "ads": // megafon
      ctx.moveTo(x - 5.5 * u, y - 2 * u); ctx.lineTo(x + 4.5 * u, y - 6 * u); ctx.lineTo(x + 4.5 * u, y + 6 * u); ctx.lineTo(x - 5.5 * u, y + 2 * u); ctx.closePath(); ctx.fill();
      ctx.fillRect(x - 4 * u, y + 2 * u, 2.4 * u, 4 * u); break;
    case "gov": // gedung pemerintahan berkubah + bendera
      ctx.fillRect(x - 6 * u, y + 1 * u, 12 * u, 5 * u);
      ctx.beginPath(); ctx.arc(x, y + 1 * u, 4 * u, Math.PI, 0); ctx.fill();
      ctx.fillRect(x - 0.5 * u, y - 7.5 * u, 1 * u, 5 * u);
      ctx.fillStyle = "#e5322d"; ctx.fillRect(x + 0.5 * u, y - 7.5 * u, 3.5 * u, 1.3 * u);
      ctx.fillStyle = "#fff"; ctx.fillRect(x + 0.5 * u, y - 6.2 * u, 3.5 * u, 1.3 * u);
      ctx.fillStyle = fill; for (let i = -2; i <= 2; i++) ctx.fillRect(x + i * 2.2 * u - 0.5 * u, y + 2.4 * u, 1 * u, 3.6 * u); break;
    case "aka": // toga
      ctx.moveTo(x - 7 * u, y - 1.5 * u); ctx.lineTo(x, y - 5 * u); ctx.lineTo(x + 7 * u, y - 1.5 * u); ctx.lineTo(x, y + 2 * u); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x - 4 * u, y + 0.5 * u); ctx.lineTo(x - 4 * u, y + 4 * u); ctx.quadraticCurveTo(x, y + 6.5 * u, x + 4 * u, y + 4 * u); ctx.lineTo(x + 4 * u, y + 0.5 * u); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 6 * u, y - 1.5 * u); ctx.lineTo(x + 6 * u, y + 4 * u); ctx.stroke(); break;
    case "spo": // koper + koin
      ctx.beginPath(); ctx.roundRect(x - 6 * u, y - 2 * u, 12 * u, 8 * u, 1.5 * u); ctx.fill();
      ctx.lineWidth = 1.4 * u; ctx.beginPath(); ctx.roundRect(x - 2.5 * u, y - 5 * u, 5 * u, 3.4 * u, 1 * u); ctx.stroke();
      ctx.fillStyle = fill; ctx.fillRect(x - 6 * u, y + 1.2 * u, 12 * u, 1 * u); break;
    case "med": // kamera video
      ctx.beginPath(); ctx.roundRect(x - 6.5 * u, y - 3.5 * u, 9 * u, 7 * u, 1.5 * u); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x + 2.5 * u, y - 1 * u); ctx.lineTo(x + 6.5 * u, y - 3.5 * u); ctx.lineTo(x + 6.5 * u, y + 3.5 * u); ctx.lineTo(x + 2.5 * u, y + 1 * u); ctx.fill();
      ctx.fillStyle = "#e5322d"; ctx.beginPath(); ctx.arc(x - 4.4 * u, y - 1.6 * u, 0.9 * u, 0, 7); ctx.fill(); break;
  }
  ctx.lineCap = "butt";
}

function tag(ctx: Ctx, text: string, x: number, y: number, size = 9.5, color = "rgba(255,255,255,.78)") {
  ctx.font = `600 ${size}px ${fam("--f-mono", "monospace")}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

/* ─────────── 6 Solusi ─────────── */

const ticketing: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 3, 0.78, [w / 2, h * 0.78]);
    const gx = w / 2, base = h * 0.8, gw = Math.min(170, w * 0.46), gh = h * 0.44;
    // cahaya hangat di mulut gate
    const g = ctx.createRadialGradient(gx, base - gh * 0.4, 0, gx, base - gh * 0.4, gw * 0.75);
    g.addColorStop(0, "rgba(187,242,19,.32)"); g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g; ctx.fillRect(gx - gw, base - gh * 1.2, gw * 2, gh * 1.2);
    // tiang truss & balok atas
    ctx.fillStyle = C.sil;
    ctx.fillRect(gx - gw / 2, base - gh, 14, gh);
    ctx.fillRect(gx + gw / 2 - 14, base - gh, 14, gh);
    ctx.fillRect(gx - gw / 2 - 8, base - gh - 22, gw + 16, 24);
    ctx.strokeStyle = "rgba(187,242,19,.45)"; ctx.lineWidth = 1;
    for (const px of [gx - gw / 2, gx + gw / 2 - 14]) for (let y = base - gh; y < base; y += 10) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + 14, y + 10); ctx.stroke(); }
    // LED strip menyala di sisi dalam tiang
    for (const px of [gx - gw / 2 + 14, gx + gw / 2 - 16]) {
      ctx.fillStyle = C.lime; ctx.fillRect(px, base - gh, 2, gh);
      const sg = ctx.createLinearGradient(px - 10, 0, px + 12, 0);
      sg.addColorStop(0, "rgba(187,242,19,0)"); sg.addColorStop(0.5, "rgba(187,242,19,.25)"); sg.addColorStop(1, "rgba(187,242,19,0)");
      ctx.fillStyle = sg; ctx.fillRect(px - 10, base - gh, 22, gh);
    }
    ctx.fillStyle = C.lime;
    ctx.font = `700 12px ${fam("--f-mono", "monospace")}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GATE A", gx, base - gh - 10);
    for (const tx of [gx - 28, gx + 18]) {
      ctx.fillStyle = "#121c08";
      ctx.fillRect(tx, base - 22, 10, 22);
      ctx.fillStyle = C.lime;
      ctx.fillRect(tx, base - 22, 10, 2);
    }
    lamp(ctx, w * 0.1, h * 0.8, h * 0.35);
    lamp(ctx, w * 0.9, h * 0.8, h * 0.35);
    return { gx, base, gw, gh };
  },
  fg(ctx, w, h, t, d) {
    // moving head di atas gate menyapu langit
    const top = d.base - d.gh - 22;
    const heads = [-0.42, -0.14, 0.14, 0.42];
    heads.forEach((k, i) => {
      const a = Math.PI - Math.sin(t * 0.9 + i * 1.3) * 0.45 - k * 0.5;
      light(ctx, d.gx + k * d.gw, top, a, h * 0.85, 22, i % 2 ? "244,247,236" : "187,242,19", 0.16);
    });
    // bohlam berkedip di balok atas
    for (let i = 0; i < 9; i++) {
      const on = (Math.floor(t * 4) + i) % 3 !== 0;
      ctx.fillStyle = on ? (i % 2 ? C.lime : C.white) : "#2a3a14";
      ctx.beginPath(); ctx.arc(d.gx - d.gw / 2 + (d.gw * (i + 0.5)) / 9, top + 3, 1.8, 0, 7); ctx.fill();
    }
    // orang berjalan melewati gate
    for (let i = 0; i < 6; i++) {
      const u = (t * 0.08 + i / 6) % 1;
      const x = -10 + u * (w + 20);
      const near = Math.abs(x - d.gx) < 16;
      person(ctx, x, d.base - 2, Math.max(1, h / 260), "#000", near ? C.lime : undefined, near ? 1 : 0);
    }
    // tiket melayang + sinar scan
    const ty = d.base - d.gh - 62 + Math.sin(t * 1.4) * 4;
    ticketShape(ctx, d.gx - 32, ty, 64, 28);
    const sweep = Math.sin(t * 1.8) * 0.35;
    beam(ctx, d.gx + d.gw / 2 - 7, d.base - d.gh * 0.7, Math.PI / 2 + 0.6 + sweep, 60, 26, "187,242,19", 0.35);
  },
};

const gamification: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 5, 0.86, [w / 2, h * 0.5]);
    const k = Math.max(1, Math.min(1.9, h / 250));
    const cx = w / 2, base = h * 0.86, bw = Math.min(50 * k, w * 0.13);
    // lantai area event
    ctx.fillStyle = "#0b1206"; ctx.fillRect(0, base, w, h - base);
    ctx.fillStyle = "rgba(187,242,19,.5)"; ctx.fillRect(0, base, w, 1);
    // booth kiri & kanan
    const booth = (x: number, bw2: number, label: string, stripe: string) => {
      const bh = h * 0.3, top = base - bh;
      ctx.fillStyle = "#121c08"; ctx.fillRect(x, top + 16, bw2, bh - 16);
      ctx.fillStyle = "rgba(187,242,19,.18)"; ctx.fillRect(x + 4, top + 22, bw2 - 8, bh * 0.36);
      // kanopi bergaris
      const n = 6;
      for (let i = 0; i < n; i++) { ctx.fillStyle = i % 2 ? stripe : C.white; ctx.fillRect(x - 4 + ((bw2 + 8) * i) / n, top + 6 * k, (bw2 + 8) / n + 0.5, 12 * k); }
      ctx.fillStyle = C.sil; ctx.fillRect(x - 4, top - 4 * k, bw2 + 8, 11 * k);
      tag(ctx, label, x + bw2 / 2, top + 1.5 * k, Math.round(8 * k), C.lime);
      // meja
      ctx.fillStyle = C.sil; ctx.fillRect(x - 2, base - h * 0.09, bw2 + 4, h * 0.09);
      ctx.fillStyle = C.lime; ctx.fillRect(x - 2, base - h * 0.09, bw2 + 4, 2);
      // QR stand
      ctx.fillStyle = C.white; ctx.fillRect(x + bw2 * 0.62, base - h * 0.09 - 14, 10, 12);
      ctx.fillStyle = "#000"; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2 === 0) ctx.fillRect(x + bw2 * 0.62 + 1.5 + i * 2.6, base - h * 0.09 - 12.5 + j * 2.6, 2, 2);
    };
    const bwid = Math.min(86 * k, w * 0.22);
    booth(Math.max(w * 0.04, cx - bw * 1.9 - bwid * 2.4), bwid, "QUEST", C.lime);
    booth(Math.min(w * 0.96 - bwid, cx + bw * 1.9 + bwid * 1.4), bwid, "MERCH", C.blue);
    // podium berdiri di atas panggung kecil (tidak melayang)
    const deckH = 8;
    ctx.fillStyle = C.sil; ctx.fillRect(cx - bw * 1.9, base - deckH, bw * 3.8, deckH);
    ctx.fillStyle = C.lime; ctx.fillRect(cx - bw * 1.9, base - deckH, bw * 3.8, 1.5);
    const blocks: [number, number, string][] = [[-1, 0.15, "2"], [0, 0.24, "1"], [1, 0.1, "3"]];
    for (const [i, hh, n] of blocks) {
      const x = cx + i * bw - bw / 2, y = base - deckH - h * hh;
      ctx.fillStyle = "#0e1608";
      ctx.fillRect(x, y, bw - 2, h * hh);
      ctx.strokeStyle = "rgba(187,242,19,.55)"; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, bw - 3, h * hh - 1);
      ctx.fillStyle = n === "1" ? C.lime : C.white;
      ctx.font = `600 ${Math.round(16 * k)}px ${fam("--f-serif", "serif")}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(n, x + bw / 2 - 1, y + 20 * k);
    }
    const top = base - deckH - h * 0.24;
    return { k, cx, base, bw, top, b1: Math.max(w * 0.04, cx - bw * 1.9 - bwid * 2.4) + bwid / 2, b2: Math.min(w * 0.96 - bwid, cx + bw * 1.9 + bwid * 1.4) + bwid / 2, conf: Array.from({ length: 34 }, (_, i) => ({ x: rng(i + 1)() * w, s: rng(i + 7)(), c: [C.lime, C.white, C.blue][i % 3] })) };
  },
  fg(ctx, w, h, t, d) {
    for (const c of d.conf) {
      const y = ((t * (20 + c.s * 30) + c.s * h) % (h * 0.8));
      ctx.fillStyle = c.c;
      ctx.save();
      ctx.translate(c.x + Math.sin(t * 2 + c.s * 9) * 6, y);
      ctx.rotate(t * 2 + c.s * 6);
      ctx.fillRect(-2, -1, 4, 2.5);
      ctx.restore();
    }
    // pemenang di podium
    const bounce = Math.abs(Math.sin(t * 3)) * 3;
    const k = d.k;
    person(ctx, d.cx, d.top - bounce, 1.1 * k, "#000", C.lime, 1);
    person(ctx, d.cx - d.bw, d.base - 8 - h * 0.15, k, "#000");
    person(ctx, d.cx + d.bw, d.base - 8 - h * 0.1, k, "#000");
    // pengunjung berinteraksi di booth: scan QR, poin naik
    [[d.b1 - 22 * k, 0], [d.b1 + 6 * k, 1], [d.b2 - 8 * k, 2], [d.b2 + 22 * k, 3]].forEach(([x, i]) => {
      const scan = Math.sin(t * 2 + i * 1.7) > 0.2;
      person(ctx, x, d.base, 1.05 * k, "#000", scan ? C.lime : C.white, scan ? 1 : 0);
      if (scan) {
        const q = (t * 1.2 + i * 0.37) % 1;
        ctx.globalAlpha = 1 - q;
        tag(ctx, "+10", x, d.base - 30 * k - q * 18, Math.round(9 * k), C.lime);
        ctx.globalAlpha = 1;
      }
    });
    // pengunjung lewat
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.05 + i / 3) % 1;
      person(ctx, u * w, d.base, 0.95 * k, "#000", i === 1 ? C.lime : undefined);
    }
    // bintang trofi
    const s = 1 + Math.sin(t * 3) * 0.08;
    ctx.save();
    ctx.translate(d.cx, d.top - 40 * k - bounce);
    ctx.scale(s, s);
    ctx.fillStyle = C.lime;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 ? 5 : 11) * k, a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
};

const marketing: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 8, 0.84);
    const r = rng(3);
    ctx.globalAlpha = 0.6;
    for (let x = 0; x < w; x += 30 + r() * 20) building(ctx, x, h * 0.84, 24 + r() * 20, h * (0.08 + r() * 0.16), Math.floor(r() * 1e5), "flat", 0.2);
    ctx.globalAlpha = 1;
    const hub = { x: w / 2, y: h * 0.46 };
    const R = Math.min(w * 0.36, h * 0.36);
    const kinds: [Glyph, string, string][] = [["kol", "KOL", C.lime], ["aff", "Affiliate", C.white], ["agent", "Agent", C.blue], ["kom", "Komunitas", C.lime], ["ads", "Ads", C.white]];
    const nodes = kinds.map(([k, label, col], i) => {
      const a = Math.PI + (i / (kinds.length - 1)) * Math.PI;
      return { k, label, col, x: hub.x + Math.cos(a) * R * 1.25, y: hub.y + Math.sin(a) * R * 0.95 + R * 0.15 };
    });
    // kabel jaringan (dasar)
    ctx.strokeStyle = "rgba(187,242,19,.25)"; ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    for (const n of nodes) { ctx.beginPath(); ctx.moveTo(hub.x, hub.y); ctx.lineTo(n.x, n.y); ctx.stroke(); }
    ctx.setLineDash([]);
    // ke pembeli di bawah
    const buyers = [-0.3, -0.1, 0.1, 0.3].map((k) => ({ x: hub.x + k * w * 0.9, y: h * 0.84 }));
    ctx.strokeStyle = "rgba(255,255,255,.14)";
    for (const b of buyers) { ctx.beginPath(); ctx.moveTo(hub.x, hub.y + 20); ctx.lineTo(b.x, b.y - 22); ctx.stroke(); }
    for (const n of nodes) {
      const rr = Math.max(13, Math.min(26, w * 0.04, h * 0.06));
      ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.beginPath(); ctx.arc(n.x, n.y, rr + 4, 0, 7); ctx.fill();
      glyph(ctx, n.k, n.x, n.y, rr, n.col);
      tag(ctx, n.label, n.x, n.y + rr + 11, rr > 20 ? 11 : 9);
    }
    return { hub, nodes, buyers };
  },
  fg(ctx, w, h, t, d) {
    // paket tiket mengalir dari hub ke tiap kanal, lalu ke pembeli
    d.nodes.forEach((n: { x: number; y: number }, i: number) => {
      for (let j = 0; j < 2; j++) {
        const u = (t * 0.45 + i * 0.17 + j * 0.5) % 1;
        const x = d.hub.x + (n.x - d.hub.x) * u, y = d.hub.y + (n.y - d.hub.y) * u;
        ctx.fillStyle = j ? C.white : C.lime;
        ctx.fillRect(x - 3, y - 2, 6, 4);
      }
    });
    d.buyers.forEach((b: { x: number; y: number }, i: number) => {
      const u = (t * 0.35 + i * 0.25) % 1;
      ctx.fillStyle = C.lime;
      ctx.globalAlpha = 1 - u * 0.6;
      ctx.fillRect(d.hub.x + (b.x - d.hub.x) * u - 2, d.hub.y + 20 + (b.y - 22 - d.hub.y - 20) * u - 2, 4, 4);
      ctx.globalAlpha = 1;
      person(ctx, b.x, b.y, 1, "#000", (Math.floor(t + i) % 2) ? C.lime : undefined, 0);
    });
    // hub: tiket dengan denyut sinyal
    for (let i = 0; i < 2; i++) {
      const u = (t * 0.6 + i / 2) % 1;
      ctx.strokeStyle = `rgba(187,242,19,${(1 - u) * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(d.hub.x, d.hub.y, 24 + u * 40, 0, 7); ctx.stroke();
    }
    const g = ctx.createRadialGradient(d.hub.x, d.hub.y, 0, d.hub.x, d.hub.y, 46);
    g.addColorStop(0, "rgba(187,242,19,.45)"); g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g; ctx.fillRect(d.hub.x - 46, d.hub.y - 46, 92, 92);
    ticketShape(ctx, d.hub.x - 30, d.hub.y - 13 + Math.sin(t * 1.5) * 2, 60, 26);
  },
};

const pentahelix: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 11, 0.86);
    const hub = { x: w / 2, y: h * 0.46 };
    const R = Math.min(w * 0.38, h * 0.33);
    const members: [Glyph, string, string][] = [["gov", "Pemerintah", C.blue], ["aka", "Akademisi", C.lime], ["spo", "Sponsor", C.white], ["kom", "Komunitas", C.lime], ["med", "Media", C.blue]];
    const nodes = members.map(([k, label, col], i) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      return { k, label, col, x: hub.x + Math.cos(a) * R * 1.3, y: hub.y + Math.sin(a) * R };
    });
    // segi lima penghubung antar anggota
    ctx.strokeStyle = "rgba(187,242,19,.22)"; ctx.lineWidth = 1;
    ctx.beginPath(); nodes.forEach((n, i) => (i ? ctx.lineTo(n.x, n.y) : ctx.moveTo(n.x, n.y))); ctx.closePath(); ctx.stroke();
    for (const n of nodes) {
      const rr = Math.max(14, Math.min(28, w * 0.042, h * 0.065));
      ctx.fillStyle = "rgba(0,0,0,.6)"; ctx.beginPath(); ctx.arc(n.x, n.y, rr + 4, 0, 7); ctx.fill();
      glyph(ctx, n.k, n.x, n.y, rr, n.col);
      tag(ctx, n.label, n.x, n.y + rr + 11, rr > 20 ? 11 : 9);
    }
    return { nodes, hub };
  },
  fg(ctx, w, h, t, d) {
    d.nodes.forEach((n: { x: number; y: number }, i: number) => {
      ctx.strokeStyle = "rgba(187,242,19,.55)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(d.hub.x, d.hub.y); ctx.stroke();
      const u = (t * 0.4 + i * 0.2) % 1;
      ctx.fillStyle = i % 2 ? C.white : C.lime;
      ctx.fillRect(n.x + (d.hub.x - n.x) * u - 1.5, n.y + (d.hub.y - n.y) * u - 1.5, 3, 3);
    });
    // pusat: event creator di panggung kecil dengan headset & megafon
    const R = 30 + Math.sin(t * 2) * 3;
    const g = ctx.createRadialGradient(d.hub.x, d.hub.y, 0, d.hub.x, d.hub.y, R + 14);
    g.addColorStop(0, "rgba(187,242,19,.55)"); g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g; ctx.fillRect(d.hub.x - 50, d.hub.y - 50, 100, 100);
    ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(d.hub.x, d.hub.y, 22, 0, 7); ctx.fill();
    ctx.fillStyle = "#070a06";
    ctx.beginPath(); ctx.arc(d.hub.x, d.hub.y - 6, 5.5, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.roundRect(d.hub.x - 8, d.hub.y + 1, 16, 11, 4); ctx.fill();
    ctx.strokeStyle = "#070a06"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(d.hub.x, d.hub.y - 6, 7.5, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    ctx.fillRect(d.hub.x + 6.5, d.hub.y - 7, 2.4, 4);
    tag(ctx, "EVENT CREATOR", d.hub.x, d.hub.y + 36, 9.5, C.lime);
  },
};

const cocreate: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 14, 0.88, [w * 0.45, h * 0.82]);
    const base = h * 0.82, sx = w * 0.16, sw = w * 0.52, sh = h * 0.44, T = 8;
    // dek panggung sudah jadi
    ctx.fillStyle = C.sil; ctx.fillRect(sx - 6, base - 12, sw + 12, 12);
    ctx.fillStyle = C.lime; ctx.fillRect(sx - 6, base - 12, sw + 12, 1.5);
    ctx.strokeStyle = "rgba(187,242,19,.55)"; ctx.lineWidth = 1;
    // tiang kiri lengkap, tiang kanan baru setengah
    const tower = (x: number, hh: number) => {
      ctx.strokeRect(x, base - 12 - hh, T, hh);
      for (let y = base - 12; y > base - 12 - hh; y -= T) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + T, y - T); ctx.stroke(); }
    };
    tower(sx, sh);
    tower(sx + sw - T, sh * 0.55);
    // scaffolding sementara di sisi kanan
    ctx.strokeStyle = "rgba(244,246,236,.22)";
    for (let y = base - 12; y > base - 12 - sh * 0.55; y -= sh / 6) { ctx.beginPath(); ctx.moveTo(sx + sw + 4, y); ctx.lineTo(sx + sw + 26, y); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(sx + sw + 4, base); ctx.lineTo(sx + sw + 4, base - 12 - sh * 0.55); ctx.moveTo(sx + sw + 26, base); ctx.lineTo(sx + sw + 26, base - 12 - sh * 0.55); ctx.stroke();
    // panel layar menunggu dipasang, bertumpuk di lantai
    for (let i = 0; i < 3; i++) { ctx.fillStyle = i ? "#1c2a0c" : "#2b4010"; ctx.fillRect(sx + sw * 0.3 + i * 4, base - 12 - 16 - i * 3, sw * 0.3, 14); }
    // kerucut & garis pengaman
    for (const cx of [sx - 18, sx + sw + 40]) { ctx.fillStyle = "#f08a24"; ctx.beginPath(); ctx.moveTo(cx - 5, base); ctx.lineTo(cx, base - 12); ctx.lineTo(cx + 5, base); ctx.fill(); ctx.fillStyle = C.white; ctx.fillRect(cx - 2.5, base - 7, 5, 1.6); }
    // derek
    const cx = Math.min(w * 0.88, sx + sw + w * 0.18);
    ctx.strokeStyle = "#d9a520"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, base); ctx.lineTo(cx, h * 0.12); ctx.stroke();
    ctx.lineWidth = 1; ctx.strokeStyle = "rgba(187,242,19,.5)";
    for (let y = base; y > h * 0.12; y -= 8) { ctx.beginPath(); ctx.moveTo(cx - 2.5, y); ctx.lineTo(cx + 2.5, y - 8); ctx.stroke(); }
    tag(ctx, "CO-CREATE · BUILD IN PROGRESS", w / 2, h * 0.93, 9, "rgba(187,242,19,.8)");
    return { cx, top: h * 0.12, base, sx, sw, sh, T };
  },
  fg(ctx, w, h, t, d) {
    // atap truss diangkat derek: naik pelan lalu terpasang
    const cyc = (t * 0.12) % 1;
    const lift = ease(Math.min(1, cyc / 0.7));
    const roofY = d.base - 12 - d.sh - 8 + (1 - lift) * d.sh * 0.65;
    const armEnd = d.sx + d.sw / 2;
    ctx.strokeStyle = "#d9a520"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(d.cx + 16, d.top); ctx.lineTo(armEnd - 20, d.top + 4); ctx.stroke();
    ctx.fillStyle = "#d9a520"; ctx.fillRect(d.cx + 6, d.top - 2, 22, 12);
    ctx.fillStyle = C.lime; ctx.fillRect(d.cx - 3, d.top - 6, 6, 4);
    ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(armEnd, d.top + 4); ctx.lineTo(armEnd, roofY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(armEnd, roofY); ctx.lineTo(d.sx + 10, roofY + 1); ctx.moveTo(armEnd, roofY); ctx.lineTo(d.sx + d.sw - 10, roofY + 1); ctx.stroke();
    ctx.strokeStyle = C.lime; ctx.lineWidth = 1;
    ctx.strokeRect(d.sx, roofY, d.sw, d.T);
    for (let x = d.sx; x < d.sx + d.sw; x += d.T) { ctx.beginPath(); ctx.moveTo(x, roofY + d.T); ctx.lineTo(x + d.T, roofY); ctx.stroke(); }
    // kru bekerja
    const q = Math.sin(t * 3), k = Math.max(1, Math.min(1.8, h / 250));
    person(ctx, d.sx + d.sw * 0.2, d.base - 12, k, "#000", "#f08a24", q > 0 ? 1 : 0);
    person(ctx, d.sx + d.sw * 0.55 + Math.sin(t * 0.6) * 18, d.base - 12, k, "#000", "#f08a24");
    person(ctx, d.sx + d.sw + 15, d.base - 12 - d.sh * 0.37, 0.9 * k, "#000", "#f08a24", 1);
    // percikan las di tiang kanan
    const r = rng(Math.floor(t * 8));
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = i % 2 ? C.lime : C.white;
      ctx.fillRect(d.sx + d.sw - d.T / 2 + (r() - 0.5) * 16, d.base - 12 - d.sh * 0.55 + (r() - 0.3) * 12, 1.6, 1.6);
    }
  },
};

const ai: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 17, 0.74);
    const phones = crowd(ctx, w, h * 0.88, 0.6, 9, C.black, 0.3);
    return { phones, core: { x: w / 2, y: h * 0.28 } };
  },
  fg(ctx, w, h, t, d) {
    const { x, y } = d.core;
    // jaringan data dari inti AI ke penonton
    d.phones.slice(0, 14).forEach((p: { x: number; y: number }, i: number) => {
      ctx.strokeStyle = "rgba(187,242,19,.14)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y + 26); ctx.lineTo(p.x, p.y); ctx.stroke();
      const u = (t * 0.5 + i * 0.13) % 1;
      ctx.fillStyle = i % 3 ? C.lime : C.white;
      ctx.fillRect(p.x + (x - p.x) * u - 1.5, p.y + (y + 26 - p.y) * u - 1.5, 3, 3);
    });
    drawPhones(ctx, d.phones, t);
    // cincin orbit
    for (let i = 0; i < 2; i++) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * (i ? -0.5 : 0.35));
      ctx.strokeStyle = i ? "rgba(37,136,255,.6)" : "rgba(187,242,19,.6)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, 46 + i * 10, 14 + i * 4, i ? 0.4 : -0.3, 0, 7); ctx.stroke();
      ctx.fillStyle = i ? C.blue : C.lime; ctx.beginPath(); ctx.arc(46 + i * 10, 0, 2.6, 0, 7); ctx.fill();
      ctx.restore();
    }
    // inti chip AI
    const g = ctx.createRadialGradient(x, y, 0, x, y, 54);
    g.addColorStop(0, "rgba(187,242,19,.5)"); g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g; ctx.fillRect(x - 54, y - 54, 108, 108);
    ctx.strokeStyle = C.lime; ctx.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 6, y - 22); ctx.lineTo(x + i * 6, y - 27); ctx.moveTo(x + i * 6, y + 22); ctx.lineTo(x + i * 6, y + 27);
      ctx.moveTo(x - 22, y + i * 6); ctx.lineTo(x - 27, y + i * 6); ctx.moveTo(x + 22, y + i * 6); ctx.lineTo(x + 27, y + i * 6); ctx.stroke();
    }
    ctx.fillStyle = C.lime; ctx.beginPath(); ctx.roundRect(x - 22, y - 22, 44, 44, 7); ctx.fill();
    ctx.fillStyle = "#070a06";
    ctx.font = `800 17px ${fam("--f-sans", "sans-serif")}`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("AI", x - 3, y + 1);
    const s = 3.5 + Math.sin(t * 5) * 1.2, sx = x + 12, sy = y - 11;
    ctx.beginPath();
    ctx.moveTo(sx, sy - s * 2); ctx.lineTo(sx + s * 0.4, sy - s * 0.4); ctx.lineTo(sx + s * 2, sy); ctx.lineTo(sx + s * 0.4, sy + s * 0.4);
    ctx.lineTo(sx, sy + s * 2); ctx.lineTo(sx - s * 0.4, sy + s * 0.4); ctx.lineTo(sx - s * 2, sy); ctx.lineTo(sx - s * 0.4, sy - s * 0.4);
    ctx.fill();
    // kartu insight melayang
    const cards = ["Rekomendasi harga", "Cek data otomatis", "Insight penjualan"];
    cards.forEach((c, i) => {
      const k = (t * 0.25 + i / 3) % 1;
      const cx = x + (i - 1) * Math.min(130, w * 0.3), cy = y + 30 - k * 26;
      ctx.globalAlpha = Math.sin(k * Math.PI);
      ctx.font = `600 9px ${fam("--f-mono", "monospace")}`;
      const tw = ctx.measureText(c).width + 14;
      ctx.fillStyle = "rgba(10,16,4,.85)"; ctx.strokeStyle = "rgba(187,242,19,.7)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.roundRect(cx - tw / 2, cy - 64, tw, 16, 4); ctx.fill(); ctx.stroke();
      tag(ctx, c, cx, cy - 56, 9, C.white);
      ctx.globalAlpha = 1;
    });
  },
};

/* ─────────── Cara kerja ─────────── */

const rancang: PlateScene = {
  bg(ctx, w, h) {
    sky(ctx, w, h, [[0, "#020401"], [1, "#1d3300"]]);
    rays(ctx, w / 2, h, h * 1.4, 26, 0.06);
    const px = w * 0.56, py = h * 0.12, pw = w * 0.3, ph = h * 0.78;
    ctx.fillStyle = C.grey;
    ctx.fillRect(px, py, pw, ph);
    ctx.fillStyle = "#9aa1ad";
    for (let i = 0; i < 7; i++) ctx.fillRect(px + 22, py + 18 + i * (ph / 8), pw * (0.4 + ((i * 37) % 30) / 100), 3);
    ctx.strokeStyle = "rgba(187,242,19,.4)";
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.15); ctx.lineTo(w * 0.22, h * 0.85); ctx.lineTo(w * 0.5, h * 0.85);
    ctx.stroke();
    const r = rng(5);
    const dots = Array.from({ length: 14 }, () => ({ x: w * 0.24 + r() * w * 0.24, y: h * 0.2 + r() * h * 0.6 }));
    return { px, py, pw, ph, dots };
  },
  fg(ctx, w, h, t, d) {
    for (let i = 0; i < 3; i++) {
      const cx = w * 0.1, cy = h * (0.25 + i * 0.25), r = Math.min(16, h * 0.08);
      ctx.strokeStyle = "rgba(255,255,255,.7)";
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke();
      const a = t * (0.6 + i * 0.3) + i;
      ctx.strokeStyle = C.lime;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r * 0.8, cy + Math.sin(a) * r * 0.8); ctx.stroke();
    }
    d.dots.forEach((p: { x: number; y: number }, i: number) => {
      ctx.fillStyle = i % 4 === 0 ? C.lime : "rgba(255,255,255,.75)";
      ctx.fillRect(p.x, p.y, 2.5, 2.5);
    });
    const n = Math.floor((t * 1.2) % 8);
    for (let i = 0; i < Math.min(n, 7); i++) {
      const y = d.py + 18 + i * (d.ph / 8);
      ctx.strokeStyle = C.moss;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(d.px + 8, y + 1); ctx.lineTo(d.px + 11, y + 4); ctx.lineTo(d.px + 17, y - 3);
      ctx.stroke();
    }
  },
};

const jual: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 22, 0.8, [w / 2, h * 0.8]);
    const bx = w * 0.1, base = h * 0.8;
    ctx.fillStyle = C.sil;
    ctx.fillRect(bx, base - h * 0.34, w * 0.2, h * 0.34);
    ctx.fillRect(bx - 6, base - h * 0.4, w * 0.2 + 12, h * 0.07);
    ctx.fillStyle = C.lime;
    ctx.fillRect(bx + w * 0.04, base - h * 0.26, w * 0.12, h * 0.09);
    ctx.fillStyle = "#000";
    ctx.font = `600 10px ${fam("--f-mono", "monospace")}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("TIKET", bx + w * 0.1, base - h * 0.215);
    const phones = [0.62, 0.76, 0.9].map((u, i) => ({ x: w * u - 12, y: base - h * (0.3 + i * 0.08) }));
    return { src: { x: bx + w * 0.1, y: base - h * 0.4 }, phones };
  },
  fg(ctx, w, h, t, d) {
    d.phones.forEach((p: { x: number; y: number }, i: number) => {
      const u = (t * 0.5 + i / 3) % 1;
      const glow = u > 0.92;
      ctx.fillStyle = glow ? C.lime : "#0d100a";
      ctx.strokeStyle = "rgba(255,255,255,.4)";
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, 24, 40, 4);
      ctx.fill();
      ctx.stroke();
      const x = d.src.x + (p.x + 12 - d.src.x) * u;
      const y = d.src.y + (p.y - d.src.y) * u - Math.sin(u * Math.PI) * h * 0.3;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(u * 3);
      ticketShape(ctx, -12, -5, 24, 10);
      ctx.restore();
    });
  },
};

const tumbuh: PlateScene = {
  bg(ctx, w, h) {
    sky(ctx, w, h, [[0, "#000"], [0.6, "#0a1603"], [1, "#1d3300"]]);
    rays(ctx, w * 0.5, h * 0.75, w, 30, 0.06);
    drawStars(ctx, makeStars(w, h * 0.5, Math.round(w / 10), 9));
    const base = h * 0.75;
    // tiga edisi: panggung kecil, sedang, arena
    const sizes = [[0.14, 0.12], [0.42, 0.22], [0.76, 0.36]];
    sizes.forEach(([u, s], i) => {
      const x = w * u, sw = w * s * 0.5, sh = h * s * 1.2;
      ctx.fillStyle = C.sil;
      if (i < 2) {
        ctx.beginPath();
        ctx.moveTo(x - sw / 2, base); ctx.lineTo(x - sw / 2, base - sh * 0.7);
        ctx.quadraticCurveTo(x, base - sh * 1.05, x + sw / 2, base - sh * 0.7); ctx.lineTo(x + sw / 2, base);
        ctx.fill();
        ctx.fillStyle = C.moss;
        ctx.fillRect(x - sw * 0.3, base - sh * 0.6, sw * 0.6, sh * 0.32);
      } else {
        ctx.beginPath();
        ctx.ellipse(x, base, sw * 0.75, sh * 0.6, 0, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "rgba(187,242,19,.75)";
        for (let k = 0; k < 18; k++) ctx.fillRect(x - sw * 0.6 + k * sw * 0.068, base - sh * 0.32, 3, 3);
      }
      ctx.fillStyle = C.lime;
      ctx.fillRect(x - 1, base - sh * (i < 2 ? 1.05 : 0.6) - 14, 1.5, 14);
      ctx.fillRect(x, base - sh * (i < 2 ? 1.05 : 0.6) - 14, 8, 5);
    });
    hill(ctx, w, h, { y: base, amp: h * 0.02, freq: 0.01, phase: 1, seed: 31, ds: 1.6 });
    ctx.fillStyle = "#060a03";
    ctx.beginPath();
    for (let x = 0; x <= w; x += 4) ctx.lineTo(x, base + 14 + Math.sin(x * 0.01) * 4);
    for (let x = w; x >= 0; x -= 4) ctx.lineTo(x, base + 22 + Math.sin(x * 0.01) * 4);
    ctx.fill();
    for (let x = 20; x < w; x += 90) lamp(ctx, x, base + 14, 26);
    return { base, arena: { x: w * 0.76, y: base - h * 0.3 } };
  },
  fg(ctx, w, h, t, d) {
    for (let i = 0; i < 8; i++) {
      const u = (t * 0.07 + i / 8) % 1;
      const x = u * w;
      ctx.fillStyle = i % 2 ? C.white : C.lime;
      ctx.fillRect(x, d.base + 17 + Math.sin(x * 0.01) * 4, 4, 2);
    }
    // kembang api di atas arena
    const cyc = (t % 2.4) / 2.4;
    const r = 6 + cyc * 34;
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      ctx.fillStyle = k % 2 ? C.lime : C.white;
      ctx.globalAlpha = 1 - cyc;
      ctx.fillRect(d.arena.x + Math.cos(a) * r, d.arena.y - 30 + Math.sin(a) * r + cyc * 8, 2, 2);
    }
    ctx.globalAlpha = 1;
  },
};

export const scenes: Record<SceneId, PlateScene> = { ticketing, gamification, marketing, pentahelix, cocreate, ai, rancang, jual, tumbuh };

/* ─────────── Poster event ─────────── */

export function posterScene(motif: Motif, seed: number): PlateScene {
  return {
    bg(ctx, w, h) {
      const ground = motif === "road" ? 0.62 : 0.76;
      sky(ctx, w, h, [[0, "#000"], [0.55, "#0e1d02"], [1, "#1d3300"]]);
      drawStars(ctx, makeStars(w, h * 0.55, Math.round(w / 9), seed));
      const cx = w / 2, base = h * ground;
      const r = rng(seed);
      if (motif === "stage" || motif === "screen") rays(ctx, cx, base, h, 24, 0.08);
      if (motif === "mic" || motif === "cup") moon(ctx, w * 0.75, h * 0.22, Math.min(w, h) * 0.07, seed);
      if (motif !== "road" && motif !== "wheel") {
        for (let x = -10; x < w; x += 26 + r() * 20) building(ctx, x, base, 20 + r() * 22, h * (0.06 + r() * 0.14), Math.floor(r() * 1e5), "flat", 0.25);
      }
      hill(ctx, w, h, { y: base, amp: h * 0.02, freq: 0.012, phase: seed, seed, ds: 1.6 });
      const data: any = { cx, base };
      if (motif === "road") {
        ctx.fillStyle = "#060804";
        ctx.beginPath();
        ctx.moveTo(cx - 14, base + 2); ctx.lineTo(cx + 14, base + 2); ctx.lineTo(w * 0.95, h); ctx.lineTo(w * 0.05, h);
        ctx.fill();
        for (let i = 0; i < 6; i++) {
          const u = i / 6;
          lamp(ctx, cx - 18 - u * w * 0.42, base + u * (h - base), 18 + u * 40);
        }
        building(ctx, cx - 70, base, 30, h * 0.2, 3, "spire", 0.35);
        building(ctx, cx + 30, base, 36, h * 0.26, 4, "crown", 0.35);
      }
      if (motif === "stage") {
        const sw = w * 0.6, sh = h * 0.28;
        ctx.fillStyle = C.sil;
        ctx.beginPath();
        ctx.moveTo(cx - sw / 2, base); ctx.lineTo(cx - sw / 2, base - sh); ctx.quadraticCurveTo(cx, base - sh * 1.4, cx + sw / 2, base - sh);
        ctx.lineTo(cx + sw / 2, base);
        ctx.fill();
        ctx.fillStyle = C.moss;
        ctx.fillRect(cx - sw * 0.32, base - sh * 0.85, sw * 0.64, sh * 0.5);
        data.phones = crowd(ctx, w, h * 0.92, 0.7, seed, C.black, 0.35);
      }
      if (motif === "mic") {
        ctx.fillStyle = "#0c1406";
        ctx.fillRect(0, base - 2, w, 8);
        ctx.strokeStyle = C.sil;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx, base); ctx.lineTo(cx, base - h * 0.3); ctx.stroke();
        ctx.fillStyle = C.sil;
        ctx.beginPath(); ctx.ellipse(cx, base - h * 0.32, 6, 10, 0, 0, 7); ctx.fill();
        ctx.fillRect(cx - 16, base - 3, 32, 3);
      }
      if (motif === "screen") {
        const sw = w * 0.62, sh = h * 0.26;
        ctx.fillStyle = C.sil;
        ctx.fillRect(cx - sw / 2 - 6, base - sh - 30, sw + 12, sh + 12);
        ctx.fillRect(cx - 4, base - 24, 8, 24);
        data.screen = { x: cx - sw / 2, y: base - sh - 24, w: sw, h: sh };
        data.phones = crowd(ctx, w, h * 0.94, 0.6, seed, C.black, 0.15);
      }
      if (motif === "tent") {
        for (const [u, s] of [[0.22, 1], [0.5, 1.4], [0.78, 1]] as const) {
          const x = w * u, tw = w * 0.22 * s, th = tw * 0.55;
          ctx.fillStyle = C.sil;
          ctx.beginPath(); ctx.moveTo(x - tw / 2, base); ctx.lineTo(x, base - th); ctx.lineTo(x + tw / 2, base); ctx.fill();
          ctx.fillStyle = "rgba(187,242,19,.6)";
          ctx.fillRect(x - tw * 0.1, base - th * 0.4, tw * 0.2, th * 0.4);
        }
        tree(ctx, w * 0.06, base, 1.2);
        tree(ctx, w * 0.95, base, 1);
        data.lights = [[w * 0.1, base - h * 0.2], [w * 0.9, base - h * 0.2]];
      }
      if (motif === "wheel") data.wheel = { x: cx, y: base - h * 0.3, r: Math.min(w, h) * 0.24 };
      if (motif === "cup") {
        const cw = w * 0.26, ch = cw * 0.9, x = cx - cw / 2, y = base - ch - 6;
        ctx.fillStyle = C.grey;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + cw, y); ctx.lineTo(x + cw * 0.85, y + ch); ctx.lineTo(x + cw * 0.15, y + ch); ctx.fill();
        ctx.fillStyle = C.moss;
        ctx.fillRect(x + cw * 0.12, y + ch * 0.35, cw * 0.76, ch * 0.28);
        ctx.fillStyle = "#3b2a1a";
        ctx.fillRect(x + 2, y - 4, cw - 4, 5);
        data.cup = { x: cx, y };
      }
      return data;
    },
    fg(ctx, w, h, t, d) {
      if (motif === "road") {
        for (let i = 0; i < 7; i++) {
          const u = ((t * 0.12 + i / 7) % 1);
          const y = d.base + u * u * (h - d.base);
          const x = d.cx + (i - 3) * 4 * (0.3 + u * 6);
          const s = 0.4 + u * 1.6;
          ctx.fillStyle = i % 2 ? C.lime : C.white;
          ctx.fillRect(x, y - 6 * s, 3 * s, 6 * s);
        }
      }
      if (motif === "stage") {
        for (let i = 0; i < 3; i++) beam(ctx, d.cx + (i - 1) * w * 0.18, d.base - h * 0.3, Math.PI + Math.sin(t * 0.6 + i * 2) * 0.4, h * 0.6, h * 0.16, i === 1 ? "187,242,19" : "187,242,19", 0.22);
        drawPhones(ctx, d.phones, t);
      }
      if (motif === "mic") {
        beam(ctx, d.cx, 0, 0, d.base, w * 0.5, "255,255,255", 0.12 + Math.sin(t * 2) * 0.03);
      }
      if (motif === "screen") {
        const s = d.screen;
        const g = ctx.createLinearGradient(s.x, 0, s.x + s.w, 0);
        const k = (Math.sin(t) + 1) / 2;
        g.addColorStop(0, C.moss);
        g.addColorStop(k, C.lime);
        g.addColorStop(1, "#2b4a00");
        ctx.fillStyle = g;
        ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.fillStyle = "#000";
        ctx.font = `600 ${Math.round(s.h * 0.3)}px ${fam("--f-mono", "monospace")}`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${Math.floor(t) % 3} : ${(Math.floor(t * 0.5) + 1) % 4}`, s.x + s.w / 2, s.y + s.h / 2);
        drawPhones(ctx, d.phones, t);
      }
      if (motif === "tent") stringLights(ctx, d.lights[0][0], d.lights[0][1], d.lights[1][0], d.lights[1][1], h * 0.08, 20, t);
      if (motif === "wheel") {
        const { x, y, r } = d.wheel;
        ctx.strokeStyle = C.sil;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x - r * 0.6, d.base); ctx.lineTo(x, y); ctx.lineTo(x + r * 0.6, d.base); ctx.stroke();
        ctx.strokeStyle = "rgba(200,245,90,.6)";
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
        for (let i = 0; i < 12; i++) {
          const a = t * 0.2 + (i / 12) * Math.PI * 2;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke();
          ctx.fillStyle = i % 2 ? C.lime : C.white;
          ctx.fillRect(x + Math.cos(a) * r - 3, y + Math.sin(a) * r, 6, 5);
        }
      }
      if (motif === "cup") {
        for (let i = 0; i < 3; i++) {
          const u = (t * 0.3 + i / 3) % 1;
          ctx.strokeStyle = `rgba(255,255,255,${(1 - u) * 0.5})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          const x = d.cup.x + (i - 1) * 10;
          ctx.moveTo(x, d.cup.y - 6 - u * 40);
          ctx.quadraticCurveTo(x + 8, d.cup.y - 16 - u * 40, x, d.cup.y - 26 - u * 40);
          ctx.stroke();
        }
      }
    },
  };
}

export { offscreen };
