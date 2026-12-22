import { useMemo } from "react";
import { useCanvas } from "@/lib/useCanvas";
import { offscreen } from "@/lib/paint";
import { posterScene, scenes, type PlateScene } from "@/lib/scenes";
import type { Motif, SceneId } from "@/lib/content";

/** Ilustrasi malam beranimasi untuk kartu (solusi, cara kerja) dan poster event. */
export default function Plate({ scene, motif, seed = 1, className = "plate" }: { scene?: SceneId; motif?: Motif; seed?: number; className?: string }) {
  const def: PlateScene = useMemo(() => (scene ? scenes[scene] : posterScene(motif ?? "stage", seed)), [scene, motif, seed]);
  const ref = useCanvas<{ bg: HTMLCanvasElement; data: unknown }>({
    setup(w, h) {
      const [bg, ctx] = offscreen(w, h);
      const data = def.bg(ctx, w, h);
      return { bg, data };
    },
    frame(ctx, w, h, t, s) {
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(s.bg, 0, 0, w, h);
      def.fg(ctx, w, h, t, s.data);
    },
  }, 1.5, 60);
  return (
    <div className={className}>
      <canvas ref={ref} aria-hidden="true" />
    </div>
  );
}
