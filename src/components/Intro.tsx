export default function Intro({ text }: { text: string }) {
  return (
    <section id="about" className="intro wrap">
      <p className="rv">{text}</p>
    </section>
  );
}
