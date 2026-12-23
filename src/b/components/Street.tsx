import { useEffect, useRef, useState } from "react";
import { streetScene } from "@a/components/Street";
import Logo from "@/components/Logo";
import { useCanvas } from "@/lib/useCanvas";
import { contact, copyright, footerLinks, links, tagline } from "@/lib/content";
import { t } from "@/lib/i18n";
import Orbit from "../chrome/Orbit";
import { scrollToEl } from "../lib/motion";

/** Jam Jakarta yang berdetak (WIB). */
function Clock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setNow(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="sf-clock"><i aria-hidden="true" />JAKARTA · <time>{now || "--:--:--"}</time> WIB</span>;
}

/**
 * Footer desain B. Isi sama dengan A (judul + CTA, tagline, kontak, copyright, link footer, wordmark NEXURATIX,
 * ilustrasi antrean → gate → panggung) dalam tata letak baru: logo di dalam orbit, kolom mono,
 * jam WIB, tombol kembali ke atas, dan ilustrasi jalan raya di panel membulat.
 */
export default function Street({ title, cta, href }: { title: string; cta: string; href: string }) {
  const ref = useCanvas(streetScene, 2, 30, true);
  const mark = useRef<HTMLDivElement>(null);
  return (
    <footer className="sf" data-tone="dark">
      <div className="sf-top wrap">
        <p className="lbl"><i className="lbl-o" />{t("Langkah berikutnya", "Next step")}</p>
        <h2 className="sf-title" data-split>{title}</h2>
        <p className="sf-tag">{tagline}</p>
        <a className="pill solid big" href={href} data-magnet><span>{cta}</span><i className="pill-ar" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></i></a>
      </div>

      <div className="sf-orbit wrap" aria-hidden="true">
        <Orbit tilt={-7} draw={false} />
        <Logo className="sf-logo" />
      </div>

      <div className="sf-cols wrap">
        <address id="kontak" className="sf-col">
          <p className="lbl">{t("Kontak", "Contact")}</p>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
          <a href={`https://wa.me/${contact.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">{contact.phone} ↗</a>
          <span>{contact.address}</span>
        </address>
        <nav className="sf-col" aria-label="Footer">
          <p className="lbl">{t("Halaman", "Pages")}</p>
          {footerLinks.map((l) => <a key={l.label} href={l.href}>{l.label}</a>)}
        </nav>
        <div className="sf-col">
          <p className="lbl">Nexuratix</p>
          <a href={links.explore} target="_blank" rel="noopener noreferrer">Explore Events ↗</a>
          <Clock />
          <button type="button" className="sf-top-btn" onClick={() => scrollToEl(0, 0)}>{t("Kembali ke atas", "Back to top")} ↑</button>
        </div>
      </div>

      <div
        ref={mark}
        className="sf-mark"
        aria-hidden="true"
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}
      >
        <span className="sm-line">NEXURATIX</span>
        <span className="sm-glow">NEXURATIX</span>
      </div>

      <div className="sf-street" data-round>
        <canvas ref={ref} className="sf-canvas" aria-hidden="true" />
      </div>

      <div className="sf-bar wrap">
        <span>{copyright} · Made in Indonesia</span>
        <span className="sf-bar-r">ID · EN</span>
      </div>
    </footer>
  );
}
