export const rupiah = (n: number) => "Rp " + Math.round(n).toLocaleString("id-ID");
/** Harga tier dibulatkan ke ribuan terdekat. */
export const tierPrice = (base: number, mult: number) => Math.round((base * mult) / 1000) * 1000;
