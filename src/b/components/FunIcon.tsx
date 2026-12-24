import { ICONS, funIconFor, type FunId } from "@a/components/FunIcon";

export { ICONS, funIconFor };
export type { FunId };

/**
 * Ikon desain B: bukan stiker berisi warna (gaya A), tapi garis tipis di dalam lingkaran
 * bergaris hitam (ala label sinii / chip gsap), isi lingkaran berwarna bergantian (lime, biru, hitam, putih)
 * supaya tidak polos; berputar sedikit saat baris induknya di-hover.
 */
export default function FunIcon({ id, i = 0, tone }: { id: FunId; i?: number; tone?: string }) {
  return (
    <span className={`bico k${tone === "lime" ? 0 : i % 4}`} aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={ICONS[id].s} /></svg>
    </span>
  );
}
