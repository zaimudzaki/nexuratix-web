import Shell from "@/components/Shell";
import PageHead from "@/components/PageHead";
import { contact, csTopics, home } from "@/lib/content";
import Seo from "@/components/Seo";
import { t } from "@/lib/i18n";

export default function Contact() {
  const rows = [
    { k: "Email", v: contact.email, href: `mailto:${contact.email}` },
    { k: "WhatsApp CS", v: contact.phone, href: `https://wa.me/${contact.phone.replace(/\D/g, "")}` },
    { k: "Kantor", v: contact.address },
  ];
  return (
    <Shell current="contact" street={home.street}>
      <Seo title="Contact | Nexuratix" description={t("Hubungi tim Nexuratix.", "Contact the Nexuratix team.")} />
      <PageHead crumbs={[{ label: "Contact" }]} title="Contact" sub={t("CS kami siap bantu urusan tiket & pembayaran. Untuk urusan event atau konten, hubungi admin event terkait.", "Our CS is ready to help with tickets & payments. For event or content matters, contact the event's admin.")} />
      <section className="block wrap tight">
        <ul className="contact-list">
          {rows.map((r) => (
            <li key={r.k} className="rv">
              <small>{r.k}</small>
              {r.href ? <a href={r.href}>{r.v}</a> : <span>{r.v}</span>}
            </li>
          ))}
        </ul>
        <h2 className="sec-title rv cs-title">{t("Chat langsung via WhatsApp", "Chat with us on WhatsApp")}</h2>
        <p className="mono-sub left rv">{t("Pilih topik supaya kami bisa merespons lebih cepat.", "Pick a topic so we can respond faster.")}</p>
        <ul className="cs-topics">
          {csTopics.map((t) => (
            <li key={t.label} className="rv"><a href={t.href} target="_blank" rel="noopener noreferrer"><b>{t.label}</b><span>{t.note}</span><i aria-hidden="true">↗</i></a></li>
          ))}
        </ul>
        <div className="split-cta rv">
          <a className="bcard bcard-link split" href="/faq"><small>{t("Pembeli tiket", "Ticket buyers")}</small><b>{t("Cek FAQ dulu", "Check the FAQ first")} →</b></a>
          <a className="bcard bcard-link split" href="/demo"><small>Event creator</small><b>Book a Demo →</b></a>
        </div>
      </section>
    </Shell>
  );
}
