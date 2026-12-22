import Logo from "@/components/Logo";
import Icon from "@/components/Icon";
import { useEffect, useRef, useState } from "react";
import { links, sitemap, solutions } from "@/lib/content";

type Drop = "events" | "solution" | "login" | null;

const loginOpts = [
  { label: "Masuk sebagai pembeli", note: "Tiket, referral, & riwayat", href: links.loginBuyer },
  { label: "Masuk sebagai creator", note: "Dashboard event creator", href: links.loginCreator },
];

const Chev = () => (
  <svg className="nav-chev" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const Ext = () => <span className="nav-ext" aria-hidden="true">↗</span>;

/**
 * Navbar utama: Home, Events ▾, Solution ▾, About, FAQ, lalu Book a Demo dan Login ▾.
 * Events mengarah ke situs utama nexuratix.com (pembeli), Solution ke halaman Nexuraverse (creator).
 * Di layar kecil semua isi pindah ke panel menu yang dibuka tombol garis tiga.
 */
export default function Mast({ current }: { current?: string; cta?: { label: string; href: string } }) {
  const [open, setOpen] = useState(false);
  const [drop, setDrop] = useState<Drop>(null);
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDrop(null));
    const out = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setDrop(null); };
    const sc = () => setScrolled(scrollY > 24);
    sc();
    addEventListener("keydown", k);
    addEventListener("pointerdown", out);
    addEventListener("scroll", sc, { passive: true });
    return () => { removeEventListener("keydown", k); removeEventListener("pointerdown", out); removeEventListener("scroll", sc); };
  }, []);

  // hover membuka dropdown di desktop; klik juga bisa (sentuh & keyboard)
  const enter = (d: Drop) => { clearTimeout(timer.current); setDrop(d); };
  const leave = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setDrop(null), 160); };
  const hover = (d: Drop) => ({ onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && enter(d), onPointerLeave: (e: React.PointerEvent) => e.pointerType === "mouse" && leave() });
  const toggle = (d: Drop) => () => setDrop(drop === d ? null : d);

  const inSolution = ["creator", "ecosystem", "solutions", "microsite"].includes(current ?? "");
  const ev = sitemap.events, so = sitemap.creator;

  return (
    <header ref={ref} className={`mast${open ? " open" : ""}${scrolled ? " scrolled" : ""}`}>
      <div className="mast-bar">
        <a className="mast-brand" href="/" aria-label="Nexuratix, ke Home"><Logo className="mast-logo" /></a>

        <nav className="nav-main" aria-label="Navigasi utama">
          <a href="/" className={current === "home" ? "on" : undefined} aria-current={current === "home" ? "page" : undefined}>Home</a>

          <div className={`nav-item${drop === "events" ? " show" : ""}`} {...hover("events")}>
            <button type="button" aria-expanded={drop === "events"} aria-controls="dd-events" onClick={toggle("events")}>{ev.label}<Chev /></button>
            <div className="nav-dd" id="dd-events">
              <p className="dd-head"><b>{ev.side}</b><span>di nexuratix.com</span></p>
              {ev.pages.map((p) => (
                <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" className="dd-link">
                  <Icon id={p.icon} />
                  <span><b>{p.label}<Ext /></b><small>{p.note}</small></span>
                </a>
              ))}
            </div>
          </div>

          <div className={`nav-item${drop === "solution" ? " show" : ""}`} {...hover("solution")}>
            <button type="button" className={inSolution ? "on" : undefined} aria-expanded={drop === "solution"} aria-controls="dd-solution" onClick={toggle("solution")}>{so.label}<Chev /></button>
            <div className="nav-dd wide" id="dd-solution">
              <div>
                <p className="dd-head"><b>{so.side}</b><a href={so.href}>Nexuraverse →</a></p>
                {so.pages.map((p) => (
                  <a key={p.id} href={p.href} className={`dd-link${current === p.id ? " on" : ""}`}>
                    <Icon id={p.icon} />
                    <span><b>{p.label}</b><small>{p.note}</small></span>
                  </a>
                ))}
              </div>
              <div className="dd-sols">
                <p className="dd-head"><b>6 Solutions</b></p>
                {solutions.map((s) => (
                  <a key={s.slug} href={`/nexuraverse/solutions/${s.slug}`} className="dd-sol" data-fx={s.title}>
                    <small>{s.no.padStart(2, "0")}</small>{s.title}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a href="/about" className={current === "about" ? "on" : undefined} aria-current={current === "about" ? "page" : undefined}>About</a>
          <a href="/faq" className={current === "faq" ? "on" : undefined} aria-current={current === "faq" ? "page" : undefined}>FAQ</a>
        </nav>

        <div className="nav-acts">
          <a className="nav-btn" href="/demo">Book a Demo</a>
          <div className={`nav-item${drop === "login" ? " show" : ""}`} {...hover("login")}>
            <button type="button" className="nav-btn solid" aria-expanded={drop === "login"} aria-controls="dd-login" onClick={toggle("login")}>Login<Chev /></button>
            <div className="nav-dd right" id="dd-login">
              {loginOpts.map((o) => (
                <a key={o.href} href={o.href} className="dd-link" target="_blank" rel="noopener noreferrer">
                  <span><b>{o.label}<Ext /></b><small>{o.note}</small></span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <button className="mast-toggle" type="button" aria-expanded={open} aria-controls="mast-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>

      {/* panel menu untuk layar kecil */}
      <div className="mast-fold" id="mast-menu" hidden={!open}>
        <a className={`mast-home${current === "home" ? " on" : ""}`} href="/">Home</a>
        <nav className="mast-group" aria-label={ev.side}>
          <p className="mast-group-head"><b>{ev.label}</b><span>{ev.side}</span></p>
          {ev.pages.map((p) => <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer">{p.label}<Ext /></a>)}
        </nav>
        <nav className="mast-group" aria-label={so.side}>
          <a className="mast-group-head" href={so.href}><b>{so.label}</b><span>{so.side}</span></a>
          {so.pages.map((p) => <a key={p.id} href={p.href} className={current === p.id ? "on" : undefined}>{p.label}</a>)}
        </nav>
        <a className={`mast-home${current === "about" ? " on" : ""}`} href="/about">About</a>
        <a className={`mast-home${current === "faq" ? " on" : ""}`} href="/faq">FAQ</a>
        <div className="mast-acts">
          <a className="btn-frame" href="/demo">Book a Demo</a>
          <a className="btn-frame solid" href={links.loginBuyer} target="_blank" rel="noopener noreferrer">Login pembeli</a>
          <a className="btn-frame wide" href={links.loginCreator} target="_blank" rel="noopener noreferrer">Login creator ↗</a>
        </div>
      </div>
    </header>
  );
}
