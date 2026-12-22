import { useEffect, useRef } from "react";
import { fit, reduced, type Ctx } from "./paint";

export type Scene<S> = {
  /** Dipanggil saat mount & resize. Siapkan layer statis di sini. */
  setup: (w: number, h: number) => S;
  /** Dipanggil tiap frame (t dalam detik). */
  frame: (ctx: Ctx, w: number, h: number, t: number, state: S) => void;
};

/**
 * Menggambar scene ke canvas: ukuran ikut elemen, animasi hanya jalan saat terlihat,
 * dan berhenti di satu frame bila pengguna memilih reduced motion.
 */
// waktu scroll terakhir, dipakai canvas latar untuk istirahat selama halaman sedang di-scroll
let lastScroll = 0;
if (typeof window !== "undefined") addEventListener("scroll", () => (lastScroll = performance.now()), { passive: true });

/**
 * fps < 60: animasi dibatasi kecepatannya. pause = true: berhenti sejenak selama halaman di-scroll
 * (hanya untuk latar besar seperti hero & jalan kota; ilustrasi solusi tetap jalan supaya tidak terlihat macet).
 */
export function useCanvas<S>(scene: Scene<S>, cap = 2, fps = 60, pause = false) {
  const ref = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef(scene);
  sceneRef.current = scene;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let ctx: Ctx, w = 0, h = 0, state: S, raf = 0, visible = false;
    const start = performance.now();
    const still = reduced();

    const draw = () => {
      sceneRef.current.frame(ctx, w, h, still ? 2 : (performance.now() - start) / 1000, state);
    };
    let last = 0;
    const loop = () => {
      const now = performance.now();
      if ((fps >= 60 || now - last >= 1000 / fps - 2) && (!pause || now - lastScroll > 160)) { last = now; draw(); }
      if (visible && !still) raf = requestAnimationFrame(loop);
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      w = r.width;
      h = r.height;
      ctx = fit(canvas, w, h, cap);
      state = sceneRef.current.setup(w, h);
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && ctx) loop();
    });
    io.observe(canvas);
    resize();

    return () => {
      ro.disconnect();
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [cap, fps, pause]);

  return ref;
}
