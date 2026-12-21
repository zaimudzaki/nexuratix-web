import Plate from "./Plate";
import { events, home } from "@/lib/content";

/** Cuplikan tiga event, mengarah ke halaman /events. */
export default function Teaser() {
  const picks = events.slice(0, 3);
  return (
    <section className="block wrap">
      <header className="block-head rv">
        <h2>{home.teaserTitle}</h2>
        <p className="mono-sub">{home.teaserSub}</p>
      </header>
      <ul className="teaser">
        {picks.map((e) => (
          <li key={e.slug} className="rv rv-box">
            <a className="tile" href={`/events/${e.slug}`}>
              <Plate motif={e.motif} seed={e.seed} className="tile-media" />
              <span className="tile-cat">{e.cat}</span>
              <p className="tile-cap"><b>{e.title}:</b> {e.blurb}</p>
              <p className="tile-meta">{e.date} | {e.city} | Mulai {e.price}</p>
            </a>
          </li>
        ))}
      </ul>
      <p className="teaser-more rv">
        <a className="btn-frame" href="/events">Lihat semua event</a>
      </p>
      <p className="note">Event di atas adalah contoh untuk konsep desain.</p>
    </section>
  );
}
