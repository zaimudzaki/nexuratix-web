import Logo from "@/components/Logo";
import { useEffect, useRef } from "react";
import { t } from "@/lib/i18n";

/**
 * Preloader kunjungan pertama: wordmark NEXURATIX terisi lime dari kiri sambil persen naik,
 * lalu layar terangkat. Hanya sekali per sesi (diatur script di <head>).
 */
export default function Preloader() {
  const num = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("pre-on")) return;
    const el = document.getElementById("pre");
    const t0 = performance.now(), dur = 1300;
    let raf = 0;
    const tick = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el?.style.setProperty("--p", String(e));
      if (num.current) num.current.textContent = `${Math.round(e * 100)}%`;
      if (k < 1) raf = requestAnimationFrame(tick);
      else { el?.classList.add("done"); setTimeout(() => root.classList.remove("pre-on"), 900); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div id="pre" className="pre" aria-hidden="true">
      <div className="pre-mark"><span className="pre-base"><Logo /></span><span className="pre-fill"><Logo title="Nexuratix" /></span></div>
      <span className="pre-num" ref={num}>0%</span>
      <span className="pre-sub">{t("Tiket · Event · Creator", "Tickets · Events · Creators")}</span>
    </div>
  );
}
