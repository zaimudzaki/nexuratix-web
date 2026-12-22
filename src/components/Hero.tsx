import { FULL_D, MARK_D } from "@/lib/logo";
import { paintStage, stageScreens, type StageGeo } from "@/lib/stage";
import { useEffect } from "react";
import { useCanvas, type Scene } from "@/lib/useCanvas";
import {
  C, beam, building, layer, fam, crowd, drawPhones, drawStars, hill, makeStars, moon, offscreen, rays, rng, sky, stringLights, tree,
  type Ctx, type Star,
} from "@/lib/paint";

type Phones = ReturnType<typeof crowd>;
type Variant = "buyer" | "creator" | "home";
type S = {
  far: HTMLCanvasElement; mid: HTMLCanvasElement; front: HTMLCanvasElement;
  stars: Star[]; phones: Phones; geo: StageGeo; logo: Path2D; labels: [string, string]; wheel: { x: number; y: number; r: number };
  poles: [number, number][];
};

/** Layar utama panggung: papan lime berbintik dengan logo resmi + tagline per sisi. */
function drawSign(ctx: Ctx, sx: number, sy: number, sw: number, sh: number, variant: Variant) {
  const cx = sx + sw / 2;
  const g = ctx.createLinearGradient(sx, sy, sx + sw, sy + sh);
  g.addColorStop(0, "#bbf213");
  g.addColorStop(1, "#7fae00");
  ctx.fillStyle = g;
  ctx.fillRect(sx, sy, sw, sh);
  const r = rng(9);
  ctx.fillStyle = "rgba(0,0,0,.14)";
  for (let y = sy; y < sy + sh; y += 3) for (let x = sx; x < sx + sw; x += 3) if (r() < 0.22) ctx.fillRect(x, y, 1.4, 1.4);
  ctx.fillStyle = C.black;
  const lw = Math.min(sw * 0.78, (sh * 0.4 * 700) / 134), ls = lw / 700;
  ctx.save(); ctx.translate(cx - lw / 2, sy + sh * 0.42 - 67 * ls); ctx.scale(ls, ls); ctx.fill(new Path2D(FULL_D)); ctx.restore();
  ctx.fillStyle = "#0b1306";
  ctx.font = `500 ${Math.round(sh * 0.12)}px ${fam("--f-mono", "monospace")}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText({ buyer: "LIVE TONIGHT", creator: "SOUNDCHECK", home: "SEE YOU AT THE GATE" }[variant], cx, sy + sh * 0.76);
  ctx.textBaseline = "alphabetic";
}

function drawTent(ctx: Ctx, x: number, base: number, w: number) {
  const h = w * 0.55;
  ctx.fillStyle = C.sil;
  ctx.beginPath();
  ctx.moveTo(x, base);
  ctx.lineTo(x + w * 0.12, base - h * 0.55);
  ctx.lineTo(x + w / 2, base - h);
  ctx.lineTo(x + w * 0.88, base - h * 0.55);
  ctx.lineTo(x + w, base);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(187,242,19,.55)";
  ctx.fillRect(x + w * 0.38, base - h * 0.4, w * 0.24, h * 0.4);
  ctx.strokeStyle = "rgba(187,242,19,.5)";
  ctx.beginPath();
  ctx.moveTo(x + w / 2, base - h);
  ctx.lineTo(x + w / 2, base - h - 10);
  ctx.stroke();
  ctx.fillStyle = C.lime;
  ctx.fillRect(x + w / 2, base - h - 10, 7, 4);
}

function drawWheel(ctx: Ctx, x: number, y: number, R: number, t: number) {
  ctx.strokeStyle = C.sil;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - R * 0.55, y + R * 1.25);
  ctx.lineTo(x, y);
  ctx.lineTo(x + R * 0.55, y + R * 1.25);
  ctx.stroke();
  ctx.strokeStyle = "rgba(200,245,90,.55)";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(x, y, R, 0, 7);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, R * 0.94, 0, 7);
  ctx.stroke();
  const n = 14, a0 = t * 0.12;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2;
    const ex = x + Math.cos(a) * R, ey = y + Math.sin(a) * R;
    ctx.strokeStyle = "rgba(200,245,90,.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.fillStyle = i % 3 === 0 ? C.lime : i % 3 === 1 ? C.white : C.moss;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(ex - 3.5, ey, 7, 6);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = C.lime;
  ctx.beginPath();
  ctx.arc(x, y, 3, 0, 7);
  ctx.fill();
}

/** Scene hero; diekspor juga untuk paket Figma. */
export function heroScene(variant: Variant): Scene<S> {
  return {
    setup(w, h) {
      const pad = h * 0.35; // ruang ekstra untuk parallax
      const H = h + pad;
      const horizon = h * 0.6;
      const mob = w < 720;
      // satu panggung festival di tengah kota: rangka truss, layar utama lime, dua layar samping
      const stageW = mob ? w * 0.7 : Math.min(w * 0.46, 680);
      const stageTH = stageW * (mob ? 0.5 : 0.42);
      const k = Math.max(0.5, Math.min(1, stageW / 640));
      const wheel = { x: w * (mob ? 0.12 : 0.15), y: horizon - h * 0.14, r: Math.min(h * 0.13, w * (mob ? 0.1 : 0.085)) };

      // jauh: langit, sinar, bulan, skyline
      const [far, f] = offscreen(w, H);
      layer(f, "Langit");
      sky(f, w, H, [[0, "#000"], [0.45, "#050c02"], [0.62, "#142400"], [1, "#142400"]]);
      layer(f, "Sinar langit");
      rays(f, w / 2, horizon, h * 1.1, 28, 0.06);
      layer(f, "Bulan");
      moon(f, w * 0.8, h * 0.2, Math.max(20, h * 0.05));
      layer(f, "Gedung kota");
      const r = rng(17);
      let x = -10;
      while (x < w) {
        const bw = 22 + r() * 46;
        const bh = h * (0.08 + r() * 0.2) * (Math.abs(x - w / 2) < stageW * 0.62 ? 0.5 : 1);
        const roofs = ["flat", "spire", "crown", "flat", "dome"] as const;
        building(f, x, horizon + h * 0.01, bw, bh, Math.floor(r() * 1e6), roofs[Math.floor(r() * roofs.length)], 0.22);
        x += bw + r() * 6;
      }
      layer(f, "Bukit belakang");
      hill(f, w, H, { y: horizon + h * 0.01, amp: h * 0.012, freq: 0.006, phase: 1, seed: 2, ds: 2, density: 0.5, body: "#112200" });

      // tengah: panggung, tenda, lampu
      const [mid, m] = offscreen(w, H);
      layer(m, "Cahaya panggung");
      const wash = m.createRadialGradient(w / 2, horizon - stageTH * 0.5, 10, w / 2, horizon - stageTH * 0.5, stageW * 0.85);
      wash.addColorStop(0, "rgba(187,242,19,.2)"); wash.addColorStop(1, "rgba(187,242,19,0)");
      m.fillStyle = wash; m.fillRect(0, 0, w, H);
      layer(m, "Panggung");
      const geo = paintStage(m, w / 2, horizon + h * 0.03, stageW, stageTH, k, h * 0.025);
      const [qx, qy, qw, qh] = geo.scr;
      layer(m, "Layar utama (logo)");
      drawSign(m, qx, qy, qw, qh, variant);
      layer(m, "Tenda");
      for (const tx of mob ? [] : [w * 0.77, w * 0.85]) drawTent(m, tx, horizon + h * 0.05, Math.min(60, w * 0.05));
      layer(m, "Pohon");
      for (const tx of [w * 0.04, w * 0.27, w * 0.73]) tree(m, tx, horizon + h * 0.05, Math.max(1, h / 700));
      const poles: [number, number][] = [[w * (mob ? 0.95 : 0.76), horizon - h * 0.02], [w * (mob ? 0.99 : 0.95), horizon - h * 0.03]];
      layer(m, "Tiang lampu");
      for (const [px, py] of poles) {
        m.fillStyle = C.sil;
        m.fillRect(px - 1, py, 2, h * 0.08);
      }

      // depan: bukit berbutir + kerumunan
      const [front, fr] = offscreen(w, H);
      layer(fr, "Bukit tengah");
      hill(fr, w, H, { y: horizon + h * 0.07, amp: h * 0.018, freq: 0.004, phase: 2.2, seed: 5, density: 0.8 });
      hill(fr, w, H, { y: horizon + h * 0.14, amp: h * 0.03, freq: 0.0032, phase: 0.4, seed: 8, density: 1 });
      layer(fr, "Kerumunan");
      const phones = crowd(fr, w, horizon + h * 0.24, Math.max(0.9, h / 760), 3, C.black, variant === "creator" ? 0.12 : 0.3);
      layer(fr, "Bukit depan");
      hill(fr, w, H, { y: horizon + h * 0.32, amp: h * 0.02, freq: 0.0026, phase: 3, seed: 13, density: 0.9, body: "#182b00" });
      layer(fr, "Fade bawah");
      const fade = fr.createLinearGradient(0, h * 0.82, 0, h);
      fade.addColorStop(0, "rgba(7,10,6,0)");
      fade.addColorStop(1, "rgba(7,10,6,1)");
      fr.fillStyle = fade;
      fr.fillRect(0, h * 0.82, w, H);

      const labels: [string, string] = ["NEXURAVERSE", "EVENT PARTNER"];
      return { far, mid, front, stars: makeStars(w, horizon * 0.8, Math.round(w / 9), 21), phones, geo, logo: new Path2D(MARK_D), labels, wheel, poles };
    },
    frame(ctx, w, h, t, s) {
      // parallax dikerjakan CSS (transform di canvas) supaya mulus walau gambar berhenti saat scroll
      const H = h * 1.35;
      ctx.clearRect(0, 0, w, h);
      layer(ctx, "01 Langit & kota");
      ctx.drawImage(s.far, 0, 0, w, H);
      layer(ctx, "02 Bintang");
      drawStars(ctx, s.stars, t, 1);
      layer(ctx, "03 Sorot lampu");
      // semua sorot lampu keluar dari truss panggung yang sama
      const top = s.geo.roof - 18 * s.geo.k;
      const pts = [-0.46, -0.2, 0.2, 0.46];
      pts.forEach((u, i) => {
        const a = Math.PI + Math.sin(t * (0.35 + i * 0.07) + i * 1.7) * 0.36 + u * 0.5;
        beam(ctx, s.geo.sx + u * s.geo.SW, top, a, h * 0.9, h * 0.2, i === 2 ? "37,136,255" : "187,242,19", i % 2 ? 0.15 : 0.22);
      });
      layer(ctx, "04 Bianglala");
      drawWheel(ctx, s.wheel.x, s.wheel.y, s.wheel.r, t);
      layer(ctx, "05 Panggung & dekor");
      ctx.drawImage(s.mid, 0, 0, w, H);
      layer(ctx, "06 Layar samping");
      stageScreens(ctx, s.geo, t, s.logo, s.labels, false);
      layer(ctx, "07 Lampu gantung");
      stringLights(ctx, s.poles[0][0], s.poles[0][1], s.poles[1][0], s.poles[1][1], h * 0.04, 18, t);
      layer(ctx, "08 Bukit & penonton");
      ctx.drawImage(s.front, 0, 0, w, H);
      layer(ctx, "09 Layar HP penonton");
      drawPhones(ctx, s.phones, t);
    },
  };
}

export default function Hero({ title, variant = "buyer", ctas }: { title: string[]; variant?: Variant; ctas?: readonly { label: string; href: string; solid?: boolean }[] }) {
  const ref = useCanvas<S>(heroScene(variant), 2, 30, true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const y = Math.min(scrollY, innerHeight * 1.2);
      el.style.transform = `translate3d(0,${(y * 0.32).toFixed(1)}px,0)`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(apply); };
    apply();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, [ref]);

  return (
    <section id="hero" className="hero">
      <canvas ref={ref} className="hero-paint" aria-hidden="true" />
      <h1 className="display">
        {title.map((line, i) => (
          <span key={i} className="ln">
            {line.split(" ").map((wd, j) => (
              <span key={j} className="word" style={{ animationDelay: `${0.25 + (i * 4 + j) * 0.07}s` }}>{wd}</span>
            ))}
          </span>
        ))}
      </h1>
      {ctas && (
        <p className="hero-ctas">
          {ctas.map((c) => {
            const ext = c.href.startsWith("http");
            return <a key={c.label} className={`hero-cta${c.solid ? " solid" : ""}`} href={c.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{c.label}{ext ? " ↗" : ""}</a>;
          })}
        </p>
      )}
    </section>
  );
}
