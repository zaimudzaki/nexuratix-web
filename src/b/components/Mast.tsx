import Logo from "@/components/Logo";
import Icon from "@/components/Icon";
import LangSwitch from "@a/components/LangSwitch";
import { useEffect, useRef, useState } from "react";
import { links, sitemap, solutions } from "@/lib/content";
import { t } from "@/lib/i18n";
import { gsap, getLenis, reduced } from "../lib/motion";

type Drop = "solution" | "login" | null;

const loginOpts = [
  { label: t("Masuk sebagai pembeli", "Log in as buyer"), note: t("Tiket & riwayat pembelian", "Tickets & order history"), href: links.loginBuyer },
  { label: t("Masuk sebagai creator", "Log in as creator"), note: t("Dashboard event creator", "Event creator dashboard"), href: links.loginCreator },
];
const Chev = () => <svg className="bn-chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Arrow = () => <i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i>;

/**
 * Navbar desain B: tiga pil mengambang (logo · menu · aksi). Tersembunyi saat scroll turun,
 * muncul lagi saat scroll naik, dan warnanya ikut section di bawahnya (terang/gelap/lime).
 * Isi & urutan sama dengan navbar A: Home, Solution ▾, Guidebook, FAQ, Explore Events, Book a Demo, Login ▾, ID/EN.
 */
export default function Mast({ current }: { current?: string; cta?: { label: string; href: string } }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<Drop>(null);
  const ref = useRef<HTMLElement>(null);
  const fold = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const el = ref.current!;
    const k = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDrop(null));
    const out = (e: PointerEvent) => { if (!el.contains(e.target as Node)) setDrop(null); };
    let last = scrollY, raf = 0;
    const tone = () => {
      raf = 0;
      const y = scrollY;
      el.classList.toggle("scrolled", y > 30);
      if (!el.classList.contains("hold")) el.classList.toggle("away", y > last + 4 && y > 260);
      if (y < last - 4) el.classList.remove("away");
      last = y;
      // warna mengikuti section di bawah navbar
      const under = document.elementsFromPoint(innerWidth / 2, 34).find((n) => n instanceof HTMLElement && n.closest("[data-tone]") && !el.contains(n));
      el.dataset.on = (under?.closest("[data-tone]") as HTMLElement | null)?.dataset.tone ?? "dark";
    };
    const sc = () => { if (!raf) raf = requestAnimationFrame(tone); };
    tone();
    addEventListener("keydown", k);
    addEventListener("pointerdown", out);
    addEventListener("scroll", sc, { passive: true });
    return () => { removeEventListener("keydown", k); removeEventListener("pointerdown", out); removeEventListener("scroll", sc); };
  }, []);

  // menu layar kecil: kunci scroll + link besar masuk berurutan
  useEffect(() => {
    const l = getLenis();
    document.documentElement.classList.toggle("bn-locked", open);
    if (open) { l?.stop(); if (!reduced() && fold.current) gsap.fromTo(fold.current.querySelectorAll(".bf-big, .bf-sub a, .bf-acts > *"), { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "power4.out", stagger: 0.04 }); }
    else l?.start();
  }, [open]);

  const enter = (d: Drop) => { clearTimeout(timer.current); setDrop(d); ref.current?.classList.add("hold"); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => { setDrop(null); ref.current?.classList.remove("hold"); }, 180); };
  const hover = (d: Drop) => ({ onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && enter(d), onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && leave() });
  const toggle = (d: Drop) => () => setDrop(drop === d ? null : d);
  const inSolution = ["creator", "ecosystem", "solutions"].includes(current ?? "");
  // Guidebook sudah jadi menu sendiri, jadi tidak diulang di dalam Solution
  const so = { ...sitemap.creator, pages: sitemap.creator.pages.filter((p) => p.id !== "guidebook") };
  const on = (id: string) => (current === id ? { className: "on", "aria-current": "page" as const } : {});

  return (
    <header ref={ref} className={`bn${open ? " open" : ""}${drop ? " dropping" : ""}`} data-on="dark">
      <div className="bn-bar">
        <a className="bn-pill bn-brand" href="/" aria-label={t("Nexuratix, ke Home", "Nexuratix, go to Home")} data-fx="Home"><Logo className="bn-logo" /></a>

        <nav className="bn-pill bn-main" aria-label={t("Navigasi utama", "Main navigation")}>
          <a href="/" {...on("home")}><span className="rl" data-t="Home"><span>Home</span></span></a>
          <div className={`bn-item${drop === "solution" ? " show" : ""}`} {...hover("solution")}>
            <button type="button" className={inSolution ? "on" : undefined} aria-expanded={drop === "solution"} aria-controls="bd-solution" onClick={toggle("solution")}><span className="rl" data-t={so.label}><span>{so.label}</span></span><Chev /></button>
          </div>
          <a href="/nexuraverse/guidebook" {...on("guidebook")}><span className="rl" data-t="Guidebook"><span>Guidebook</span></span></a>
          <a href="/faq" {...on("faq")}><span className="rl" data-t="FAQ"><span>FAQ</span></span></a>
        </nav>

        <div className="bn-pill bn-acts">
          <a className="bn-link" href={links.explore} target="_blank" rel="noopener noreferrer"><span className="rl" data-t="Explore Events ↗"><span>Explore Events ↗</span></span></a>
          <a className="bn-cta" href="/demo" data-magnet><span>Book a Demo</span><Arrow /></a>
          <div className={`bn-item${drop === "login" ? " show" : ""}`} {...hover("login")}>
            <button type="button" className="bn-login" aria-expanded={drop === "login"} aria-controls="bd-login" onClick={toggle("login")}>Login<Chev /></button>
          </div>
          <LangSwitch className="bn-lang" />
        </div>

        <button className="bn-pill bn-toggle" type="button" aria-expanded={open} aria-controls="bn-fold" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span>{open ? t("Tutup", "Close") : "Menu"}</span><i /><i />
        </button>
      </div>

      {/* mega dropdown Solution */}
      <div className={`bd bd-wide${drop === "solution" ? " show" : ""}`} id="bd-solution" {...hover("solution")}>
        <div className="bd-col">
          <p className="bd-head"><b className="c-lime">{so.side}</b><a href={so.href}>Nexuraverse →</a></p>
          {so.pages.map((p) => (
            <a key={p.id} href={p.href} className={`bd-link${current === p.id ? " on" : ""}`}>
              <Icon id={p.icon} />
              <span><b>{p.label}</b><small>{p.note}</small></span>
              <i aria-hidden="true">→</i>
            </a>
          ))}
        </div>
        <div className="bd-col bd-sols">
          <p className="bd-head"><b className="c-blue">6 Solutions</b></p>
          <div className="bd-grid">
            {solutions.map((s) => (
              <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="bd-sol" data-fx={s.title}>
                <small>{s.no.padStart(2, "0")}</small><b>{s.title}</b>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className={`bd bd-right${drop === "login" ? " show" : ""}`} id="bd-login" {...hover("login")}>
        {loginOpts.map((o) => (
          <a key={o.href} href={o.href} className="bd-link" target="_blank" rel="noopener noreferrer">
            <span><b>{o.label} ↗</b><small>{o.note}</small></span>
          </a>
        ))}
      </div>

      {/* menu layar kecil: layar penuh, link raksasa */}
      <div className="bf" id="bn-fold" ref={fold} hidden={!open}>
        <nav aria-label={t("Navigasi utama", "Main navigation")}>
          <span className="bf-m"><a className={`bf-big${current === "home" ? " on" : ""}`} href="/">Home</a></span>
          <span className="bf-m"><a className={`bf-big${inSolution ? " on" : ""}`} href={so.href}>{so.label}<small>{so.side}</small></a></span>
          <div className="bf-sub">{so.pages.map((p) => <span className="bf-m" key={p.id}><a href={p.href} className={current === p.id ? "on" : undefined}>{p.label}</a></span>)}</div>
          <span className="bf-m"><a className={`bf-big${current === "guidebook" ? " on" : ""}`} href="/nexuraverse/guidebook">Guidebook</a></span>
          <span className="bf-m"><a className={`bf-big${current === "faq" ? " on" : ""}`} href="/faq">FAQ</a></span>
        </nav>
        <div className="bf-acts">
          <a className="pill" href={links.explore} target="_blank" rel="noopener noreferrer">Explore Events ↗</a>
          <a className="pill solid" href="/demo">Book a Demo</a>
          <a className="pill" href={links.loginBuyer} target="_blank" rel="noopener noreferrer">{t("Login pembeli", "Buyer login")} ↗</a>
          <a className="pill" href={links.loginCreator} target="_blank" rel="noopener noreferrer">{t("Login creator", "Creator login")} ↗</a>
          <LangSwitch className="bn-lang" />
        </div>
      </div>
    </header>
  );
}
