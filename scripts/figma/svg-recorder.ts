/* eslint-disable @typescript-eslint/no-explicit-any */
// Perekam canvas → SVG berlayer untuk paket Figma.
// Meniru sebagian CanvasRenderingContext2D yang dipakai ilustrasi Nexuratix:
// bentuk jadi vektor (path/teks), butiran titik kecil dikumpulkan jadi tekstur PNG per lapisan
// supaya file tetap ringan di Figma. Panggilan layer(ctx, "nama") membuat grup bernama.

type M = [number, number, number, number, number, number];
const I: M = [1, 0, 0, 1, 0, 0];
const mul = (m: M, n: M): M => [
  m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5],
];
const ap = (m: M, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
const f = (n: number) => String(+n.toFixed(2));
const mat = (m: M) => `matrix(${m.map((v) => +v.toFixed(4)).join(" ")})`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const TAU = Math.PI * 2;

/** "#abc" / "#aabbcc" / "rgb()" / "rgba()" → [hex, alpha] */
export function color(c: string): [string, number] {
  c = c.trim();
  const hex = (r: number, g: number, b: number) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");
  if (c[0] === "#") {
    if (c.length === 4) return ["#" + [...c.slice(1)].map((h) => h + h).join(""), 1];
    return [c.slice(0, 7).toLowerCase(), 1];
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const p = m[1].split(",").map((s) => parseFloat(s));
    return [hex(p[0], p[1], p[2]), p.length > 3 ? p[3] : 1];
  }
  return [c, 1];
}

export class Grad {
  stops: [number, string][] = [];
  constructor(public kind: "linear" | "radial", public a: number[]) {}
  addColorStop(o: number, c: string) { this.stops.push([o, c]); }
}

/** Path2D pengganti: menyimpan string SVG path apa adanya. */
export class SvgPath2D {
  constructor(public d = "") {}
}

export class Doc {
  defs: string[] = [];
  n = 0;
  filters = new Map<string, string>();
  id(p: string) { return `${p}${++this.n}`; }
}

const NativePath2D: typeof Path2D = (globalThis as any).__NativePath2D ?? Path2D;

const PROPS = ["fillStyle", "strokeStyle", "lineWidth", "lineCap", "lineJoin", "globalAlpha", "globalCompositeOperation", "font", "textAlign", "textBaseline", "shadowColor", "shadowBlur", "m", "clip"] as const;

export class Rec {
  fillStyle: any = "#000";
  strokeStyle: any = "#000";
  lineWidth = 1;
  lineCap = "butt";
  lineJoin = "miter";
  globalAlpha = 1;
  globalCompositeOperation = "source-over";
  font = "10px sans-serif";
  textAlign = "start";
  textBaseline = "alphabetic";
  shadowColor = "rgba(0,0,0,0)";
  shadowBlur = 0;
  shadowOffsetX = 0;
  shadowOffsetY = 0;
  imageSmoothingEnabled = true;
  m: M = I;
  clip_: { id: string; d: string[] } | null = null;

  private stack: any[] = [];
  private d = "";
  private cur: [number, number] | null = null;
  private start: [number, number] | null = null;
  private out: string[] = [];
  private layerOpen = false;
  private batch: { key: string; head: string; d: string } | null = null;
  private tex: { cv: HTMLCanvasElement; cx: CanvasRenderingContext2D; clip: string; x0: number; y0: number; x1: number; y1: number } | null = null;
  private mctx: CanvasRenderingContext2D;
  canvas: any;

  constructor(public doc: Doc, public w: number, public h: number, public texScale = 2) {
    this.mctx = document.createElement("canvas").getContext("2d")!;
    this.canvas = this;
  }

  // ── grup layer bernama ──
  __layer(name: string) {
    this.flush();
    if (this.layerOpen) this.out.push("</g>");
    this.out.push(`<g id="${esc(name)}">`);
    this.layerOpen = true;
  }

  // ── state ──
  save() {
    const s: any = {};
    for (const k of PROPS) s[k] = k === "clip" ? this.clip_ : (this as any)[k];
    this.stack.push(s);
  }
  restore() {
    const s = this.stack.pop();
    if (!s) return;
    for (const k of PROPS) if (k === "clip") this.clip_ = s.clip; else (this as any)[k] = s[k];
  }
  translate(x: number, y: number) { this.m = mul(this.m, [1, 0, 0, 1, x, y]); }
  scale(x: number, y: number) { this.m = mul(this.m, [x, 0, 0, y, 0, 0]); }
  rotate(a: number) { const c = Math.cos(a), s = Math.sin(a); this.m = mul(this.m, [c, s, -s, c, 0, 0]); }
  transform(a: number, b: number, c: number, d: number, e: number, f2: number) { this.m = mul(this.m, [a, b, c, d, e, f2]); }
  setTransform(a: any = 1, b = 0, c = 0, d = 1, e = 0, f2 = 0) {
    if (typeof a === "object") this.m = [a.a, a.b, a.c, a.d, a.e, a.f];
    else this.m = [a, b, c, d, e, f2];
  }
  resetTransform() { this.m = I; }
  getTransform() { const [a, b, c, d, e, f2] = this.m; return new DOMMatrix([a, b, c, d, e, f2]); }
  createLinearGradient(x0: number, y0: number, x1: number, y1: number) { return new Grad("linear", [x0, y0, x1, y1]); }
  createRadialGradient(x0: number, y0: number, r0: number, x1: number, y1: number, r1: number) { return new Grad("radial", [x0, y0, r0, x1, y1, r1]); }
  measureText(t: string) { this.mctx.font = this.font; return this.mctx.measureText(t); }
  setLineDash() {}
  getLineDash() { return []; }
  clearRect() {}

  // ── path ──
  beginPath() { this.d = ""; this.cur = this.start = null; }
  moveTo(x: number, y: number) { const p = ap(this.m, x, y); this.d += `M${f(p[0])} ${f(p[1])}`; this.cur = this.start = p; }
  lineTo(x: number, y: number) {
    if (!this.cur) return this.moveTo(x, y);
    const p = ap(this.m, x, y); this.d += `L${f(p[0])} ${f(p[1])}`; this.cur = p;
  }
  closePath() { if (this.cur) { this.d += "Z"; this.cur = this.start; } }
  quadraticCurveTo(cx: number, cy: number, x: number, y: number) {
    if (!this.cur) this.moveTo(cx, cy);
    const c = ap(this.m, cx, cy), p = ap(this.m, x, y);
    this.d += `Q${f(c[0])} ${f(c[1])} ${f(p[0])} ${f(p[1])}`; this.cur = p;
  }
  bezierCurveTo(c1x: number, c1y: number, c2x: number, c2y: number, x: number, y: number) {
    if (!this.cur) this.moveTo(c1x, c1y);
    const a = ap(this.m, c1x, c1y), b = ap(this.m, c2x, c2y), p = ap(this.m, x, y);
    this.d += `C${f(a[0])} ${f(a[1])} ${f(b[0])} ${f(b[1])} ${f(p[0])} ${f(p[1])}`; this.cur = p;
  }
  rect(x: number, y: number, w: number, h: number) {
    this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath();
  }
  private ell(cx: number, cy: number, rx: number, ry: number, rot: number, a0: number, a1: number, ccw = false) {
    let s: number;
    if (!ccw) { s = a1 - a0; if (s >= TAU) s = TAU; else { s %= TAU; if (s < 0) s += TAU; } }
    else { s = a0 - a1; if (s >= TAU) s = TAU; else { s %= TAU; if (s < 0) s += TAU; } s = -s; }
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const pt = (a: number): [number, number] => {
      const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
      return ap(this.m, cx + x * cr - y * sr, cy + x * sr + y * cr);
    };
    const dv = (a: number): [number, number] => { // turunan lokal, ditransformasi tanpa translasi
      const x = -Math.sin(a) * rx, y = Math.cos(a) * ry;
      const lx = x * cr - y * sr, ly = x * sr + y * cr;
      return [this.m[0] * lx + this.m[2] * ly, this.m[1] * lx + this.m[3] * ly];
    };
    const p0 = pt(a0);
    if (this.cur) this.d += `L${f(p0[0])} ${f(p0[1])}`; else { this.d += `M${f(p0[0])} ${f(p0[1])}`; this.start = p0; }
    const n = Math.max(1, Math.ceil(Math.abs(s) / (Math.PI / 2)));
    const da = s / n, k = (4 / 3) * Math.tan(da / 4);
    let a = a0;
    for (let i = 0; i < n; i++) {
      const b = a + da, P = pt(a), Q = pt(b), dA = dv(a), dB = dv(b);
      this.d += `C${f(P[0] + dA[0] * k)} ${f(P[1] + dA[1] * k)} ${f(Q[0] - dB[0] * k)} ${f(Q[1] - dB[1] * k)} ${f(Q[0])} ${f(Q[1])}`;
      a = b;
    }
    this.cur = pt(a0 + s);
  }
  arc(x: number, y: number, r: number, a0: number, a1: number, ccw = false) { this.ell(x, y, r, r, 0, a0, a1, ccw); }
  ellipse(x: number, y: number, rx: number, ry: number, rot: number, a0: number, a1: number, ccw = false) { this.ell(x, y, rx, ry, rot, a0, a1, ccw); }
  roundRect(x: number, y: number, w: number, h: number, r: number | number[] = 0) {
    const a = Array.isArray(r) ? r : [r];
    let [tl, tr, br, bl] = a.length === 1 ? [a[0], a[0], a[0], a[0]] : a.length === 2 ? [a[0], a[1], a[0], a[1]] : a.length === 3 ? [a[0], a[1], a[2], a[1]] : a;
    const lim = Math.min(Math.abs(w), Math.abs(h)) / 2;
    [tl, tr, br, bl] = [tl, tr, br, bl].map((v) => Math.max(0, Math.min(v, lim)));
    this.cur = null;
    this.moveTo(x + tl, y);
    this.lineTo(x + w - tr, y);
    if (tr) this.ell(x + w - tr, y + tr, tr, tr, 0, -Math.PI / 2, 0);
    this.lineTo(x + w, y + h - br);
    if (br) this.ell(x + w - br, y + h - br, br, br, 0, 0, Math.PI / 2);
    this.lineTo(x + bl, y + h);
    if (bl) this.ell(x + bl, y + h - bl, bl, bl, 0, Math.PI / 2, Math.PI);
    this.lineTo(x, y + tl);
    if (tl) this.ell(x + tl, y + tl, tl, tl, 0, Math.PI, Math.PI * 1.5);
    this.closePath();
  }

  // ── atribut ──
  private paint(style: any, kind: "fill" | "stroke", userSpace = false): string {
    if (style instanceof Grad) {
      const id = this.doc.id("g");
      const gt = userSpace ? "" : ` gradientTransform="${mat(this.m)}"`;
      let stops = [...style.stops].sort((a, b) => a[0] - b[0]);
      let head: string;
      if (style.kind === "linear") {
        const [x0, y0, x1, y1] = style.a;
        head = `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${f(x0)}" y1="${f(y0)}" x2="${f(x1)}" y2="${f(y1)}"${gt}>`;
      } else {
        const [, , r0, x1, y1, r1] = style.a;
        if (r0 > 0 && r1 > 0) {
          const k = r0 / r1;
          stops = [[0, stops[0][1]] as [number, string], ...stops.map(([o, c]) => [k + o * (1 - k), c] as [number, string])];
        }
        head = `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${f(x1)}" cy="${f(y1)}" r="${f(r1)}"${gt}>`;
      }
      const body = stops.map(([o, c]) => { const [hx, al] = color(c); return `<stop offset="${f(o)}" stop-color="${hx}"${al < 1 ? ` stop-opacity="${f(al)}"` : ""}/>`; }).join("");
      this.doc.defs.push(head + body + (style.kind === "linear" ? "</linearGradient>" : "</radialGradient>"));
      return ` ${kind}="url(#${id})"`;
    }
    const [hx, al] = color(String(style));
    return ` ${kind}="${hx}"${al < 1 ? ` ${kind}-opacity="${f(al)}"` : ""}`;
  }
  private common(): string {
    let s = "";
    if (this.globalAlpha < 1) s += ` opacity="${f(this.globalAlpha)}"`;
    if (this.globalCompositeOperation === "lighter") s += ` style="mix-blend-mode:screen"`;
    if (this.clip_) s += ` clip-path="url(#${this.clip_.id})"`;
    if (this.shadowBlur > 0 && color(this.shadowColor)[1] > 0) {
      const key = `${this.shadowColor}|${this.shadowBlur}`;
      let id = this.doc.filters.get(key);
      if (!id) {
        id = this.doc.id("glow");
        const [hx, al] = color(this.shadowColor);
        this.doc.defs.push(`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="${f(this.shadowBlur / 2)}" flood-color="${hx}" flood-opacity="${f(al)}"/></filter>`);
        this.doc.filters.set(key, id);
      }
      s += ` filter="url(#${id})"`;
    }
    return s;
  }
  private strokeAttrs(): string {
    const sc = Math.sqrt(Math.abs(this.m[0] * this.m[3] - this.m[1] * this.m[2]));
    return ` stroke-width="${f(this.lineWidth * sc)}"${this.lineCap !== "butt" ? ` stroke-linecap="${this.lineCap}"` : ""}${this.lineJoin !== "miter" ? ` stroke-linejoin="${this.lineJoin}"` : ""}`;
  }

  // ── keluaran ──
  private flushBatch() {
    if (!this.batch) return;
    this.out.push(`<path d="${this.batch.d}"${this.batch.head}/>`);
    this.batch = null;
  }
  private flushTex() {
    const t = this.tex;
    if (!t) return;
    this.tex = null;
    if (t.x1 <= t.x0) return;
    const k = this.texScale;
    const x0 = Math.max(0, Math.floor(t.x0 - 1)), y0 = Math.max(0, Math.floor(t.y0 - 1));
    const x1 = Math.min(this.w, Math.ceil(t.x1 + 1)), y1 = Math.min(this.h, Math.ceil(t.y1 + 1));
    if (x1 <= x0 || y1 <= y0) return;
    const c = document.createElement("canvas");
    c.width = Math.round((x1 - x0) * k); c.height = Math.round((y1 - y0) * k);
    c.getContext("2d")!.drawImage(t.cv, x0 * k, y0 * k, c.width, c.height, 0, 0, c.width, c.height);
    this.out.push(`<image id="Tekstur titik" x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" preserveAspectRatio="none" xlink:href="${c.toDataURL("image/png")}"/>`);
  }
  private flush() { this.flushBatch(); this.flushTex(); }
  private push(el: string) { this.flush(); this.out.push(el); }

  fill(a?: any, b?: any) {
    if (a instanceof SvgPath2D) {
      const rule = b === "evenodd" ? ` fill-rule="evenodd"` : "";
      return this.push(`<path d="${a.d}" transform="${mat(this.m)}"${this.paint(this.fillStyle, "fill", true)}${rule}${this.common()}/>`);
    }
    if (!this.d) return;
    const rule = a === "evenodd" ? ` fill-rule="evenodd"` : "";
    this.push(`<path d="${this.d}"${this.paint(this.fillStyle, "fill")}${rule}${this.common()}/>`);
  }
  stroke(a?: any) {
    if (a instanceof SvgPath2D) {
      return this.push(`<path d="${a.d}" transform="${mat(this.m)}" fill="none"${this.paint(this.strokeStyle, "stroke", true)}${this.strokeAttrs()}${this.common()}/>`);
    }
    if (!this.d) return;
    this.push(`<path d="${this.d}" fill="none"${this.paint(this.strokeStyle, "stroke")}${this.strokeAttrs()}${this.common()}/>`);
  }
  clip(a?: any) {
    const d = a instanceof SvgPath2D ? a.d : this.d;
    const id = this.doc.id("clip");
    const outer = this.clip_ ? ` clip-path="url(#${this.clip_.id})"` : "";
    this.doc.defs.push(`<clipPath id="${id}" clipPathUnits="userSpaceOnUse"${outer}><path d="${d}"/></clipPath>`);
    this.clip_ = { id, d: [...(this.clip_?.d ?? []), d] };
  }

  private rectD(x: number, y: number, w: number, h: number) {
    const a = ap(this.m, x, y), b = ap(this.m, x + w, y), c = ap(this.m, x + w, y + h), d = ap(this.m, x, y + h);
    return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c[0])} ${f(c[1])}L${f(d[0])} ${f(d[1])}Z`;
  }
  fillRect(x: number, y: number, w: number, h: number) {
    const m = this.m;
    const aligned = m[1] === 0 && m[2] === 0;
    if (aligned && !(this.fillStyle instanceof Grad) && this.shadowBlur === 0) {
      const dw = Math.abs(w * m[0]), dh = Math.abs(h * m[3]);
      if (dw * dh <= 10) return this.dot(x, y, w, h);
    }
    if (this.fillStyle instanceof Grad || this.shadowBlur > 0) {
      return this.push(`<path d="${this.rectD(x, y, w, h)}"${this.paint(this.fillStyle, "fill")}${this.common()}/>`);
    }
    // persegi warna sama digabung jadi satu path (jendela gedung, sel equalizer, dll.)
    const head = this.paint(this.fillStyle, "fill") + this.common();
    this.flushTex();
    if (this.batch && this.batch.key !== head) this.flushBatch();
    if (!this.batch) this.batch = { key: head, head, d: "" };
    this.batch.d += this.rectD(x, y, w, h);
  }
  strokeRect(x: number, y: number, w: number, h: number) {
    this.push(`<path d="${this.rectD(x, y, w, h)}" fill="none"${this.paint(this.strokeStyle, "stroke")}${this.strokeAttrs()}${this.common()}/>`);
  }
  /** Titik kecil → tekstur PNG (urutan tumpukan tetap dijaga). */
  private dot(x: number, y: number, w: number, h: number) {
    this.flushBatch();
    const clipKey = this.clip_?.id ?? "";
    if (this.tex && this.tex.clip !== clipKey) this.flushTex();
    if (!this.tex) {
      const cv = document.createElement("canvas");
      cv.width = Math.ceil(this.w * this.texScale); cv.height = Math.ceil(this.h * this.texScale);
      const cx = cv.getContext("2d")!;
      cx.setTransform(this.texScale, 0, 0, this.texScale, 0, 0);
      for (const d of this.clip_?.d ?? []) cx.clip(new NativePath2D(d));
      this.tex = { cv, cx, clip: clipKey, x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
    }
    const t = this.tex;
    const [ax, ay] = ap(this.m, x, y), [bx, by] = ap(this.m, x + w, y + h);
    const X = Math.min(ax, bx), Y = Math.min(ay, by), W = Math.abs(bx - ax), H = Math.abs(by - ay);
    t.cx.globalAlpha = this.globalAlpha;
    t.cx.fillStyle = String(this.fillStyle);
    t.cx.fillRect(X, Y, W, H);
    t.x0 = Math.min(t.x0, X); t.y0 = Math.min(t.y0, Y); t.x1 = Math.max(t.x1, X + W); t.y1 = Math.max(t.y1, Y + H);
  }

  fillText(text: string, x: number, y: number) {
    const fm = this.font.match(/^(?:(\w+)\s+)?(?:(\d+)\s+)?([\d.]+)px\s+(.+)$/);
    let weight = "400", size = 10, fam = "Geist";
    if (fm) {
      weight = /^\d+$/.test(fm[1] ?? "") ? fm[1]! : fm[2] ?? (fm[1] === "bold" ? "700" : "400");
      size = parseFloat(fm[3]);
      const raw = fm[4].toLowerCase();
      fam = raw.includes("mono") ? "Geist Mono, monospace" : raw.includes("newsreader") || (raw.includes("serif") && !raw.includes("sans")) ? "Newsreader, serif" : "Geist, sans-serif";
    }
    const anchor = this.textAlign === "center" ? "middle" : this.textAlign === "right" || this.textAlign === "end" ? "end" : "start";
    const dy = this.textBaseline === "middle" ? size * 0.36 : this.textBaseline === "top" || this.textBaseline === "hanging" ? size * 0.8 : this.textBaseline === "bottom" ? -size * 0.2 : 0;
    this.push(`<text x="${f(x)}" y="${f(y + dy)}" transform="${mat(this.m)}" font-family="${fam}" font-size="${f(size)}" font-weight="${weight}"${anchor !== "start" ? ` text-anchor="${anchor}"` : ""}${this.paint(this.fillStyle, "fill", true)}${this.common()}>${esc(text)}</text>`);
  }
  strokeText() {}

  drawImage(img: any, x = 0, y = 0, w?: number, h?: number) {
    if (img instanceof Rec) {
      const sx = w ? w / img.w : 1, sy = h ? h / img.h : 1;
      const t = mul(this.m, [sx, 0, 0, sy, x, y]);
      this.push(`<g transform="${mat(t)}"${this.common()}>${img.finish()}</g>`);
      return;
    }
    const W = w ?? img.width, H = h ?? img.height;
    this.push(`<image x="${f(x)}" y="${f(y)}" width="${f(W)}" height="${f(H)}" transform="${mat(this.m)}" preserveAspectRatio="none" xlink:href="${img.toDataURL("image/png")}"${this.common()}/>`);
  }

  private done: string | null = null;
  finish(): string {
    if (this.done !== null) return this.done;
    this.flush();
    if (this.layerOpen) { this.out.push("</g>"); this.layerOpen = false; }
    return (this.done = this.out.join("\n"));
  }
}

/** Bungkus jadi dokumen SVG lengkap. */
export function svgDoc(doc: Doc, w: number, h: number, body: string, title: string) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${esc(title)}</title>
<defs>${doc.defs.join("\n")}</defs>
<g id="${esc(title)}">
${body}
</g>
</svg>
`;
}
