import { useEffect, useMemo, useState } from "react";
import Plate from "./Plate";
import { buyer, events, type EventItem } from "@/lib/content";

function Tile({ e }: { e: EventItem }) {
  return (
    <li className="rv rv-box">
      <a className="tile" href={`/events/${e.slug}`} id={e.slug} aria-label={`${e.title}, ${e.date}`}>
        <Plate motif={e.motif} seed={e.seed} className="tile-media" />
        <span className="tile-cat">{e.cat}</span>
        <p className="tile-cap"><b>{e.title}:</b> {e.blurb}</p>
        <p className="tile-meta">{e.date} | {e.venue}, {e.city} | Mulai {e.price}</p>
      </a>
    </li>
  );
}

export default function Explore() {
  const [cat, setCat] = useState("Semua");
  const [q, setQ] = useState("");
  // dipanggil dari marquee kategori
  useEffect(() => {
    const on = (e: Event) => setCat((e as CustomEvent<string>).detail);
    addEventListener("nx:cat", on);
    return () => removeEventListener("nx:cat", on);
  }, []);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase();
    return events.filter((e) => (cat === "Semua" || e.cat === cat) && (!k || `${e.title} ${e.city} ${e.venue}`.toLowerCase().includes(k)));
  }, [cat, q]);
  // susun ke tiga kolom bergantian, seperti dinding poster
  const cols: EventItem[][] = [[], [], []];
  list.forEach((e, i) => cols[i % 3].push(e));

  return (
    <section id="explore" className="work wrap">
      <header className="block-head rv">
        <h2>{buyer.exploreTitle}</h2>
        <p className="mono-sub">{buyer.exploreSub}</p>
      </header>
      <form className="finder rv" onSubmit={(e) => e.preventDefault()} role="search">
        <label htmlFor="q" className="sr">Cari event</label>
        <input id="q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama event atau kota…" autoComplete="off" />
        <div className="chips" role="group" aria-label="Kategori">
          {buyer.categories.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </form>
      {list.length ? (
        <ul className="wall">
          {cols.map((col, i) => (
            <li key={i} className="col">
              <ul>{col.map((e) => <Tile key={e.slug} e={e} />)}</ul>
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">Belum ada event yang cocok. Coba kata kunci lain.</p>
      )}
      <p className="note">Event di atas adalah contoh untuk konsep desain.</p>
    </section>
  );
}
