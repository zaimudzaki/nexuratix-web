import Logo from "@/components/Logo";
import { useEffect, useState } from "react";
import { footerLinks, sitemap } from "@/lib/content";

function Ornament() {
  // Ornamen tengah: tiket kecil dengan kipas sorot lampu, diapit garis yang memudar.
  return (
    <svg className="mast-art" viewBox="0 0 240 24" aria-hidden="true">
      <defs>
        <linearGradient id="ml" x1="0" x2="1"><stop offset="0" stopColor="currentColor" stopOpacity="0" /><stop offset="1" stopColor="currentColor" /></linearGradient>
        <linearGradient id="mr" x1="1" x2="0"><stop offset="0" stopColor="currentColor" stopOpacity="0" /><stop offset="1" stopColor="currentColor" /></linearGradient>
      </defs>
      <path d="M110 16h20v7h-20zM110 19.5a1.6 1.6 0 0 0 0 0" fill="currentColor" />
      <circle cx="110" cy="19.5" r="1.8" fill="#000" />
      <circle cx="130" cy="19.5" r="1.8" fill="#000" />
      <path d="M120 16v7" stroke="#000" strokeWidth=".8" strokeDasharray="1 1" />
      <path d="M120 13L120 3M116.5 13.5L111 6M123.5 13.5L129 6M113.5 15L104 11M126.5 15L136 11" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M8 22.5H96M50 18.5H96" stroke="url(#ml)" strokeWidth="1" fill="none" />
      <path d="M232 22.5H144M190 18.5H144" stroke="url(#mr)" strokeWidth="1" fill="none" />
      <path d="M100 19.5l2.5 2.5-2.5 2.5-2.5-2.5zM140 19.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="currentColor" />
    </svg>
  );
}

/** Header berbingkai; menunya adalah peta situs Nexuratix (sisi buyer, sisi creator, footer). */
export default function Mast({ cta = { label: "Cari event", href: "/events" }, current }: { cta?: { label: string; href: string }; current?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const groups = [sitemap.buyer, sitemap.creator];
  return (
    <header className={`mast${open ? " open" : ""}`}>
      <div className="mast-bar">
        <a className="mast-brand" href="/" aria-label="Nexuratix, ke Home"><Logo className="mast-logo" /></a>
        <Ornament />
        <button className="mast-toggle" type="button" aria-expanded={open} aria-controls="mast-menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          <i /><i /><i />
        </button>
      </div>
      <div className="mast-fold" id="mast-menu" hidden={!open}>
        <a className={`mast-home${current === "home" ? " on" : ""}`} href="/">Home <small>nexuratix.com</small></a>
        {groups.map((g) => (
          <nav key={g.label} className="mast-group" aria-label={g.label}>
            <a className="mast-group-head" href={g.href}><b>{g.label}</b><span>{g.side}</span></a>
            {g.pages.map((pg, i) => (
              <a key={pg.id} href={pg.href} className={current === pg.id ? "on" : undefined} aria-current={current === pg.id ? "page" : undefined}>
                <small>/{String(i + 1).padStart(2, "0")}</small>{pg.label}
              </a>
            ))}
          </nav>
        ))}
        <nav className="mast-foot" aria-label="Lainnya">
          {footerLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="mast-acts">
          <a className="btn-frame" href="/demo">Book a Demo</a>
          <a className="btn-frame solid" href={cta.href} onClick={() => setOpen(false)}>{cta.label}</a>
        </div>
      </div>
    </header>
  );
}
