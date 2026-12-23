import Icon from "@/components/Icon";
import type { IconId } from "@/lib/content";

export type RingStat = { value: string; unit?: string; label: string; text: string; icon: IconId; alt: IconId; fill: number; tone?: "lime" | "amber" | "blue" };

/**
 * Angka utama Nexuraverse (konten sama dengan A). Desain B: kartu terminal gelap,
 * angka raksasa yang menghitung naik, meter garis yang terisi sesuai nilai, ikon berganti saat hover.
 */
export default function RingStats({ items, title, kicker }: { items: readonly RingStat[]; title?: string; kicker?: string }) {
  return (
    <section className="brs" data-tone="dark">
      <div className="wrap">
        {title && (
          <header className="b-head">
            <h2 className="b-h2" data-split>{title}</h2>
            {kicker && <p className="b-kick" dangerouslySetInnerHTML={{ __html: kicker }} />}
          </header>
        )}
        <ul className="brs-grid" data-cards>
          {items.map((s, i) => (
            <li key={s.label} className={`brs-it tone-${s.tone ?? "lime"}`}>
              <p className="brs-top"><span>STAT-{String(i + 1).padStart(2, "0")}</span>
                <span className="brs-ico"><span className="a"><Icon id={s.icon} /></span><span className="b"><Icon id={s.alt} /></span></span>
              </p>
              <b className="brs-val"><span data-count={s.value}>{s.value}</span>{s.unit && <small>{s.unit}</small>}</b>
              <i className="brs-meter"><em style={{ width: `${Math.round(s.fill * 100)}%` }} data-bar /></i>
              <h3>{s.label}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
