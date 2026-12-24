import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Sign, Stage } from "@/lib/content";
import { t } from "@/lib/i18n";
import Icon from "@/components/Icon";
import { CityStrip, Train } from "../chrome/Flat";
import { gsap, reduced } from "../lib/motion";

/**
 * "Bagaimana Nexuraverse tumbuh" desain B. Format sama dengan A: judul + tahap aktif di kiri atas,
 * kota yang bergeser ke samping saat di-scroll (pin) sampai tahap terakhir, kereta NX EXPRESS melaju
 * di rel, papan fitur (bentuk tiket) muncul satu per satu saat kereta lewat.
 * Gaya B: ilustrasi vektor flat dengan landmark Indonesia seperti A (Candi Bentar, Jam Gadang, Gedung Sate, GOR, Suramadu, expo, Monas, stadion, panggung konser) di atas lime; papan fitur tergantung dari tali di langit sehingga tidak menutupi bangunan.
 * Layar kecil / reduced motion: tiap tahap ditumpuk vertikal dengan papan fiturnya.
 */
export default function Line({ id, title, stages, signs }: { id: string; title: string; stages: Stage[]; signs: Sign[] }) {
  const sec = useRef<HTMLElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const el = sec.current!, wd = world.current!;
    if (reduced() || innerWidth < 760) { el.classList.add("static"); return; }
    const ctx = gsap.context(() => {
      const dist = () => wd.scrollWidth - innerWidth; // berhenti tepat di ujung kanan kota, tidak ada lime kosong
      const tw = gsap.to(wd, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: el, start: "top top", end: () => `+=${dist() * 1.15}`, pin: true, scrub: 0.7, invalidateOnRefresh: true,
          onUpdate: (st) => {
            el.style.setProperty("--p", st.progress.toFixed(3));
            setCur(Math.min(stages.length - 1, Math.floor(st.progress * stages.length * 0.999)));
            el.classList.toggle("moving", Math.abs(st.getVelocity()) > 20);
          },
        },
      });
      wd.querySelectorAll<HTMLElement>(".bct-sign").forEach((s) => {
        gsap.from(s, { scale: 0, rotate: gsap.utils.random(-25, 25), y: -40, transformOrigin: "50% 0%", duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: s, containerAnimation: tw, start: "left 62%", toggleActions: "play none none reverse" } });
      });
    }, el);
    return () => ctx.revert();
  }, [stages.length]);

  let n = 0;
  const s = stages[cur];
  return (
    <section id={id} ref={sec} className="bct" data-tone="light" aria-labelledby={`${id}-t`}>
      <header className="bct-head">
        <h2 id={`${id}-t`} className="bct-title">{title}</h2>
        <p className="bct-dash" aria-hidden="true">{stages.map((x, i) => <i key={x.roman} className={i <= cur ? "on" : ""} />)}</p>
        <div className="bct-now" aria-live="polite">
          <p className="lbl"><b>{s.roman}</b> · {s.name}</p>
          <p className="bct-text" key={cur}>{s.text}</p>
        </div>
        <p className="bct-cue"><span className="hand" aria-hidden="true">☞</span>{t("Scroll, kereta melaju", "Scroll, the train rolls on")}</p>
      </header>
      <div className="bct-world" ref={world}>
        {stages.map((st, i) => {
          const mine = signs.filter((g) => g.stage === i);
          return (
            <div key={st.roman} className="bct-seg">
              <div className="bct-seg-head"><b>{st.roman}</b><span>{st.name}</span><p>{st.text}</p></div>
              <CityStrip w={1200} h={560} stage={i} seed={7 + i * 13} />
              <ul className="bct-signs">
                {mine.map((g, k) => {
                  n++;
                  return (
                    <li key={g.label} className="bct-sign" style={{ "--k": (k + 1) / (mine.length + 1), "--hgt": `${[18, 64, 38, 84][k % 4]}px` } as CSSProperties}>
                      <span className="bct-no">{String(n).padStart(2, "0")}</span>
                      <Icon id={g.icon} />
                      <i aria-hidden="true" />
                      <em>{g.label}</em>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
      <Train className="bct-train" />
      <div className="bct-bar" aria-hidden="true"><i /></div>
    </section>
  );
}
