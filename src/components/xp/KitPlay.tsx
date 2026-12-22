/** Tombol untuk memutar transisi di halaman Motion Kit. */
export default function KitPlay({ k, label, logo }: { k: string; label: string; logo?: string }) {
  return (
    <button type="button" className="kit-play" onClick={() => (window as unknown as { nxFx?: (k: string, l: string, g?: string) => void }).nxFx?.(k, label, logo)}>
      ▶ Putar
    </button>
  );
}
