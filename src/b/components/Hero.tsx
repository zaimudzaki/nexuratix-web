import { useEffect, useMemo, useRef } from "react";
import { heroScene } from "@a/components/Hero";
import { useCanvas } from "@/lib/useCanvas";
import { home, solutions, tagline } from "@/lib/content";
import { t } from "@/lib/i18n";
import Orbit from "../chrome/Orbit";
import { gsap, reduced, SplitText } from "../lib/motion";

export { heroScene };
type Variant = "buyer" | "creator" | "home";

/**
 * Hero desain B. Judul sama dengan A, ditata ulang: tipografi raksasa (Archivo lebar/ramping),
 * kata terakhir jadi serif miring lime menyala, cincin orbit miring di belakang judul,
 * keterangan dalam kurung kurawal, lalu ilustrasi panggung kota A di kartu membulat
 * yang melebar penuh saat di-scroll, dengan pita ticker di bawahnya.
 */
export default function Hero({ title, variant = "buyer", ctas }: { title: string[]; variant?: Variant; ctas?: readonly { label: string; href: string; solid?: boolean }[] }) {
  const ref = useCanvas(heroScene(variant), 2, 30, true);
  const box = useRef<HTMLElement>(null);
  const ticker = useMemo(() => (variant === "home" ? home.intro.orbit : solutions.map((s) => s.title)), [variant]);
  const lines = title.map((l) => l.split(" "));
  const lastLine = lines.length - 1;

  useEffect(() => {
    const el = box.current!;
    if (reduced()) return;
    const ctx = gsap.context(() => {
      // intro: huruf melompat masuk dengan rotasi 3D (elastis), lalu keterangan & kartu
      const s = SplitText.create(el.querySelectorAll(".bh-w"), { type: "chars", charsClass: "bh-c" });
      gsap.from(s.chars, { yPercent: 105, rotateX: -80, autoAlpha: 0, duration: 1.2, ease: "elastic.out(1,0.75)", stagger: 0.028, delay: 0.25 });
      gsap.from(".bh-em", { yPercent: 60, autoAlpha: 0, filter: "blur(10px)", duration: 1.2, ease: "power3.out", delay: 0.9 });
      gsap.from(".bh-meta > *", { y: 18, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 1.1 });
      gsap.from(".bh-card", { y: 120, scale: 0.92, autoAlpha: 0, duration: 1.4, ease: "power4.out", delay: 0.8 });
      // scroll: judul naik & memudar, kartu panggung melebar penuh & sudutnya menghilang
      gsap.to(".bh-copy", { y: -90, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "45% top", scrub: true } });
      gsap.to(".bh-orbit", { scale: 0.92, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "45% top", scrub: true } });
      // jarak kiri-kanan kartu (px) → 0 saat di-scroll
      const side = () => Math.max((innerWidth - 1240) / 2, Math.min(56, Math.max(14, innerWidth * 0.04)));
      gsap.fromTo(".bh-card", { "--x": () => `${side()}px`, "--rad": "34px" }, { "--x": "0px", "--rad": "0px", ease: "none", scrollTrigger: { trigger: ".bh-card", start: "top 85%", end: "top 10%", scrub: true, invalidateOnRefresh: true } });
      gsap.to(".bh-paint", { yPercent: 12, ease: "none", scrollTrigger: { trigger: ".bh-card", start: "top bottom", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={box} className={`bh bh-${variant}`} data-tone="dark">
      <div className="bh-copy wrap">
        <p className="bh-tagrow lbl"><i className="lbl-o" />{variant === "home" ? "Nexuratix" : "Nexuraverse"}<span>✦</span>{t("Dibuat di Indonesia", "Made in Indonesia")}</p>
        <div className="bh-titlebox">
          <Orbit className="bh-orbit" follow />
          <h1 className="bh-title" aria-label={title.join(" ")}>
            {lines.map((ws, i) => (
              <span key={i} className={`bh-ln l${i}`} aria-hidden="true">
                {ws.map((w, j) => {
                  const em = i === lastLine && j === ws.length - 1;
                  return em ? <em key={j} className="bh-em">{w}</em> : <span key={j} className="bh-w">{w}</span>;
                })}
              </span>
            ))}
          </h1>
        </div>
        <div className="bh-meta">
          <p className="curly"><span className="cb" aria-hidden="true">{"{"}</span><span>{tagline}</span><span className="cb" aria-hidden="true">{"}"}</span></p>
          {ctas ? (
            <p className="bh-ctas">
              {ctas.map((c) => {
                const ext = c.href.startsWith("http");
                return <a key={c.label} className={`pill${c.solid ? " solid" : ""}`} href={c.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{c.label}{ext ? " ↗" : ""}</a>;
              })}
            </p>
          ) : (
            <p className="bh-cue"><span className="hand" aria-hidden="true">☞</span>{t("Scroll untuk mulai", "Scroll to begin")}<span className="hand r" aria-hidden="true">☜</span></p>
          )}
        </div>
      </div>
      <div className="bh-card" data-cursor={t("Panggung", "Stage")}>
        <canvas ref={ref} className="bh-paint" aria-hidden="true" />
        <div className="bh-tick" aria-hidden="true">
          <div className="bh-tick-tr">
            {[0, 1].map((k) => <span key={k}>{ticker.map((x) => <b key={x}>{x}<i>✦</i></b>)}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
