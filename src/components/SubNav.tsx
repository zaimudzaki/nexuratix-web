import Icon from "./Icon";
import { sitemap } from "@/lib/content";

/** Strip peta situs per sisi: menunjukkan posisi halaman di sitemap dan saudara-saudaranya. */
export default function SubNav({ side, current }: { side: "buyer" | "creator"; current?: string }) {
  const g = sitemap[side];
  return (
    <nav className={`subnav wrap ${side}`} aria-label={`${g.label}, ${g.side}`}>
      <a className="subnav-root" href={g.href}>
        <b>{g.label}</b>
        <span>{g.side}</span>
      </a>
      <ol>
        {g.pages.map((p, i) => (
          <li key={p.id}>
            <a href={p.href} className={current === p.id ? "on" : undefined} aria-current={current === p.id ? "page" : undefined}>
              <small>/{String(i + 1).padStart(2, "0")}</small>
              <Icon id={p.icon} />
              {p.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
