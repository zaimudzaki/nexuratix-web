import { C, beam, type Ctx } from "@/lib/paint";
import { NX } from "@/lib/nx";

/** Panggung festival Nexuratix yang dipakai bersama hero & footer: truss, layar LED, speaker, band, lampu. */
export type StageGeo = { sx: number; SW: number; roof: number; deck: number; scr: number[]; side: number[][]; fx: number[]; k: number };

/** Rangka truss: kotak dengan diagonal zig-zag, gaya garis lime tipis. */
function truss(ctx: Ctx, x: number, y: number, w: number, h: number, vertical: boolean) {
  ctx.fillStyle = "#0b1306";
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = "rgba(187,242,19,.55)";
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
  ctx.beginPath();
  const seg = vertical ? w : h;
  const n = Math.max(2, Math.floor((vertical ? h : w) / seg));
  for (let i = 0; i < n; i++) {
    if (vertical) {
      const a = y + (i * h) / n, b = y + ((i + 1) * h) / n;
      ctx.moveTo(i % 2 ? x + w : x, a); ctx.lineTo(i % 2 ? x : x + w, b);
    } else {
      const a = x + (i * w) / n, b = x + ((i + 1) * w) / n;
      ctx.moveTo(a, i % 2 ? y + h : y); ctx.lineTo(b, i % 2 ? y : y + h);
    }
  }
  ctx.stroke();
}

/** Bagian statis panggung (digambar sekali ke layer offscreen). */
export function paintStage(ctx: Ctx, sx: number, deck: number, SW: number, TH: number, k: number, deckH: number): StageGeo {
  const roof = deck - TH;
  const L = sx - SW / 2, R = sx + SW / 2, tw = 16 * k;
    // backdrop gelap di dalam rangka
    ctx.fillStyle = "#050803";
    ctx.fillRect(L, roof, SW, TH);
    // layar LED: utama di tengah, dua layar samping hijau
    const scr = [sx - SW * 0.27, roof + TH * 0.12, SW * 0.54, TH * 0.6];
    const side = [[L + SW * 0.05, roof + TH * 0.2, SW * 0.13, TH * 0.48], [R - SW * 0.18, roof + TH * 0.2, SW * 0.13, TH * 0.48]];
    ctx.strokeStyle = "rgba(244,247,236,.35)";
    for (const r of [scr, ...side]) ctx.strokeRect(r[0] - 3, r[1] - 3, r[2] + 6, r[3] + 6);
    // rangka truss: dua tiang + atap + sayap speaker
    truss(ctx, L - tw, roof - tw, tw, TH + tw, true);
    truss(ctx, R, roof - tw, tw, TH + tw, true);
    truss(ctx, L - tw * 3, roof - tw * 2.2, SW + tw * 6, tw * 1.2, false);
    truss(ctx, L - tw * 3, roof - tw, tw * 0.8, TH + tw, true);
    truss(ctx, R + tw * 2.2, roof - tw, tw * 0.8, TH + tw, true);
    // line-array speaker menggantung di sayap
    for (const x of [L - tw * 2.1, R + tw * 1.1]) {
      for (let i = 0; i < 7; i++) {
        const y = roof + i * 9 * k, sw = (1 - i * 0.04) * tw * 1.1;
        ctx.fillStyle = "#0b1306"; ctx.fillRect(x, y, sw, 8 * k);
        ctx.fillStyle = "rgba(187,242,19,.45)"; ctx.fillRect(x, y + 8 * k - 1, sw, 1);
      }
    }
    // lantai panggung + strip LED depan
    ctx.fillStyle = "#0b1306";
    ctx.fillRect(L - tw * 3, deck, SW + tw * 6, deckH);
    ctx.fillStyle = C.lime; ctx.fillRect(L - tw * 3, deck, SW + tw * 6, 1.5);
    for (let x = L - tw * 3 + 4; x < R + tw * 3; x += 7) { ctx.fillStyle = (x / 7) % 3 < 1 ? "rgba(37,136,255,.8)" : "rgba(187,242,19,.55)"; ctx.fillRect(x, deck + deckH * 0.57, 2, 2); }
    // haze lime di belakang band supaya siluetnya terbaca
    const haze = ctx.createLinearGradient(0, deck - TH * 0.3, 0, deck);
    haze.addColorStop(0, "rgba(187,242,19,0)"); haze.addColorStop(1, "rgba(187,242,19,.28)");
    ctx.fillStyle = haze; ctx.fillRect(L, deck - TH * 0.3, SW, TH * 0.3);
    // band di atas panggung (siluet): drum riser, gitaris, vokalis
    ctx.fillStyle = "#020301";
    ctx.fillRect(sx - 40 * k, deck - 12 * k, 80 * k, 12 * k);
    const fig = (x: number, base: number, s: number) => { ctx.beginPath(); ctx.arc(x, base - 30 * s, 4.5 * s, 0, 7); ctx.fill(); ctx.beginPath(); ctx.roundRect(x - 5 * s, base - 26 * s, 10 * s, 26 * s, 3 * s); ctx.fill(); };
    fig(sx, deck - 12 * k, k); fig(sx - SW * 0.16, deck, k * 1.1); fig(sx + SW * 0.14, deck, k * 1.1); fig(sx + SW * 0.02, deck, k * 1.15);
    ctx.fillRect(sx + SW * 0.02 + 8 * k, deck - 34 * k, 1.5, 34 * k); // stand mic
    // fixture lampu di atap truss
    const fx: number[] = [];
    for (let i = 0; i < 8; i++) fx.push(L + (SW * (i + 0.5)) / 8);
    ctx.fillStyle = NX.paper;
    for (const x of fx) ctx.fillRect(x - 3, roof - tw * 0.9, 6, 5);
  return { sx, SW, roof, deck, scr, side, fx, k };
}

/** Sorot lampu dari truss + laser kipas (animasi per frame). */
export function stageBeams(ctx: Ctx, g: StageGeo, t: number, w: number, h: number) {
  const { fx, roof, deck, sx } = g;
    // sorot lampu ke langit + ke penonton
    ctx.globalCompositeOperation = "lighter";
    fx.forEach((x, i) => {
      const up = i % 2 === 0;
      const a = up ? Math.PI + Math.sin(t * 0.55 + i * 1.3) * 0.55 : Math.sin(t * 0.8 + i) * 0.45;
      beam(ctx, x, roof - 8, a, up ? h * 0.55 : h * 0.32, up ? 70 * g.k : 110 * g.k, i % 4 === 0 ? "37,136,255" : up ? "187,242,19" : "244,247,236", up ? 0.16 : 0.07);
    });
    // laser kipas dari tengah panggung, nyala-padam
    if (Math.sin(t * 0.7) > 0.1) {
      ctx.strokeStyle = "rgba(187,242,19,.35)"; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI / 2 + (i - 4) * 0.22 + Math.sin(t * 1.4) * 0.25;
        ctx.moveTo(sx, deck - 40 * g.k); ctx.lineTo(sx + Math.cos(a) * w, deck - 40 * g.k + Math.sin(a) * w);
      }
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
}

/** Isi layar LED: equalizer dot-matrix + logo berdenyut, layar samping hijau. */
export function stageScreens(ctx: Ctx, g: StageGeo, t: number, logo: Path2D, labels: [string, string], main = true) {
  const { scr, side } = g;
  if (main) {
    // layar utama: dot-matrix equalizer + logo NX berdenyut
    const [x0, y0, sw, sh] = scr;
    ctx.fillStyle = "#081004"; ctx.fillRect(x0, y0, sw, sh);
    const cell = Math.max(5, sw / 60), cols = Math.floor(sw / cell), rowsN = Math.floor(sh / cell);
    for (let c = 0; c < cols; c++) {
      const v = 0.25 + 0.35 * Math.abs(Math.sin(t * 2.2 + c * 0.45)) * (0.6 + 0.4 * Math.sin(t * 0.9 + c * 0.13));
      const n = Math.floor(rowsN * v);
      for (let r = 0; r < n; r++) {
        ctx.fillStyle = r > n - 2 ? "rgba(244,247,236,.8)" : c % 7 === 3 ? "rgba(37,136,255,.6)" : "rgba(187,242,19,.38)";
        ctx.fillRect(x0 + c * cell + 1, y0 + sh - (r + 1) * cell + 1, cell - 2, cell - 2);
      }
    }
    const ls = (sh * 0.55) / 134 * (1 + 0.04 * Math.sin(t * 4));
    ctx.save();
    ctx.translate(x0 + sw / 2 - 83 * ls, y0 + sh * 0.42 - 67 * ls);
    ctx.scale(ls, ls);
    ctx.shadowColor = "rgba(187,242,19,.9)"; ctx.shadowBlur = 24;
    ctx.fillStyle = C.lime; ctx.fill(logo);
    ctx.restore();
  }
    // layar samping: hijau lime gelap dengan scanline putih bergerak
    side.forEach(([x, y, ww, hh], i) => {
      const g = ctx.createLinearGradient(0, y, 0, y + hh);
      g.addColorStop(0, "rgba(187,242,19,.85)"); g.addColorStop(1, "rgba(52,84,6,.95)");
      ctx.fillStyle = g; ctx.fillRect(x, y, ww, hh);
      const ly = y + ((t * 40 + i * hh * 0.5) % hh);
      ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(x, ly, ww, 2);
      // label bisa dua baris; ukuran font menyesuaikan lebar layar
      const lines = labels[i].split(" ");
      ctx.font = "700 10px monospace";
      const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
      const fs = Math.min(ww * 0.17, (ww * 0.84 * 10) / widest);
      ctx.font = `700 ${fs.toFixed(1)}px monospace`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillStyle = "#070a06";
      lines.forEach((l, k) => ctx.fillText(l, x + ww / 2, y + hh * 0.5 + (k - (lines.length - 1) / 2) * fs * 1.15));
      ctx.textBaseline = "alphabetic";
    });
}
