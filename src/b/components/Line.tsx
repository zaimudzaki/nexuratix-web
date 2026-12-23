import { useEffect, useRef } from "react";
import type { Sign, Stage } from "@/lib/content";
import { t } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { gsap, reduced } from "../lib/motion";

const TONES = ["ink", "mist", "lime", "paper"] as const;

/**
 * "Bagaimana Nexuraverse tumbuh" desain B (konten sama: judul, 4 tahap, semua papan fitur).
 * Bukan kota canvas lagi: panel-panel besar yang digeser horizontal saat di-scroll (pin + scrub ala gsap.com),
 * angka romawi raksasa bergaris, fitur tiap tahap sebagai chip bernomor, bar progres di atas.
 */
export default function Line({ id, title, stages, signs }: { id: string; title: string; stages: Stage[]; signs: Sign[] }) {
  const sec = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sec.current!, tr = track.current!;
    if (reduced() || innerWidth < 760) return;
    const ctx = gsap.context(() => {
      const dist = () => tr.scrollWidth - innerWidth;
      const tw = gsap.to(tr, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true, onUpdate: (st) => el.style.setProperty("--p", st.progress.toFixed(3)) } });
      tr.querySelectorAll<HTMLElement>(".bln-panel").forEach((p) => {
        gsap.from(p.querySelectorAll(".bln-chips li"), { y: 40, rotate: () => gsap.utils.random(-12, 12), autoAlpha: 0, duration: 0.9, ease: "back.out(1.6)", stagger: 0.06, scrollTrigger: { trigger: p, containerAnimation: tw, start: "left 70%" } });
        gsap.from(p.querySelector(".bln-roman"), { xPercent: 30, ease: "none", scrollTrigger: { trigger: p, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);
  let n = 0;
  return (
    <section id={id} ref={sec} className="bln" data-tone="dark" aria-labelledby={`${id}-t`}>
      <div className="bln-bar" aria-hidden="true"><i /></div>
      <div className="bln-track" ref={track}>
        <header className="bln-intro">
          <p className="lbl"><i className="lbl-o" />{stages.length} {t("tahap", "stages")}</p>
          <h2 id={`${id}-t`} className="bln-title">{title}</h2>
          <p className="bln-cue"><span className="hand" aria-hidden="true">☞</span>{t("Scroll, panel bergeser ke samping", "Scroll, the panels slide sideways")}</p>
        </header>
        {stages.map((s, i) => (
          <article key={s.roman} className={`bln-panel t-${TONES[i % TONES.length]}`}>
            <span className="bln-roman" aria-hidden="true">{s.roman}</span>
            <p className="bln-no">{String(i + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}</p>
            <h3>{s.name}</h3>
            <p className="bln-text">{s.text}</p>
            <ul className="bln-chips">
              {signs.filter((g) => g.stage === i).map((g) => { n++; return <li key={g.label}><small>{String(n).padStart(2, "0")}</small><Icon id={g.icon} /><span>{g.label}</span></li>; })}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
