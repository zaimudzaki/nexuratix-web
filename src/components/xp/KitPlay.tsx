
/** Tombol untuk memutar transisi di halaman Motion Kit. */
export default function KitPlay({ k, label }: { k: string; label: string }) {
  return (
    <button type="button" className="kit-play" onClick={() => (window as unknown as { nxFx?: (k: string, l: string) => void }).nxFx?.(k, label)}>
      ▶ Putar
    </button>
  );
}
