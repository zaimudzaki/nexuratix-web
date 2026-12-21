import { home } from "@/lib/content";

export default function Facts() {
  return (
    <section className="facts wrap" aria-label="Fakta platform">
      <div className="facts-row rv">
        {home.facts.map((f) => (
          <div key={f.big}>
            <b>{f.big}</b>
            <span>{f.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
