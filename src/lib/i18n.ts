// Bahasa situs: "id" (default, istilah bisnis English tetap dipakai) atau "en" (full English).
// Pilihan disimpan di localStorage (cadangan: window.name untuk iframe yang memblokir storage),
// bisa juga dipaksa lewat ?lang=en / ?lang=id. Ganti bahasa = muat ulang halaman, jadi semua
// teks cukup dipilih sekali saat modul dimuat.
import { EN } from "./en";

export type Lang = "id" | "en";
const KEY = "nx-lang";

function read(): Lang {
  if (typeof window === "undefined") return "id";
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "id") { save(q); return q; }
  try { const v = localStorage.getItem(KEY); if (v === "en" || v === "id") return v; } catch { /* storage diblokir */ }
  const m = /(?:^|;)nx-lang=(en|id)/.exec(window.name || "");
  return m ? (m[1] as Lang) : "id";
}
function save(l: Lang) {
  try { localStorage.setItem(KEY, l); } catch { /* storage diblokir */ }
  window.name = `${(window.name || "").replace(/(?:^|;)nx-lang=(en|id)/g, "")};nx-lang=${l}`;
}

export const lang: Lang = read();
if (typeof document !== "undefined") document.documentElement.lang = lang;

/** Ganti bahasa lalu muat ulang halaman yang sama. */
export function setLang(l: Lang) {
  if (l === lang) return;
  save(l);
  const u = new URL(location.href);
  u.searchParams.delete("lang");
  location.replace(u.toString());
}

/** Teks inline di komponen: t("Indonesia", "English"). */
export const t = (id: string, en: string) => (lang === "en" ? en : id);

/** Terjemahkan satu string lewat kamus (kunci = teks Indonesia). Tidak ada di kamus → tetap. */
export const tr = (s: string) => (lang === "en" ? EN[s] ?? s : s);

/** Kembalikan teks Indonesia asal dari teks hasil terjemahan (untuk lookup berbasis nama). */
const REV: Record<string, string> = Object.fromEntries(Object.entries(EN).map(([k, v]) => [v, k]));
export const untr = (s: string) => REV[s] ?? s;

/**
 * Terjemahkan seluruh isi objek konten (nilai string dan kunci objek) saat bahasa = en.
 * Objek konten ditulis dalam Bahasa Indonesia; terjemahan ada di lib/en.ts.
 */
export function tx<T>(v: T): T {
  if (lang !== "en") return v;
  const walk = (x: unknown): unknown => {
    if (typeof x === "string") return EN[x] ?? x;
    if (Array.isArray(x)) return x.map(walk);
    if (x && typeof x === "object") return Object.fromEntries(Object.entries(x).map(([k, val]) => [EN[k] ?? k, walk(val)]));
    return x;
  };
  return walk(v) as T;
}
