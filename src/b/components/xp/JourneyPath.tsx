import { t } from "@/lib/i18n";

type Step = { no: string; stage: string; doing: string; answer: string };

/**
 * Perjalanan event creator desain B (isi sama: 6 tahap, apa yang dilakukan, jawaban Nexuraverse).
 * Baris layanan ala sinii: nomor, judul besar, tangan menunjuk yang bergeser saat hover,
 * kolom "yang kamu kerjakan" vs tiket jawaban lime.
 */
export default function JourneyPath({ steps }: { steps: Step[] }) {
  return (
    <ol className="bjp" data-rows>
      <li className="bjp-head" aria-hidden="true"><span /><span>{t("Tahap", "Stage")}</span><span>{t("Yang kamu kerjakan", "What you do")}</span><span>{t("Jawaban Nexuraverse", "Nexuraverse's answer")}</span></li>
      {steps.map((s) => (
        <li key={s.no} className="bjp-row">
          <span className="bjp-no">{s.no}</span>
          <h3><span className="hand" aria-hidden="true">☞</span>{s.stage}</h3>
          <p className="bjp-do">{s.doing}</p>
          <p className="bjp-fix">{s.answer}</p>
        </li>
      ))}
    </ol>
  );
}
