/** Pembuka halaman Nexuraverse (teks sama dengan A). Desain B: kalimat raksasa yang terisi per kata saat di-scroll. */
export default function Intro({ text }: { text: string }) {
  return (
    <section id="about" className="bin b-light" data-tone="light">
      <div className="wrap">
        <p className="lbl"><i className="lbl-o" />Nexuraverse</p>
        <p className="bin-text" data-fill>{text}</p>
      </div>
    </section>
  );
}
