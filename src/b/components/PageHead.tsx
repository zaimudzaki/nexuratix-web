/**
 * Kepala halaman dalam (breadcrumb, judul, sub, slot tambahan), konten sama dengan A.
 * Desain B: section terang, breadcrumb mono berbentuk pil, judul Archivo raksasa yang naik per kata,
 * sub di dalam kurung kurawal, dan cincin orbit kecil sebagai aksen.
 */
export default function PageHead({ crumbs, title, sub, children }: { crumbs: { label: string; href?: string }[]; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="bph b-light" data-tone="light">
      <div className="wrap">
        <ol className="bph-crumbs" aria-label="Breadcrumb">
          <li><a href="/">Home</a></li>
          {crumbs.map((c) => (
            <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>
          ))}
        </ol>
        <h1 className="bph-title" data-split>{title}</h1>
        <div className="bph-foot">
          {sub && <p className="curly rv"><span className="cb" aria-hidden="true">{"{"}</span><span>{sub}</span><span className="cb" aria-hidden="true">{"}"}</span></p>}
          {children}
        </div>
      </div>
    </header>
  );
}
