import { useEffect } from "react";

/**
 * Sisi buyer, "fun & interaktif":
 * kursor titik yang membesar jadi stiker "Lihat!" di atas kartu event,
 * kartu yang miring mengikuti pointer, dan elemen yang muncul memantul dengan sudut acak.
 */
export default function Fun() {
  useEffect(() => {
    const root = document.documentElement;
    document.querySelectorAll<HTMLElement>(".xp-fun .rv").forEach((el, i) => el.style.setProperty("--tilt", `${((i * 37) % 9) - 4}deg`));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = matchMedia("(pointer: fine)").matches;

    // kartu miring
    const tilt = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.(".xp-fun .tile, .xp-fun .etix, .xp-fun .tier") as HTMLElement | null;
      if (!t) return;
      const r = t.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      t.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      t.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
    };
    const untilt = (e: PointerEvent) => {
      const t = (e.target as Element).closest?.(".xp-fun .tile, .xp-fun .etix, .xp-fun .tier") as HTMLElement | null;
      if (t && !t.contains(e.relatedTarget as Node)) { t.style.removeProperty("--ry"); t.style.removeProperty("--rx"); }
    };
    document.addEventListener("pointermove", tilt);
    document.addEventListener("pointerout", untilt);

    // kursor
    let raf = 0;
    const dot = document.getElementById("fun-cursor")!;
    let mx = -100, my = -100, cx = -100, cy = -100;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX; my = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
      const el = e.target as Element;
      const big = el.closest?.(".tile, .lu-row, .cat-pill, .etix, [data-cursor]") as HTMLElement | null;
      const link = el.closest?.("a, button, input, label, summary");
      dot.classList.toggle("big", !!big);
      dot.classList.toggle("link", !big && !!link);
      dot.firstElementChild!.textContent = big ? big.dataset.cursor || "Lihat!" : "";
    };
    const loop = () => {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      dot.style.transform = `translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;
      // berhenti saat kursor sudah sampai, jalan lagi saat mouse bergerak
      raf = Math.abs(mx - cx) + Math.abs(my - cy) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    if (fine) {
      dot.hidden = false;
      root.classList.add("has-fun-cursor");
      addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      document.removeEventListener("pointermove", tilt);
      document.removeEventListener("pointerout", untilt);
      removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      dot.hidden = true;
      root.classList.remove("has-fun-cursor");
    };
  }, []);
  return <div id="fun-cursor" className="fun-cursor" aria-hidden="true" hidden><span /></div>;
}
