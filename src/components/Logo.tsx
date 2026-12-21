import { FULL_D, FULL_VB, MARK_D, MARK_VB } from "@/lib/logo";

/** Logo Nexuratix sebagai SVG inline, warnanya ikut `currentColor`. */
export default function Logo({ mark = false, className, title }: { mark?: boolean; className?: string; title?: string }) {
  return (
    <svg className={className} viewBox={mark ? MARK_VB : FULL_VB} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path fill="currentColor" d={mark ? MARK_D : FULL_D} />
    </svg>
  );
}
