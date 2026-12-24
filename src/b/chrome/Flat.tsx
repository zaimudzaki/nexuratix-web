import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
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

/** Kotak pembungkus: kelas .on saat terlihat + posisi pointer untuk parallax per layer. */
export function Flat({ className = "", vb, fit = "xMidYMax slice", children }: { className?: string; vb: string; fit?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("on", e.isIntersecting), { threshold: 0.15 });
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

/** Hero home: "Your Partner for Experience & Growth", panggung di tengah kota dengan bianglala & kerumunan. */
export function StageScene({ className = "" }: { className?: string }) {
  return (
    <Flat className={`fl-stage ${className}`} vb="0 0 1600 900">
      <Dots id="fdots" />
      <rect width="1600" height="900" fill={L} />
      <rect width="1600" height="900" fill="url(#fdots)" />
      <Lay d={0.3} i={0}><circle cx="1330" cy="170" r="78" fill={W} {...S} /><circle cx="1352" cy="150" r="14" fill={G} /><circle cx="1306" cy="196" r="9" fill={G} /><Star x={240} y={130} r={20} fill={W} /><Star x={1080} y={90} r={14} fill={B} /><Star x={1480} y={330} r={12} /></Lay>
      <Lay d={0.5} i={1} className="fl-beams"><Beams pts={[560, 700, 900, 1040]} top={262} /></Lay>
      <Lay d={0.6} i={2}><Skyline x0={-10} x1={470} base={720} seed={11} /><Skyline x0={1150} x1={1620} base={720} seed={23} /></Lay>
      <Lay d={0.8} i={3}><Wheel cx={250} cy={470} r={170} /></Lay>
      <Lay d={1} i={4}><StageRig x={460} y={240} w={680} h={460} /></Lay>
      <Lay d={1.2} i={5}><path d="M0 742 C 300 712 560 760 800 736 S 1300 712 1600 744 V 900 H 0Z" fill={K} {...S} /></Lay>
      <Lay d={1.6} i={6}><Crowd x0={10} x1={1620} y={848} seed={7} scale={1.15} /></Lay>
    </Flat>
  );
}

/** Footer: "Bangun panggung terbaikmu bersama kami!", panggung + gerbang GATE + antrean penonton. */
export function GateScene({ className = "" }: { className?: string }) {
  return (
    <Flat className={`fl-gate ${className}`} vb="0 0 1600 760">
      <Dots id="gdots" />
      <rect width="1600" height="760" fill={L} />
      <rect width="1600" height="760" fill="url(#gdots)" />
      <Lay d={0.3} i={0}><Star x={180} y={110} r={18} fill={W} /><Star x={1420} y={120} r={22} fill={B} /><Star x={1250} y={60} r={12} /></Lay>
      <Lay d={0.5} i={1} className="fl-beams"><Beams pts={[600, 800, 1000]} top={170} /></Lay>
      <Lay d={0.6} i={2}><Skyline x0={-10} x1={420} base={560} seed={31} hMax={230} /><Skyline x0={1180} x1={1620} base={560} seed={41} hMax={230} /></Lay>
      <Lay d={1} i={3}><StageRig x={420} y={150} w={760} h={390} line="BUILD YOUR BEST STAGE" /></Lay>
      <Lay d={1.1} i={4}><path d="M0 580 H1600 V760 H0Z" fill={K} /><path d="M0 640 H1600 M0 700 H1600" stroke={L} strokeWidth={2} strokeDasharray="10 14" /></Lay>
      <Lay d={1.3} i={5}>
        {/* gerbang */}
        <rect x={622} y={560} width={22} height={170} fill={W} {...S} />
        <rect x={956} y={560} width={22} height={170} fill={W} {...S} />
        <g className="fl-gatebar"><rect x={590} y={520} width={420} height={92} rx={12} fill={L} {...S} strokeWidth={5} /><line x1={900} y1={530} x2={900} y2={602} stroke={K} strokeWidth={3} strokeDasharray="6 7" /><text x={745} y={582} textAnchor="middle" className="fl-disp" fontSize={54} fill={K}>GATE</text><circle cx={955} cy={566} r={16} fill={K} /><path d="M948 566l5 5 9-10" stroke={L} strokeWidth={3} fill="none" /></g>
      </Lay>
      <Lay d={1.6} i={6}><g className="fl-queue"><Crowd x0={1010} x1={1640} y={738} seed={13} scale={0.95} /><Crowd x0={-30} x1={600} y={738} seed={17} scale={0.95} /></g></Lay>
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

/** Bangunan khas per tahap (landmark): rumah, candi, gapura PENTAS, menara jam, gedung tinggi. */
export function CityStrip({ w, h, stage, seed }: { w: number; h: number; stage: number; seed: number }) {
  const base = h - 120;
  const r = rng(seed);
  const parts: ReactNode[] = [];
  if (stage === 0) {
    // kampung: rumah-rumah kecil
    for (let x = 30, k = 0; x < w - 60; k++) {
      const s = 0.8 + r() * 0.5, ww = 70 * s, hh = 60 * s;
      parts.push(<g key={k}><rect x={x} y={base - hh} width={ww} height={hh} fill={k % 3 ? W : G} {...S} /><path d={`M${x - 10} ${base - hh} L${x + ww / 2} ${base - hh - 44 * s} L${x + ww + 10} ${base - hh}Z`} fill={k % 2 ? K : L} {...S} /><rect x={x + ww / 2 - 9} y={base - 28} width={18} height={28} fill={K} /></g>);
      x += ww + 40 + r() * 80;
    }
  } else {
    parts.push(<Skyline key="sk" x0={0} x1={w} base={base} seed={seed} hMin={stage === 1 ? 70 : 110} hMax={stage === 1 ? 170 : stage === 2 ? 230 : 270} />);
  }
  // landmark
  const lx = w * 0.62;
  if (stage === 0) parts.push(<g key="cd"><path d={`M${lx - 70} ${base} L${lx - 50} ${base - 80} L${lx - 30} ${base - 80} L${lx - 18} ${base - 170} L${lx} ${base - 250} L${lx + 18} ${base - 170} L${lx + 30} ${base - 80} L${lx + 50} ${base - 80} L${lx + 70} ${base}Z`} fill={G} {...S} /><circle cx={lx} cy={base - 120} r={14} fill={L} {...S} /></g>);
  if (stage === 1) parts.push(<g key="gp"><rect x={lx - 80} y={base - 120} width={20} height={120} fill={W} {...S} /><rect x={lx + 60} y={base - 120} width={20} height={120} fill={W} {...S} /><rect x={lx - 100} y={base - 170} width={200} height={56} rx={10} fill={L} {...S} /><text x={lx} y={base - 132} textAnchor="middle" className="fl-disp" fontSize={30} fill={K}>PENTAS</text></g>);
  if (stage === 2) parts.push(<g key="jm"><rect x={lx - 34} y={base - 250} width={68} height={250} fill={W} {...S} /><path d={`M${lx - 60} ${base - 250} Q ${lx} ${base - 290} ${lx + 60} ${base - 250} L${lx + 48} ${base - 310} Q ${lx} ${base - 280} ${lx - 48} ${base - 310}Z`} fill={K} {...S} /><circle cx={lx} cy={base - 205} r={22} fill={L} {...S} /><path d={`M${lx} ${base - 217} V${base - 205} H${lx + 9}`} stroke={K} strokeWidth={3} fill="none" /></g>);
  if (stage === 3) parts.push(<g key="st"><path d={`M${lx - 160} ${base} V${base - 150} Q ${lx} ${base - 260} ${lx + 160} ${base - 150} V${base}Z`} fill={G} {...S} /><rect x={lx - 90} y={base - 150} width={180} height={64} rx={8} fill={L} {...S} /><text x={lx} y={base - 107} textAnchor="middle" className="fl-disp" fontSize={30} fill={K}>FESTIVAL</text></g>);
  // lampu jalan
  for (let x = 40; x < w; x += 220) parts.push(<g key={`lp${x}`}><line x1={x} y1={h - 40} x2={x} y2={h - 110} stroke={K} strokeWidth={4} /><circle className="fl-blink" style={{ "--i": (x / 220) % 5 } as CSSProperties} cx={x} cy={h - 116} r={9} fill={stage > 1 ? L : W} {...S} strokeWidth={3} /></g>);
  return (
    <svg className="fl-city" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      {parts}
      {/* rel */}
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
