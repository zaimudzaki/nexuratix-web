import { useEffect, useRef } from "react";
import { useCanvas } from "@/lib/useCanvas";
import { drawStars, makeStars, stippleRect, type Star } from "@/lib/paint";

/**
 * Latar langit malam yang menempel di layar.
 * Butiran halus digambar sekali jadi background CSS; canvas hanya menggambar bintang berkedip,
 * 20 fps, dan diam selama halaman di-scroll supaya scroll tetap ringan.
 */
export default function Field() {
  const grainRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grain = document.createElement("canvas");
    grain.width = 240;
    grain.height = 240;
    stippleRect(grain.getContext("2d")!, 0, 0, 240, 240, "rgba(187,242,19,.07)", 0.18, 11, 2);
    if (grainRef.current) grainRef.current.style.backgroundImage = `url(${grain.toDataURL()})`;
  }, []);
  const ref = useCanvas<{ stars: Star[] }>({
    setup(w, h) {
      return { stars: makeStars(w, h, Math.round((w * h) / 9000), 5) };
    },
    frame(ctx, w, h, t, s) {
      ctx.clearRect(0, 0, w, h);
      drawStars(ctx, s.stars, t, 1);
    },
  }, 1.5, 20);
  return (
    <>
      <div ref={grainRef} className="field field-grain" aria-hidden="true" />
      <canvas ref={ref} className="field" aria-hidden="true" />
    </>
  );
}
