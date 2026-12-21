// Bahasa visual khusus Nexuratix untuk adegan kota & jalan raya:
// semuanya dibangun dari bentuk tiket: takik setengah lingkaran, garis perforasi,
// barcode, QR, nomor seri, dan raster halftone lime di atas hitam kehijauan.

import { C, rng, type Ctx } from "./paint";

export const NX = {
  ink: "#070a06", // latar
  body: "#070c04", // badan gedung
  body2: "#0b1306",
  lime: C.lime,
  limeDim: "rgba(187,242,19,.42)",
  limeFaint: "rgba(187,242,19,.14)",
  paper: "#f4f7ec",
};

/** Path tiket: persegi panjang dengan takik setengah lingkaran di kiri & kanan pada ketinggian `at` (0..1). */
export function ticketPath(ctx: Ctx, x: number, y: number, w: number, h: number, notch: number, at = 0.5, vertical = false) {
  ctx.beginPath();
  if (!vertical) {
    const ny = y + h * at;
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, ny - notch);
    ctx.arc(x + w, ny, notch, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x, ny + notch);
    ctx.arc(x, ny, notch, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath();
  } else {
    // takik di atas & bawah (untuk kendaraan / papan memanjang)
    const nx = x + w * at;
    ctx.moveTo(x, y);
    ctx.lineTo(nx - notch, y);
    ctx.arc(nx, y, notch, Math.PI, 0, true);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(nx + notch, y + h);
    ctx.arc(nx, y + h, notch, 0, Math.PI, true);
    ctx.lineTo(x, y + h);
    ctx.closePath();
  }
}

/** Garis perforasi (titik-titik) dari (x0,y0) ke (x1,y1). */
export function perforation(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, color: string, gap = 5, r = 1) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.floor(len / gap);
  ctx.fillStyle = color;
  for (let i = 0; i <= n; i++) {
    const u = i / Math.max(1, n);
    ctx.beginPath();
    ctx.arc(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Barcode vertikal dengan lebar batang acak. */
export function barcode(ctx: Ctx, x: number, y: number, w: number, h: number, seed: number, color: string) {
  const r = rng(seed);
  ctx.fillStyle = color;
  let xx = x;
  while (xx < x + w) {
    const bw = 0.8 + Math.floor(r() * 3) * 0.9;
    if (r() < 0.62) ctx.fillRect(xx, y, Math.min(bw, x + w - xx), h);
    xx += bw + 0.9;
  }
}

/** Kotak QR sederhana dengan tiga penanda sudut. */
export function qr(ctx: Ctx, x: number, y: number, s: number, seed: number, color: string, bg: string = NX.body) {
  const n = 9;
  const c = s / n;
  const r = rng(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const corner = (i < 3 && j < 3) || (i > n - 4 && j < 3) || (i < 3 && j > n - 4);
      if (corner) continue;
      if (r() < 0.48) ctx.fillRect(x + i * c, y + j * c, c * 0.92, c * 0.92);
    }
  for (const [ci, cj] of [[0, 0], [n - 3, 0], [0, n - 3]]) {
    ctx.fillStyle = color;
    ctx.fillRect(x + ci * c, y + cj * c, c * 3, c * 3);
    ctx.fillStyle = bg;
    ctx.fillRect(x + ci * c + c * 0.6, y + cj * c + c * 0.6, c * 1.8, c * 1.8);
    ctx.fillStyle = color;
    ctx.fillRect(x + ci * c + c, y + cj * c + c, c, c);
  }
}

/** Raster halftone: titik bulat beraturan yang membesar ke arah `toward` (0 = atas, 1 = bawah). */
export function halftone(ctx: Ctx, x: number, y: number, w: number, h: number, cell: number, color: string, toward = 1, max = 0.5, min = 0.04) {
  ctx.fillStyle = color;
  for (let yy = y + cell / 2, row = 0; yy < y + h; yy += cell, row++) {
    const u = (yy - y) / h;
    const k = toward ? u : 1 - u;
    const rad = cell * (min + (max - min) * k * k);
    if (rad < 0.25) continue;
    const off = row % 2 ? cell / 2 : 0;
    for (let xx = x + cell / 2 + off; xx < x + w; xx += cell) {
      ctx.beginPath();
      ctx.arc(xx, yy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** Piringan halftone (matahari/bulan Nexuratix): titik mengecil dari bawah ke atas, terpotong garis pindai. */
export function haloDisc(ctx: Ctx, cx: number, cy: number, R: number, alpha = 1, cell = 6) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.globalAlpha = alpha;
  halftone(ctx, cx - R, cy - R, R * 2, R * 2, cell, C.lime, 1, 0.52, 0.06);
  // garis pindai horizontal makin rapat ke bawah
  ctx.fillStyle = NX.ink;
  for (let k = 0; k < 7; k++) {
    const yy = cy + R * (0.15 + k * 0.13);
    ctx.fillRect(cx - R, yy, R * 2, 1.5 + k * 0.9);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

export type TowerKind = "stub" | "tower" | "qr" | "slab" | "spire";

/** Gedung tiket: badan gelap, garis tepi lime, takik di kedua sisi, perforasi, jendela barcode, nomor seri. */
export function tower(ctx: Ctx, x: number, base: number, w: number, h: number, seed: number, kind: TowerKind = "tower", glow = 0.5) {
  const r = rng(seed);
  const top = base - h;
  const notch = Math.min(6, w * 0.12);
  const at = 0.18 + r() * 0.2;
  // badan
  ticketPath(ctx, x, top, w, h, notch, at);
  ctx.fillStyle = r() < 0.5 ? NX.body : NX.body2;
  ctx.fill();
  ctx.strokeStyle = `rgba(187,242,19,${0.25 + glow * 0.45})`;
  ctx.lineWidth = 1;
  ctx.stroke();
  // atap
  if (kind === "spire") {
    ctx.beginPath();
    ctx.moveTo(x + w * 0.5, top - h * 0.22);
    ctx.lineTo(x + w * 0.5, top);
    ctx.stroke();
    ctx.fillStyle = C.lime;
    ctx.fillRect(x + w * 0.5 - 1.5, top - h * 0.22 - 3, 3, 3);
  }
  if (kind === "stub") {
    ctx.beginPath();
    ctx.moveTo(x - 2, top);
    ctx.lineTo(x + w / 2, top - w * 0.4);
    ctx.lineTo(x + w + 2, top);
    ctx.fillStyle = NX.body2;
    ctx.fill();
    ctx.stroke();
  }
  // perforasi pada ketinggian takik
  const py = top + h * at;
  perforation(ctx, x + notch + 3, py, x + w - notch - 3, py, `rgba(187,242,19,${0.35 + glow * 0.4})`, 4.5, 0.8);
  // nomor seri di "stub" atas
  if (w > 30 && h * at > 12) {
    ctx.fillStyle = `rgba(187,242,19,${0.5 + glow * 0.4})`;
    ctx.font = "600 7px monospace";
    ctx.textAlign = "left";
    ctx.fillText(`NX·${String(Math.floor(r() * 900) + 100)}`, x + 5, top + Math.min(h * at - 4, 12));
  }
  // fasad di bawah perforasi
  const fy = py + 6;
  const fh = base - fy - 6;
  if (fh < 8) return;
  if (kind === "qr" && w > 26) {
    const s = Math.min(w - 10, fh * 0.5);
    qr(ctx, x + (w - s) / 2, fy + 4, s, seed, `rgba(187,242,19,${0.4 + glow * 0.5})`);
    halftone(ctx, x + 2, fy + s + 10, w - 4, Math.max(0, fh - s - 10), 4, `rgba(187,242,19,${0.25 + glow * 0.3})`, 1, 0.38);
  } else if (kind === "slab") {
    halftone(ctx, x + 2, fy, w - 4, fh, 4.5, `rgba(187,242,19,${0.2 + glow * 0.45})`, 0, 0.42, 0.02);
  } else {
    // jendela barcode bertingkat
    const rowH = 9;
    for (let yy = fy; yy + 5 < base - 4; yy += rowH) {
      if (r() < 0.25 + glow * 0.5) barcode(ctx, x + 4, yy, w - 8, 5, Math.floor(r() * 1e6), r() < 0.82 ? `rgba(187,242,19,${0.45 + glow * 0.5})` : "rgba(244,247,236,.8)");
    }
  }
}

/** Jalan raya berbentuk pita tiket: lubang perforasi di tepi, marka barcode, nomor seri berkala. */
export function ticketRoad(ctx: Ctx, W: number, y: number, h: number, seed: number) {
  ctx.fillStyle = "#050804";
  ctx.fillRect(0, y, W, h);
  ctx.fillStyle = C.lime;
  ctx.fillRect(0, y, W, 1.5);
  ctx.fillStyle = "rgba(187,242,19,.35)";
  ctx.fillRect(0, y + h - 1, W, 1);
  // lubang perforasi tepi atas & bawah
  ctx.fillStyle = NX.ink;
  for (let x = 6; x < W; x += 12) {
    ctx.beginPath(); ctx.arc(x, y + 5, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y + h - 5, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = "rgba(187,242,19,.25)";
  ctx.lineWidth = 0.8;
  for (let x = 6; x < W; x += 12) {
    ctx.beginPath(); ctx.arc(x, y + 5, 1.6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y + h - 5, 1.6, 0, Math.PI * 2); ctx.stroke();
  }
  // marka tengah: segmen barcode
  const r = rng(seed);
  for (let x = 20; x < W; x += 64) barcode(ctx, x, y + h / 2 - 2, 30, 4, Math.floor(r() * 1e6), "rgba(187,242,19,.75)");
  // nomor seri jalan
  ctx.fillStyle = "rgba(187,242,19,.5)";
  ctx.font = "500 8px monospace";
  ctx.textAlign = "left";
  for (let x = 140, n = 1; x < W; x += 520, n++) ctx.fillText(`№ ${String(n * 137).padStart(6, "0")} · ADMIT ONE`, x, y + h - 9);
}

/** Lantai grid perspektif lime di bawah cakrawala, dengan titik hilang per segmen. */
export function floorGrid(ctx: Ctx, W: number, y0: number, y1: number, vxs: number[], alpha = 0.18) {
  ctx.strokeStyle = `rgba(187,242,19,${alpha})`;
  ctx.lineWidth = 1;
  // garis horizontal makin rapat ke cakrawala
  for (let k = 1; k < 12; k++) {
    const u = Math.pow(k / 12, 2.2);
    const yy = y0 + (y1 - y0) * u;
    ctx.globalAlpha = 0.3 + u * 0.7;
    ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  for (const vx of vxs) {
    for (let k = -14; k <= 14; k++) {
      ctx.beginPath();
      ctx.moveTo(vx + k * 6, y0);
      ctx.lineTo(vx + k * 90, y1);
      ctx.stroke();
    }
  }
}

/** Tiang lampu jalan: batang tipis dengan kepala berbentuk tiket kecil yang menyala. */
export function ticketLamp(ctx: Ctx, x: number, base: number, h: number, on = true) {
  ctx.fillStyle = "rgba(187,242,19,.35)";
  ctx.fillRect(x - 0.75, base - h, 1.5, h);
  ticketPath(ctx, x - 7, base - h - 6, 14, 6, 1.6, 0.5, true);
  ctx.fillStyle = on ? C.lime : "#2a3a10";
  ctx.fill();
  if (on) {
    const g = ctx.createRadialGradient(x, base - h, 0, x, base - h, 26);
    g.addColorStop(0, "rgba(187,242,19,.35)");
    g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 26, base - h - 26, 52, 52);
  }
}

/** Gerbang tiket raksasa (venue): lengkung berbentuk tiket dengan lampu marquee & tulisan GATE. */
export function gate(ctx: Ctx, cx: number, base: number, w: number, h: number, label = "GATE") {
  const x = cx - w / 2, top = base - h;
  ticketPath(ctx, x, top, w, h * 0.34, 9, 0.5);
  ctx.fillStyle = C.lime;
  ctx.fill();
  ctx.fillStyle = NX.ink;
  ctx.font = `700 ${Math.round(h * 0.16)}px monospace`;
  ctx.textAlign = "center";
  ctx.fillText(label, cx, top + h * 0.23);
  perforation(ctx, x + w * 0.78, top + 4, x + w * 0.78, top + h * 0.34 - 4, NX.ink, 4, 1);
  // kaki gerbang
  ctx.fillStyle = NX.body2;
  ctx.fillRect(x + 6, top + h * 0.34, 14, h * 0.66);
  ctx.fillRect(x + w - 20, top + h * 0.34, 14, h * 0.66);
  ctx.strokeStyle = C.lime;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 6, top + h * 0.34, 14, h * 0.66);
  ctx.strokeRect(x + w - 20, top + h * 0.34, 14, h * 0.66);
  // lampu marquee
  ctx.fillStyle = NX.paper;
  for (let k = 0; k < 18; k++) {
    ctx.beginPath(); ctx.arc(x + 12 + (k * (w - 24)) / 17, top - 4, 1.6, 0, Math.PI * 2); ctx.fill();
  }
}

/** Kendaraan Nexuratix: tram berbentuk tiket dengan stub QR dan perforasi. */
export function ticketTram(ctx: Ctx, x: number, y: number, s: number, dist: number, t: number) {
  const w = 150 * s, h = 48 * s;
  const top = y - h - 8 * s;
  // sorot depan
  const g = ctx.createLinearGradient(x + w, 0, x + w + 170 * s, 0);
  g.addColorStop(0, "rgba(187,242,19,.32)");
  g.addColorStop(1, "rgba(187,242,19,0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x + w, top + h * 0.55);
  ctx.lineTo(x + w + 170 * s, top + h * 0.2);
  ctx.lineTo(x + w + 170 * s, top + h * 1.1);
  ctx.closePath();
  ctx.fill();
  // badan tiket (takik atas-bawah di batas stub)
  ticketPath(ctx, x, top, w, h, 6 * s, 0.74, true);
  ctx.fillStyle = NX.paper;
  ctx.fill();
  // stub lime di depan
  ctx.save();
  ticketPath(ctx, x, top, w, h, 6 * s, 0.74, true);
  ctx.clip();
  ctx.fillStyle = C.lime;
  ctx.fillRect(x + w * 0.74, top, w * 0.26, h);
  ctx.restore();
  perforation(ctx, x + w * 0.74, top + 8 * s, x + w * 0.74, top + h - 8 * s, "#000", 4 * s, 0.9 * s);
  qr(ctx, x + w * 0.79, top + 10 * s, 24 * s, 7, "#000", C.lime);
  // jendela & penumpang
  for (let i = 0; i < 5; i++) {
    const wx = x + 8 * s + i * 19 * s;
    ctx.fillStyle = "#0b1306";
    ctx.fillRect(wx, top + 7 * s, 15 * s, 15 * s);
    ctx.fillStyle = i % 2 ? C.lime : "#e8f2d2";
    ctx.beginPath(); ctx.arc(wx + 7.5 * s, top + 17 * s + Math.sin(t * 4 + i) * 0.7, 3.4 * s, 0, 7); ctx.fill();
  }
  barcode(ctx, x + 8 * s, top + h - 14 * s, 56 * s, 7 * s, 3, "#000");
  ctx.fillStyle = "#000";
  ctx.font = `700 ${7 * s}px monospace`;
  ctx.textAlign = "left";
  ctx.fillText("NX EXPRESS", x + 68 * s, top + h - 8 * s);
  // roda
  for (const wx of [x + 24 * s, x + w - 24 * s]) {
    ctx.fillStyle = "#000";
    ctx.beginPath(); ctx.arc(wx, y - 6 * s, 9 * s, 0, 7); ctx.fill();
    ctx.strokeStyle = C.lime;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(wx, y - 6 * s, 6 * s, 0, 7); ctx.stroke();
    const a = dist / (9 * s);
    ctx.beginPath();
    ctx.moveTo(wx + Math.cos(a) * 6 * s, y - 6 * s + Math.sin(a) * 6 * s);
    ctx.lineTo(wx - Math.cos(a) * 6 * s, y - 6 * s - Math.sin(a) * 6 * s);
    ctx.stroke();
  }
}

/** Langit Nexuratix: hitam kehijauan dengan garis pindai halus. */
export function nxSky(ctx: Ctx, W: number, H: number, horizon: number) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#000");
  g.addColorStop(horizon * 0.8, "#050b02");
  g.addColorStop(horizon, "#0e1a03");
  g.addColorStop(1, "#040602");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(187,242,19,.025)";
  for (let y = 0; y < H * horizon; y += 4) ctx.fillRect(0, y, W, 1);
}
