import Icon from "../Icon";
import type { IconId } from "@/lib/content";

export type RingStat = { value: string; unit?: string; label: string; text: string; icon: IconId; alt: IconId; fill: number; tone?: "lime" | "amber" | "blue" };

/**
 * Angka dengan icon di dalam cincin progres.
 * Cincin tergambar saat masuk layar; saat di-hover icon berputar keluar dan icon kedua masuk.
 */
export default function RingStats({ items, title, kicker }: { items: readonly RingStat[]; title?: string; kicker?: string }) {
  return (
    <section className="rings wrap" data-curve>
      {title && (
        <header className="rings-head rv">
          <h2>{title}</h2>
          {kicker && <p className="kicker" dangerouslySetInnerHTML={{ __html: kicker }} />}
        </header>
      )}
      <ul className="rings-row">
        {items.map((s) => (
          <li key={s.label} className={`ring rv tone-${s.tone ?? "lime"}`} style={{ ["--fill" as string]: s.fill }}>
            <span className="ring-ico">
              <svg className="ring-svg" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" pathLength="1" className="ring-bg" /><circle cx="24" cy="24" r="21" pathLength="1" className="ring-fg" /></svg>
              <span className="ring-a"><Icon id={s.icon} /></span>
              <span className="ring-b"><Icon id={s.alt} /></span>
            </span>
            <b className="ring-val">{s.value}{s.unit && <small>{s.unit}</small>}</b>
            <h3>{s.label}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
