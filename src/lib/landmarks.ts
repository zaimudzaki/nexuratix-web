// Siluet landmark kota & venue besar Indonesia untuk dunia "Bagaimana Nexuraverse tumbuh bersama para creator".
// Gaya: siluet gelap dengan garis tepi lime, jendela/lampu kecil menyala, label mono di lantai.
import { fam, type Ctx } from "./paint";

const BODY = "#0c1508";
const EDGE = "rgba(187,242,19,.62)";
const LIME = "#bbf213";

function ink(ctx: Ctx, s: number) {
  ctx.fillStyle = BODY;
  ctx.strokeStyle = EDGE;
  ctx.lineWidth = Math.max(1, 1.3 * s);
  ctx.lineJoin = "round";
}
function both(ctx: Ctx) { ctx.fill(); ctx.stroke(); }

function glow(ctx: Ctx, x: number, y: number, r: number, a = 0.8, rgb = "187,242,19") {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${rgb},${a})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Label kecil di lantai, di bawah garis cakrawala. */
export function landmarkLabel(ctx: Ctx, x: number, y: number, s: number, city: string, name: string) {
  ctx.textBaseline = "top";
  const f1 = `600 ${Math.round(10 * s)}px ${fam("--f-mono", "monospace")}`, f2 = `400 ${Math.round(10 * s)}px ${fam("--f-mono", "monospace")}`;
  const a = city.toUpperCase(), b = ` · ${name}`;
  ctx.font = f1; const wa = ctx.measureText(a).width;
  ctx.font = f2; const wb = ctx.measureText(b).width;
  const x0 = x - (wa + wb) / 2;
  ctx.textAlign = "left";
  ctx.font = f1; ctx.fillStyle = LIME; ctx.fillText(a, x0, y);
  ctx.font = f2; ctx.fillStyle = "rgba(244,246,236,.62)"; ctx.fillText(b, x0 + wa, y);
}

/** Monas, Jakarta: pelataran bertingkat, tugu meruncing, cawan, dan api emas yang menyala. */
export function monas(ctx: Ctx, x: number, base: number, s: number) {
  ink(ctx, s);
  ctx.beginPath(); ctx.rect(x - 46 * s, base - 10 * s, 92 * s, 10 * s); both(ctx);
  ctx.beginPath(); ctx.rect(x - 30 * s, base - 22 * s, 60 * s, 12 * s); both(ctx);
  // tugu
  ctx.beginPath();
  ctx.moveTo(x - 11 * s, base - 22 * s); ctx.lineTo(x - 5 * s, base - 200 * s); ctx.lineTo(x + 5 * s, base - 200 * s); ctx.lineTo(x + 11 * s, base - 22 * s);
  ctx.closePath(); both(ctx);
  // cawan & lidah api
  ctx.beginPath(); ctx.moveTo(x - 13 * s, base - 200 * s); ctx.lineTo(x + 13 * s, base - 200 * s); ctx.lineTo(x + 6 * s, base - 208 * s); ctx.lineTo(x - 6 * s, base - 208 * s); ctx.closePath(); both(ctx);
  glow(ctx, x, base - 218 * s, 26 * s, 0.75, "240,200,80");
  ctx.fillStyle = "#f0c850";
  ctx.beginPath();
  ctx.moveTo(x - 6 * s, base - 208 * s);
  ctx.quadraticCurveTo(x - 7 * s, base - 222 * s, x, base - 232 * s);
  ctx.quadraticCurveTo(x + 7 * s, base - 222 * s, x + 6 * s, base - 208 * s);
  ctx.fill();
  // lampu sorot tugu
  ctx.fillStyle = "rgba(187,242,19,.12)";
  ctx.beginPath(); ctx.moveTo(x - 4 * s, base - 22 * s); ctx.lineTo(x - 2 * s, base - 196 * s); ctx.lineTo(x + 1 * s, base - 196 * s); ctx.lineTo(x + 1 * s, base - 22 * s); ctx.fill();
}

/** Gedung Sate, Bandung: gedung memanjang, atap tumpang di tengah, dan "tusuk sate" berbola enam. */
export function gedungSate(ctx: Ctx, x: number, base: number, s: number) {
  ink(ctx, s);
  ctx.beginPath(); ctx.rect(x - 92 * s, base - 34 * s, 184 * s, 34 * s); both(ctx);
  ctx.beginPath(); ctx.moveTo(x - 96 * s, base - 34 * s); ctx.lineTo(x - 84 * s, base - 46 * s); ctx.lineTo(x + 84 * s, base - 46 * s); ctx.lineTo(x + 96 * s, base - 34 * s); ctx.closePath(); both(ctx);
  ctx.beginPath(); ctx.rect(x - 22 * s, base - 66 * s, 44 * s, 32 * s); both(ctx);
  // atap tumpang
  for (let i = 0; i < 3; i++) {
    const y = base - (66 + i * 14) * s, hw = (30 - i * 8) * s;
    ctx.beginPath(); ctx.moveTo(x - hw, y); ctx.lineTo(x - hw + 7 * s, y - 12 * s); ctx.lineTo(x + hw - 7 * s, y - 12 * s); ctx.lineTo(x + hw, y); ctx.closePath(); both(ctx);
  }
  // tusuk sate
  const top = base - 108 * s;
  ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, top - 34 * s); ctx.stroke();
  ctx.fillStyle = LIME;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x, top - (4 + i * 5) * s, 2.3 * s, 0, 7); ctx.fill(); }
  // jendela melengkung menyala
  for (let i = -7; i <= 7; i++) {
    if (Math.abs(i) < 2) continue;
    ctx.fillStyle = i % 3 ? "rgba(187,242,19,.75)" : "rgba(244,246,236,.6)";
    ctx.fillRect(x + i * 12 * s - 2.5 * s, base - 26 * s, 5 * s, 12 * s);
  }
}

/** Jam Gadang, Bukittinggi: menara jam dengan atap gonjong bertanduk. */
export function jamGadang(ctx: Ctx, x: number, base: number, s: number) {
  ink(ctx, s);
  ctx.beginPath(); ctx.rect(x - 24 * s, base - 14 * s, 48 * s, 14 * s); both(ctx);
  ctx.beginPath(); ctx.rect(x - 15 * s, base - 120 * s, 30 * s, 106 * s); both(ctx);
  // gonjong (atap bertanduk)
  ctx.beginPath();
  ctx.moveTo(x - 20 * s, base - 120 * s);
  ctx.quadraticCurveTo(x - 22 * s, base - 136 * s, x - 30 * s, base - 150 * s);
  ctx.quadraticCurveTo(x - 10 * s, base - 136 * s, x, base - 146 * s);
  ctx.quadraticCurveTo(x + 10 * s, base - 136 * s, x + 30 * s, base - 150 * s);
  ctx.quadraticCurveTo(x + 22 * s, base - 136 * s, x + 20 * s, base - 120 * s);
  ctx.closePath(); both(ctx);
  // muka jam
  glow(ctx, x, base - 102 * s, 18 * s, 0.4);
  ctx.fillStyle = "#f4f6ec";
  ctx.beginPath(); ctx.arc(x, base - 102 * s, 9 * s, 0, 7); ctx.fill();
  ctx.strokeStyle = "#0c1508"; ctx.lineWidth = 1.4 * s;
  ctx.beginPath(); ctx.moveTo(x, base - 102 * s); ctx.lineTo(x, base - 108 * s); ctx.moveTo(x, base - 102 * s); ctx.lineTo(x + 5 * s, base - 101 * s); ctx.stroke();
  ctx.fillStyle = "rgba(187,242,19,.7)";
  for (let i = 0; i < 4; i++) ctx.fillRect(x - 3 * s, base - (78 - i * 16) * s, 6 * s, 8 * s);
}

/** Candi Bentar, Bali: gapura terbelah dua, bertingkat meruncing. */
export function candiBentar(ctx: Ctx, x: number, base: number, s: number) {
  ink(ctx, s);
  for (const side of [-1, 1]) {
    const inner = x + side * 9 * s, outer = x + side * 44 * s;
    ctx.beginPath();
    ctx.moveTo(outer, base);
    const steps = 6;
    for (let i = 0; i < steps; i++) {
      const y0 = base - (16 + i * 14) * s;
      const xo = outer - side * (i * 5.5) * s;
      ctx.lineTo(xo, y0);
      ctx.lineTo(xo - side * 4 * s, y0);
    }
    ctx.lineTo(inner, base - 110 * s);
    ctx.lineTo(inner, base);
    ctx.closePath(); both(ctx);
  }
  glow(ctx, x, base - 30 * s, 26 * s, 0.35);
}

/** Jembatan Suramadu, Surabaya: dua pilon, kabel kipas, dan dek panjang. */
export function suramadu(ctx: Ctx, x0: number, x1: number, base: number, s: number) {
  const deck = base - 34 * s;
  const p1 = x0 + (x1 - x0) * 0.32, p2 = x0 + (x1 - x0) * 0.68, top = base - 128 * s;
  ctx.strokeStyle = "rgba(187,242,19,.38)";
  ctx.lineWidth = Math.max(0.7, 0.8 * s);
  for (const p of [p1, p2]) {
    for (let i = 1; i <= 7; i++) {
      const d = (i / 7) * (x1 - x0) * 0.3;
      ctx.beginPath(); ctx.moveTo(p, top + 14 * s); ctx.lineTo(p - d, deck); ctx.moveTo(p, top + 14 * s); ctx.lineTo(p + d, deck); ctx.stroke();
    }
  }
  ink(ctx, s);
  ctx.beginPath(); ctx.rect(x0, deck, x1 - x0, 6 * s); both(ctx);
  for (const p of [p1, p2]) {
    ctx.beginPath();
    ctx.moveTo(p - 9 * s, base); ctx.lineTo(p - 4 * s, top); ctx.lineTo(p + 4 * s, top); ctx.lineTo(p + 9 * s, base); ctx.closePath(); both(ctx);
    ctx.fillStyle = "#f0c850";
    ctx.beginPath(); ctx.arc(p, top - 2 * s, 2.2 * s, 0, 7); ctx.fill();
    ctx.fillStyle = BODY;
  }
  for (let x = x0 + 30 * s; x < x1; x += 60 * s) { ctx.fillStyle = BODY; ctx.fillRect(x - 3 * s, deck + 6 * s, 6 * s, base - deck - 6 * s); }
  ctx.fillStyle = LIME;
  for (let x = x0 + 8 * s; x < x1; x += 18 * s) ctx.fillRect(x, deck - 2 * s, 2 * s, 2 * s);
}

/** Stadion (GBK & JIS): mangkuk berlampu dengan menara lampu sorot. */
export function stadium(ctx: Ctx, x: number, base: number, w: number, h: number, s: number) {
  glow(ctx, x, base - h * 0.9, w * 0.5, 0.18);
  ink(ctx, s);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, base);
  ctx.lineTo(x - w / 2 + w * 0.04, base - h * 0.75);
  ctx.quadraticCurveTo(x, base - h * 1.05, x + w / 2 - w * 0.04, base - h * 0.75);
  ctx.lineTo(x + w / 2, base);
  ctx.closePath(); both(ctx);
  // cincin atap & tribun menyala
  ctx.strokeStyle = LIME; ctx.lineWidth = 2 * s;
  ctx.beginPath(); ctx.moveTo(x - w / 2 + w * 0.04, base - h * 0.75); ctx.quadraticCurveTo(x, base - h * 1.05, x + w / 2 - w * 0.04, base - h * 0.75); ctx.stroke();
  ctx.fillStyle = "rgba(187,242,19,.55)";
  for (let row = 0; row < 3; row++) for (let i = 0; i < 18; i++) {
    const u = (i + 0.5) / 18;
    ctx.fillRect(x - w / 2 + w * 0.08 + u * w * 0.84, base - h * (0.2 + row * 0.16), 3 * s, 3 * s);
  }
  // menara lampu
  for (const side of [-1, 1]) {
    const mx = x + side * (w / 2 + 10 * s);
    ctx.strokeStyle = EDGE; ctx.lineWidth = 1.4 * s;
    ctx.beginPath(); ctx.moveTo(mx, base); ctx.lineTo(mx, base - h * 1.25); ctx.stroke();
    ctx.fillStyle = "#f4f6ec"; ctx.fillRect(mx - 8 * s, base - h * 1.3, 16 * s, 6 * s);
    glow(ctx, mx, base - h * 1.27, 22 * s, 0.5, "244,246,236");
  }
}

/** Gedung pameran (ICE BSD / JIExpo): aula panjang beratap lengkung. */
export function expoHall(ctx: Ctx, x: number, base: number, w: number, h: number, s: number) {
  ink(ctx, s);
  ctx.beginPath(); ctx.rect(x - w / 2, base - h * 0.6, w, h * 0.6); both(ctx);
  const n = 4;
  for (let i = 0; i < n; i++) {
    const a = x - w / 2 + (w / n) * i, b = a + w / n;
    ctx.beginPath(); ctx.moveTo(a, base - h * 0.6); ctx.quadraticCurveTo((a + b) / 2, base - h * 1.05, b, base - h * 0.6); ctx.closePath(); both(ctx);
  }
  ctx.fillStyle = "rgba(37,136,255,.55)";
  ctx.fillRect(x - w / 2 + 8 * s, base - h * 0.36, w - 16 * s, 5 * s);
  ctx.fillStyle = "rgba(187,242,19,.7)";
  for (let i = 0; i < 12; i++) ctx.fillRect(x - w / 2 + 12 * s + i * ((w - 24 * s) / 11) - 2 * s, base - h * 0.2, 4 * s, 9 * s);
}

/** Panggung truss kecil–besar dengan layar lime dan lampu sorot. */
export function trussStage(ctx: Ctx, x: number, base: number, w: number, h: number, s: number, screen = "NX") {
  const L = x - w / 2, R = x + w / 2, top = base - h;
  // sorot dari atap
  for (let i = 0; i < 4; i++) {
    const bx = L + w * (0.2 + i * 0.2);
    const g = ctx.createLinearGradient(bx, top, bx, top - h * 1.1);
    g.addColorStop(0, i % 2 ? "rgba(244,246,236,.22)" : "rgba(187,242,19,.28)");
    g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(bx - 3 * s, top); ctx.lineTo(bx + (i - 1.5) * 22 * s - 18 * s, top - h * 1.1); ctx.lineTo(bx + (i - 1.5) * 22 * s + 18 * s, top - h * 1.1); ctx.lineTo(bx + 3 * s, top); ctx.fill();
  }
  ctx.strokeStyle = EDGE; ctx.lineWidth = Math.max(1, 1.2 * s);
  // tiang & atap truss
  for (const px of [L, R - 8 * s]) { ctx.strokeRect(px, top, 8 * s, h); for (let y = top; y < base; y += 8 * s) { ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + 8 * s, y + 8 * s); ctx.stroke(); } }
  ctx.strokeRect(L, top - 8 * s, w, 8 * s);
  for (let xx = L; xx < R; xx += 8 * s) { ctx.beginPath(); ctx.moveTo(xx, top - 8 * s); ctx.lineTo(xx + 8 * s, top); ctx.stroke(); }
  // layar
  const sw = w * 0.56, sh = h * 0.46;
  glow(ctx, x, top + h * 0.38, sw * 0.7, 0.25);
  ctx.fillStyle = LIME; ctx.fillRect(x - sw / 2, top + h * 0.14, sw, sh);
  ctx.fillStyle = "#070a06";
  let fs = Math.round(sh * 0.42);
  ctx.font = `800 ${fs}px ${fam("--f-sans", "sans-serif")}`;
  const tw = ctx.measureText(screen).width;
  if (tw > sw * 0.86) { fs = Math.floor(fs * (sw * 0.86) / tw); ctx.font = `800 ${fs}px ${fam("--f-sans", "sans-serif")}`; }
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText(screen, x, top + h * 0.14 + sh / 2);
  // dek
  ctx.fillStyle = BODY; ctx.fillRect(L - 6 * s, base - 10 * s, w + 12 * s, 10 * s);
  ctx.fillStyle = LIME; ctx.fillRect(L - 6 * s, base - 10 * s, w + 12 * s, 1.5 * s);
}
