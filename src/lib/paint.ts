// Primitif gambar canvas: tekstur stipple (titik-titik), bukit, gedung, bintang, sorot lampu.
// Semua ilustrasi digambar dengan palet Nexuratix.

export const C = {
  blue: "#2588ff",
  moss: "#5f8a00",
  lime: "#bbf213",
  white: "#ffffff",
  grey: "#d9d9d9",
  black: "#000000",
  night: "#070a06",
  deep: "#0a1502",
  hillBody: "#1d3300",
  hillDot: "#557f08",
  hillCrest: "#e4ff9e",
  sil: "#040602",
};

export type Ctx = CanvasRenderingContext2D;

/** Nama font dari variabel CSS next/font (canvas tidak bisa membaca var()). */
export const fam = (v: string, fallback: string) =>
  (typeof window !== "undefined" && getComputedStyle(document.documentElement).getPropertyValue(v).trim()) || fallback;

export function rng(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function fit(canvas: HTMLCanvasElement, w: number, h: number, cap = 2): Ctx {
  const dpr = Math.min(window.devicePixelRatio || 1, cap);
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function offscreen(w: number, h: number, cap = 2): [HTMLCanvasElement, Ctx] {
  // dipakai skrip ekspor Figma untuk merekam gambar sebagai SVG berlayer
  const hook = (globalThis as { __nxOffscreen?: (w: number, h: number) => [HTMLCanvasElement, Ctx] }).__nxOffscreen;
  if (hook) return hook(w, h);
  const c = document.createElement("canvas");
  return [c, fit(c, w, h, cap)];
}

/** Penanda nama layer untuk ekspor Figma; tidak melakukan apa-apa di canvas biasa. */
export function layer(ctx: Ctx, name: string) {
  (ctx as Ctx & { __layer?: (n: string) => void }).__layer?.(name);
}

export function sky(ctx: Ctx, w: number, h: number, stops: [number, string][]) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

/** Kipas sinar dari satu titik (untuk sorot panggung di langit). */
export function rays(ctx: Ctx, cx: number, cy: number, len: number, n: number, alpha: number, rgb = "187,242,19", spread = Math.PI) {
  ctx.save();
  for (let i = 0; i < n; i++) {
    if (i % 2) continue;
    const a0 = -Math.PI / 2 - spread / 2 + (spread * i) / n;
    const a1 = a0 + spread / n;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, len);
    g.addColorStop(0, `rgba(${rgb},${alpha})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a0) * len, cy + Math.sin(a0) * len);
    ctx.lineTo(cx + Math.cos(a1) * len, cy + Math.sin(a1) * len);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export type Star = { x: number; y: number; r: number; a: number; p: number; cross: boolean };
export function makeStars(w: number, h: number, count: number, seed: number): Star[] {
  const r = rng(seed);
  return Array.from({ length: count }, () => ({
    x: r() * w,
    y: r() * h,
    r: r() < 0.9 ? 0.6 + r() * 0.8 : 1.4,
    a: 0.25 + r() * 0.75,
    p: r() * Math.PI * 2,
    cross: r() < 0.06,
  }));
}
export function drawStars(ctx: Ctx, stars: Star[], t = 0, twinkle = 0) {
  for (const s of stars) {
    const a = s.a * (twinkle ? 0.55 + 0.45 * Math.sin(t * 1.6 + s.p) : 1);
    ctx.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`;
    ctx.fillRect(s.x, s.y, s.r, s.r);
    if (s.cross) {
      ctx.fillStyle = `rgba(255,255,255,${(a * 0.6).toFixed(3)})`;
      ctx.fillRect(s.x - 3, s.y + s.r / 2 - 0.4, 6 + s.r, 0.8);
      ctx.fillRect(s.x + s.r / 2 - 0.4, s.y - 3, 0.8, 6 + s.r);
    }
  }
}

/** Isi area dengan butiran titik (dither) — tekstur utama ilustrasi. */
export function stippleRect(ctx: Ctx, x: number, y: number, w: number, h: number, color: string, density: number, seed: number, ds = 1.6) {
  const r = rng(seed);
  ctx.fillStyle = color;
  for (let yy = y; yy < y + h; yy += ds) for (let xx = x; xx < x + w; xx += ds) if (r() < density) ctx.fillRect(xx, yy, ds * 0.8, ds * 0.8);
}

export type Hill = {
  y: number; // garis dasar puncak bukit
  amp: number;
  freq: number;
  phase: number;
  seed: number;
  body?: string;
  dot?: string;
  crest?: string;
  ds?: number;
  density?: number;
};

export function crestY(h: Hill, x: number) {
  return h.y + Math.sin(x * h.freq + h.phase) * h.amp + Math.sin(x * h.freq * 2.37 + h.phase * 1.7) * h.amp * 0.35;
}

/** Bukit bergelombang: badan solid + butiran titik yang rapat di puncak. */
export function hill(ctx: Ctx, w: number, H: number, hl: Hill) {
  const ds = hl.ds ?? 2;
  const dens = hl.density ?? 1;
  ctx.fillStyle = hl.body ?? C.hillBody;
  ctx.beginPath();
  ctx.moveTo(0, H);
  for (let x = 0; x <= w; x += 4) ctx.lineTo(x, crestY(hl, x));
  ctx.lineTo(w, H);
  ctx.closePath();
  ctx.fill();
  const r = rng(hl.seed);
  ctx.fillStyle = hl.dot ?? C.hillDot;
  for (let x = 0; x < w; x += ds) {
    const c = crestY(hl, x);
    for (let y = c; y < H; y += ds) {
      const d = y - c;
      const p = dens * (0.75 * Math.exp(-d / 14) + 0.32 * Math.exp(-d / 90) + 0.05);
      if (r() < p) ctx.fillRect(x + (r() - 0.5) * ds, y, ds * 0.75, ds * 0.75);
    }
  }
  const r2 = rng(hl.seed + 99);
  ctx.fillStyle = hl.crest ?? C.hillCrest;
  for (let x = 0; x < w; x += ds) {
    const c = crestY(hl, x);
    for (let y = c - 2; y < c + 10; y += ds) {
      const d = Math.max(0, y - c);
      if (r2() < 0.7 * Math.exp(-d / 3.5)) ctx.fillRect(x + (r2() - 0.5) * ds, y, ds * 0.7, ds * 0.7);
    }
  }
}

export type Roof = "flat" | "spire" | "crown" | "dome" | "gable" | "arch";
/** Gedung siluet dengan jendela menyala dan sisi terang (cahaya dari kanan). */
export function building(ctx: Ctx, x: number, base: number, w: number, h: number, seed: number, roof: Roof = "flat", lit = 0.35, winColors = [C.lime, C.white, "#d6ff6b"]) {
  const r = rng(seed);
  const top = base - h;
  ctx.fillStyle = C.sil;
  ctx.fillRect(x, top, w, h);
  ctx.beginPath();
  if (roof === "spire") {
    ctx.moveTo(x + w * 0.35, top); ctx.lineTo(x + w / 2, top - h * 0.28); ctx.lineTo(x + w * 0.65, top);
  } else if (roof === "crown") {
    ctx.rect(x + w * 0.15, top - h * 0.06, w * 0.7, h * 0.06);
    ctx.rect(x + w * 0.3, top - h * 0.12, w * 0.4, h * 0.06);
    ctx.rect(x + w * 0.46, top - h * 0.24, w * 0.08, h * 0.12);
  } else if (roof === "dome") {
    ctx.arc(x + w / 2, top, w / 2, Math.PI, 0);
  } else if (roof === "gable") {
    ctx.moveTo(x - 3, top); ctx.lineTo(x + w / 2, top - w * 0.45); ctx.lineTo(x + w + 3, top);
  } else if (roof === "arch") {
    ctx.ellipse(x + w / 2, top, w / 2, w * 0.28, 0, Math.PI, 0);
  }
  ctx.fill();
  // sisi terang
  const g = ctx.createLinearGradient(x + w * 0.7, 0, x + w, 0);
  g.addColorStop(0, "rgba(187,242,19,0)");
  g.addColorStop(1, "rgba(187,242,19,.28)");
  ctx.fillStyle = g;
  ctx.fillRect(x + w * 0.7, top, w * 0.3, h);
  // jendela
  const cw = 4, chh = 5, gx = 4, gy = 5;
  for (let yy = top + 8; yy < base - 8; yy += chh + gy) {
    for (let xx = x + 5; xx < x + w - 6; xx += cw + gx) {
      if (r() < lit) {
        ctx.fillStyle = winColors[Math.floor(r() * winColors.length)];
        ctx.globalAlpha = 0.55 + r() * 0.45;
        ctx.fillRect(xx, yy, cw, chh);
      }
    }
  }
  ctx.globalAlpha = 1;
}

/** Siluet kerumunan: kepala, bahu, tangan terangkat, dan layar HP. Mengembalikan titik HP untuk dikedipkan. */
export function crowd(ctx: Ctx, w: number, base: number, scale: number, seed: number, color = C.black, phones = 0.3) {
  const r = rng(seed);
  const pts: { x: number; y: number; s: number; c: string; p: number }[] = [];
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  for (let x = -20; x < w + 20; x += (16 + r() * 12) * scale) {
    const hy = base - r() * 10 * scale;
    const hr = 8 * scale;
    ctx.beginPath();
    ctx.arc(x, hy, hr, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(x - 13 * scale, hy + hr * 0.8, 26 * scale, 200 * scale, 10 * scale);
    ctx.fill();
    if (r() < 0.32) {
      const side = r() < 0.5 ? -1 : 1;
      const ax = x + side * 10 * scale, ay = hy + hr;
      const ex = ax + side * 7 * scale, ey = ay - 34 * scale;
      ctx.lineWidth = 6 * scale;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      if (r() < phones / 0.32) pts.push({ x: ex - 3.5 * scale, y: ey - 11 * scale, s: scale, c: r() < 0.5 ? C.lime : "#f0ffd0", p: r() * 6.28 });
    }
  }
  return pts;
}

export function drawPhones(ctx: Ctx, pts: { x: number; y: number; s: number; c: string; p: number }[], t: number) {
  for (const p of pts) {
    ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2 + p.p);
    ctx.fillStyle = p.c;
    ctx.fillRect(p.x, p.y, 7 * p.s, 11 * p.s);
  }
  ctx.globalAlpha = 1;
}

/** Sorot lampu panggung: segitiga gradasi dari sumber ke bawah. */
export function beam(ctx: Ctx, x: number, y: number, angle: number, len: number, width: number, rgb: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const g = ctx.createLinearGradient(0, 0, 0, len);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-3, 0);
  ctx.lineTo(3, 0);
  ctx.lineTo(width / 2, len);
  ctx.lineTo(-width / 2, len);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function moon(ctx: Ctx, x: number, y: number, r: number, seed = 3) {
  const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3);
  g.addColorStop(0, "rgba(235,255,200,.18)");
  g.addColorStop(1, "rgba(235,255,200,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - r * 3, y - r * 3, r * 6, r * 6);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#f3ffd6";
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  stippleRect(ctx, x - r, y - r, r * 2, r * 2, "rgba(187,242,19,.35)", 0.25, seed, 1.5);
  ctx.restore();
}

/** Lampu jalan / tiang dengan kepala bercahaya. */
export function lamp(ctx: Ctx, x: number, base: number, h: number, on = true, color = C.lime) {
  ctx.fillStyle = C.sil;
  ctx.fillRect(x - 1, base - h, 2, h);
  ctx.fillRect(x - 1, base - h, 8, 2);
  if (on) {
    const g = ctx.createRadialGradient(x + 7, base - h + 3, 0, x + 7, base - h + 3, 16);
    g.addColorStop(0, "rgba(187,242,19,.5)");
    g.addColorStop(1, "rgba(187,242,19,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - 10, base - h - 14, 34, 34);
    ctx.fillStyle = color;
    ctx.fillRect(x + 5, base - h + 2, 4, 3);
  }
}

/** Pohon bulat sederhana (dua lingkaran + batang). */
export function tree(ctx: Ctx, x: number, base: number, s: number) {
  ctx.fillStyle = C.sil;
  ctx.fillRect(x - 1.5 * s, base - 14 * s, 3 * s, 14 * s);
  ctx.beginPath();
  ctx.arc(x, base - 20 * s, 9 * s, 0, Math.PI * 2);
  ctx.arc(x + 6 * s, base - 15 * s, 6 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(187,242,19,.35)";
  ctx.beginPath();
  ctx.arc(x + 3 * s, base - 23 * s, 4 * s, -1.2, 0.6);
  ctx.fill();
}

/** Lengkung lampu gantung (string lights) antara dua titik. */
export function stringLights(ctx: Ctx, x0: number, y0: number, x1: number, y1: number, sag: number, n: number, t = 0) {
  ctx.strokeStyle = "rgba(255,255,255,.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.stroke();
  for (let i = 1; i < n; i++) {
    const u = i / n;
    const x = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * ((x0 + x1) / 2) + u * u * x1;
    const y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (Math.max(y0, y1) + sag) + u * u * y1;
    ctx.fillStyle = i % 2 ? C.lime : C.white;
    ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 3 + i);
    ctx.fillRect(x - 1, y, 2.2, 2.2);
  }
  ctx.globalAlpha = 1;
}

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
