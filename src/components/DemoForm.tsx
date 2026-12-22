import { useState } from "react";
import FunIcon, { funIconFor } from "./FunIcon";
import { contact, pages, solutions, type SolutionSlug } from "@/lib/content";
import { templates, tools } from "@/lib/guide";

const STEPS = ["Jenis event", "Detail event", "Paket solusi", "Kontak & kirim"];
const ADDONS = ["Merchandise", "Parkir", "Loker", "Voucher F&B", "Shuttle", "Jersey", "Race pack delivery", "Meet & greet", "Sertifikat", "Makan siang", "Buku program", "Audio guide", "Kit workshop"];

type Detail = { name: string; desc: string; start: string; end: string; time: string; mode: "offline" | "online"; venue: string; city: string; perks: string };

/**
 * Book a Demo sebagai alur buat event: pilih template → isi detail → pilih paket solusi (dengan rincian fitur)
 * → kontak & ringkasan. Setelah terkirim, creator bisa menambah solusi yang belum diambil (upgrade / add-on).
 * Tanpa backend: hasilnya disusun jadi email ke tim Nexuraverse.
 */
export default function DemoForm() {
  const [step, setStep] = useState(0);
  const [tpl, setTpl] = useState(templates[0].id);
  const t = templates.find((x) => x.id === tpl)!;
  const [d, setD] = useState<Detail>({ name: "", desc: "", start: "", end: "", time: "", mode: "offline", venue: "", city: "", perks: "" });
  const [scale, setScale] = useState(pages.demo.scales[1]);
  const [tickets, setTickets] = useState<string[]>(t.tickets);
  const [newTicket, setNewTicket] = useState("");
  const [addons, setAddons] = useState<string[]>(t.addons);
  const [picked, setPicked] = useState<SolutionSlug[]>(t.suggest);
  const [open, setOpen] = useState<SolutionSlug | null>("ticketing");
  const [c, setC] = useState({ name: "", org: "", email: "", wa: "" });
  const [sent, setSent] = useState(false);
  const [base, setBase] = useState<SolutionSlug[]>([]);

  const chooseTpl = (id: string) => {
    const n = templates.find((x) => x.id === id)!;
    setTpl(id); setTickets(n.tickets); setAddons(n.addons); setPicked(n.suggest);
  };
  const toggle = <T,>(list: T[], set: (v: T[]) => void, v: T) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const set = (k: keyof Detail) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setD({ ...d, [k]: e.target.value });
  const title = (s: SolutionSlug) => solutions.find((x) => x.slug === s)!.title;

  const body = () => encodeURIComponent([
    `Nama: ${c.name}`, `Organisasi: ${c.org}`, `Email: ${c.email}`, `WhatsApp: ${c.wa}`, "",
    `Jenis event: ${t.title}`, `Nama event: ${d.name}`, `Deskripsi: ${d.desc}`,
    `Tanggal: ${d.start}${d.end ? ` s.d. ${d.end}` : ""} ${d.time}`, `Lokasi: ${d.mode === "online" ? "Online" : `${d.venue}, ${d.city}`}`,
    `Skala: ${scale}`, `Kategori tiket: ${tickets.join(", ")}`, `Add-on: ${addons.join(", ") || "-"}`, `Yang ditawarkan ke pembeli: ${d.perks || "-"}`, "",
    `Paket solusi: ${picked.map(title).join(", ")}`,
  ].join("\n"));
  const send = (subject: string) => { location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${body()}`; if (!sent) setBase(picked); setSent(true); };

  const canNext = step !== 1 || d.name.trim().length > 0;
  const go = (n: number) => { setStep(n); document.getElementById("demo-top")?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  if (sent) {
    const rest = solutions.filter((s) => !base.includes(s.slug));
    const added = picked.filter((x) => !base.includes(x));
    return (
      <div className="demo wiz" id="demo-top">
        <div className="wiz-done">
          <FunIcon id="confetti" tone="lime" />
          <h2>Permintaan demo terkirim</h2>
          <p>Tim Nexuraverse akan menghubungi {c.name || "kamu"} dalam satu hari kerja. Paket kamu: <b>{base.map(title).join(", ")}</b>.</p>
        </div>
        {rest.length > 0 && (
          <div className="wiz-up">
            <h3>Upgrade & add-on solusi</h3>
            <p className="co-hint">Tambahkan solusi yang belum kamu ambil. Bisa juga nanti setelah event berjalan.</p>
            <ul className="wiz-sols">
              {rest.map((s) => (
                <li key={s.slug} className="wiz-sol">
                  <div className="wiz-sol-head"><small>{s.no}</small><b>{s.title}</b><span>{s.usp[0].h}</span></div>
                  <button type="button" className={`btn-frame${picked.includes(s.slug) ? " solid" : ""}`} aria-pressed={picked.includes(s.slug)} onClick={() => toggle(picked, setPicked, s.slug)}>{picked.includes(s.slug) ? "✓ Ditambahkan" : "+ Tambahkan"}</button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-frame solid demo-send" disabled={!added.length} onClick={() => send("Upgrade paket solusi")}>{added.length ? `Kirim pembaruan (+${added.length} solusi)` : "Pilih solusi untuk ditambahkan"}</button>
          </div>
        )}
        <button type="button" className="wiz-back" onClick={() => { setSent(false); setBase([]); setStep(0); }}>← Buat permintaan baru</button>
      </div>
    );
  }

  return (
    <form className="demo wiz" id="demo-top" onSubmit={(e) => { e.preventDefault(); send("Book a Demo"); }}>
      <ol className="wiz-steps" aria-label="Langkah">
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "on" : i < step ? "done" : undefined}>
            <button type="button" onClick={() => (i < step || canNext) && go(i)} aria-current={i === step ? "step" : undefined}><small>{i + 1}</small>{s}</button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="demo-set">
          <legend>Pilih template sesuai jenis event kamu</legend>
          <div className="wiz-tpls">
            {templates.map((x, i) => (
              <button key={x.id} type="button" className="wiz-tpl" aria-pressed={tpl === x.id} onClick={() => chooseTpl(x.id)}>
                <FunIcon id={x.icon} i={i} />
                <b>{x.title}</b>
                <span>{x.text}</span>
                <ul>{x.tickets.map((k) => <li key={k}>{k}</li>)}{x.addons.slice(0, 1).map((k) => <li key={k}>+ {k}</li>)}</ul>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <>
          <div className="demo-cols">
            <label className="co-field full"><span>Nama event *</span><input required value={d.name} onChange={set("name")} placeholder={`Contoh: ${t.title} 2027`} /></label>
            <label className="co-field full"><span>Deskripsi</span><textarea rows={4} value={d.desc} onChange={set("desc")} placeholder="Ceritakan konsep, line-up, atau keunikan event kamu." /></label>
            <label className="co-field"><span>Tanggal mulai</span><input type="date" value={d.start} onChange={set("start")} /></label>
            <label className="co-field"><span>Tanggal selesai</span><input type="date" value={d.end} onChange={set("end")} /></label>
            <label className="co-field"><span>Jam</span><input type="time" value={d.time} onChange={set("time")} /></label>
            <fieldset className="demo-set"><legend>Format</legend>
              <div className="chips">{(["offline", "online"] as const).map((m) => <button key={m} type="button" aria-pressed={d.mode === m} onClick={() => setD({ ...d, mode: m })}>{m === "offline" ? "Offline / venue" : "Online"}</button>)}</div>
            </fieldset>
            {d.mode === "offline" && <>
              <label className="co-field"><span>Venue</span><input value={d.venue} onChange={set("venue")} placeholder="Nama tempat" /></label>
              <label className="co-field"><span>Kota</span><input value={d.city} onChange={set("city")} placeholder="Jakarta" /></label>
            </>}
          </div>
          <fieldset className="demo-set">
            <legend>Skala penonton</legend>
            <div className="chips">{pages.demo.scales.map((s) => <button key={s} type="button" aria-pressed={scale === s} onClick={() => setScale(s)}>{s}</button>)}</div>
          </fieldset>
          <fieldset className="demo-set">
            <legend>Kategori tiket</legend>
            <div className="chips">
              {tickets.map((k) => <button key={k} type="button" aria-pressed="true" onClick={() => toggle(tickets, setTickets, k)} aria-label={`Hapus ${k}`}>{k} ×</button>)}
              <span className="wiz-add">
                <input value={newTicket} onChange={(e) => setNewTicket(e.target.value)} placeholder="Tambah kategori" onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (newTicket.trim()) { setTickets([...tickets, newTicket.trim()]); setNewTicket(""); } } }} />
                <button type="button" onClick={() => { if (newTicket.trim()) { setTickets([...tickets, newTicket.trim()]); setNewTicket(""); } }}>+</button>
              </span>
            </div>
          </fieldset>
          <fieldset className="demo-set">
            <legend>Add-on untuk pembeli</legend>
            <div className="chips">{ADDONS.map((a) => <button key={a} type="button" aria-pressed={addons.includes(a)} onClick={() => toggle(addons, setAddons, a)}>{a}</button>)}</div>
          </fieldset>
          <label className="co-field"><span>Yang ditawarkan ke pembeli (fasilitas, benefit, pengalaman)</span><textarea rows={3} value={d.perks} onChange={set("perks")} placeholder="Contoh: finisher medal, area foto, meet & greet, free flow minuman" /></label>
        </>
      )}

      {step === 2 && (
        <fieldset className="demo-set">
          <legend>Pilih paket solusi. Yang ditandai disarankan untuk {t.title.toLowerCase()}.</legend>
          <ul className="wiz-sols">
            {solutions.map((s) => {
              const on = picked.includes(s.slug), more = open === s.slug;
              return (
                <li key={s.slug} className={`wiz-sol${on ? " on" : ""}`}>
                  <div className="wiz-sol-row">
                    <button type="button" className="wiz-check" aria-pressed={on} onClick={() => toggle(picked, setPicked, s.slug)} aria-label={`${on ? "Batalkan" : "Pilih"} ${s.title}`} />
                    <div className="wiz-sol-head">
                      <small>{s.no} · {s.pillar}{t.suggest.includes(s.slug) && <em>Disarankan</em>}</small>
                      <b>{s.title}</b>
                      <span>{s.lead}</span>
                    </div>
                    <button type="button" className="wiz-more" aria-expanded={more} onClick={() => setOpen(more ? null : s.slug)}>{more ? "Tutup" : `${s.features.length} fitur`}</button>
                  </div>
                  {more && (
                    <ul className="wiz-feats">
                      {s.features.map((f, k) => (
                        <li key={f.name}><FunIcon id={funIconFor(f.name)} i={k} /><div><b>{f.name}</b><p>{f.text}</p></div></li>
                      ))}
                      {s.slug === "ticketing" && <li className="wiz-tools"><FunIcon id="qr" tone="lime" /><div><b>Termasuk alat pendukung</b><p>{tools.items.map((x) => x.title).join(", ")}.</p></div></li>}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </fieldset>
      )}

      {step === 3 && (
        <>
          <div className="demo-cols">
            <label className="co-field"><span>Nama *</span><input required value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} autoComplete="name" /></label>
            <label className="co-field"><span>Organisasi / EO</span><input value={c.org} onChange={(e) => setC({ ...c, org: e.target.value })} autoComplete="organization" /></label>
            <label className="co-field"><span>Email *</span><input required type="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} autoComplete="email" /></label>
            <label className="co-field"><span>WhatsApp</span><input type="tel" value={c.wa} onChange={(e) => setC({ ...c, wa: e.target.value })} autoComplete="tel" /></label>
          </div>
          <dl className="wiz-sum">
            <dt>Event</dt><dd>{d.name || "-"} · {t.title}</dd>
            <dt>Waktu & tempat</dt><dd>{d.start || "tanggal belum diisi"}{d.end && ` s.d. ${d.end}`} · {d.mode === "online" ? "Online" : [d.venue, d.city].filter(Boolean).join(", ") || "lokasi belum diisi"}</dd>
            <dt>Tiket</dt><dd>{tickets.join(", ")} · {scale}</dd>
            <dt>Add-on</dt><dd>{addons.join(", ") || "-"}</dd>
            <dt>Paket solusi</dt><dd>{picked.length ? picked.map(title).join(", ") : "Belum dipilih"}</dd>
          </dl>
        </>
      )}

      <div className="wiz-nav">
        {step > 0 && <button type="button" className="btn-frame" onClick={() => go(step - 1)}>← Kembali</button>}
        {step < 3
          ? <button type="button" className="btn-frame solid demo-send" disabled={!canNext} onClick={() => go(step + 1)}>Lanjut: {STEPS[step + 1]} →</button>
          : <button className="btn-frame solid demo-send" type="submit">Kirim & jadwalkan demo</button>}
      </div>
      {step === 3 && <p className="co-hint">Tombol ini membuka aplikasi email dengan ringkasan event yang sudah terisi.</p>}
      {step === 1 && !canNext && <p className="co-hint">Isi nama event dulu untuk lanjut.</p>}
    </form>
  );
}
