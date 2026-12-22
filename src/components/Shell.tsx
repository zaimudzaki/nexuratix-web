import Field from "./Field";
import Mast from "./Mast";
import Street from "./Street";
import Reveal from "./Reveal";
import PageFx from "./xp/PageFx";
import Pro from "./xp/Pro";
import Micro from "./xp/Micro";
import Preloader from "./xp/Preloader";

type Street = { title: string; cta: string; href: string };
/** pro = halaman Solution/Nexuraverse (engage & informatif), home = halaman umum. */
export type Xp = "pro" | "home";

/** Kerangka halaman: langit, header peta situs, isi, footer jalan raya, dan lapisan motion per sisi. */
export default function Shell({ children, current, cta, street, xp = "home" }: { children: React.ReactNode; current?: string; cta?: { label: string; href: string }; street: Street; xp?: Xp }) {
  return (
    <div className={`xp xp-${xp}`}>
      <Field />
      <Micro side={xp} rail={["home", "creator", "ecosystem"].includes(current ?? "")} />
      <Mast current={current} cta={cta} />
      <main id="main">{children}</main>
      <Street {...street} />
      <Reveal />
      {xp === "pro" && <Pro />}
      <PageFx />
      <Preloader />
    </div>
  );
}
