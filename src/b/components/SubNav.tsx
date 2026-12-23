import Icon from "@/components/Icon";
import { sitemap } from "@/lib/content";

/** Navigasi saudara di halaman Solution (sama dengan A). Desain B: deretan pil bernomor, yang aktif berwarna lime. */
export default function SubNav({ current }: { side?: "creator"; current?: string }) {
  const g = sitemap.creator;
  return (
    <nav className="bsn b-light" data-tone="light" aria-label={`${g.label}, ${g.side}`}>
      <ol className="wrap" data-pop>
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
