import { useEffect, useRef, useState } from "react";

type Kind = "stub" | "burst" | "round" | "pill" | "qr" | "tape" | "badge";
type S = { k: Kind; t: string; s?: string; c: string; w: number; h: number };

/** Stiker orisinal Nexuratix: tiket sobek, bintang, bulat, pil, QR, pita, lencana. */
const STICKERS: S[] = [
  { k: "stub", t: "ADMIT ONE", s: "NX · 2027", c: "lime", w: 170, h: 78 },
  { k: "burst", t: "NX!", c: "blue", w: 120, h: 120 },
  { k: "round", t: "Gas nonton!", c: "white", w: 112, h: 112 },
  { k: "pill", t: "PRESALE", c: "black", w: 150, h: 54 },
  { k: "qr", t: "SCAN ME", c: "white", w: 104, h: 124 },
  { k: "tape", t: "SOLD OUT? NGGAK DONG", c: "lime", w: 230, h: 46 },
  { k: "badge", t: "VIP", s: "backstage", c: "blue", w: 110, h: 110 },
  { k: "stub", t: "FESTIVAL", s: "GATE 3", c: "white", w: 160, h: 74 },
  { k: "burst", t: "D-7", c: "lime", w: 110, h: 110 },
  { k: "pill", t: "Jakarta ✦ Bandung", c: "white", w: 190, h: 50 },
  { k: "round", t: "10K", s: "night run", c: "lime", w: 100, h: 100 },
  { k: "tape", t: "QRIS · VA · E-WALLET", c: "blue", w: 220, h: 44 },
  { k: "stub", t: "STAND UP", s: "ROW B", c: "blue", w: 150, h: 70 },
  { k: "badge", t: "NEW", s: "drop", c: "white", w: 96, h: 96 },
  { k: "pill", t: "Bawa teman = poin", c: "lime", w: 190, h: 50 },
  { k: "burst", t: "GG!", c: "white", w: 104, h: 104 },
  { k: "qr", t: "E-TICKET", c: "lime", w: 96, h: 116 },
  { k: "round", t: "Mosh pit", c: "blue", w: 104, h: 104 },
];

function Sticker({ s }: { s: S }) {
  if (s.k === "burst") return <svg viewBox="-50 -50 100 100"><polygon points={Array.from({ length: 24 }, (_, i) => { const r = i % 2 ? 30 : 48; const a = (Math.PI * i) / 12; return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`; }).join(" ")} /><text y="7" textAnchor="middle">{s.t}</text></svg>;
  if (s.k === "qr") return <><i className="stk-qr">{Array.from({ length: 49 }, (_, i) => <b key={i} className={(i * 7 + (i >> 2)) % 3 ? "" : "f"} />)}</i><span>{s.t}</span></>;
  return <><span>{s.t}</span>{s.s && <small>{s.s}</small>}</>;
}

type Body = { x: number; y: number; vx: number; vy: number; a: number; va: number; r: number; w: number; h: number; el: HTMLElement };

/**
 * Lubang stiker: stiker jatuh saat bagian ini masuk layar, bertumpuk dengan fisika sederhana,
 * dan bisa diambil, dilempar, atau diklik untuk dijatuhkan ulang.
 */
export default function StickerPit({ title, sub }: { title: string; sub: string }) {
  const pit = useRef<HTMLDivElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const box = pit.current;
    if (!box) return;
    const els = Array.from(box.querySelectorAll<HTMLElement>(".stk"));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = box.clientWidth, H = box.clientHeight;
    const scale = () => Math.min(1, Math.max(0.62, W / 1100));
    let bodies: Body[] = [];
    const drop = (b: Body, i: number) => {
      b.x = b.r + Math.random() * (W - b.r * 2);
      b.y = -b.r - i * 70 - Math.random() * 120;
      b.vx = (Math.random() - 0.5) * 4; b.vy = 0;
      b.a = (Math.random() - 0.5) * 1.2; b.va = (Math.random() - 0.5) * 0.08;
    };
    const build = () => {
      const k = scale();
      bodies = els.map((el, i) => {
        const s = STICKERS[i];
        const w = s.w * k, h = s.h * k;
        el.style.width = `${w}px`; el.style.height = `${h}px`;
        const b: Body = { x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, w, h, r: Math.min(w, h) * 0.5 + Math.abs(w - h) * 0.22, el };
        drop(b, i);
        return b;
      });
    };
    build();

    let drag: { b: Body; ox: number; oy: number; px: number; py: number; t: number } | null = null;
    let running = false, raf = 0, idle = 0;
    const G = 0.55, F = 0.985;
    const step = () => {
      let moving = 0;
      for (const b of bodies) {
        if (drag?.b === b) continue;
        b.vy += G; b.vx *= F; b.vy *= F; b.va *= 0.96;
        b.x += b.vx; b.y += b.vy; b.a += b.va;
        if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.28; b.vx *= 0.86; b.va += b.vx * 0.004; }
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.5; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.5; }
      }
      // tumbukan lingkaran, tiga iterasi supaya tumpukan stabil
      for (let it = 0; it < 3; it++) for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
        const p = bodies[i], q = bodies[j];
        const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 0.01, m = p.r + q.r;
        if (d >= m) continue;
        const o = (m - d) / 2, nx = dx / d, ny = dy / d;
        const pd = drag?.b === p, qd = drag?.b === q;
        if (!pd) { p.x -= nx * o * (qd ? 2 : 1); p.y -= ny * o * (qd ? 2 : 1); }
        if (!qd) { q.x += nx * o * (pd ? 2 : 1); q.y += ny * o * (pd ? 2 : 1); }
        const rv = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
        if (rv < 0) { const j2 = -rv * 0.6; if (!pd) { p.vx -= nx * j2; p.vy -= ny * j2; } if (!qd) { q.vx += nx * j2; q.vy += ny * j2; } p.va -= ny * 0.004; q.va += ny * 0.004; }
      }
      for (const b of bodies) {
        if (Math.abs(b.vx) + Math.abs(b.vy) > 0.2) moving++;
        b.el.style.transform = `translate(${(b.x - b.w / 2).toFixed(1)}px,${(b.y - b.h / 2).toFixed(1)}px) rotate(${b.a.toFixed(3)}rad)`;
      }
      idle = moving || drag ? 0 : idle + 1;
      if (idle > 90) { running = false; return; }
      raf = requestAnimationFrame(step);
    };
    const go = () => { idle = 0; if (!running) { running = true; raf = requestAnimationFrame(step); } };

    // tumpukan langsung jadi kalau reduced motion
    const settle = () => { for (let i = 0; i < 600; i++) { /* simulasi cepat */ step(); cancelAnimationFrame(raf); } running = false; };

    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      box.classList.add("live");
      if (reduce) { idle = 0; settle(); } else go();
      io.disconnect();
    }, { threshold: 0.25 });
    io.observe(box);

    const pt = (e: PointerEvent) => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = (e: PointerEvent) => {
      const el = (e.target as Element).closest(".stk") as HTMLElement | null;
      const b = bodies.find((x) => x.el === el);
      if (!b) return;
      const [x, y] = pt(e);
      drag = { b, ox: b.x - x, oy: b.y - y, px: x, py: y, t: performance.now() };
      el!.classList.add("grab");
      box.setPointerCapture(e.pointerId);
      go();
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const [x, y] = pt(e);
      const b = drag.b, dt = Math.max(16, performance.now() - drag.t);
      b.vx = ((x - drag.px) / dt) * 16; b.vy = ((y - drag.py) / dt) * 16;
      b.va = b.vx * 0.006;
      b.x = Math.min(W - b.r, Math.max(b.r, x + drag.ox)); b.y = Math.min(H - b.r, y + drag.oy);
      b.a += b.va;
      drag.px = x; drag.py = y; drag.t = performance.now();
    };
    const up = () => { if (!drag) return; drag.b.el.classList.remove("grab"); drag = null; go(); };
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    const again = () => { bodies.forEach(drop); go(); };
    box.addEventListener("nx:again", again);
    const ro = new ResizeObserver(() => {
      const nw = box.clientWidth, nh = box.clientHeight;
      if (Math.abs(nw - W) < 40 && Math.abs(nh - H) < 40) return;
      W = nw; H = nh; build(); if (box.classList.contains("live")) (reduce ? settle() : go());
    });
    ro.observe(box);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); box.removeEventListener("nx:again", again); };
  }, []);

  return (
    <section className="pit-wrap wrap" aria-labelledby="pit-title">
      <div className="pit-card">
        <header className="pit-head">
          <div>
            <h2 id="pit-title">{title}</h2>
            <p>{sub}</p>
          </div>
          {sent ? (
            <p className="pit-ok" role="status">Siap! Kabar presale berikutnya meluncur ke inbox kamu (demo).</p>
          ) : (
            <form className="pit-form" onSubmit={(e) => { e.preventDefault(); setSent(true); pit.current?.dispatchEvent(new Event("nx:again")); }}>
              <label htmlFor="pit-mail" className="sr">Email</label>
              <input id="pit-mail" type="email" required placeholder="Email kamu" autoComplete="email" />
              <button type="submit" aria-label="Kirim">↗</button>
            </form>
          )}
        </header>
        <div className="pit" ref={pit}>
          <p className="pit-hint">Tarik &amp; lempar stikernya</p>
          {STICKERS.map((s, i) => (
            <div key={i} className={`stk stk-${s.k} c-${s.c}`} aria-hidden="true"><Sticker s={s} /></div>
          ))}
          <button type="button" className="pit-again" onClick={() => pit.current?.dispatchEvent(new Event("nx:again"))}>Jatuhkan lagi ✦</button>
        </div>
      </div>
    </section>
  );
}
