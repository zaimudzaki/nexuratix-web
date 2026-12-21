import { useState } from "react";
import { contact, pages, solutions } from "@/lib/content";

/** Form Book a Demo: menyusun email ke tim Nexuraverse (tanpa backend). */
export default function DemoForm() {
  const [picked, setPicked] = useState<string[]>(["ticketing"]);
  const [scale, setScale] = useState(pages.demo.scales[1]);
  const [f, setF] = useState({ name: "", org: "", email: "", event: "" });
  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const body = encodeURIComponent(
    `Nama: ${f.name}\nOrganisasi: ${f.org}\nEmail: ${f.email}\nEvent: ${f.event}\nSkala: ${scale}\nMinat: ${picked.map((s) => solutions.find((x) => x.slug === s)?.title).join(", ")}`
  );
  return (
    <form className="demo" action={`mailto:${contact.email}`} onSubmit={(e) => { e.preventDefault(); location.href = `mailto:${contact.email}?subject=Book%20a%20Demo&body=${body}`; }}>
      <div className="demo-cols">
        <label className="co-field"><span>Nama</span><input required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" /></label>
        <label className="co-field"><span>Organisasi / EO</span><input value={f.org} onChange={(e) => setF({ ...f, org: e.target.value })} autoComplete="organization" /></label>
        <label className="co-field"><span>Email</span><input required type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} autoComplete="email" /></label>
        <label className="co-field"><span>Nama event</span><input value={f.event} onChange={(e) => setF({ ...f, event: e.target.value })} /></label>
      </div>
      <fieldset className="demo-set">
        <legend>Skala penonton</legend>
        <div className="chips">{pages.demo.scales.map((s) => <button key={s} type="button" aria-pressed={scale === s} onClick={() => setScale(s)}>{s}</button>)}</div>
      </fieldset>
      <fieldset className="demo-set">
        <legend>Solusi yang diminati</legend>
        <div className="chips">{solutions.map((s) => <button key={s.slug} type="button" aria-pressed={picked.includes(s.slug)} onClick={() => toggle(s.slug)}>{s.no}. {s.title}</button>)}</div>
      </fieldset>
      <button className="btn-frame solid demo-send" type="submit">Kirim permintaan demo</button>
      <p className="co-hint">Tombol ini membuka aplikasi email dengan pesan yang sudah terisi.</p>
    </form>
  );
}
