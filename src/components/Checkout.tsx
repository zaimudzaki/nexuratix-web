import { useEffect, useState } from "react";
import QrBox from "./QrBox";
import { buyer, events } from "@/lib/content";
import { rupiah, tierPrice } from "@/lib/format";

const methods = [
  { id: "qris", label: "QRIS", note: "Semua e-wallet & m-banking" },
  { id: "va", label: "Virtual Account", note: "BCA, Mandiri, BNI, BRI, dll." },
  { id: "ewallet", label: "E-wallet", note: "GoPay, OVO, DANA, ShopeePay" },
];
const FEE = 5000;

/** Checkout satu halaman: tiket → data pemesan → pembayaran → e-ticket. Demo tanpa transaksi sungguhan. */
export default function Checkout() {
  const [slug, setSlug] = useState(events[1].slug);
  const [tier, setTier] = useState(buyer.tiers[0].id);
  const [qty, setQty] = useState(1);
  const [method, setMethod] = useState("qris");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(15 * 60);

  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const e = q.get("event"), t = q.get("tier");
    if (e && events.some((x) => x.slug === e)) setSlug(e);
    if (t && buyer.tiers.some((x) => x.id === t)) setTier(t);
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const ev = events.find((x) => x.slug === slug)!;
  const tr = buyer.tiers.find((x) => x.id === tier)!;
  const unit = tierPrice(ev.base, tr.mult);
  const total = unit * qty + FEE;
  const valid = name.trim().length > 1 && /\S+@\S+\.\S+/.test(email);
  const mm = String(Math.floor(left / 60)).padStart(2, "0"), ss = String(left % 60).padStart(2, "0");

  if (done) {
    return (
      <div className="co-done rv in">
        <p className="co-ok">✓ Pembayaran berhasil (demo)</p>
        <h2>E-ticket kamu sudah terbit</h2>
        <div className="etix-card solo">
          <div className="etix-main">
            <small>E-ticket · {tr.name} · {qty} orang</small>
            <b>{ev.title}</b>
            <span>{ev.date} · {ev.venue}</span>
          </div>
          <div className="etix-stub"><QrBox seed={ev.seed + qty} /></div>
        </div>
        <div className="co-done-acts">
          <a className="btn-frame solid" href="/tickets">Buka My Tickets</a>
          <a className="btn-frame" href="/tickets#referral">Ajak teman, dapat reward</a>
        </div>
      </div>
    );
  }

  return (
    <form className="co" onSubmit={(e) => { e.preventDefault(); if (valid) setDone(true); }}>
      <div className="co-steps">
        <fieldset className="co-step rv">
          <legend><small>/01</small> Tiket</legend>
          <label className="co-field">
            <span>Event</span>
            <select value={slug} onChange={(e) => setSlug(e.target.value)}>
              {events.map((x) => <option key={x.slug} value={x.slug}>{x.title} · {x.city}</option>)}
            </select>
          </label>
          <div className="co-tiers" role="radiogroup" aria-label="Kategori tiket">
            {buyer.tiers.map((t) => (
              <label key={t.id} className={tier === t.id ? "on" : undefined}>
                <input type="radio" name="tier" value={t.id} checked={tier === t.id} onChange={() => setTier(t.id)} />
                <b>{t.name}</b>
                <span>{rupiah(tierPrice(ev.base, t.mult))}</span>
              </label>
            ))}
          </div>
          <div className="co-qty">
            <span>Jumlah</span>
            <button type="button" aria-label="Kurangi" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" aria-label="Tambah" onClick={() => setQty(Math.min(6, qty + 1))}>+</button>
          </div>
        </fieldset>
        <fieldset className="co-step rv">
          <legend><small>/02</small> Data pemesan</legend>
          <label className="co-field"><span>Nama lengkap</span><input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
          <label className="co-field"><span>Email (e-ticket dikirim ke sini)</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>
        </fieldset>
        <fieldset className="co-step rv">
          <legend><small>/03</small> Pembayaran</legend>
          <div className="co-methods" role="radiogroup" aria-label="Metode pembayaran">
            {methods.map((m) => (
              <label key={m.id} className={method === m.id ? "on" : undefined}>
                <input type="radio" name="method" value={m.id} checked={method === m.id} onChange={() => setMethod(m.id)} />
                <b>{m.label}</b>
                <span>{m.note}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <aside className="co-sum">
        <p className="co-timer">Selesaikan dalam <b>{mm}:{ss}</b></p>
        <small>Ringkasan</small>
        <h3>{ev.title}</h3>
        <p className="co-sub">{ev.date} · {ev.venue}</p>
        <dl>
          <div><dt>{tr.name} × {qty}</dt><dd>{rupiah(unit * qty)}</dd></div>
          <div><dt>Biaya layanan</dt><dd>{rupiah(FEE)}</dd></div>
          <div className="tot"><dt>Total</dt><dd>{rupiah(total)}</dd></div>
        </dl>
        <button className="btn-frame solid co-pay" type="submit" disabled={!valid}>Bayar dengan {methods.find((m) => m.id === method)!.label}</button>
        {!valid && <p className="co-hint">Isi nama dan email dulu untuk lanjut.</p>}
        <p className="co-hint">Demo konsep desain: tidak ada transaksi sungguhan.</p>
      </aside>
    </form>
  );
}
