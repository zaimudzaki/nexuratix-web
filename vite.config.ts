import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { fxHeadScript } from "./src/lib/fx";

/** Menyisipkan script kecil preloader/transisi ke <head> supaya jalan sebelum React tampil. */
const fxHead = (): Plugin => ({
  name: "nx-fx-head",
  transformIndexHtml: (html) => html.replace(/<!-- fx-head:[^>]*-->/, `<script>${fxHeadScript}</script>`),
});

export default defineConfig({
  plugins: [react(), fxHead()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
});
