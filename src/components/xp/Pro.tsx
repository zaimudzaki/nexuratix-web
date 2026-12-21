import { useEffect } from "react";

/**
 * Sisi creator, "engage & informatif":
 * smooth scroll, judul yang naik per kata dari balik garis, tombol magnetik,
 * bar progres baca, dan section yang sedikit mengecil saat ditinggalkan.
 */
export default function Pro() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;
    const offs: (() => void)[] = [];

    // --- judul per kata (setelah hidrasi selesai, supaya React tidak melihat DOM yang berubah)
    const splitHeads = () => {
    const heads = Array.from(document.querySelectorAll<HTMLElement>(".xp-pro main h2, .xp-pro main .phead h1, .xp-pro [data-split]"))
      .filter((h) => !h.closest(".line, .pit, .eco, .stack-card") && !h.dataset.done);
    heads.forEach((h) => {
      h.dataset.done = "1";
      let n = 0;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((c) => {
          if (c.nodeType === 3) {
            const parts = (c.textContent || "").split(/(\s+)/);
            const frag = document.createDocumentFragment();
            parts.forEach((p) => {
              if (!p) return;
              if (/^\s+$/.test(p)) return frag.appendChild(document.createTextNode(p));
              const o = document.createElement("span"); o.className = "wm";
              const i = document.createElement("span"); i.textContent = p; i.style.setProperty("--i", String(n++));
              o.appendChild(i); frag.appendChild(o);
            });
            c.parentNode!.replaceChild(frag, c);
          } else if (c.nodeType === 1 && !(c as Element).matches("br, svg")) walk(c);
        });
      };
      walk(h);
      h.classList.add("split");
    });
    if (!reduce) {
      root.classList.add("split-ready");
      const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))), { rootMargin: "0px 0px -10% 0px" });
      heads.forEach((h) => io.observe(h));
      offs.push(() => io.disconnect());
    }
    };
    const idle = () => ("requestIdleCallback" in window ? requestIdleCallback(splitHeads, { timeout: 600 }) : setTimeout(splitHeads, 200));
    if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true });

    // --- bar progres
    const bar = document.getElementById("pro-progress")!;

    // --- section mengecil saat ditinggalkan
    // hanya section pendek; section tinggi (scene, tumpukan kartu) dibiarkan supaya tidak berat
    const secs = Array.from(document.querySelectorAll<HTMLElement>(".xp-pro main > section.block, .xp-pro main > section.work, .xp-pro main > section.how"))
      .filter((s) => s.offsetHeight < innerHeight * 1.6);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = root.scrollHeight - innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
        if (reduce) return;
        for (const s of secs) {
          const r = s.getBoundingClientRect();
          const k = r.bottom < innerHeight * 0.35 ? Math.min(1, (innerHeight * 0.35 - r.bottom) / (innerHeight * 0.5)) : 0;
          s.style.transform = k ? `scale(${(1 - k * 0.05).toFixed(4)})` : "";
          s.style.opacity = k ? String((1 - k * 0.5).toFixed(3)) : "";
        }
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    offs.push(() => removeEventListener("scroll", onScroll));

    if (reduce) return () => offs.forEach((f) => f());

    // --- tombol magnetik
    if (fine) {
      const mag = (e: PointerEvent) => {
        const b = (e.target as Element).closest?.(".xp-pro .btn-frame, .xp-pro .mag, .mast .btn-frame") as HTMLElement | null;
        document.querySelectorAll<HTMLElement>(".is-mag").forEach((x) => x !== b && (x.classList.remove("is-mag"), x.style.transform = ""));
        if (!b) return;
        const r = b.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
        b.classList.add("is-mag");
        b.style.transform = `translate(${(x * 0.28).toFixed(1)}px,${(y * 0.4).toFixed(1)}px)`;
      };
      document.addEventListener("pointermove", mag);
      offs.push(() => document.removeEventListener("pointermove", mag));
    }

    // --- smooth scroll (roda mouse saja; sentuh & keyboard tetap native)
    if (fine) {
      let target = scrollY, cur = scrollY, raf = 0, ours = false;
      const scrollable = (el: Element | null) => {
        for (; el && el !== document.body; el = el.parentElement) {
          const s = getComputedStyle(el);
          if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
        }
        return false;
      };
      const tick = () => {
        cur += (target - cur) * 0.16;
        if (Math.abs(target - cur) < 0.5) cur = target;
        ours = true; scrollTo({ top: cur, behavior: "instant" as ScrollBehavior });
        raf = cur === target ? 0 : requestAnimationFrame(tick);
      };
      const wheel = (e: WheelEvent) => {
        if (e.ctrlKey || scrollable(e.target as Element) || document.querySelector(".mast.open")) return;
        e.preventDefault();
        if (!raf) cur = scrollY, target = scrollY;
        const d = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
        target = Math.max(0, Math.min(root.scrollHeight - innerHeight, target + d));
        if (!raf) raf = requestAnimationFrame(tick);
      };
      const sync = () => { if (ours) { ours = false; return; } if (!raf) { cur = target = scrollY; } };
      addEventListener("wheel", wheel, { passive: false });
      addEventListener("scroll", sync, { passive: true });
      offs.push(() => { removeEventListener("wheel", wheel); removeEventListener("scroll", sync); cancelAnimationFrame(raf); });
    }
    return () => offs.forEach((f) => f());
  }, []);
  return <div id="pro-progress" className="pro-progress" aria-hidden="true" />;
}
