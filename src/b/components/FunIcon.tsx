import { ICONS, funIconFor, type FunId } from "@a/components/FunIcon";

export { ICONS, funIconFor };
export type { FunId };

/**
 * Ikon desain B: bukan stiker berisi warna (gaya A), tapi garis tipis di dalam lingkaran
 * bergaris (ala label sinii / chip gsap). Isi lingkaran berganti lime saat baris induknya di-hover.
 */
export default function FunIcon({ id }: { id: FunId; i?: number; tone?: string }) {
  return (
    <span className="bico" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d={ICONS[id].s} /></svg>
    </span>
  );
}
