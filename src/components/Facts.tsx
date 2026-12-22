import { home } from "@/lib/content";
import { t } from "@/lib/i18n";

export default function Facts() {
  return (
    <section className="facts wrap" aria-label={t("Fakta platform", "Platform facts")}>
      <div className="facts-row rv">
        {home.facts.map((f) => (
          <div key={f.big}>
            <b className={f.big.length > 14 ? "long" : undefined}>{f.big}</b>
            <span>{f.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
