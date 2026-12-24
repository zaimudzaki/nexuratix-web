import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { home, solutions } from "@/lib/content";
import Orbit from "../chrome/Orbit";
import { StageScene } from "../chrome/Flat";
import { gsap, reduced, SplitText } from "../lib/motion";

type Variant = "buyer" | "creator" | "home";

/**
 * Hero desain B. Judul sama dengan A, ditata ulang: tipografi raksasa (Archivo lebar/ramping),
 * kata terakhir jadi serif miring lime menyala, cincin orbit miring di belakang judul,
 * keterangan bertanda, lalu ilustrasi flat panggung konser di tengah kota (bianglala, kerumunan, sorot lampu)
 * di kartu lime membulat dengan pita ticker.
 */
export default function Hero({ title, variant = "buyer", ctas }: { title: string[]; variant?: Variant; ctas?: readonly { label: string; href: string; solid?: boolean }[] }) {
  const box = useRef<HTMLElement>(null);
  // tinggi elips orbit dihitung dari tinggi judul, supaya cincin hanya melingkari judul (tidak menembus kartu panggung)
  const [ry, setRy] = useState(130);
  useEffect(() => {
    const t = box.current!.querySelector<HTMLElement>(".bh-title")!;
    const fit = () => {
      const r = t.getBoundingClientRect(); const s = (r.width * 1.04) / 1000;
      const v = Math.max(70, Math.round((r.height * 0.6) / s));
      setRy(v);
      // pusat elips tepat di tengah judul (tanpa translate CSS yang bentrok dengan gerak gsap)
      t.parentElement!.style.setProperty("--ot", `${r.height / 2 - ((2 * v + 100) * s) / 2}px`);
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(t);
    return () => ro.disconnect();
  }, []);
  const ticker = useMemo(() => (variant === "home" ? home.intro.orbit : solutions.map((s) => s.title)), [variant]);
  const lines = title.map((l) => l.split(" "));
  const lastLine = lines.length - 1;

  // useLayoutEffect: animasi masuk dipasang sebelum frame pertama tergambar (tanpa kedip judul penuh lalu hilang)
  useLayoutEffect(() => {
    const el = box.current!;
    if (reduced()) return;
    const ctx = gsap.context(() => {
      // intro: huruf melompat masuk dengan rotasi 3D (elastis), lalu keterangan & kartu
      const s = SplitText.create(el.querySelectorAll(".bh-w"), { type: "chars", charsClass: "bh-c" });
      gsap.from(s.chars, { yPercent: 105, rotateX: -80, autoAlpha: 0, duration: 1.2, ease: "elastic.out(1,0.75)", stagger: 0.028, delay: 0.05 });
      gsap.from(".bh-em", { yPercent: 60, autoAlpha: 0, filter: "blur(10px)", duration: 1.2, ease: "power3.out", delay: 0.55 });
      if (el.querySelector(".bh-meta")) gsap.from(".bh-meta > *", { y: 18, autoAlpha: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, delay: 0.8 });
      gsap.from(".bh-card", { y: 120, scale: 0.92, autoAlpha: 0, duration: 1.4, ease: "power4.out", delay: 0.45 });
      // scroll: judul naik & memudar, kartu panggung melebar penuh & sudutnya menghilang
      gsap.to(".bh-copy", { y: -90, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "45% top", scrub: true } });
      gsap.to(".bh-orbit", { scale: 0.92, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "45% top", scrub: true } });
      // kartu panggung: cukup naik sedikit (transform saja, tanpa ubah lebar) supaya scroll tetap mulus
      gsap.fromTo(".bh-card", { y: 0 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".bh-card", start: "top 85%", end: "bottom top", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={box} className={`bh bh-${variant}`} data-tone="dark">
      <div className="bh-copy wrap">
        <div className="bh-titlebox">
          <Orbit className="bh-orbit" follow tilt={-4} ry={ry} />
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
        {ctas && (
          <div className="bh-meta">
            <p className="bh-ctas">
              {ctas.map((c) => {
                const ext = c.href.startsWith("http");
                return <a key={c.label} className={`pill${c.solid ? " solid" : ""}`} href={c.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{c.label}{ext ? " ↗" : ""}</a>;
              })}
            </p>
          </div>
        )}
      </div>
      <div className="bh-card">
        <StageScene className="bh-paint" />
        <div className="bh-tick" aria-hidden="true">
          <div className="bh-tick-tr">
            {[0, 1].map((k) => <span key={k}>{ticker.map((x) => <b key={x}>{x}<i>✦</i></b>)}</span>)}
          </div>
        </div>
      </div>
    </section>
  );
}
