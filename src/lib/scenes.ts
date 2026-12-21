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

/* ─────────── 6 Solusi ─────────── */

const ticketing: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 3, 0.78, [w / 2, h * 0.78]);
    const gx = w / 2, base = h * 0.8, gw = Math.min(150, w * 0.42), gh = h * 0.42;
    ctx.fillStyle = C.sil;
    ctx.fillRect(gx - gw / 2, base - gh, 14, gh);
    ctx.fillRect(gx + gw / 2 - 14, base - gh, 14, gh);
    ctx.fillRect(gx - gw / 2 - 6, base - gh - 18, gw + 12, 20);
    ctx.fillStyle = C.lime;
    ctx.font = `600 11px ${fam("--f-mono", "monospace")}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GATE A", gx, base - gh - 8);
    for (const tx of [gx - 26, gx + 16]) {
      ctx.fillStyle = "#121c08";
      ctx.fillRect(tx, base - 22, 10, 22);
      ctx.fillStyle = C.moss;
      ctx.fillRect(tx, base - 22, 10, 2);
    }
    lamp(ctx, w * 0.12, h * 0.8, h * 0.35);
    lamp(ctx, w * 0.88, h * 0.8, h * 0.35);
    return { gx, base, gw, gh };
  },
  fg(ctx, w, h, t, d) {
    // orang berjalan melewati gate
    for (let i = 0; i < 6; i++) {
      const u = ((t * 0.08 + i / 6) % 1);
      const x = -10 + u * (w + 20);
      const y = d.base - 2;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.arc(x, y - 16, 3.5, 0, 7);
      ctx.fill();
      ctx.fillRect(x - 3, y - 12, 6, 12);
      if (Math.abs(x - d.gx) < 16) {
        ctx.fillStyle = C.lime;
        ctx.fillRect(x - 4, y - 24, 8, 2);
      }
    }
    // tiket melayang + sinar scan
    const ty = d.base - d.gh - 50 + Math.sin(t * 1.4) * 4;
    ticketShape(ctx, d.gx - 32, ty, 64, 28);
    const sweep = Math.sin(t * 1.8) * 0.35;
    beam(ctx, d.gx + d.gw / 2 - 7, d.base - d.gh * 0.7, Math.PI / 2 + 0.6 + sweep, 60, 26, "187,242,19", 0.35);
  },
};

const gamification: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 5, 0.8, [w / 2, h * 0.5]);
    const cx = w / 2, base = h * 0.82, bw = Math.min(54, w * 0.15);
    const blocks: [number, number, string][] = [[-1, 0.18, "2"], [0, 0.28, "1"], [1, 0.12, "3"]];
    for (const [i, hh, n] of blocks) {
      const x = cx + i * bw - bw / 2, y = base - h * hh;
      ctx.fillStyle = C.sil;
      ctx.fillRect(x, y, bw - 2, h * hh);
      ctx.fillStyle = "rgba(187,242,19,.35)";
      ctx.fillRect(x + bw - 8, y, 6, h * hh);
      ctx.fillStyle = n === "1" ? C.lime : C.white;
      ctx.font = `600 16px ${fam("--f-serif", "serif")}`;
      ctx.textAlign = "center";
      ctx.fillText(n, x + bw / 2 - 1, y + 20);
    }
    return { cx, top: base - h * 0.28, conf: Array.from({ length: 40 }, (_, i) => ({ x: rng(i + 1)() * w, s: rng(i + 7)(), c: [C.lime, C.white, C.moss][i % 3] })) };
  },
  fg(ctx, w, h, t, d) {
    for (const c of d.conf) {
      const y = ((t * (20 + c.s * 30) + c.s * h) % (h * 0.85));
      ctx.fillStyle = c.c;
      ctx.save();
      ctx.translate(c.x + Math.sin(t * 2 + c.s * 9) * 6, y);
      ctx.rotate(t * 2 + c.s * 6);
      ctx.fillRect(-2, -1, 4, 2.5);
      ctx.restore();
    }
    // bintang trofi
    const s = 1 + Math.sin(t * 3) * 0.08;
    ctx.save();
    ctx.translate(d.cx, d.top - 22);
    ctx.scale(s, s);
    ctx.fillStyle = C.lime;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + (i * Math.PI) / 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  },
};

const marketing: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 8, 0.8);
    const r = rng(3);
    for (let x = 0; x < w; x += 30 + r() * 20) building(ctx, x, h * 0.8, 24 + r() * 20, h * (0.12 + r() * 0.22), Math.floor(r() * 1e5), "flat", 0.25);
    const bx = w * 0.12, by = h * 0.22, bw = w * 0.42, bh = h * 0.3;
    ctx.fillStyle = C.sil;
    ctx.fillRect(bx + bw / 2 - 3, by + bh, 6, h * 0.8 - by - bh);
    ctx.fillStyle = C.grey;
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = C.moss;
    ctx.fillRect(bx + 6, by + 6, bw * 0.38, bh - 12);
    ctx.fillStyle = "#000";
    ctx.font = `600 ${Math.round(bh * 0.2)}px ${fam("--f-sans", "sans-serif")}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("PRESALE", bx + bw * 0.45, by + bh * 0.38);
    ctx.fillStyle = "#555";
    ctx.font = `500 ${Math.round(bh * 0.12)}px ${fam("--f-mono", "monospace")}`;
    ctx.fillText("DIBUKA 20.00", bx + bw * 0.45, by + bh * 0.66);
    const px = w * 0.74, py = h * 0.2;
    ctx.fillStyle = "#0d100a";
    ctx.beginPath();
    ctx.roundRect(px, py, w * 0.18, h * 0.6, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.25)";
    ctx.stroke();
    return { bx, by, bw, bh, px, py, pw: w * 0.18, ph: h * 0.6 };
  },
  fg(ctx, w, h, t, d) {
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.5 + i / 3) % 1;
      ctx.strokeStyle = `rgba(187,242,19,${(1 - u) * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(d.bx + d.bw, d.by + d.bh / 2, 10 + u * 40, -0.7, 0.7);
      ctx.stroke();
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(d.px + 3, d.py + 8, d.pw - 6, d.ph - 16);
    ctx.clip();
    for (let i = 0; i < 4; i++) {
      const u = (t * 0.25 + i / 4) % 1;
      const y = d.py + d.ph - 10 - u * (d.ph + 10);
      ctx.fillStyle = i % 2 ? C.lime : C.white;
      ctx.globalAlpha = Math.min(1, (1 - u) * 2);
      ctx.beginPath();
      ctx.roundRect(d.px + 6, y, d.pw - 12, 14, 4);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  },
};

const pentahelix: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 11, 0.8);
    const base = h * 0.8;
    const nodes = [w * 0.1, w * 0.3, w * 0.5, w * 0.7, w * 0.9].map((x, i) => ({ x, y: base - [26, 34, 44, 30, 38][i] }));
    building(ctx, nodes[0].x - 16, base, 32, 24, 1, "dome", 0.3);
    building(ctx, nodes[1].x - 18, base, 36, 30, 2, "gable", 0.3);
    building(ctx, nodes[2].x - 10, base, 20, 44, 3, "spire", 0.4);
    ctx.fillStyle = C.sil;
    ctx.beginPath();
    ctx.moveTo(nodes[3].x - 18, base); ctx.lineTo(nodes[3].x, base - 26); ctx.lineTo(nodes[3].x + 18, base);
    ctx.fill();
    ctx.fillRect(nodes[4].x - 1.5, base - 40, 3, 40);
    ctx.strokeStyle = C.sil;
    ctx.beginPath();
    ctx.moveTo(nodes[4].x - 10, base); ctx.lineTo(nodes[4].x, base - 40); ctx.lineTo(nodes[4].x + 10, base);
    ctx.stroke();
    const labels = ["Gov", "Akademia", "Sponsor", "Komunitas", "Media"];
    ctx.font = `500 10px ${fam("--f-mono", "monospace")}`;
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,.7)";
    nodes.forEach((n, i) => ctx.fillText(labels[i], n.x, base + 14));
    return { nodes, hub: { x: w / 2, y: h * 0.2 } };
  },
  fg(ctx, w, h, t, d) {
    d.nodes.forEach((n: { x: number; y: number }, i: number) => {
      ctx.strokeStyle = "rgba(187,242,19,.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(n.x, n.y - 4);
      ctx.lineTo(d.hub.x, d.hub.y);
      ctx.stroke();
      const u = (t * 0.4 + i * 0.2) % 1;
      ctx.fillStyle = C.lime;
      ctx.fillRect(n.x + (d.hub.x - n.x) * u - 1.5, n.y - 4 + (d.hub.y - n.y + 4) * u - 1.5, 3, 3);
    });
    const g = ctx.createRadialGradient(d.hub.x, d.hub.y, 0, d.hub.x, d.hub.y, 26 + Math.sin(t * 2) * 4);
    g.addColorStop(0, "rgba(187,242,19,.9)");
    g.addColorStop(0.3, "rgba(187,242,19,.4)");
    g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g;
    ctx.fillRect(d.hub.x - 34, d.hub.y - 34, 68, 68);
    ctx.fillStyle = "#000";
    ctx.font = `600 10px ${fam("--f-mono", "monospace")}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("EVENT", d.hub.x, d.hub.y);
  },
};

const cocreate: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 14, 0.8, [w * 0.45, h * 0.8]);
    const base = h * 0.8, sx = w * 0.25, sw = w * 0.42, sh = h * 0.4;
    ctx.strokeStyle = "rgba(200,245,90,.7)";
    ctx.lineWidth = 1;
    for (let x = sx; x <= sx + sw; x += sw / 6) { ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - sh); ctx.stroke(); }
    for (let y = base; y >= base - sh; y -= sh / 4) { ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx + sw, y); ctx.stroke(); }
    for (let x = sx; x < sx + sw; x += sw / 6) { ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x + sw / 6, base - sh / 4); ctx.stroke(); }
    ctx.fillStyle = C.sil;
    ctx.fillRect(sx - 4, base - 6, sw + 8, 6);
    const cx = w * 0.82;
    ctx.strokeStyle = C.sil;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, base); ctx.lineTo(cx, h * 0.14); ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(187,242,19,.5)";
    for (let y = base; y > h * 0.14; y -= 8) { ctx.beginPath(); ctx.moveTo(cx - 2.5, y); ctx.lineTo(cx + 2.5, y - 8); ctx.stroke(); }
    return { cx, top: h * 0.14, base, sx, sw, sh };
  },
  fg(ctx, w, h, t, d) {
    const a = Math.PI + Math.sin(t * 0.5) * 0.18;
    const L = w * 0.55;
    const ex = d.cx + Math.cos(a) * L, ey = d.top + Math.sin(a) * L * 0.1;
    ctx.strokeStyle = C.sil;
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(d.cx + 20, d.top); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.fillStyle = C.lime;
    ctx.fillRect(d.cx - 3, d.top - 6, 6, 4);
    const drop = (d.base - d.top - d.sh) * ease((Math.sin(t * 0.8) + 1) / 2) * 0.8 + 20;
    ctx.strokeStyle = "rgba(255,255,255,.6)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex, ey + drop); ctx.stroke();
    ctx.fillStyle = C.grey;
    ctx.fillRect(ex - 12, ey + drop, 24, 9);
    // percikan las
    const r = rng(Math.floor(t * 8));
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? C.lime : C.white;
      ctx.fillRect(d.sx + d.sw * 0.66 + (r() - 0.5) * 14, d.base - d.sh * 0.5 + (r() - 0.3) * 12, 1.6, 1.6);
    }
  },
};

const ai: PlateScene = {
  bg(ctx, w, h) {
    night(ctx, w, h, 17, 0.72);
    const tx = w * 0.16, base = h * 0.74;
    ctx.fillStyle = C.sil;
    ctx.beginPath();
    ctx.moveTo(tx - 10, base); ctx.lineTo(tx - 4, h * 0.22); ctx.lineTo(tx + 4, h * 0.22); ctx.lineTo(tx + 10, base);
    ctx.fill();
    ctx.fillRect(tx - 9, h * 0.18, 18, 8);
    const phones = crowd(ctx, w, h * 0.86, 0.6, 9, C.black, 0.25);
    return { tx, ty: h * 0.2, phones };
  },
  fg(ctx, w, h, t, d) {
    const a = 0.25 + (Math.sin(t * 0.7) + 1) * 0.55;
    beam(ctx, d.tx, d.ty, -Math.PI / 2 + a + 0.3, w * 1.1, h * 0.45, "187,242,19", 0.32);
    ctx.fillStyle = C.lime;
    ctx.beginPath();
    ctx.arc(d.tx, d.ty, 4, 0, 7);
    ctx.fill();
    drawPhones(ctx, d.phones, t);
    // kilau "AI" di titik sorot
    const phi = a + 0.3;
    const hx = d.tx + (Math.cos(phi) * (h * 0.72 - d.ty)) / Math.sin(phi);
    if (hx > 0 && hx < w) {
      const s = 5 + Math.sin(t * 6) * 2;
      ctx.fillStyle = C.white;
      ctx.beginPath();
      ctx.moveTo(hx, h * 0.72 - s * 2); ctx.lineTo(hx + s * 0.4, h * 0.72 - s * 0.4); ctx.lineTo(hx + s * 2, h * 0.72);
      ctx.lineTo(hx + s * 0.4, h * 0.72 + s * 0.4); ctx.lineTo(hx, h * 0.72 + s * 2); ctx.lineTo(hx - s * 0.4, h * 0.72 + s * 0.4);
      ctx.lineTo(hx - s * 2, h * 0.72); ctx.lineTo(hx - s * 0.4, h * 0.72 - s * 0.4);
      ctx.fill();
    }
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
