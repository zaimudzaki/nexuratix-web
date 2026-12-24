import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { t } from "@/lib/i18n";
import { gsap, reduced } from "../lib/motion";

/**
 * Desain B, Home: penjelasan tagline dengan geser ke samping (terinspirasi motion gsap.com).
 * Section di-pin, kalimat raksasa meluncur horizontal; tiap kata kunci punya stiker miring berwarna
 * yang menempel saat lewat tengah layar, bentuk-bentuk (cincin, bintang, tiket, kubah) berputar & berubah
 * ikut scroll, dan kata yang sudah lewat menyala putih. Di layar kecil / reduced motion: tersusun ke bawah.
 */
type Beat = { text: ReactNode; chips: { l: string; c: string; r: number }[]; shape: ReactNode; tone?: string };

const Ring = () => <svg viewBox="0 0 100 100" className="tr-sh tr-ring"><circle cx="50" cy="50" r="34" fill="none" stroke="currentColor" strokeWidth="18" /></svg>;
const Star = () => <svg viewBox="0 0 100 100" className="tr-sh tr-star"><path d="M50 4l12 30 32 3-24 21 7 32-27-17-27 17 7-32L6 37l32-3z" fill="currentColor" stroke="#000" strokeWidth="4" strokeLinejoin="round" /></svg>;
const Tix = () => <svg viewBox="0 0 120 70" className="tr-sh tr-tix"><path d="M8 6h104v18a11 11 0 0 0 0 22v18H8V46a11 11 0 0 0 0-22z" fill="currentColor" stroke="#000" strokeWidth="4" strokeLinejoin="round" /><path d="M80 10v50" stroke="#000" strokeWidth="3" strokeDasharray="5 6" /></svg>;
const Dome = () => <svg viewBox="0 0 120 70" className="tr-sh tr-dome"><path d="M6 66a54 54 0 0 1 108 0z" fill="currentColor" stroke="#000" strokeWidth="4" /></svg>;
const Lens = () => <svg viewBox="0 0 100 100" className="tr-sh tr-lens"><circle cx="42" cy="42" r="26" fill="#fff" stroke="#000" strokeWidth="8" /><path d="M62 62l26 26" stroke="#000" strokeWidth="12" strokeLinecap="round" /></svg>;
const Plus = () => <svg viewBox="0 0 100 100" className="tr-sh tr-plus"><path d="M38 8h24v30h30v24H62v30H38V62H8V38h30z" fill="currentColor" stroke="#000" strokeWidth="4" strokeLinejoin="round" /></svg>;
const Hand = () => <svg viewBox="0 0 60 70" className="tr-hand" aria-hidden="true"><path d="M22 66c-8-4-14-12-15-20l-3-14c-1-4 5-6 7-2l5 10V10c0-5 7-5 7 0v20-24c0-5 7-5 7 0v24-20c0-5 7-5 7 0v22-14c0-5 7-5 7 0v26c0 8-2 14-6 20z" fill="#fff" stroke="#000" strokeWidth="3.5" strokeLinejoin="round" /></svg>;

export default function TagRide() {
  const box = useRef<HTMLElement>(null);
  const beats: Beat[] = [
    { text: <>The <b>trusted</b></>, chips: [{ l: t("Dipercaya", "Trusted"), c: "lime", r: -6 }, { l: t("sejak hari pertama", "since day one"), c: "blue", r: 4 }], shape: <Ring /> },
    { text: <>event <b>ticketing</b> platform</>, chips: [{ l: "E-ticket · QR", c: "white", r: -3 }, { l: t("Bayar D+1", "Paid D+1"), c: "lime", r: 7 }], shape: <Tix /> },
    { text: <>for <b>Indonesian</b> communities.</>, chips: [{ l: t("Komunitas lokal", "Local communities"), c: "blue", r: -5 }, { l: t("Kampus sampai festival", "Campus to festival"), c: "white", r: 5 }], shape: <Dome /> },
    { text: <><b>Discover</b>,</>, chips: [{ l: t("Temukan event", "Find events"), c: "lime", r: 6 }], shape: <Lens /> },
    { text: <><b>create</b>,</>, chips: [{ l: t("Bikin eventmu", "Build your event"), c: "white", r: -7 }], shape: <Plus /> },
    { text: <>and <b>celebrate</b> your best moments.</>, chips: [{ l: t("Rayakan bareng", "Celebrate together"), c: "blue", r: -4 }, { l: "See you at the gate!", c: "lime", r: 5 }], shape: <Star /> },
  ];

  useEffect(() => {
    const el = box.current!;
    const mq = matchMedia("(max-width: 759px)");
    if (reduced() || mq.matches) { el.classList.add("static"); return; }
    const track = el.querySelector<HTMLElement>(".tr-track")!;
    const ctx = gsap.context(() => {
      const dist = () => track.scrollWidth - innerWidth;
      const tw = gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: el, pin: ".tr-pin", start: "top top", end: () => `+=${dist()}`, scrub: 0.8, invalidateOnRefresh: true, onUpdate: (st) => el.style.setProperty("--p", st.progress.toFixed(3)) } });
      el.querySelectorAll<HTMLElement>(".tr-beat").forEach((b) => {
        const chips = b.querySelectorAll(".tr-chip"), sh = b.querySelector(".tr-sh"), words = b.querySelector(".tr-say");
        gsap.fromTo(chips, { scale: 0, rotate: (i) => (i % 2 ? 40 : -40), yPercent: 80 }, { scale: 1, rotate: (i, c: HTMLElement) => +(c.dataset.r || 0), yPercent: 0, ease: "back.out(2.2)", duration: 0.7, stagger: 0.12, scrollTrigger: { trigger: b, containerAnimation: tw, start: "left 72%", toggleActions: "play none none reverse" } });
        if (sh) gsap.fromTo(sh, { rotate: -120, scale: 0.4, borderRadius: 0 }, { rotate: 200, scale: 1.1, ease: "none", scrollTrigger: { trigger: b, containerAnimation: tw, start: "left right", end: "right left", scrub: true } });
        if (words) gsap.fromTo(words, { "--lit": 0 }, { "--lit": 1, ease: "none", scrollTrigger: { trigger: words, containerAnimation: tw, start: "left 80%", end: "right 45%", scrub: true } });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={box} className="btr" data-tone="dark" aria-label="The trusted event ticketing platform for Indonesian communities. Discover, create, and celebrate your best moments.">
      <div className="tr-pin">
        <p className="tr-cue lbl"><i className="lbl-o" />{t("Kenalan dulu", "Say hello")}<span>✦</span>{t("geser terus", "keep scrolling")} →</p>
        <div className="tr-track" aria-hidden="true">
          <div className="tr-beat tr-open"><Hand /><span className="tr-say">Nexuratix<em> is…</em></span></div>
          {beats.map((b, i) => (
            <div key={i} className={`tr-beat b${i}`}>
              <div className="tr-chips">{b.chips.map((c) => <span key={c.l} className={`tr-chip c-${c.c}`} data-r={c.r} style={{ "--r": `${c.r}deg` } as CSSProperties}>{c.l}</span>)}</div>
              <span className="tr-say">{b.text}</span>
              <span className={`tr-shape s${i}`}>{b.shape}</span>
            </div>
          ))}
        </div>
        <div className="tr-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
