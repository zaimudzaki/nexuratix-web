import { useState } from "react";
import FunIcon, { funIconFor } from "./FunIcon";
import { contact, pages, solutions, type SolutionSlug } from "@/lib/content";
import { templates, tools } from "@/lib/guide";
import { t, tr } from "@/lib/i18n";

const STEPS = [t("Jenis event", "Event type"), t("Detail event", "Event details"), t("Paket solusi", "Solution package"), t("Kontak & kirim", "Contact & send")];
const ADDONS = ["Merchandise", "Parkir", "Loker", "Voucher F&B", "Shuttle", "Jersey", "Race pack delivery", "Meet & greet", "Sertifikat", "Makan siang", "Buku program", "Audio guide", "Kit workshop"].map(tr);

type Detail = { name: string; desc: string; start: string; end: string; time: string; mode: "offline" | "online"; venue: string; city: string; perks: string };

/**
 * Book a Demo sebagai alur buat event: pilih template → isi detail → pilih paket solusi (dengan rincian fitur)
 * → kontak & ringkasan. Setelah terkirim, creator bisa menambah solusi yang belum diambil (upgrade / add-on).
 * Tanpa backend: hasilnya disusun jadi email ke tim Nexuraverse.
 */
export default function DemoForm() {
  const [step, setStep] = useState(0);
  const [tpl, setTpl] = useState(templates[0].id);
  const tp = templates.find((x) => x.id === tpl)!;
  const [d, setD] = useState<Detail>({ name: "", desc: "", start: "", end: "", time: "", mode: "offline", venue: "", city: "", perks: "" });
  const [scale, setScale] = useState(pages.demo.scales[1]);
  const [tickets, setTickets] = useState<string[]>(tp.tickets);
  const [newTicket, setNewTicket] = useState("");
  const [addons, setAddons] = useState<string[]>(tp.addons);
  const [picked, setPicked] = useState<SolutionSlug[]>(tp.suggest);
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
    `${t("Nama", "Name")}: ${c.name}`, `${t("Organisasi", "Organization")}: ${c.org}`, `Email: ${c.email}`, `WhatsApp: ${c.wa}`, "",
    `${t("Jenis event", "Event type")}: ${tp.title}`, `${t("Nama event", "Event name")}: ${d.name}`, `${t("Deskripsi", "Description")}: ${d.desc}`,
    `${t("Tanggal", "Date")}: ${d.start}${d.end ? ` ${t("s.d.", "to")} ${d.end}` : ""} ${d.time}`, `${t("Lokasi", "Location")}: ${d.mode === "online" ? "Online" : `${d.venue}, ${d.city}`}`,
    `${t("Skala", "Scale")}: ${scale}`, `${t("Kategori tiket", "Ticket categories")}: ${tickets.join(", ")}`, `Add-on: ${addons.join(", ") || "-"}`, `${t("Yang ditawarkan ke pembeli", "Offered to buyers")}: ${d.perks || "-"}`, "",
    `${t("Paket solusi", "Solution package")}: ${picked.map(title).join(", ")}`,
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
          <h2>{t("Permintaan demo terkirim", "Demo request sent")}</h2>
          <p>{t(`Tim Nexuraverse akan menghubungi ${c.name || "kamu"} dalam satu hari kerja. Paket kamu: `, `The Nexuraverse team will contact ${c.name || "you"} within one business day. Your package: `)}<b>{base.map(title).join(", ")}</b>.</p>
        </div>
        {rest.length > 0 && (
          <div className="wiz-up">
            <h3>{t("Upgrade & add-on solusi", "Upgrade & solution add-ons")}</h3>
            <p className="co-hint">{t("Tambahkan solusi yang belum kamu ambil. Bisa juga nanti setelah event berjalan.", "Add solutions you have not picked yet. You can also do this later, after the event is running.")}</p>
            <ul className="wiz-sols">
              {rest.map((s) => (
                <li key={s.slug} className="wiz-sol">
                  <div className="wiz-sol-head"><small>{s.no}</small><b>{s.title}</b><span>{s.usp[0].h}</span></div>
                  <button type="button" className={`btn-frame${picked.includes(s.slug) ? " solid" : ""}`} aria-pressed={picked.includes(s.slug)} onClick={() => toggle(picked, setPicked, s.slug)}>{picked.includes(s.slug) ? t("✓ Ditambahkan", "✓ Added") : t("+ Tambahkan", "+ Add")}</button>
                </li>
              ))}
            </ul>
            <button type="button" className="btn-frame solid demo-send" disabled={!added.length} onClick={() => send(t("Upgrade paket solusi", "Solution package upgrade"))}>{added.length ? t(`Kirim pembaruan (+${added.length} solusi)`, `Send update (+${added.length} ${added.length > 1 ? "solutions" : "solution"})`) : t("Pilih solusi untuk ditambahkan", "Pick solutions to add")}</button>
          </div>
        )}
        <button type="button" className="wiz-back" onClick={() => { setSent(false); setBase([]); setStep(0); }}>← {t("Buat permintaan baru", "Start a new request")}</button>
      </div>
    );
  }

  return (
    <form className="demo wiz" id="demo-top" onSubmit={(e) => { e.preventDefault(); send("Book a Demo"); }}>
      <ol className="wiz-steps" aria-label={t("Langkah", "Steps")}>
        {STEPS.map((s, i) => (
          <li key={s} className={i === step ? "on" : i < step ? "done" : undefined}>
            <button type="button" onClick={() => (i < step || canNext) && go(i)} aria-current={i === step ? "step" : undefined}><small>{i + 1}</small>{s}</button>
          </li>
        ))}
      </ol>

      {step === 0 && (
        <fieldset className="demo-set">
          <legend>{t("Pilih template sesuai jenis event kamu", "Pick a template that matches your event type")}</legend>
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
            <label className="co-field full"><span>{t("Nama event", "Event name")} *</span><input required value={d.name} onChange={set("name")} placeholder={`${t("Contoh", "Example")}: ${tp.title} 2027`} /></label>
            <label className="co-field full"><span>{t("Deskripsi", "Description")}</span><textarea rows={4} value={d.desc} onChange={set("desc")} placeholder={t("Ceritakan konsep, line-up, atau keunikan event kamu.", "Tell us the concept, line-up, or what makes your event unique.")} /></label>
            <label className="co-field"><span>{t("Tanggal mulai", "Start date")}</span><input type="date" value={d.start} onChange={set("start")} /></label>
            <label className="co-field"><span>{t("Tanggal selesai", "End date")}</span><input type="date" value={d.end} onChange={set("end")} /></label>
            <label className="co-field"><span>{t("Jam", "Time")}</span><input type="time" value={d.time} onChange={set("time")} /></label>
            <fieldset className="demo-set"><legend>Format</legend>
              <div className="chips">{(["offline", "online"] as const).map((m) => <button key={m} type="button" aria-pressed={d.mode === m} onClick={() => setD({ ...d, mode: m })}>{m === "offline" ? t("Offline di venue", "Offline at a venue") : "Online"}</button>)}</div>
            </fieldset>
            {d.mode === "offline" && <>
              <label className="co-field"><span>Venue</span><input value={d.venue} onChange={set("venue")} placeholder={t("Nama tempat", "Venue name")} /></label>
              <label className="co-field"><span>{t("Kota", "City")}</span><input value={d.city} onChange={set("city")} placeholder="Jakarta" /></label>
            </>}
          </div>
          <fieldset className="demo-set">
            <legend>{t("Skala penonton", "Audience size")}</legend>
            <div className="chips">{pages.demo.scales.map((s) => <button key={s} type="button" aria-pressed={scale === s} onClick={() => setScale(s)}>{s}</button>)}</div>
          </fieldset>
          <fieldset className="demo-set">
            <legend>{t("Kategori tiket", "Ticket categories")}</legend>
            <div className="chips">
              {tickets.map((k) => <button key={k} type="button" aria-pressed="true" onClick={() => toggle(tickets, setTickets, k)} aria-label={`${t("Hapus", "Remove")} ${k}`}>{k} ×</button>)}
              <span className="wiz-add">
                <input value={newTicket} onChange={(e) => setNewTicket(e.target.value)} placeholder={t("Tambah kategori", "Add category")} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); if (newTicket.trim()) { setTickets([...tickets, newTicket.trim()]); setNewTicket(""); } } }} />
                <button type="button" onClick={() => { if (newTicket.trim()) { setTickets([...tickets, newTicket.trim()]); setNewTicket(""); } }}>+</button>
              </span>
            </div>
          </fieldset>
          <fieldset className="demo-set">
            <legend>{t("Add-on untuk pembeli", "Add-ons for buyers")}</legend>
            <div className="chips">{ADDONS.map((a) => <button key={a} type="button" aria-pressed={addons.includes(a)} onClick={() => toggle(addons, setAddons, a)}>{a}</button>)}</div>
          </fieldset>
          <label className="co-field"><span>{t("Yang ditawarkan ke pembeli (fasilitas, benefit, pengalaman)", "What buyers get (facilities, benefits, experiences)")}</span><textarea rows={3} value={d.perks} onChange={set("perks")} placeholder={t("Contoh: finisher medal, area foto, meet & greet, free flow minuman", "Example: finisher medal, photo area, meet & greet, free-flow drinks")} /></label>
        </>
      )}

      {step === 2 && (
        <fieldset className="demo-set">
          <legend>{t(`Pilih paket solusi. Yang ditandai disarankan untuk ${tp.title.toLowerCase()}.`, `Pick your solution package. Marked ones are recommended for ${tp.title.toLowerCase()}.`)}</legend>
          <ul className="wiz-sols">
            {solutions.map((s) => {
              const on = picked.includes(s.slug), more = open === s.slug;
              return (
                <li key={s.slug} className={`wiz-sol${on ? " on" : ""}`}>
                  <div className="wiz-sol-row">
                    <button type="button" className="wiz-check" aria-pressed={on} onClick={() => toggle(picked, setPicked, s.slug)} aria-label={`${on ? t("Batalkan", "Remove") : t("Pilih", "Select")} ${s.title}`} />
                    <div className="wiz-sol-head">
                      <small>{s.no} · {s.pillar}{tp.suggest.includes(s.slug) && <em>{t("Disarankan", "Recommended")}</em>}</small>
                      <b>{s.title}</b>
                      <span>{s.lead}</span>
                    </div>
                    <button type="button" className="wiz-more" aria-expanded={more} onClick={() => setOpen(more ? null : s.slug)}>{more ? t("Tutup", "Close") : `${s.features.length} ${t("fitur", "features")}`}</button>
                  </div>
                  {more && (
                    <ul className="wiz-feats">
                      {s.features.map((f, k) => (
                        <li key={f.name}><FunIcon id={funIconFor(f.name)} i={k} /><div><b>{f.name}</b><p>{f.text}</p></div></li>
                      ))}
                      {s.slug === "ticketing" && <li className="wiz-tools"><FunIcon id="qr" tone="lime" /><div><b>{t("Termasuk alat pendukung", "Event-day tools included")}</b><p>{tools.items.map((x) => x.title).join(", ")}.</p></div></li>}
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
            <label className="co-field"><span>{t("Nama", "Name")} *</span><input required value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} autoComplete="name" /></label>
            <label className="co-field"><span>{t("Organisasi atau EO", "Organization or EO")}</span><input value={c.org} onChange={(e) => setC({ ...c, org: e.target.value })} autoComplete="organization" /></label>
            <label className="co-field"><span>Email *</span><input required type="email" value={c.email} onChange={(e) => setC({ ...c, email: e.target.value })} autoComplete="email" /></label>
            <label className="co-field"><span>WhatsApp</span><input type="tel" value={c.wa} onChange={(e) => setC({ ...c, wa: e.target.value })} autoComplete="tel" /></label>
          </div>
          <dl className="wiz-sum">
            <dt>Event</dt><dd>{d.name || "-"} · {tp.title}</dd>
            <dt>{t("Waktu & tempat", "Date & place")}</dt><dd>{d.start || t("tanggal belum diisi", "date not set")}{d.end && ` ${t("s.d.", "to")} ${d.end}`} · {d.mode === "online" ? "Online" : [d.venue, d.city].filter(Boolean).join(", ") || t("lokasi belum diisi", "location not set")}</dd>
            <dt>{t("Tiket", "Tickets")}</dt><dd>{tickets.join(", ")} · {scale}</dd>
            <dt>Add-on</dt><dd>{addons.join(", ") || "-"}</dd>
            <dt>{t("Paket solusi", "Solution package")}</dt><dd>{picked.length ? picked.map(title).join(", ") : t("Belum dipilih", "None selected")}</dd>
          </dl>
        </>
      )}

      <div className="wiz-nav">
        {step > 0 && <button type="button" className="btn-frame" onClick={() => go(step - 1)}>← {t("Kembali", "Back")}</button>}
        {step < 3
          ? <button type="button" className="btn-frame solid demo-send" disabled={!canNext} onClick={() => go(step + 1)}>{t("Lanjut", "Next")}: {STEPS[step + 1]} →</button>
          : <button className="btn-frame solid demo-send" type="submit">{t("Kirim & jadwalkan demo", "Send & schedule demo")}</button>}
      </div>
      {step === 3 && <p className="co-hint">{t("Tombol ini membuka aplikasi email dengan ringkasan event yang sudah terisi.", "This button opens your email app with the event summary filled in.")}</p>}
      {step === 1 && !canNext && <p className="co-hint">{t("Isi nama event dulu untuk lanjut.", "Fill in the event name to continue.")}</p>}
    </form>
  );
}
