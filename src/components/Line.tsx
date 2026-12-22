import { useEffect, useRef, useState } from "react";
import type { Sign, Stage } from "@/lib/content";
import { beam, drawStars, fit, makeStars, reduced, rng, type Ctx, type Star } from "@/lib/paint";
import { NX, floorGrid, gate, haloDisc, nxSky, ticketLamp, ticketRoad, ticketTram, tower, type TowerKind } from "@/lib/nx";
import Icon from "./Icon";
import { candiBentar, concertStage, expoHall, firework, gedungSate, jamGadang, monas, stadium, suramadu, trussStage } from "@/lib/landmarks";

const ROAD = 0.8; // posisi jalan (fraksi tinggi layar)
const HORIZON = 0.62;

/** Posisi panggung konser utama di dunia (dipakai juga untuk sorot & kembang api yang ikut bergeser). */
const stageX = (W: number) => (W / 4) * 3.72;

/** Kota tiket yang tumbuh bersama creator: kampung & pentas → Bandung → Surabaya & ICE BSD → Jakarta, GBK & main stage. */
export function paintWorld(ctx: Ctx, W: number, H: number) {
  const seg = W / 4;
  const hz = H * HORIZON;
  const ry = H * ROAD;
  nxSky(ctx, W, H, HORIZON);
  // piringan halftone di tiap segmen, makin besar & terang
  haloDisc(ctx, seg * 0.62, hz - H * 0.05, H * 0.07, 0.35);
  haloDisc(ctx, seg * 1.6, hz - H * 0.08, H * 0.1, 0.5);
  haloDisc(ctx, seg * 2.55, hz - H * 0.1, H * 0.13, 0.65);
  haloDisc(ctx, seg * 3.55, hz - H * 0.12, H * 0.2, 0.95, 7);
  const r = rng(41);
  const k = H / 900; // skala tinggi gedung mengikuti layar
  const cap = hz - H * 0.36; // puncak tertinggi tetap di bawah teks adegan
  const row = (x0: number, x1: number, minH: number, varH: number, kinds: TowerKind[], glow: number, gapMin: number, gapVar: number, wMin: number, wVar: number, skip?: (x: number) => boolean) => {
    let x = x0;
    while (x < x1) {
      const w = wMin + r() * wVar;
      if (!skip || !skip(x)) tower(ctx, x, hz + 2, w, Math.min(hz + 2 - cap, (minH + r() * varH) * k), Math.floor(r() * 1e6), kinds[Math.floor(r() * kinds.length)], glow);
      x += w + gapMin + r() * gapVar;
    }
  };
  // posisi landmark & venue per segmen (dipakai juga untuk mengosongkan deretan gedung di sekitarnya)
  const s0 = Math.max(0.7, Math.min(1.35, k * 1.25));
  const spots: [number, number][] = [
    [seg * 0.2, 60], [seg * 0.55, 70], [seg * 0.86, 40],
    [seg * 1.24, 110], [seg * 1.5, 110], [seg * 1.8, 70],
    [seg * 2.04, 10], [seg * 2.26, 170], [seg * 2.62, 120], [seg * 2.88, 90],
    [seg * 3.12, 60], [seg * 3.3, 120], [seg * 3.72, 260],
  ].map(([x, r]) => [x, r * s0]);
  const free = (x: number) => spots.some(([cx, r]) => x > cx - r - 40 && x < cx + r);

  // lapisan belakang (redup) di seluruh kota
  ctx.globalAlpha = 0.4;
  row(seg * 0.9, W, 60, 160, ["slab", "tower", "spire"], 0.1, 4, 10, 30, 30, free);
  ctx.globalAlpha = 1;

  // segmen 0 · Manual: kampung, gapura Bali, pentas kecil, Jam Gadang
  row(14, seg * 0.95, 16, 14, ["stub"], 0.25, 18, 30, 18, 14, free);
  candiBentar(ctx, seg * 0.2, hz + 2, s0 * 0.8);
  gate(ctx, seg * 0.55, hz + 2, 96, 54, "PENTAS");
  jamGadang(ctx, seg * 0.86, hz + 2, s0 * 0.85);

  // segmen 1 · Event Management: Gedung Sate, GOR, panggung truss pertama
  row(seg + 8, seg * 1.97, 34, 50, ["tower", "tower", "stub", "slab"], 0.4, 8, 14, 26, 22, free);
  gedungSate(ctx, seg * 1.24, hz + 2, s0);
  tower(ctx, seg * 1.5 - 95, hz + 2, 190, 52, 5, "slab", 0.7);
  trussStage(ctx, seg * 1.8, hz + 2, 120 * s0, 80 * s0, s0, "LIVE");

  // segmen 2 · Marketing & Selling: Suramadu, ICE BSD, panggung festival
  row(seg * 2 + 8, seg * 2.97, 70, 140, ["qr", "tower", "slab", "spire"], 0.6, 6, 12, 34, 30, free);
  suramadu(ctx, seg * 2.1, seg * 2.42, hz + 2, s0);
  expoHall(ctx, seg * 2.62, hz + 2, 220 * s0, 90 * s0, s0);
  trussStage(ctx, seg * 2.88, hz + 2, 170 * s0, 110 * s0, s0, "SOLD OUT");

  // segmen 3 · AI Partner: Monas, stadion, lalu panggung konser utama (kembang api dianimasikan di draw)
  row(seg * 3 + 8, W - 8, 120, 220, ["spire", "qr", "tower", "slab"], 0.85, 6, 10, 36, 40, free);
  monas(ctx, seg * 3.12, hz + 2, s0);
  stadium(ctx, seg * 3.3, hz + 2, 200 * s0, 90 * s0, s0);
  concertStage(ctx, stageX(W), hz + 2, 420 * s0, 190 * s0, s0, "NEXURATIX");

  // tanah: lantai grid perspektif
  ctx.fillStyle = "#040602";
  ctx.fillRect(0, hz + 2, W, H - hz);
  floorGrid(ctx, W, hz + 2, H, [seg * 0.55, seg * 1.5, seg * 2.5, seg * 3.55], 0.16);
  ctx.fillStyle = NX.lime;
  ctx.fillRect(0, hz + 2, W, 1);
  // jalan pita tiket
  ticketRoad(ctx, W, ry, 30, 9);
  for (let k = 60; k < W; k += 150 - Math.min(70, (k / W) * 100)) ticketLamp(ctx, k, ry, 46, k > seg * 0.6);
}

export default function Line({ id, title, stages, signs }: { id: string; title: string; stages: Stage[]; signs: Sign[] }) {
  const sec = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLCanvasElement>(null);
  const over = useRef<HTMLCanvasElement>(null);
  const [stage, setStage] = useState(0);
  const [layout, setLayout] = useState<{ W: number; xs: number[] }>({ W: 0, xs: [] });

  useEffect(() => {
    const el = sec.current!, wd = world.current!, sc = strip.current!, oc = over.current!;
    let W = 0, vw = 0, vh = 0, p = 0, tx = 0, raf = 0, visible = false, octx: Ctx, stars: Star[] = [];
    const still = reduced();
    const signEls = () => Array.from(wd.querySelectorAll<HTMLElement>(".sign"));
    let xs: number[] = [];
    const t0 = performance.now();

    const build = () => {
      vw = innerWidth;
      vh = innerHeight;
      const perSeg = Math.max(...[0, 1, 2, 3].map((s) => signs.filter((g) => g.stage === s).length));
      W = Math.max(vw * 4, perSeg * 4 * (vw < 640 ? 300 : 240) + vw);
      const seg = W / 4;
      xs = signs.map((g) => {
        const inSeg = signs.filter((o) => o.stage === g.stage);
        const i = inSeg.indexOf(g);
        return g.stage * seg + seg * (0.22 + (0.66 * (i + 0.5)) / inSeg.length);
      });
      setLayout({ W, xs });
      const ctx = fit(sc, W, vh, 1);
      sc.style.width = `${W}px`;
      sc.style.height = `${vh}px`;
      paintWorld(ctx, W, vh);
      octx = fit(oc, vw, vh, 1.5);
      stars = makeStars(vw, vh * 0.45, Math.round(vw / 10), 77);
      update();
    };

    const update = () => {
      const r = el.getBoundingClientRect();
      p = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      tx = -p * (W - vw);
      wd.style.transform = `translate3d(${tx}px,0,0)`;
      setStage(Math.min(3, Math.floor(p * 4 * 0.999)));
      signEls().forEach((s, i) => s.classList.toggle("on", xs[i] + tx < vw * 0.9));
      if (still) draw(2);
    };

    const draw = (t: number) => {
      if (!octx) return;
      octx.clearRect(0, 0, vw, vh);
      drawStars(octx, stars, t, 1);
      const m = Math.max(0, 1 - p * 1.6);
      if (m > 0) {
        octx.globalAlpha = m;
        haloDisc(octx, vw * 0.72, vh * 0.2, Math.max(20, vh * 0.045), 1, 4);
        octx.globalAlpha = 1;
      }
      // sorot & kembang api menempel di panggung konser (ikut bergeser bersama kota, tidak diam di layar)
      const sx = stageX(W) + tx;
      if (sx > -vw * 0.6 && sx < vw * 1.6) {
        const s0 = Math.max(0.7, Math.min(1.35, (vh / 900) * 1.25));
        const base = vh * HORIZON;
        const fw: [number, number, number, number, string][] = [
          [-0.85, 0.66, 0, 70, "187,242,19"], [0.1, 0.86, 0.35, 92, "244,247,236"], [0.95, 0.64, 0.62, 76, "187,242,19"],
          [-0.4, 0.98, 0.8, 58, "37,136,255"], [0.55, 1.02, 0.15, 54, "187,242,19"], [1.25, 0.9, 0.48, 50, "244,247,236"],
        ];
        for (const [dx, dy, off, r, c] of fw) firework(octx, sx + dx * 230 * s0, base - dy * 300 * s0, r * s0, ((t * 0.32 + off) % 1) * 1.25, c);
        for (let i = 0; i < 4; i++) {
          beam(octx, sx + (i - 1.5) * 110 * s0, base - 150 * s0, Math.PI + Math.sin(t * 0.6 + i * 1.6) * 0.35, vh * 0.55, vh * 0.18, i % 2 ? "187,242,19" : "244,247,236", 0.2);
        }
      }
      const s = Math.max(0.7, Math.min(1.2, vh / 800));
      ticketTram(octx, vw * 0.22, vh * ROAD + 4, s, p * (W - vw), t);
    };

    const loop = () => {
      draw((performance.now() - t0) / 1000);
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; update(); });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) loop();
    });
    let rw = innerWidth;
    const onResize = () => { if (Math.abs(innerWidth - rw) > 40 || !W) { rw = innerWidth; build(); } else update(); };

    build();
    io.observe(el);
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
    };
  }, [signs]);

  const cur = stages[stage];
  return (
    <section id={id} ref={sec} className="line">
      <div className="line-stage">
        <div className="line-world" ref={world} style={{ width: layout.W || undefined }}>
          <canvas ref={strip} className="line-canvas" aria-hidden="true" />
          {signs.map((g, i) => (
            <div key={g.label} className={`sign ${g.kind}`} style={{ left: layout.xs[i] ?? 0 }}>
              <span className="sign-no">{String(i + 1).padStart(2, "0")}</span>
              <div className="sign-board"><Icon id={g.icon} />{g.label}</div>
              <span className="sign-pole" />
            </div>
          ))}
        </div>
        <canvas ref={over} className="line-over" aria-hidden="true" />
        <div className="line-copy wrap">
          <h2>{title}</h2>
          <div className="line-dash" aria-hidden="true">{stages.map((_, i) => <i key={i} className={i <= stage ? "on" : ""} />)}</div>
          <p className="line-stage-name">{cur.roman} · {cur.name}</p>
          <p className="line-stage-text">{cur.text}</p>
        </div>
        <ol className="sr">
          {stages.map((s) => <li key={s.roman}>{s.roman} · {s.name}: {s.text}</li>)}
        </ol>
      </div>
    </section>
  );
}
