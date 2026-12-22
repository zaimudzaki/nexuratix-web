/**
 * Script kecil di <head>, jalan sebelum halaman tampil:
 * - kunjungan pertama di sesi: tampilkan preloader (wordmark terisi + persen);
 * - datang dari transisi: tutup layar dulu supaya tirai bisa dibuka mulus.
 */
export const fxHeadScript = `try{var s=sessionStorage,h=document.documentElement;if(!s.getItem("nx-pre")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){h.classList.add("pre-on");s.setItem("nx-pre","1");s.setItem("nx-intro","1")}var f=s.getItem("nx-fx");if(f){var d=JSON.parse(f);h.classList.add("fx-in","fx-in-"+d.k,"fx-g-"+(d.g||"nx"))}}catch(e){}`;
