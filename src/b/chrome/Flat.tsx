import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { FULL_D } from "@/lib/logo";

/**
 * Ilustrasi vektor flat desain B (pengganti canvas piksel desain A).
 * Komposisi sama dengan A (panggung, layar, bianglala, kota, gate, kerumunan), digambar ulang
 * dengan bentuk datar bergaris hitam tebal: lime, putih, hitam, abu, aksen biru. Tanpa tekstur.
 * Semua dekoratif (aria-hidden). Animasi lewat CSS (b-flat.css): masuk bertahap saat terlihat (.on),
 * sorot lampu menyapu, bianglala berputar, kerumunan bergoyang, layer ikut kursor (--mx/--my).
 */

const K = "#000", W = "#fff", L = "#bbf213", G = "#d9d9d9", B = "#2588ff";
const S = { stroke: K, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/* Saat halaman di-scroll, animasi SVG dijeda sebentar (html.fl-scrolling) supaya tidak digambar ulang tiap frame. */
let scrollHooked = false;
function hookScroll() {
  if (scrollHooked || typeof window === "undefined") return;
  scrollHooked = true;
  let t = 0;
  addEventListener("scroll", () => {
    if (!t) document.documentElement.classList.add("fl-scrolling");
    clearTimeout(t);
    t = window.setTimeout(() => { document.documentElement.classList.remove("fl-scrolling"); t = 0; }, 180);
  }, { passive: true });
}

/** Kotak pembungkus: kelas .on saat terlihat + posisi pointer untuk parallax per layer. */
export function Flat({ className = "", vb, fit = "xMidYMax slice", children }: { className?: string; vb: string; fit?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    hookScroll();
    // .in: animasi masuk sekali saja (tidak diulang tiap keluar-masuk layar); .on: animasi loop jalan hanya saat terlihat
    const io = new IntersectionObserver(([e]) => { el.classList.toggle("on", e.isIntersecting); if (e.isIntersecting) el.classList.add("in"); }, { threshold: 0.15 });
    io.observe(el);
    if (matchMedia("(hover: none)").matches) return () => io.disconnect();
    let raf = 0;
    const mv = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      });
    };
    const out = () => { el.style.setProperty("--mx", "0"); el.style.setProperty("--my", "0"); };
    el.addEventListener("pointermove", mv);
    el.addEventListener("pointerleave", out);
    return () => { io.disconnect(); el.removeEventListener("pointermove", mv); el.removeEventListener("pointerleave", out); };
  }, []);
  return (
    <div ref={ref} className={`fl ${className}`} aria-hidden="true">
      <svg viewBox={vb} preserveAspectRatio={fit}>{children}</svg>
    </div>
  );
}

/** Layer dengan kedalaman parallax + urutan masuk. */
const Lay = ({ d = 1, i = 0, className = "", children }: { d?: number; i?: number; className?: string; children: ReactNode }) => (
  <g className={`fl-l ${className}`} style={{ "--d": d, "--i": i } as CSSProperties}><g className="fl-in">{children}</g></g>
);

function rng(seed: number) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

/** Deretan gedung datar (abu/putih) dengan jendela kecil. */
export function Skyline({ x0, x1, base, seed = 3, hMin = 90, hMax = 260 }: { x0: number; x1: number; base: number; seed?: number; hMin?: number; hMax?: number }) {
  const r = rng(seed);
  const out: ReactNode[] = [];
  let x = x0, k = 0;
  while (x < x1) {
    const w = 44 + Math.round(r() * 60), h = hMin + Math.round(r() * (hMax - hMin));
    const fill = r() > 0.55 ? W : G;
    const win: ReactNode[] = [];
    for (let yy = base - h + 18; yy < base - 24; yy += 26) for (let xx = x + 10; xx < x + w - 16; xx += 18) {
      const v = r();
      if (v > 0.45) win.push(<rect key={`${xx}-${yy}`} className={v > 0.9 ? "fl-blink" : ""} x={xx} y={yy} width={8} height={12} fill={v > 0.8 ? L : v > 0.7 ? B : K} style={{ "--i": (xx + yy) % 7 } as CSSProperties} />);
    }
    out.push(<g key={k++}><rect x={x} y={base - h} width={w} height={h} fill={fill} {...S} />{win}</g>);
    x += w - 4;
  }
  return <>{out}</>;
}

/** Bianglala: rangka berputar, kabin tetap tegak. */
function Wheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const n = 12;
  return (
    <g>
      <path d={`M${cx - r * 0.6} ${cy + r * 1.22} L${cx} ${cy} L${cx + r * 0.6} ${cy + r * 1.22}`} fill="none" {...S} strokeWidth={6} />
      <g className="fl-spin" style={{ transformOrigin: `${cx}px ${cy}px` }}>
        <circle cx={cx} cy={cy} r={r} fill="none" {...S} />
        <circle cx={cx} cy={cy} r={r * 0.9} fill="none" {...S} strokeWidth={2} />
        {Array.from({ length: n }, (_, i) => {
          const a = (i / n) * Math.PI * 2, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={x} y2={y} stroke={K} strokeWidth={2} />
              <g className="fl-cab" style={{ transformOrigin: `${x}px ${y}px` }}><rect x={x - 11} y={y - 4} width={22} height={18} rx={5} fill={i % 3 === 0 ? L : i % 3 === 1 ? W : B} {...S} strokeWidth={3} /></g>
            </g>
          );
        })}
      </g>
      <circle cx={cx} cy={cy} r={10} fill={L} {...S} />
    </g>
  );
}

/** Kerumunan: orang flat (kepala + badan), sebagian mengangkat HP yang berkedip. */
function Crowd({ x0, x1, y, seed = 5, scale = 1, fill = W }: { x0: number; x1: number; y: number; seed?: number; scale?: number; fill?: string }) {
  const r = rng(seed);
  const out: ReactNode[] = [];
  for (let x = x0, k = 0; x < x1; k++) {
    const s = scale * (0.85 + r() * 0.3), up = r() > 0.6, yy = y + r() * 10;
    out.push(
      <g key={k} className="fl-bob" style={{ "--i": k % 6 } as CSSProperties}>
        {up && <><line x1={x + 14 * s} y1={yy - 30 * s} x2={x + 26 * s} y2={yy - 70 * s} stroke={K} strokeWidth={5 * s} strokeLinecap="round" /><rect className="fl-blink" style={{ "--i": k % 5 } as CSSProperties} x={x + 19 * s} y={yy - 92 * s} width={14 * s} height={22 * s} rx={3} fill={k % 2 ? L : W} {...S} strokeWidth={3} /></>}
        <rect x={x - 22 * s} y={yy - 30 * s} width={44 * s} height={80 * s} rx={20 * s} fill={k % 4 === 1 ? L : k % 7 === 3 ? B : fill} {...S} />
        <circle cx={x} cy={yy - 52 * s} r={17 * s} fill={fill} {...S} />
      </g>,
    );
    x += 38 * scale + r() * 18;
  }
  return <>{out}</>;
}

/** Rangka truss: balok dengan zig-zag. */
function Truss({ x, y, w, h, v = false }: { x: number; y: number; w: number; h: number; v?: boolean }) {
  const n = Math.max(2, Math.round((v ? h : w) / 34));
  let d = "";
  for (let i = 0; i < n; i++) {
    if (v) { const a = y + (h / n) * i, b = y + (h / n) * (i + 1); d += `M${x} ${a} L${x + w} ${(a + b) / 2} L${x} ${b} `; }
    else { const a = x + (w / n) * i, b = x + (w / n) * (i + 1); d += `M${a} ${y + h} L${(a + b) / 2} ${y} L${b} ${y + h} `; }
  }
  return <g><rect x={x} y={y} width={w} height={h} fill={K} {...S} /><path d={d} fill="none" stroke={L} strokeWidth={2.5} /></g>;
}

/** Panggung utama: truss, layar lime dengan logo, dua panel samping, lampu, speaker. */
function StageRig({ x, y, w, h, line = "SEE YOU AT THE GATE" }: { x: number; y: number; w: number; h: number; line?: string }) {
  const tb = 40, sw = 46, sx = x + sw + 30, sW = w - 2 * (sw + 30);
  const scW = sW * 0.62, scX = x + (w - scW) / 2, scY = y + tb + 46, scH = h * 0.5;
  const pW = (sW - scW) / 2 - 22;
  const lw = scW * 0.74, ls = lw / 700;
  return (
    <g>
      <rect x={x + sw} y={y + tb} width={w - 2 * sw} height={h - tb} fill="#111" {...S} />
      {/* layar utama */}
      <rect x={scX} y={scY} width={scW} height={scH} rx={10} fill={L} {...S} strokeWidth={5} />
      <g transform={`translate(${scX + (scW - lw) / 2} ${scY + scH * 0.36 - 67 * ls}) scale(${ls})`}><path d={FULL_D} fill={K} /></g>
      <text x={scX + scW / 2} y={scY + scH * 0.8} textAnchor="middle" className="fl-mono" fontSize={scH * 0.1} fill={K}>{line}</text>
      <rect className="fl-eq" x={scX + 16} y={scY + scH - 16} width={scW - 32} height={6} rx={3} fill={K} />
      {/* panel samping */}
      <g>
        <rect x={sx + 6} y={scY + 18} width={pW} height={scH - 36} rx={8} fill={B} {...S} />
        <text transform={`translate(${sx + 6 + pW / 2 + 9} ${scY + scH / 2}) rotate(-90)`} textAnchor="middle" className="fl-mono b" fontSize={Math.min(20, pW * 0.3)} fill={W}>NEXURAVERSE</text>
        <rect x={sx + sW - pW - 6} y={scY + 18} width={pW} height={scH - 36} rx={8} fill={W} {...S} />
        <text transform={`translate(${sx + sW - 6 - pW / 2 + 9} ${scY + scH / 2}) rotate(-90)`} textAnchor="middle" className="fl-mono b" fontSize={Math.min(18, pW * 0.27)} fill={K}>EVENT PARTNER</text>
      </g>
      {/* speaker */}
      {[x + sw + 14, x + w - sw - 74].map((sx2) => (
        <g key={sx2}><rect x={sx2} y={y + h - 96} width={60} height={92} rx={6} fill={K} stroke={W} strokeWidth={3} /><circle cx={sx2 + 30} cy={y + h - 70} r={14} fill="none" stroke={L} strokeWidth={3} /><circle cx={sx2 + 30} cy={y + h - 28} r={10} fill="none" stroke={W} strokeWidth={3} /></g>
      ))}
      <Truss x={x} y={y} w={w} h={tb} />
      <Truss x={x} y={y + tb} w={sw} h={h - tb} v />
      <Truss x={x + w - sw} y={y + tb} w={sw} h={h - tb} v />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} className="fl-blink" style={{ "--i": i } as CSSProperties} cx={x + 70 + ((w - 140) / 8) * i} cy={y + tb + 10} r={7} fill={i % 2 ? W : L} {...S} strokeWidth={3} />)}
      <rect x={x - 30} y={y + h} width={w + 60} height={26} rx={4} fill={K} {...S} />
      <rect x={x - 30} y={y + h} width={w + 60} height={7} fill={L} />
    </g>
  );
}

/** Sorot lampu dari atas truss, menyapu kiri-kanan. */
function Beams({ pts, top }: { pts: number[]; top: number }) {
  return (
    <g>
      {pts.map((px, i) => (
        <polygon key={i} className="fl-beam" style={{ transformOrigin: `${px}px ${top}px`, "--i": i } as CSSProperties} points={`${px - 10},${top} ${px + 10},${top} ${px + 150 + i * 30},${top - 900} ${px - 150 - i * 30},${top - 900}`} fill={i % 3 === 1 ? B : W} opacity={i % 3 === 1 ? 0.28 : 0.5} />
      ))}
    </g>
  );
}

const Dots = ({ id, op = 0.13 }: { id: string; op?: number }) => (
  <defs><pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill={K} opacity={op} /></pattern></defs>
);
const Star = ({ x, y, r, fill = K }: { x: number; y: number; r: number; fill?: string }) => (
  <path className="fl-twinkle" d={`M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28}Z`} fill={fill} {...S} strokeWidth={3} />
);

/**
 * Panggung konser besar (referensi: atap lengkung bertingkat, layar LED tengah + layar sayap, lampu sorot).
 * cx = tengah, base = lantai panggung, w = lebar total. Teks layar tengah lewat `line`.
 */
function ConcertRig({ cx, base, w, line }: { cx: number; base: number; w: number; line: string }) {
  const u = w / 1000, yS = base - 360 * u, rx = w / 2, ry = 240 * u;
  const arc = (k: number, dy = 0) => `M${cx - rx * k} ${yS + dy} A ${rx * k} ${ry * k} 0 0 1 ${cx + rx * k} ${yS + dy}`;
  const mW = 360 * u, mH = 200 * u, mX = cx - mW / 2, mY = yS + 30 * u;
  const lw = mW * 0.72, ls = lw / 700;
  const wing = (side: -1 | 1) => {
    const xi = cx + side * 250 * u, xo = cx + side * 430 * u;
    return `${xi},${yS + 40 * u} ${xo},${yS + 10 * u} ${xo},${yS + 250 * u} ${xi},${yS + 220 * u}`;
  };
  const ribs = Array.from({ length: 11 }, (_, i) => {
    const a = Math.PI * (0.08 + (i / 10) * 0.84);
    return <line key={i} x1={cx - Math.cos(a) * rx * 0.72} y1={yS - Math.sin(a) * ry * 0.72} x2={cx - Math.cos(a) * rx} y2={yS - Math.sin(a) * ry} stroke={L} strokeWidth={3 * u + 1} />;
  });
  const bulbs = Array.from({ length: 15 }, (_, i) => {
    const a = Math.PI * (0.06 + (i / 14) * 0.88);
    return <circle key={i} className="fl-blink" style={{ "--i": i % 6 } as CSSProperties} cx={cx - Math.cos(a) * rx * 1.0} cy={yS - Math.sin(a) * ry * 1.0} r={9 * u + 2} fill={i % 3 === 1 ? B : i % 2 ? W : L} {...S} strokeWidth={3} />;
  });
  return (
    <g>
      {/* dinding belakang di bawah atap */}
      <path d={`${arc(0.94)} V${base} H${cx - rx * 0.94}Z`} fill="#111" {...S} />
      {/* atap lengkung bertingkat */}
      <path d={arc(1)} fill="none" stroke={K} strokeWidth={34 * u + 6} />
      {ribs}
      <path d={arc(0.86)} fill="none" stroke={K} strokeWidth={14 * u + 4} />
      <path d={arc(0.72)} fill="none" stroke={K} strokeWidth={22 * u + 4} />
      <path d={arc(0.72)} fill="none" stroke={L} strokeWidth={3} strokeDasharray="10 12" />
      {bulbs}
      {/* menara samping */}
      <Truss x={cx - rx} y={yS} w={46 * u} h={base - yS} v />
      <Truss x={cx + rx - 46 * u} y={yS} w={46 * u} h={base - yS} v />
      {/* layar atas (pola titik) */}
      <rect x={cx - 80 * u} y={yS - 150 * u} width={160 * u} height={110 * u} rx={8 * u} fill={K} stroke={L} strokeWidth={3} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} className="fl-blink" style={{ "--i": i % 7 } as CSSProperties} x={cx - 66 * u + (i % 6) * 22 * u} y={yS - 136 * u + Math.floor(i / 6) * 22 * u} width={14 * u} height={14 * u} fill={(i * 7) % 5 < 2 ? L : (i * 3) % 4 === 0 ? B : "#2a2d26"} />)}
      {/* sayap LED */}
      <polygon points={wing(-1)} fill={B} {...S} strokeWidth={5} />
      <text x={cx - 340 * u} y={yS + 118 * u} textAnchor="middle" className="fl-disp" fontSize={26 * u} fill={W}><tspan x={cx - 340 * u}>NEXURA</tspan><tspan x={cx - 340 * u} dy={34 * u}>VERSE</tspan></text>
      <polygon points={wing(1)} fill={W} {...S} strokeWidth={5} />
      <text x={cx + 340 * u} y={yS + 118 * u} textAnchor="middle" className="fl-disp" fontSize={26 * u} fill={K}><tspan x={cx + 340 * u}>EVENT</tspan><tspan x={cx + 340 * u} dy={34 * u}>PARTNER</tspan></text>
      {/* layar kecil penyambung */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <rect x={cx + sd * 215 * u - 30 * u} y={yS + 60 * u} width={60 * u} height={150 * u} rx={6 * u} fill={K} stroke={W} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => <rect key={k} className="fl-eq" style={{ animationDelay: `${-k * 0.3 - (sd + 1) * 0.2}s` } as CSSProperties} x={cx + sd * 215 * u - 20 * u} y={yS + 80 * u + k * 30 * u} width={40 * u} height={10 * u} rx={4 * u} fill={k % 2 ? L : W} />)}
        </g>
      ))}
      {/* layar utama */}
      <rect x={mX} y={mY} width={mW} height={mH} rx={12 * u} fill={L} {...S} strokeWidth={6} />
      <g transform={`translate(${mX + (mW - lw) / 2} ${mY + mH * 0.36 - 67 * ls}) scale(${ls})`}><path d={FULL_D} fill={K} /></g>
      <text x={cx} y={mY + mH * 0.8} textAnchor="middle" className="fl-mono" fontSize={mH * 0.1} fill={K}>{line}</text>
      <rect className="fl-eq" x={mX + 20 * u} y={mY + mH - 20 * u} width={mW - 40 * u} height={7 * u} rx={3} fill={K} />
      {/* speaker gantung */}
      {[-1, 1].map((sd) => <g key={`sp${sd}`}>{[0, 1, 2, 3].map((k) => <rect key={k} x={cx + sd * 455 * u - 22 * u + sd * k * 3 * u} y={yS + 20 * u + k * 34 * u} width={44 * u} height={30 * u} rx={4 * u} fill={K} stroke={W} strokeWidth={2.5} />)}</g>)}
      {/* lantai panggung + tangga runway */}
      <rect x={cx - rx - 20 * u} y={base} width={w + 40 * u} height={34 * u} rx={4} fill={K} {...S} />
      <rect x={cx - rx - 20 * u} y={base} width={w + 40 * u} height={8 * u} fill={L} />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} className="fl-blink" style={{ "--i": i % 5 } as CSSProperties} cx={cx - rx + 20 * u + i * (w - 40 * u) / 11} cy={base + 22 * u} r={4 * u + 1} fill={i % 2 ? W : L} />)}
    </g>
  );
}

/** Sorot lampu dari atap ke arah penonton (bersilang), menyapu pelan. */
function DownBeams({ pts, y0, y1 }: { pts: [number, number][]; y0?: number; y1: number }) {
  return (
    <g>
      {pts.map(([px, tx], i) => (
        <polygon key={i} className="fl-beam" style={{ transformOrigin: `${px}px ${y0 ?? 0}px`, "--i": i } as CSSProperties} points={`${px - 8},${y0} ${px + 8},${y0} ${tx + 90},${y1} ${tx - 90},${y1}`} fill={i % 2 ? B : W} opacity={i % 2 ? 0.34 : 0.26} />
      ))}
    </g>
  );
}

/** Hero home: panggung konser besar di tengah kota dengan bianglala & kerumunan. */
export function StageScene({ className = "" }: { className?: string }) {
  return (
    <Flat className={`fl-stage ${className}`} vb="0 0 1600 900">
      <Dots id="fdots" />
      <rect width="1600" height="900" fill={L} />
      <rect width="1600" height="900" fill="url(#fdots)" />
      <Lay d={0.3} i={0}><circle cx="1480" cy="120" r="62" fill={W} {...S} /><circle cx="1498" cy="104" r="11" fill={G} /><circle cx="1462" cy="140" r="7" fill={G} /><Star x={120} y={110} r={20} fill={W} /><Star x={1250} y={40} r={14} fill={B} /><Star x={330} y={60} r={12} /></Lay>
      <Lay d={0.6} i={1}><Skyline x0={-10} x1={300} base={690} seed={11} hMin={120} hMax={240} /><Skyline x0={1300} x1={1620} base={690} seed={23} hMin={120} hMax={240} /></Lay>
      <Lay d={0.75} i={2}><Wheel cx={150} cy={430} r={120} /></Lay>
      <Lay d={1} i={3}><ConcertRig cx={800} base={672} w={1080} line="BUILD YOUR BEST STAGE" /></Lay>
      <Lay d={1.2} i={4}><path d="M0 706 H1600 V900 H0Z" fill={K} /><path d="M700 706 L900 706 L960 900 L640 900Z" fill="#1d1f1a" /><path d="M800 712 V900" stroke={L} strokeWidth={3} strokeDasharray="14 14" /></Lay>
      <Lay d={1.1} i={5} className="fl-beams"><DownBeams pts={[[560, 980], [700, 420], [900, 1180], [1040, 620]]} y0={150} y1={780} /></Lay>
      <Lay d={1.6} i={6}><Crowd x0={10} x1={610} y={792} seed={7} scale={1.05} /><Crowd x0={990} x1={1620} y={792} seed={9} scale={1.05} /></Lay>
    </Flat>
  );
}

type Fan = { x: number; s: number; y: number; up: boolean; k: number };
function fans(x0: number, x1: number, y: number, seed: number, scale: number) {
  const r = rng(seed), out: Fan[] = [];
  for (let x = x0, k = 0; x < x1; k++) { const s = scale * (0.85 + r() * 0.3); out.push({ x, s, y: y + r() * 10, up: r() > 0.6, k }); x += 38 * scale + r() * 18; }
  return out;
}

/** Footer: panggung konser + gerbang GATE. Mini game: klik penonton, dia jalan masuk gate & tiketnya di-scan. */
export function GateScene({ className = "" }: { className?: string }) {
  const [walk, setWalk] = useState<Record<string, number>>({});
  const [inside, setInside] = useState(0);
  const crowd = [...fans(-30, 600, 738, 17, 0.95).map((f) => ({ ...f, id: `l${f.k}` })), ...fans(1010, 1640, 738, 13, 0.95).map((f) => ({ ...f, id: `r${f.k}` }))];
  const go = (id: string) => {
    if (walk[id]) return;
    setWalk((w) => ({ ...w, [id]: 1 }));
    setTimeout(() => setInside((n) => n + 1), 1500);
    setTimeout(() => setWalk((w) => { const n = { ...w }; delete n[id]; return n; }), 4200);
  };
  return (
    <Flat className={`fl-gate ${className}`} vb="0 0 1600 760">
      <Dots id="gdots" />
      <rect width="1600" height="760" fill={L} />
      <rect width="1600" height="760" fill="url(#gdots)" />
      <Lay d={0.3} i={0}><Star x={150} y={90} r={18} fill={W} /><Star x={1470} y={110} r={22} fill={B} /><Star x={1340} y={40} r={12} /></Lay>
      <Lay d={0.6} i={1}><Skyline x0={-10} x1={380} base={540} seed={31} hMin={110} hMax={220} /><Skyline x0={1220} x1={1620} base={540} seed={41} hMin={110} hMax={220} /></Lay>
      <Lay d={1} i={2}><ConcertRig cx={800} base={520} w={820} line="SEE YOU AT THE GATE!" /></Lay>
      <Lay d={1.1} i={3}><path d="M0 554 H1600 V760 H0Z" fill={K} /><path d="M0 640 H1600 M0 700 H1600" stroke={L} strokeWidth={2} strokeDasharray="10 14" /></Lay>
      <Lay d={1.05} i={3} className="fl-beams"><DownBeams pts={[[640, 1000], [960, 600]]} y0={140} y1={700} /></Lay>
      <Lay d={1.3} i={4}>
        <rect x={622} y={560} width={22} height={170} fill={W} {...S} />
        <rect x={956} y={560} width={22} height={170} fill={W} {...S} />
        <g className="fl-gatebar">
          <rect x={590} y={520} width={420} height={92} rx={12} fill={L} {...S} strokeWidth={5} />
          <line x1={880} y1={530} x2={880} y2={602} stroke={K} strokeWidth={3} strokeDasharray="6 7" />
          <text x={735} y={582} textAnchor="middle" className="fl-disp" fontSize={54} fill={K}>GATE</text>
          <circle cx={945} cy={566} r={20} fill={K} className={inside ? "fl-scan" : ""} key={inside} />
          <path d="M937 566l6 6 11-12" stroke={L} strokeWidth={3.5} fill="none" />
        </g>
        <g className="fl-count"><rect x={700} y={470} width={200} height={40} rx={20} fill={K} {...S} /><text x={800} y={497} textAnchor="middle" className="fl-mono" fontSize={17} fill={L}>{`IN · ${String(inside).padStart(3, "0")}`}</text></g>
      </Lay>
      <Lay d={1.6} i={5}>
        <g className="fl-queue">
          {crowd.map((f) => {
            const w = !!walk[f.id];
            return (
              <g key={f.id} className={`fl-fan${w ? " walk" : ""}`} style={{ "--dx": `${800 - f.x}px` } as CSSProperties} onClick={() => go(f.id)}>
                <g className="fl-bob" style={{ "--i": f.k % 6 } as CSSProperties}>
                  {f.up && <><line x1={f.x + 14 * f.s} y1={f.y - 30 * f.s} x2={f.x + 26 * f.s} y2={f.y - 70 * f.s} stroke={K} strokeWidth={5 * f.s} strokeLinecap="round" /><rect x={f.x + 19 * f.s} y={f.y - 92 * f.s} width={14 * f.s} height={22 * f.s} rx={3} fill={f.k % 2 ? L : W} {...S} strokeWidth={3} /></>}
                  <rect x={f.x - 22 * f.s} y={f.y - 30 * f.s} width={44 * f.s} height={80 * f.s} rx={20 * f.s} fill={f.k % 4 === 1 ? L : f.k % 7 === 3 ? B : W} {...S} />
                  <circle cx={f.x} cy={f.y - 52 * f.s} r={17 * f.s} fill={W} {...S} />
                  {w && <rect x={f.x - 16} y={f.y - 120} width={32} height={18} rx={4} fill={L} {...S} strokeWidth={3} />}
                </g>
              </g>
            );
          })}
        </g>
      </Lay>
    </Flat>
  );
}

/** Kartu "Buy Tickets": arena konser malam dengan layar, sorot lampu, kerumunan. */
export function ArenaScene({ className = "" }: { className?: string }) {
  return (
    <Flat className={`fl-arena ${className}`} vb="0 0 800 460">
      <rect width="800" height="460" fill={K} />
      <Lay d={0.3} i={0}><Star x={90} y={70} r={10} fill={L} /><Star x={700} y={50} r={12} fill={W} /><Star x={620} y={120} r={7} fill={B} /></Lay>
      <Lay d={0.5} i={1} className="fl-beams"><Beams pts={[300, 400, 500]} top={230} /></Lay>
      <Lay d={0.7} i={2}><Skyline x0={-10} x1={230} base={330} seed={5} hMin={60} hMax={150} /><Skyline x0={580} x1={820} base={330} seed={9} hMin={60} hMax={150} /></Lay>
      <Lay d={1} i={3}><path d="M190 340 Q 400 170 610 340Z" fill={G} {...S} /><rect x={250} y={250} width={300} height={70} rx={8} fill={L} {...S} /><text x={400} y={296} textAnchor="middle" className="fl-disp" fontSize={27} fill={K}>LIVE TONIGHT</text></Lay>
      <Lay d={1.4} i={4}><path d="M0 340 H800 V460 H0Z" fill={L} {...S} /><Crowd x0={0} x1={820} y={440} seed={3} scale={0.8} /></Lay>
    </Flat>
  );
}

/** Kartu "Build Your Event": rangka panggung dibangun, crane, kerucut, pekerja. */
export function BuildScene({ className = "" }: { className?: string }) {
  return (
    <Flat className={`fl-build ${className}`} vb="0 0 800 460">
      <Dots id="bdots" op={0.18} />
      <rect width="800" height="460" fill={W} />
      <rect width="800" height="460" fill="url(#bdots)" />
      <Lay d={0.4} i={0}><circle cx={110} cy={90} r={46} fill={L} {...S} /></Lay>
      <Lay d={0.8} i={1}>
        {/* crane */}
        <rect x={610} y={70} width={22} height={290} fill={B} {...S} />
        <g className="fl-crane" style={{ transformOrigin: "621px 70px" }}>
          <rect x={250} y={58} width={430} height={18} fill={B} {...S} />
          <rect x={656} y={46} width={40} height={40} fill={K} {...S} />
          <g className="fl-hook"><line x1={330} y1={76} x2={330} y2={170} stroke={K} strokeWidth={3} /><rect x={300} y={170} width={60} height={34} rx={4} fill={L} {...S} /></g>
        </g>
      </Lay>
      <Lay d={1} i={2}>
        <Truss x={160} y={200} w={420} h={22} />
        <Truss x={160} y={222} w={22} h={138} v />
        <Truss x={558} y={222} w={22} h={138} v />
        <rect className="fl-progress" x={220} y={250} width={300} height={60} rx={8} fill={W} {...S} />
        <rect className="fl-progress-bar" x={232} y={290} width={276} height={10} rx={5} fill={L} style={{ transformOrigin: "232px 0" }} />
        <text x={370} y={278} textAnchor="middle" className="fl-mono b" fontSize={17} fill={K}>BUILD IN PROGRESS</text>
      </Lay>
      <Lay d={1.3} i={3}>
        <path d="M0 360 H800 V460 H0Z" fill={K} />
        {[120, 640, 700].map((cx) => <path key={cx} d={`M${cx - 18} 360 L${cx} 318 L${cx + 18} 360Z`} fill={L} {...S} />)}
        <Crowd x0={250} x1={520} y={420} seed={21} scale={0.7} fill={L} />
      </Lay>
    </Flat>
  );
}

/* ── kota untuk "Bagaimana Nexuraverse tumbuh" ─────────────────────────────── */
/* Layout sama dengan A: tiap tahap punya landmark Indonesia sendiri. Semua bangunan maks ±300 unit
   (dari 560) supaya langit di atasnya bebas untuk papan fitur dan tidak menabrak judul. */

/** Deretan gedung yang melompati area landmark (skip: [x, radius]). */
function Row({ x0, x1, base, seed, hMin, hMax, skip, house = false }: { x0: number; x1: number; base: number; seed: number; hMin: number; hMax: number; skip: [number, number][]; house?: boolean }) {
  const r = rng(seed), out: ReactNode[] = [];
  for (let x = x0, k = 0; x < x1; k++) {
    const w = house ? 56 + r() * 30 : 44 + Math.round(r() * 56), h = hMin + Math.round(r() * (hMax - hMin));
    const hit = skip.some(([c, rad]) => x + w > c - rad && x < c + rad);
    if (!hit) {
      if (house) {
        out.push(<g key={k}><rect x={x} y={base - h} width={w} height={h} fill={k % 3 ? W : G} {...S} /><path d={`M${x - 8} ${base - h} L${x + w / 2} ${base - h - h * 0.7} L${x + w + 8} ${base - h}Z`} fill={k % 2 ? K : L} {...S} /><rect x={x + w / 2 - 8} y={base - 26} width={16} height={26} fill={K} /></g>);
      } else {
        const fill = r() > 0.55 ? W : G, win: ReactNode[] = [];
        for (let yy = base - h + 16; yy < base - 22; yy += 24) for (let xx = x + 9; xx < x + w - 14; xx += 17) { const v = r(); if (v > 0.45) win.push(<rect key={`${xx}-${yy}`} className={v > 0.92 ? "fl-blink" : ""} x={xx} y={yy} width={7} height={11} fill={v > 0.8 ? L : v > 0.7 ? B : K} style={{ "--i": (xx + yy) % 7 } as CSSProperties} />); }
        out.push(<g key={k}><rect x={x} y={base - h} width={w} height={h} fill={fill} {...S} />{win}</g>);
      }
    }
    x += w + (house ? 18 + r() * 28 : -4 + r() * 6);
  }
  return <>{out}</>;
}

const Tag = ({ x, y, w, label, fill = L, color = K }: { x: number; y: number; w: number; label: string; fill?: string; color?: string }) => (
  <g><rect x={x - w / 2} y={y} width={w} height={38} rx={8} fill={fill} {...S} /><text x={x} y={y + 26} textAnchor="middle" className="fl-disp" fontSize={20} fill={color}>{label}</text></g>
);

/** Candi Bentar (gapura Bali): dua menara bertingkat terbelah. */
function CandiBentar({ x, base }: { x: number; base: number }) {
  const half = (sd: 1 | -1) => {
    const g = 16, o = x + sd * g, steps = [[70, 40], [58, 40], [46, 36], [34, 34], [22, 30], [12, 26]];
    let y = base, d = `M${o} ${base}`;
    steps.forEach(([w, h]) => { d += ` H${o + sd * w} V${y - h}`; y -= h; });
    d += ` H${o}Z`;
    return <path d={d} fill={G} {...S} />;
  };
  return <g>{half(-1)}{half(1)}<rect x={x - 90} y={base - 10} width={180} height={10} fill={K} /><circle cx={x - 40} cy={base - 120} r={8} fill={L} {...S} strokeWidth={3} /><circle cx={x + 40} cy={base - 120} r={8} fill={L} {...S} strokeWidth={3} /></g>;
}

/** Jam Gadang: menara jam dengan atap gonjong Minang. */
function JamGadang({ x, base }: { x: number; base: number }) {
  const top = base - 200;
  return (
    <g>
      <rect x={x - 32} y={top} width={64} height={200} fill={W} {...S} />
      <rect x={x - 42} y={base - 40} width={84} height={40} fill={G} {...S} />
      {[0, 1, 2].map((k) => <rect key={k} x={x - 10} y={top + 90 + k * 30} width={20} height={16} fill={K} />)}
      <circle cx={x} cy={top + 42} r={22} fill={L} {...S} />
      <path d={`M${x} ${top + 30} V${top + 42} H${x + 10}`} stroke={K} strokeWidth={3} fill="none" />
      <path d={`M${x - 58} ${top - 6} Q ${x - 40} ${top - 18} ${x - 30} ${top - 40} Q ${x} ${top - 20} ${x + 30} ${top - 40} Q ${x + 40} ${top - 18} ${x + 58} ${top - 6} L${x + 40} ${top + 2} H${x - 40}Z`} fill={K} {...S} />
      <path d={`M${x} ${top - 26} L${x} ${top - 70}`} stroke={K} strokeWidth={4} />
      <path d={`M${x - 26} ${top - 46} Q ${x} ${top - 36} ${x + 26} ${top - 46} L${x + 16} ${top - 70} Q ${x} ${top - 56} ${x - 16} ${top - 70}Z`} fill={K} {...S} />
    </g>
  );
}

/** Gedung Sate: bangunan lebar + menara tengah bertingkat dengan "tusuk sate". */
function GedungSate({ x, base }: { x: number; base: number }) {
  return (
    <g>
      <rect x={x - 170} y={base - 90} width={340} height={90} fill={W} {...S} />
      <path d={`M${x - 180} ${base - 90} L${x - 150} ${base - 116} H${x + 150} L${x + 180} ${base - 90}Z`} fill={K} {...S} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x - 150 + i * 34} y={base - 70} width={14} height={40} rx={7} fill={i === 4 ? L : K} />)}
      <rect x={x - 36} y={base - 170} width={72} height={60} fill={W} {...S} />
      <path d={`M${x - 52} ${base - 168} L${x} ${base - 214} L${x + 52} ${base - 168}Z`} fill={K} {...S} />
      <path d={`M${x - 34} ${base - 196} L${x} ${base - 236} L${x + 34} ${base - 196}Z`} fill={K} {...S} />
      <line x1={x} y1={base - 236} x2={x} y2={base - 296} stroke={K} strokeWidth={4} />
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cx={x} cy={base - 246 - k * 9} r={k % 2 ? 4 : 5} fill={k % 2 ? L : K} />)}
      <circle cx={x} cy={base - 140} r={12} fill={L} {...S} strokeWidth={3} />
    </g>
  );
}

function Gor({ x, base }: { x: number; base: number }) {
  return <g><path d={`M${x - 120} ${base} V${base - 70} Q ${x} ${base - 150} ${x + 120} ${base - 70} V${base}Z`} fill={G} {...S} />{[-80, -40, 0, 40, 80].map((d) => <line key={d} x1={x + d} y1={base - 4} x2={x + d} y2={base - 96 + Math.abs(d) * 0.3} stroke={K} strokeWidth={2} />)}<Tag x={x} y={base - 66} w={90} label="GOR" fill={W} /></g>;
}

function TrussStage({ x, base, w, h, label }: { x: number; base: number; w: number; h: number; label: string }) {
  return (
    <g>
      <rect x={x - w / 2 + 20} y={base - h} width={w - 40} height={h} fill="#111" {...S} />
      <Truss x={x - w / 2} y={base - h - 24} w={w} h={24} />
      <Truss x={x - w / 2} y={base - h} w={20} h={h} v />
      <Truss x={x + w / 2 - 20} y={base - h} w={20} h={h} v />
      <rect x={x - w / 2 + 36} y={base - h + 16} width={w - 72} height={h * 0.5} rx={6} fill={L} {...S} />
      <text x={x} y={base - h + 16 + h * 0.32} textAnchor="middle" className="fl-disp" fontSize={Math.min(26, (w - 90) / label.length * 1.3)} fill={K}>{label}</text>
      {Array.from({ length: 5 }, (_, i) => <circle key={i} className="fl-blink" style={{ "--i": i } as CSSProperties} cx={x - w / 2 + 30 + ((w - 60) / 4) * i} cy={base - h - 12} r={5} fill={i % 2 ? W : L} />)}
    </g>
  );
}

/** Jembatan Suramadu: dua pilon dengan kabel kipas. */
function Suramadu({ x0, x1, base }: { x0: number; x1: number; base: number }) {
  const dy = base - 70, p1 = x0 + (x1 - x0) * 0.3, p2 = x0 + (x1 - x0) * 0.7, top = base - 250;
  const cables: ReactNode[] = [];
  [p1, p2].forEach((p, j) => { for (let k = 1; k <= 6; k++) { cables.push(<line key={`${j}a${k}`} x1={p} y1={top + 14 + k * 8} x2={p - k * 26} y2={dy} stroke={K} strokeWidth={2} />, <line key={`${j}b${k}`} x1={p} y1={top + 14 + k * 8} x2={p + k * 26} y2={dy} stroke={K} strokeWidth={2} />); } });
  return (
    <g>
      <path d={`M${x0} ${base} H${x1} V${base - 30} H${x0}Z`} fill={B} opacity={0.5} />
      {cables}
      {[p1, p2].map((p) => <path key={p} d={`M${p - 22} ${base} L${p - 6} ${top} H${p + 6} L${p + 22} ${base}Z M${p - 14} ${dy - 40} H${p + 14}`} fill={W} {...S} />)}
      <rect x={x0} y={dy} width={x1 - x0} height={16} fill={L} {...S} />
      {Array.from({ length: Math.floor((x1 - x0) / 60) }, (_, i) => <rect key={i} x={x0 + 20 + i * 60} y={dy + 16} width={10} height={base - dy - 16} fill={K} />)}
    </g>
  );
}

function ExpoHall({ x, base }: { x: number; base: number }) {
  const w = 260;
  let roof = `M${x - w / 2} ${base - 80}`;
  for (let i = 0; i < 6; i++) roof += ` L${x - w / 2 + (w / 6) * (i + 0.5)} ${base - 116} L${x - w / 2 + (w / 6) * (i + 1)} ${base - 80}`;
  return <g><rect x={x - w / 2} y={base - 80} width={w} height={80} fill={W} {...S} /><path d={`${roof}Z`} fill={B} {...S} /><rect x={x - w / 2 + 16} y={base - 46} width={w - 32} height={10} fill={K} /><Tag x={x} y={base - 74} w={110} label="EXPO" /></g>;
}

/** Monas: pelataran, cawan, tugu meruncing, lidah api lime. */
function Monas({ x, base }: { x: number; base: number }) {
  return (
    <g>
      <rect x={x - 90} y={base - 26} width={180} height={26} fill={G} {...S} />
      <path d={`M${x - 60} ${base - 26} L${x - 40} ${base - 70} H${x + 40} L${x + 60} ${base - 26}Z`} fill={W} {...S} />
      <path d={`M${x - 14} ${base - 70} L${x - 8} ${base - 260} H${x + 8} L${x + 14} ${base - 70}Z`} fill={W} {...S} />
      <rect x={x - 12} y={base - 272} width={24} height={14} fill={K} {...S} strokeWidth={3} />
      <path className="fl-flame" d={`M${x} ${base - 316} Q ${x + 16} ${base - 292} ${x + 8} ${base - 274} H${x - 8} Q ${x - 16} ${base - 292} ${x} ${base - 316}Z`} fill={L} {...S} strokeWidth={3} />
    </g>
  );
}

function Stadium({ x, base }: { x: number; base: number }) {
  return (
    <g>
      {[-110, 110].map((d) => <g key={d}><line x1={x + d} y1={base - 60} x2={x + d} y2={base - 170} stroke={K} strokeWidth={4} /><rect className="fl-blink" style={{ "--i": d > 0 ? 2 : 0 } as CSSProperties} x={x + d - 18} y={base - 186} width={36} height={18} rx={3} fill={W} {...S} strokeWidth={3} /></g>)}
      <path d={`M${x - 140} ${base} V${base - 60} Q ${x} ${base - 120} ${x + 140} ${base - 60} V${base}Z`} fill={W} {...S} />
      <path d={`M${x - 140} ${base - 40} Q ${x} ${base - 96} ${x + 140} ${base - 40}`} fill="none" stroke={B} strokeWidth={8} />
      <path d={`M${x - 140} ${base - 20} Q ${x} ${base - 70} ${x + 140} ${base - 20}`} fill="none" stroke={L} strokeWidth={8} />
    </g>
  );
}

function Firework({ x, y, r, fill, i }: { x: number; y: number; r: number; fill: string; i: number }) {
  return <g className="fl-fw" style={{ transformOrigin: `${x}px ${y}px`, "--i": i } as CSSProperties}>{Array.from({ length: 10 }, (_, k) => { const a = (k / 10) * Math.PI * 2; return <line key={k} x1={x + Math.cos(a) * r * 0.35} y1={y + Math.sin(a) * r * 0.35} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={fill} strokeWidth={5} strokeLinecap="round" />; })}<circle cx={x} cy={y} r={6} fill={fill} /></g>;
}

export function CityStrip({ w, h, stage, seed }: { w: number; h: number; stage: number; seed: number }) {
  const base = h - 120;
  const parts: ReactNode[] = [];
  // lapisan belakang: deretan gedung pudar di seluruh lebar (seperti A), landmark tetap di depan
  parts.push(<g key="back" opacity={0.35}><Row x0={-20} x1={w + 20} base={base} seed={seed + 99} hMin={stage === 0 ? 60 : 120} hMax={stage === 0 ? 120 : 260} skip={[]} /></g>);
  if (stage === 0) {
    const spots: [number, number][] = [[w * 0.2, 100], [w * 0.52, 100], [w * 0.84, 70]];
    parts.push(<Row key="r" x0={10} x1={w} base={base} seed={seed} hMin={40} hMax={70} skip={spots} house />);
    parts.push(<Row key="r2" x0={w * 0.62} x1={w * 0.74} base={base} seed={seed + 3} hMin={70} hMax={120} skip={[]} />);
    parts.push(<CandiBentar key="cb" x={w * 0.2} base={base} />);
    parts.push(<g key="ps"><rect x={w * 0.52 - 80} y={base - 110} width={18} height={110} fill={W} {...S} /><rect x={w * 0.52 + 62} y={base - 110} width={18} height={110} fill={W} {...S} /><Tag x={w * 0.52} y={base - 150} w={200} label="PENTAS" /></g>);
    parts.push(<JamGadang key="jg" x={w * 0.84} base={base} />);
  }
  if (stage === 1) {
    const spots: [number, number][] = [[w * 0.22, 185], [w * 0.52, 125], [w * 0.82, 105]];
    parts.push(<Row key="r" x0={0} x1={w} base={base} seed={seed} hMin={70} hMax={150} skip={spots} />);
    parts.push(<GedungSate key="gs" x={w * 0.22} base={base} />);
    parts.push(<Gor key="gor" x={w * 0.52} base={base} />);
    parts.push(<TrussStage key="ts" x={w * 0.82} base={base} w={200} h={130} label="LIVE" />);
  }
  if (stage === 2) {
    const spots: [number, number][] = [[w * 0.2, 275], [w * 0.56, 135], [w * 0.84, 125]];
    parts.push(<Row key="r" x0={0} x1={w} base={base} seed={seed} hMin={90} hMax={190} skip={spots} />);
    parts.push(<Suramadu key="sr" x0={w * 0.2 - 270} x1={w * 0.2 + 270} base={base} />);
    parts.push(<ExpoHall key="ex" x={w * 0.56} base={base} />);
    parts.push(<TrussStage key="ts" x={w * 0.84} base={base} w={240} h={160} label="SOLD OUT" />);
  }
  if (stage === 3) {
    const spots: [number, number][] = [[w * 0.14, 95], [w * 0.38, 145], [w * 0.74, 225]];
    parts.push(<Row key="r" x0={0} x1={w} base={base} seed={seed} hMin={110} hMax={230} skip={spots} />);
    parts.push(<Monas key="mn" x={w * 0.14} base={base} />);
    parts.push(<Stadium key="sd" x={w * 0.38} base={base} />);
    parts.push(<g key="fw"><Firework x={w * 0.62} y={90} r={46} fill={B} i={0} /><Firework x={w * 0.86} y={70} r={56} fill={K} i={1} /><Firework x={w * 0.74} y={40} r={36} fill={W} i={2} /></g>);
    parts.push(<ConcertRig key="cr" cx={w * 0.74} base={base - 4} w={440} line="NEXURATIX" />);
  }
  for (let x = 40; x < w; x += 220) parts.push(<g key={`lp${x}`}><line x1={x} y1={h - 40} x2={x} y2={h - 104} stroke={K} strokeWidth={4} /><circle className="fl-blink" style={{ "--i": (x / 220) % 5 } as CSSProperties} cx={x} cy={h - 110} r={9} fill={stage > 1 ? L : W} {...S} strokeWidth={3} /></g>);
  return (
    <svg className="fl-city" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect x={0} y={base} width={w} height={h - base} fill={K} opacity={0.08} />
      {parts}
      <rect x={0} y={base} width={w} height={6} fill={K} />
      <rect x={0} y={h - 40} width={w} height={40} fill={K} />
      <path d={`M0 ${h - 34} H${w}`} stroke={L} strokeWidth={4} />
      <path d={`M0 ${h - 16} H${w}`} stroke={W} strokeWidth={3} strokeDasharray="18 22" />
    </svg>
  );
}

/** Kereta "NX EXPRESS": gerbong tiket dengan QR, roda berputar. */
export function Train({ className = "" }: { className?: string }) {
  return (
    <svg className={`fl-train ${className}`} viewBox="0 0 420 120" aria-hidden="true">
      <polygon className="fl-headlight" points="400,62 420,52 760,30 760,110 420,80" fill={W} opacity={0.5} />
      <rect x={6} y={14} width={300} height={78} rx={14} fill={W} {...S} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={24 + i * 52} y={28} width={36} height={26} rx={5} fill={i % 2 ? L : K} {...S} strokeWidth={3} />)}
      <text x={24} y={80} className="fl-mono b" fontSize={14} fill={K}>NX EXPRESS · ADMIT ONE</text>
      <rect x={300} y={14} width={100} height={78} rx={14} fill={L} {...S} />
      <g fill={K}>{[[318, 28], [346, 28], [318, 56], [370, 40], [356, 64], [380, 66], [332, 44]].map(([x, y]) => <rect key={`${x}${y}`} x={x} y={y} width={12} height={12} />)}</g>
      {[60, 240, 350].map((cx) => <g key={cx} className="fl-wheel" style={{ transformOrigin: `${cx}px 98px` }}><circle cx={cx} cy={98} r={16} fill={K} stroke={W} strokeWidth={3} /><path d={`M${cx - 10} 98 H${cx + 10} M${cx} 88 V108`} stroke={L} strokeWidth={3} /></g>)}
    </svg>
  );
}
