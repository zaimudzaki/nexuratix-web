import { useCanvas, type Scene as CanvasScene } from "@/lib/useCanvas";
import { C, beam, crowd, layer, drawPhones, drawStars, makeStars, offscreen, type Ctx, type Star } from "@/lib/paint";
import { MARK_D } from "@/lib/logo";
import { paintStage, stageBeams, stageScreens, type StageGeo } from "@/lib/stage";
import { NX, floorGrid, gate, haloDisc, nxSky } from "@/lib/nx";
import { contact, copyright, footerLinks, tagline } from "@/lib/content";

type P = [number, number];

/** Satu orang dalam antrean: siluet dengan rim-light lime dari arah panggung. */
function person(ctx: Ctx, x: number, y: number, s: number, tone: number, phone: boolean, bob: number) {
  s *= 1.25;
  const hh = 46 * s, hr = 5.6 * s;
  const top = y - hh + bob;
  ctx.fillStyle = ["#16240b", "#0e1807", "#1f300e", "#121c0a"][tone % 4];
  ctx.beginPath(); ctx.roundRect(x - 8 * s, top + hr * 1.9, 16 * s, hh * 0.5, [6 * s, 6 * s, 2 * s, 2 * s]); ctx.fill();
  ctx.fillRect(x - 6 * s, top + hr * 1.9 + hh * 0.45, 5 * s, hh - hr * 1.9 - hh * 0.45);
  ctx.fillRect(x + 1 * s, top + hr * 1.9 + hh * 0.45, 5 * s, hh - hr * 1.9 - hh * 0.45);
  ctx.beginPath(); ctx.arc(x, top + hr, hr, 0, 7); ctx.fill();
  ctx.strokeStyle = "rgba(187,242,19,.6)";
  ctx.lineWidth = Math.max(0.8, s);
  ctx.beginPath(); ctx.arc(x, top + hr, hr, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 7 * s, top + hr * 2.6); ctx.quadraticCurveTo(x, top + hr * 1.7, x + 7 * s, top + hr * 2.6); ctx.stroke();
  if (tone % 5 === 1) { // tas / backpack
    ctx.fillStyle = "#2a3d14"; ctx.fillRect(x + 4 * s, top + hr * 2.6, 4 * s, 11 * s);
  }
  if (phone) { // tiket QR di layar HP
    ctx.fillStyle = tone % 2 ? C.lime : "#f0ffd0";
    ctx.fillRect(x - 11 * s, top + hr * 3, 4.4 * s, 7 * s);
  }
}

type Scene = { bg: HTMLCanvasElement; stars: Star[]; phones: ReturnType<typeof crowd>; lane: P[]; lens: number[]; total: number; st: StageGeo; gx: number; gy: number; logo: Path2D; scanAt: P; k: number; h0: number; h1: number };

/** Titik di sepanjang jalur antrean (polyline) pada jarak d. */
function along(s: Scene, d: number): P {
  for (let i = 0; i < s.lens.length; i++) {
    if (d <= s.lens[i] || i === s.lens.length - 1) {
      const a = s.lane[i], b = s.lane[i + 1], u = Math.min(1, d / s.lens[i]);
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
    }
    d -= s.lens[i];
  }
  return s.lane[s.lane.length - 1];
}

/** Scene footer; diekspor juga untuk paket Figma. */
export const streetScene: CanvasScene<Scene> = {
    setup(w, h) {
      const [bg, ctx] = offscreen(w, h);
      const k = Math.max(0.55, Math.min(1.15, w / 1300));
      layer(ctx, "Langit");
      nxSky(ctx, w, h, 0.5);
      // ---- panggung
      const sx = w * 0.5;
      const SW = w < 720 ? w * 0.92 : Math.min(1040, w * 0.62);
      const m = w < 720;
      const deck = h * (m ? 0.615 : 0.55), TH = m ? 150 : h * 0.32, roof = deck - TH;
      const L = sx - SW / 2, R = sx + SW / 2, tw = 16 * k;
      layer(ctx, "Cahaya panggung");
      const wash = ctx.createRadialGradient(sx, deck - TH * 0.4, 10, sx, deck - TH * 0.4, SW * 0.75);
      wash.addColorStop(0, "rgba(187,242,19,.22)");
      wash.addColorStop(0.5, "rgba(37,136,255,.07)");
      wash.addColorStop(1, "rgba(187,242,19,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);
      haloDisc(ctx, sx, roof - 10, SW * 0.36, 0.35, 7);
      layer(ctx, "Panggung");
      const geo = paintStage(ctx, sx, deck, SW, TH, k, h * 0.035);
      // ---- kerumunan di depan panggung, disinari tumpahan cahaya panggung
      layer(ctx, "Kerumunan depan panggung");
      const spill = ctx.createRadialGradient(sx, deck + h * 0.03, 10, sx, deck + h * 0.03, SW * 0.7);
      spill.addColorStop(0, "rgba(187,242,19,.38)"); spill.addColorStop(0.6, "rgba(37,136,255,.08)"); spill.addColorStop(1, "rgba(187,242,19,0)");
      ctx.fillStyle = spill; ctx.fillRect(0, deck + h * 0.035, w, h * 0.12);
      let phones: ReturnType<typeof crowd> = [];
      const rows: [number, number, string][] = [[deck + h * 0.045, 0.2 * k, "#030502"], [deck + h * 0.07, 0.26 * k, "#040602"], [deck + h * 0.095, 0.32 * k, "#050803"]];
      rows.forEach(([y, s, c], i) => { phones = phones.concat(crowd(ctx, w, y, s, 30 + i, c, 0.35)); });
      // pagar venue
      layer(ctx, "Lantai & pagar venue");
      const fence = deck + h * (m ? 0.075 : 0.12);
      ctx.fillStyle = "#040602";
      ctx.fillRect(0, fence, w, h - fence);
      floorGrid(ctx, w, fence, h, [sx], 0.12);
      ctx.strokeStyle = "rgba(187,242,19,.5)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, fence - 10 * k); ctx.lineTo(w, fence - 10 * k); ctx.moveTo(0, fence - 2); ctx.lineTo(w, fence - 2);
      for (let x = 0; x < w; x += 22 * k) { ctx.moveTo(x, fence - 12 * k); ctx.lineTo(x, fence); }
      ctx.stroke();
      // ---- GATE di depan pagar
      const gx = w < 720 ? w * 0.38 : w * 0.42, gw = Math.max(130, Math.min(250, w * 0.17)), gh = gw * 0.62;
      const gy = fence + gh * 0.32;
      layer(ctx, "Gate");
      gate(ctx, gx, gy, gw, gh, "GATE");
      layer(ctx, "Jalur antrean & tali");
      // ---- jalur antrean zig-zag (stanchion + tali lime) dari kanan bawah ke gate
      const yEnd = h * (m ? 0.775 : 0.84);
      const y3 = gy + 6, y2 = gy + (yEnd - gy) * 0.45, y1 = yEnd;
      const xr = Math.min(w - 30, gx + Math.max(220, w * 0.42)), xl = gx - gw * 0.15;
      const lane: P[] = [[w + 40, y1], [gx + gw * 0.2, y1], [gx + gw * 0.2, y2], [xr, y2], [xr, y3], [gx, y3], [gx, gy - 2]];
      const lens = lane.slice(1).map((b, i) => Math.hypot(b[0] - lane[i][0], b[1] - lane[i][1]));
      const sOf = (y: number) => 0.45 + ((y - fence) / (h - fence)) * 1.1;
      const rope = (y: number, x0: number, x1: number) => {
        const off = 13 * sOf(y) * k;
        for (const yy of [y - off, y + off]) {
          ctx.strokeStyle = "rgba(187,242,19,.55)"; ctx.lineWidth = 1.2;
          ctx.beginPath();
          const n = Math.max(1, Math.round(Math.abs(x1 - x0) / (60 * k)));
          for (let i = 0; i <= n; i++) {
            const x = x0 + ((x1 - x0) * i) / n;
            if (i) { const px = x0 + ((x1 - x0) * (i - 0.5)) / n; ctx.quadraticCurveTo(px, yy + 3 * sOf(y), x, yy); } else ctx.moveTo(x, yy);
          }
          ctx.stroke();
          for (let i = 0; i <= n; i++) {
            const x = x0 + ((x1 - x0) * i) / n, ph = 16 * sOf(y) * k;
            ctx.fillStyle = "#1c2a0e"; ctx.fillRect(x - 1.5, yy - 2, 3, ph * 0.5);
            ctx.fillStyle = C.lime; ctx.beginPath(); ctx.arc(x, yy - 2, 2 * sOf(y), 0, 7); ctx.fill();
          }
        }
      };
      rope(y3, xl + gw * 0.2, xr + 20 * k);
      rope(y2, gx + gw * 0.05, xr + 20 * k);
      rope(y1, gx + gw * 0.05, w + 10);
      // pos scan tiket di depan gate
      layer(ctx, "Pos scan tiket");
      ctx.fillStyle = "#0b1306"; ctx.fillRect(gx + gw * 0.18, y3 - 30 * k, 14 * k, 30 * k);
      ctx.strokeStyle = C.lime; ctx.strokeRect(gx + gw * 0.18, y3 - 30 * k, 14 * k, 30 * k);
      // fade atas + bawah supaya teks footer tetap terbaca
      layer(ctx, "Fade atas & bawah");
      const fade = ctx.createLinearGradient(0, 0, 0, h * 0.28);
      fade.addColorStop(0, "rgba(7,10,6,1)"); fade.addColorStop(1, "rgba(7,10,6,0)");
      ctx.fillStyle = fade; ctx.fillRect(0, 0, w, h * 0.28);
      const fb = ctx.createLinearGradient(0, h * 0.86, 0, h);
      fb.addColorStop(0, "rgba(7,10,6,0)"); fb.addColorStop(1, "rgba(7,10,6,.92)");
      ctx.fillStyle = fb; ctx.fillRect(0, h * 0.86, w, h * 0.14);
      return {
        bg, stars: makeStars(w, roof, Math.round(w / 14), 61), phones, lane, lens, total: lens.reduce((a, b) => a + b, 0),
        st: geo, gx, gy, logo: new Path2D(MARK_D), scanAt: [gx + gw * 0.18 + 7 * k, y3 - 30 * k], k, h0: fence, h1: h,
      };
    },
    frame(ctx: Ctx, w, h, t, s) {
      ctx.clearRect(0, 0, w, h);
      layer(ctx, "01 Latar venue");
      ctx.drawImage(s.bg, 0, 0, w, h);
      layer(ctx, "02 Bintang");
      drawStars(ctx, s.stars, t, 1);
      layer(ctx, "03 Sorot lampu & laser");
      stageBeams(ctx, s.st, t, w, h);
      layer(ctx, "04 Layar panggung");
      stageScreens(ctx, s.st, t, s.logo, ["NEXURAVERSE", "EVENT PARTNER"]);
      layer(ctx, "05 Layar HP penonton");
      drawPhones(ctx, s.phones, t);
      layer(ctx, "06 Antrean penonton");
      // antrean: semua orang maju bareng secara "stop-and-go"
      const N = 26, gap = s.total / N;
      const ppl: { x: number; y: number; d: number; i: number }[] = [];
      for (let i = 0; i < N; i++) {
        const d = (i * gap + t * gap * 0.16) % s.total; // jalan pelan & konstan
        const [x, y] = along(s, d);
        ppl.push({ x, y, d, i });
      }
      ppl.sort((a, b) => a.y - b.y);
      let scan = 0;
      for (const p of ppl) {
        const left = s.total - p.d;
        if (left < gap * 0.9) scan = Math.max(scan, 1 - left / (gap * 0.9));
        const sc = (0.45 + ((p.y - s.h0) / (s.h1 - s.h0)) * 1.1) * s.k;
        ctx.globalAlpha = Math.min(1, left / (gap * 0.6), p.d / (gap * 0.6));
        const walk = (0.5 + 0.5 * Math.sin(t * 3.2 + p.i * 1.7)) * 0.9 * sc;
        person(ctx, p.x + Math.sin(p.i * 3.1) * 4 * sc, p.y, sc, p.i, p.i % 3 === 0 || left < gap * 3, -walk);
      }
      ctx.globalAlpha = 1;
      layer(ctx, "07 Lampu scanner");
      // lampu scanner berkedip saat tiket discan
      ctx.fillStyle = scan > 0.55 ? C.lime : "rgba(187,242,19,.25)";
      ctx.shadowColor = C.lime; ctx.shadowBlur = scan > 0.55 ? 14 : 0;
      ctx.fillRect(s.scanAt[0] - 4 * s.k, s.scanAt[1] - 3 * s.k, 8 * s.k, 4 * s.k);
      ctx.shadowBlur = 0;
    },
};

/** Footer: antrean penonton menuju GATE, dengan panggung festival besar menyala di belakangnya. */
export default function Street({ title, cta, href }: { title: string; cta: string; href: string }) {
  const ref = useCanvas<Scene>(streetScene, 2, 30, true);

  return (
    <>
    <section className="footmark-sec" aria-label="Nexuratix">
      <div
          className="footmark"
          aria-hidden="true"
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}
        >
          <span className="fm-line">NEXURATIX</span>
          <span className="fm-glow">NEXURATIX</span>
        </div>
    </section>
    <footer className="street">
      <canvas ref={ref} className="street-canvas" aria-hidden="true" />
      <div className="street-top wrap">
        <div>
          <h2>{title}</h2>
          <p className="street-tag">{tagline}</p>
        </div>
        <a className="btn-frame" href={href}>{cta}</a>
      </div>
      <address id="kontak" className="street-contact wrap">
        <span>{contact.email}</span>
        <span>{contact.phone}</span>
        <span>{contact.address}</span>
      </address>
      <div className="street-bar wrap">
        <span>{copyright} · Made in Indonesia</span>
        <nav aria-label="Footer">
          {footerLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
      </div>
    </footer>
    </>
  );
}
