import { useRef, useState } from "react";
import Plate from "../Plate";
import { events } from "@/lib/content";

/** Daftar nama besar ala poster festival: hover mewarnai nama dan memunculkan poster yang mengikuti kursor. */
export default function Lineup() {
  const rows = events.map((e) => ({ name: e.title, e }));
  const [on, setOn] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const move = (ev: React.PointerEvent) => {
    const c = card.current;
    if (!c) return;
    const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
    c.style.transform = `translate(${ev.clientX - r.left}px,${ev.clientY - r.top}px) rotate(${((ev.clientX % 9) - 4) * 0.8}deg)`;
  };
  const cur = on == null ? null : rows[on].e;
  return (
    <section className="lineup wrap" aria-labelledby="lu-title" onPointerMove={move} onPointerLeave={() => setOn(null)}>
      <h2 id="lu-title" className="lu-title rv">Lineup bulan ini</h2>
      <ul>
        {rows.map((r, i) => (
          <li key={r.e.slug} className="rv">
            <a className={`lu-row c${i % 3}${on === i ? " on" : ""}`} href={`/events/${r.e.slug}`} data-cursor="Tiket!" onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
              <b>{r.name}</b>
              <small>{r.e.cat} · {r.e.date} · {r.e.city}</small>
            </a>
          </li>
        ))}
      </ul>
      <div className={`lu-card${cur ? " show" : ""}`} ref={card} aria-hidden="true">
        {cur && <Plate key={cur.slug} motif={cur.motif} seed={cur.seed} className="lu-plate" />}
        {cur && <span>Mulai {cur.price}</span>}
      </div>
    </section>
  );
}
