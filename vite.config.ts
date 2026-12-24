import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, URL } from "node:url";
import { fxHeadScript } from "./src/lib/fx";

const SRC = fileURLToPath(new URL("./src", import.meta.url));
const B = fileURLToPath(new URL("./src/b", import.meta.url));

/** Menyisipkan script kecil preloader/transisi ke <head> supaya jalan sebelum React tampil (desain A). */
const fxHead = (): Plugin => ({
  name: "nx-fx-head",
  transformIndexHtml: (html) => html.replace(/<!-- fx-head:[^>]*-->/, `<script>${fxHeadScript}</script>`),
});

/**
 * Desain B (A/B test): halaman, alur, dan konten SAMA dengan A (src/pages + src/lib).
 * Setiap import "@/components/X" diarahkan ke "src/b/components/X" kalau file B-nya ada,
 * jadi B cukup mengganti tampilan komponen. Dari dalam src/b, "@a/components/X" = versi A asli.
 */
const variantB = (): Plugin => ({
  name: "nx-variant-b",
  enforce: "pre",
  async resolveId(source, importer, opts) {
    // import relatif antar komponen A ("./FunIcon") juga ikut dialihkan ke versi B
    if (source.startsWith(".") && importer?.startsWith(`${SRC}/`) && !importer.startsWith(`${B}/`)) source = resolvePath(dirname(importer), source);
    const pre = ["@/components/", `${SRC}/components/`].find((p) => source.startsWith(p));
    if (!pre) return null;
    const rel = source.slice(pre.length).replace(/\.tsx?$/, "");
    for (const ext of [".tsx", ".ts"]) {
      const f = `${B}/components/${rel}${ext}`;
      if (existsSync(f) && f !== importer) return this.resolve(f, importer, { ...opts, skipSelf: true });
    }
    return null;
  },
  transformIndexHtml: (html) =>
    html
      .replace(/<!-- fx-head:[^>]*-->/, `<script>try{var h=document.documentElement,s=sessionStorage;h.classList.add("vb");if((s.getItem("nxb-fx")||!s.getItem("nxb-pre"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches)h.classList.add("fx-cover","fx-boot")}catch(e){}</script><style>html.fx-boot body::after{content:"";position:fixed;inset:0;z-index:399;background:#bbf213 radial-gradient(rgba(0,0,0,.13) 1.2px,transparent 1.5px) 0 0/24px 24px}html.fx-cover{background:#bbf213 radial-gradient(rgba(0,0,0,.13) 1.2px,transparent 1.5px) 0 0/24px 24px}html.fx-cover body{background:transparent!important}</style>`)
      .replace("<html", '<html data-variant="b"'),
});

export default defineConfig(({ mode }) => ({
  plugins: [react(), mode === "b" ? variantB() : fxHead()],
  resolve: { alias: { "@a": SRC, "@": SRC } },
  build: { outDir: mode === "b" ? "dist-b" : "dist" },
}));
