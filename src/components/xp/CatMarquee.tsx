import { buyer } from "@/lib/content";

const WORDS = ["Konser", "Fun run", "Stand-up", "Festival", "Esports", "Pameran", "Pensi", "Workshop", "Meet & greet", "Teater"];
const MAP: Record<string, string> = { Konser: "Musik", Festival: "Musik", "Fun run": "Lari", "Stand-up": "Komedi", Esports: "Esports", Pameran: "Pameran" };

/** Dua baris pil kategori yang miring dan berjalan berlawanan arah. Klik untuk memfilter Explore. */
export default function CatMarquee() {
  const pick = (w: string) => {
    const cat = MAP[w] && buyer.categories.includes(MAP[w]) ? MAP[w] : "Semua";
    window.dispatchEvent(new CustomEvent("nx:cat", { detail: cat }));
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const row = (list: string[], off: number) =>
    [...list, ...list].map((w, i) => (
      <button key={i} type="button" tabIndex={i < list.length ? 0 : -1} aria-hidden={i >= list.length || undefined} className={`cat-pill p${(i + off) % 4}`} data-cursor="Filter!" onClick={() => pick(w)}>{w}</button>
    ));
  return (
    <section className="catmq" aria-label="Kategori event">
      <div className="catmq-row r1"><div className="catmq-track">{row(WORDS, 0)}</div></div>
      <div className="catmq-row r2"><div className="catmq-track">{row([...WORDS].reverse(), 2)}</div></div>
    </section>
  );
}
