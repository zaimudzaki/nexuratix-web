import Icon from "./Icon";
import { sitemap } from "@/lib/content";

/** Strip halaman Solution (Nexuraverse): posisi halaman ini di antara saudara-saudaranya. */
export default function SubNav({ current }: { side?: "creator"; current?: string }) {
  const g = sitemap.creator;
  return (
    <nav className="subnav wrap creator" aria-label={`${g.label}, ${g.side}`}>
      <ol>
        {g.pages.map((p, i) => (
          <li key={p.id}>
            <a href={p.href} className={current === p.id ? "on" : undefined} aria-current={current === p.id ? "page" : undefined}>
              <small>{String(i + 1).padStart(2, "0")}</small>
              <Icon id={p.icon} />
              {p.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
