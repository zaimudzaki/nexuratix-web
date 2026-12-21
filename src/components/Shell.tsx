import Field from "./Field";
import Mast from "./Mast";
import Street from "./Street";
import Reveal from "./Reveal";
import PageFx from "./xp/PageFx";
import Fun from "./xp/Fun";
import Pro from "./xp/Pro";
import StickerPit from "./xp/StickerPit";
import Micro from "./xp/Micro";
import Preloader from "./xp/Preloader";

type Street = { title: string; cta: string; href: string };
/** fun = sisi buyer (fun & interaktif), pro = sisi creator (engage & informatif). */
export type Xp = "fun" | "pro" | "home";

/** Kerangka halaman: langit, header peta situs, isi, footer jalan raya, dan lapisan motion per sisi. */
export default function Shell({ children, current, cta, street, xp = "home" }: { children: React.ReactNode; current?: string; cta?: { label: string; href: string }; street: Street; xp?: Xp }) {
  return (
    <div className={`xp xp-${xp}`}>
      <Field />
      <Micro side={xp} rail={["home", "creator", "ecosystem", "explore"].includes(current ?? "")} />
      <Mast current={current} cta={cta} />
      <main id="main">{children}</main>
      {xp === "fun" && <StickerPit title="Jangan ketinggalan presale berikutnya" sub="Kabar event baru, presale, dan promo teman langsung ke inbox. Sambil nunggu, mainin stikernya." />}
      <Street {...street} />
      <Reveal />
      {xp === "fun" && <Fun />}
      {xp === "pro" && <Pro />}
      <PageFx />
      <Preloader />
    </div>
  );
}
