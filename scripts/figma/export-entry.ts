/* eslint-disable @typescript-eslint/no-explicit-any */
// Dijalankan di Chromium oleh run-export.mjs: merekam semua ilustrasi canvas jadi SVG berlayer.
import { Doc, Rec, SvgPath2D, svgDoc } from "./svg-recorder";
import { heroScene } from "@/components/Hero";
import { streetScene } from "@/components/Street";
import { paintWorld } from "@/components/Line";
import { scenes, posterScene } from "@/lib/scenes";
import { events } from "@/lib/content";
import { layer } from "@/lib/paint";
import { ICONS, type FunId } from "@/components/FunIcon";
import { paths as LINE_ICONS } from "@/components/Icon";
import { FULL_D, FULL_VB, MARK_D, MARK_VB } from "@/lib/logo";

type Out = { path: string; data: string };
const T = 2.2; // momen animasi yang dibekukan

function record(title: string, w: number, h: number, draw: (ctx: any) => void): string {
  const doc = new Doc();
  (globalThis as any).__nxOffscreen = (ow: number, oh: number) => { const r = new Rec(doc, ow, oh); return [r, r]; };
  const root = new Rec(doc, w, h);
  draw(root);
  return svgDoc(doc, w, h, root.finish(), title);
}

const sizes = { desktop: [1440, 900], mobile: [390, 844] } as const;

function illustrations(): Out[] {
  const out: Out[] = [];
  for (const [dev, [w, h]] of Object.entries(sizes)) {
    for (const v of ["home", "buyer", "creator"] as const) {
      const sc = heroScene(v);
      out.push({ path: `01-hero/hero-${v}-${dev}.svg`, data: record(`Hero ${v} ${dev}`, w, h, (ctx) => sc.frame(ctx, w, h, T, sc.setup(w, h))) });
    }
  }
  for (const [dev, w, h] of [["desktop", 1440, 860], ["mobile", 390, 960]] as const) {
    out.push({ path: `02-footer-gate/footer-gate-${dev}.svg`, data: record(`Footer gate ${dev}`, w, h, (ctx) => streetScene.frame(ctx, w, h, T, streetScene.setup(w, h))) });
  }
  out.push({ path: `03-kota-tiket/kota-tiket-panorama.svg`, data: record("Kota tiket (panorama 4 babak)", 5760, 900, (ctx) => { layer(ctx, "Kota tiket"); paintWorld(ctx, 5760, 900); }) });
  for (const [id, def] of Object.entries(scenes)) {
    out.push({
      path: `04-ilustrasi-solusi/${id}.svg`,
      data: record(`Ilustrasi ${id}`, 800, 500, (ctx) => {
        layer(ctx, "01 Latar");
        const data = def.bg(ctx, 800, 500);
        layer(ctx, "02 Elemen animasi");
        def.fg(ctx, 800, 500, T, data);
      }),
    });
  }
  for (const e of events) {
    const def = posterScene(e.motif, e.seed);
    out.push({
      path: `05-poster-event/${e.slug}.svg`,
      data: record(`Poster ${e.title}`, 600, 750, (ctx) => {
        layer(ctx, "01 Latar");
        const data = def.bg(ctx, 600, 750);
        layer(ctx, "02 Elemen animasi");
        def.fg(ctx, 600, 750, T, data);
      }),
    });
  }
  return out;
}

const TONES: Record<string, string> = { lime: "#bbf213", blue: "#5aa5ff", amber: "#f0bc55", paper: "#f4f6ec" };

function icons(): Out[] {
  const out: Out[] = [];
  for (const [id, ic] of Object.entries(ICONS) as [FunId, { f?: string; s: string }][]) {
    for (const [tone, bg] of Object.entries(TONES)) {
      const fill = tone === "paper" ? `<path d="${ic.f ?? ""}" fill="#bbf213"/>` : ic.f ? `<path d="${ic.f}" fill="#ffffff" fill-opacity="0.55"/>` : "";
      out.push({
        path: `06-ikon/fun-stiker/${tone}/${id}.svg`,
        data: `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 56 56">
<g id="${id} (${tone})" transform="rotate(-4 26 26)">
<rect id="Bayangan" x="3" y="3" width="52" height="52" rx="16" fill="#000" fill-opacity="0.55"/>
<rect id="Badan" x="1" y="1" width="50" height="50" rx="15" fill="${bg}" stroke="#000" stroke-opacity="0.85" stroke-width="2"/>
<g id="Ikon" transform="translate(11 11) scale(1.25)">${fill}<path d="${ic.s}" fill="none" stroke="#0b0f08" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>
</svg>
`,
      });
    }
  }
  for (const [id, d] of Object.entries(LINE_ICONS)) {
    out.push({
      path: `06-ikon/garis/${id}.svg`,
      data: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path id="${id}" d="${d}"/></svg>\n`,
    });
  }
  return out;
}

function logos(): Out[] {
  const out: Out[] = [];
  const tones = { lime: "#bbf213", hitam: "#000000", putih: "#ffffff" };
  for (const [name, c] of Object.entries(tones)) {
    for (const [kind, vb, d] of [["lengkap", FULL_VB, FULL_D], ["simbol", MARK_VB, MARK_D]] as const) {
      const [, , w, h] = vb.split(" ").map(Number);
      out.push({ path: `07-logo/nexuratix-${kind}-${name}.svg`, data: `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"><path id="Nexuratix ${kind}" fill="${c}" d="${d}"/></svg>\n` });
    }
  }
  return out;
}

(window as any).__exportAll = (): Out[] => {
  (globalThis as any).Path2D = SvgPath2D;
  return [...logos(), ...icons(), ...illustrations()];
};
