import { lang, setLang, t, type Lang } from "@/lib/i18n";

/** Pilihan bahasa ID / EN di pojok kanan atas. Default ID; EN mengubah seluruh situs ke English. */
export default function LangSwitch({ className = "" }: { className?: string }) {
  const opts: [Lang, string, string][] = [["id", "ID", "Bahasa Indonesia"], ["en", "EN", "English"]];
  return (
    <div className={`lang ${className}`} role="group" aria-label={t("Pilih bahasa", "Choose language")}>
      {opts.map(([v, short, full]) => (
        <button key={v} type="button" lang={v} className={lang === v ? "on" : undefined} aria-pressed={lang === v} title={full} onClick={() => setLang(v)}>{short}</button>
      ))}
    </div>
  );
}
