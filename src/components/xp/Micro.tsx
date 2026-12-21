import { useEffect, useRef, useState } from "react";
import FunIcon, { type FunId } from "@/components/FunIcon";

type Note = { icon: FunId; title: string; sub: string; ago: string };

/** Notifikasi aktivitas live (social proof) yang muncul bergantian di pojok kiri bawah, isinya beda per sisi. */
const NOTES: Record<string, Note[]> = {
  fun: [
    { icon: "ticket", title: "Rina baru checkout 2 tiket", sub: "Soundwave Fest · bayar via QRIS", ago: "baru saja" },
    { icon: "seat", title: "Presale tinggal 120 kursi", sub: "Jakarta Night Run · tutup 23.59", ago: "2 mnt" },
    { icon: "gift", title: "Dimas dapat +300 poin", sub: "ajak 3 teman ke Bandung Indie Day", ago: "5 mnt" },
    { icon: "gate", title: "Gate 3 dibuka 18.30", sub: "Pasar Malam Raya · siapkan QR tiketmu", ago: "8 mnt" },
  ],
  pro: [
    { icon: "wallet", title: "Payout D+2 terkirim", sub: "ke rekening organizer · tanpa potongan", ago: "baru saja" },
    { icon: "qr", title: "1.240 penonton check-in", sub: "Gate A · scan offline tetap jalan", ago: "3 mnt" },
    { icon: "robot", title: "AI Partner kasih saran", sub: "penjualan minggu 1 melambat → aktifkan referral", ago: "6 mnt" },
    { icon: "chart", title: "Laporan sponsor siap", sub: "otomatis dari dashboard event", ago: "10 mnt" },
  ],
  home: [
    { icon: "ticket", title: "Rina baru checkout 2 tiket", sub: "Soundwave Fest · bayar via QRIS", ago: "baru saja" },
    { icon: "wallet", title: "Payout D+2 terkirim", sub: "dana creator masuk rekening", ago: "2 mnt" },
    { icon: "qr", title: "1.240 penonton check-in", sub: "Gate A · antre cuma 3 menit", ago: "4 mnt" },
    { icon: "rocket", title: "Event baru tayang", sub: "Pekan Kopi Nusantara · presale dibuka", ago: "7 mnt" },
  ],
};

/** Toast live activity: muncul 4,5 dtk, jeda, lalu notifikasi berikutnya. */
function LiveToast({ side }: { side: string }) {
  const list = NOTES[side];
  const [i, setI] = useState(-1);
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);
  const [blocked, setBlocked] = useState(false);
  // minggir saat footer terlihat (ada kontak di sana) dan, di layar kecil, selama hero masih menutupi layar
  useEffect(() => {
    let foot = false;
    const check = () => setBlocked(foot || (innerWidth < 720 && scrollY < innerHeight * 0.6));
    const street = document.querySelector(".street");
    const io = new IntersectionObserver(([e]) => { foot = e.isIntersecting; check(); });
    if (street) io.observe(street);
    addEventListener("scroll", check, { passive: true });
    check();
    return () => { io.disconnect(); removeEventListener("scroll", check); };
  }, []);
  useEffect(() => {
    if (closed) return;
    let n = -1, alive = true;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const next = () => {
      if (!alive) return;
      n = (n + 1) % list.length;
      setI(n); setShown(true);
      timers.push(setTimeout(() => setShown(false), 4500));
      timers.push(setTimeout(next, 7500));
    };
    timers.push(setTimeout(next, 3500));
    return () => { alive = false; timers.forEach(clearTimeout); };
  }, [list, closed]);
  if (closed || i < 0) return null;
  const nt = list[i];
  return (
    <div className={`live-toast${shown && !blocked ? " on" : ""}`} role="status" aria-live="polite">
      <FunIcon id={nt.icon} i={i} />
      <span className="lt-txt">
        <span className="lt-top"><i className="lt-dot" />Live di Nexuratix · {nt.ago}</span>
        <b>{nt.title}</b>
        <em>{nt.sub}</em>
      </span>
      <button type="button" className="lt-x" aria-label="Tutup notifikasi" onClick={() => setClosed(true)}>×</button>
    </div>
  );
}

/**
 * Micro-move saat scroll (semua halaman):
 * ticket rail di tepi kiri (hanya halaman utama tertentu), toast live activity,
 * coretan tangan di kata terakhir judul section, dan tepi section yang melengkung lalu rata saat masuk layar.
 */
export default function Micro({ side, rail = false }: { side: "fun" | "pro" | "home"; rail?: boolean }) {
  const [marks, setMarks] = useState<number[]>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  // posisi tiap section (0..1) untuk titik-titik di rail
  useEffect(() => {
    if (!rail) return;
    const measure = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const secs = Array.from(document.querySelectorAll<HTMLElement>("main > *")).filter((e) => e.offsetHeight > 200);
      setMarks(max > 0 ? secs.map((e) => Math.min(1, Math.max(0, (e.getBoundingClientRect().top + scrollY - innerHeight * 0.4) / max))) : []);
    };
    let t: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(measure, 250); });
    ro.observe(document.body);
    measure();
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [rail]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const curves = Array.from(document.querySelectorAll<HTMLElement>("[data-curve]"));
    const rl = railRef.current;
    const dots = Array.from(rl?.querySelectorAll<HTMLElement>(".rail-dot") ?? []);
    const num = rl?.querySelector<HTMLElement>(".rail-stub b");

    let ticking = false;
    const run = () => {
      ticking = false;
      const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
      const k = max > 0 ? scrollY / max : 0;
      if (rl) {
        rl.style.setProperty("--k", k.toFixed(4));
        let cur = 0;
        dots.forEach((d, i) => { const on = k >= marks[i] - 0.002; d.classList.toggle("on", on); if (on) cur = i; });
        if (num) num.textContent = `${String(cur + 1).padStart(2, "0")}/${String(dots.length).padStart(2, "0")}`;
      }
      if (reduce) return;
      for (const c of curves) {
        const r = c.getBoundingClientRect();
        const q = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.7)));
        c.style.setProperty("--curve", (1 - q).toFixed(3));
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    addEventListener("scroll", onScroll, { passive: true });
    run();

    // coretan tangan di bawah kata terakhir tiap judul section (setelah hidrasi)
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("drawn"), io.unobserve(e.target))), { rootMargin: "0px 0px -15% 0px" });
    const scribble = () => {
      document.querySelectorAll<HTMLElement>("main .block-head h2, main .phead h1").forEach((h, i) => {
        if (h.querySelector(".scrib") || h.closest(".line")) return;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", `scrib s${i % 3}`);
        svg.setAttribute("viewBox", "0 0 200 24");
        svg.setAttribute("preserveAspectRatio", "none");
        svg.setAttribute("aria-hidden", "true");
        svg.innerHTML = i % 3 === 1
          ? '<path d="M4 16 C 40 4, 90 22, 130 10 S 180 6, 196 14" pathLength="1"/>'
          : i % 3 === 2
          ? '<path d="M6 12 C 50 20, 120 2, 194 12 M 20 18 C 80 14, 140 22, 186 16" pathLength="1"/>'
          : '<path d="M3 14 C 30 22, 70 4, 110 14 S 170 20, 197 8" pathLength="1"/>';
        h.appendChild(svg);
        io.observe(h);
      });
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(scribble, { timeout: 700 }) : setTimeout(scribble, 250));
    if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });
    return () => { removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [marks]);

  return (
    <>
    <div className="micro" ref={layer} aria-hidden="true">
      {rail && marks.length > 1 && (
        <div className="rail" ref={railRef}>
          <i className="rail-fill" />
          {marks.map((m, i) => <i key={i} className="rail-dot" style={{ top: `${m * 100}%` }} />)}
          <span className="rail-stub"><b>01/{String(marks.length).padStart(2, "0")}</b></span>
        </div>
      )}
    </div>
    <LiveToast side={side} />
    </>
  );
}
