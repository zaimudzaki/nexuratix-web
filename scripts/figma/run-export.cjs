// Ekspor ilustrasi, ikon, dan logo Nexuratix jadi SVG berlayer untuk Figma.
// Pakai: node scripts/figma/run-export.cjs [folder-keluaran]
// Butuh paket esbuild + playwright (set ESBUILD_PATH bila esbuild dipasang di luar proyek).
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "../..");
const outDir = path.resolve(process.argv[2] || path.join(root, "figma-kit/svg"));

function load(name, envVar) {
  try { return require(name); } catch { return require(process.env[envVar]); }
}

(async () => {
  const esbuild = load("esbuild", "ESBUILD_PATH");
  const { chromium } = require("playwright");
  const built = await esbuild.build({
    entryPoints: [path.join(__dirname, "export-entry.ts")],
    bundle: true,
    write: false,
    format: "iife",
    jsx: "automatic",
    tsconfig: path.join(root, "tsconfig.json"),
    define: { "process.env.NODE_ENV": '"production"' },
    logLevel: "error",
  });
  const js = built.outputFiles[0].text;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setContent(`<!doctype html><html style='--f-mono:"Geist Mono";--f-sans:"Geist";--f-serif:"Newsreader"'><body></body></html>`);
  await page.addScriptTag({ content: "window.__NativePath2D = window.Path2D;" });
  await page.addScriptTag({ content: js });
  const files = await page.evaluate(() => window.__exportAll());
  await browser.close();
  if (errors.length) throw new Error(errors.join("\n"));
  for (const f of files) {
    const p = path.join(outDir, f.path);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, f.data);
  }
  console.log(`${files.length} file SVG ditulis ke ${outDir}`);
})().catch((e) => { console.error(e); process.exit(1); });
