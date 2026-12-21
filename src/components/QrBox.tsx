import { rng } from "@/lib/paint";

/** QR dekoratif (CSS grid) dengan garis pindai bergerak. */
export default function QrBox({ seed, n = 11 }: { seed: number; n?: number }) {
  const r = rng(seed);
  const corner = (i: number, j: number) => (i < 3 && j < 3) || (i > n - 4 && j < 3) || (i < 3 && j > n - 4);
  return (
    <div className="qrbox" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: n * n }, (_, k) => {
        const i = k % n, j = Math.floor(k / n);
        const on = corner(i, j) || r() < 0.5;
        return <i key={k} style={{ opacity: on ? 1 : 0 }} />;
      })}
      <em />
    </div>
  );
}
