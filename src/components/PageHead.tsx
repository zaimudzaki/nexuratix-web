/** Kepala halaman dalam: breadcrumb sesuai sitemap, judul serif besar, sub mono. */
export default function PageHead({ crumbs, title, sub, children }: { crumbs: { label: string; href?: string }[]; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <header className="phead wrap">
      <ol className="crumbs" aria-label="Breadcrumb">
        <li><a href="/">Home</a></li>
        {crumbs.map((c) => (
          <li key={c.label}>{c.href ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
      <h1 className="phead-title rv">{title}</h1>
      {sub && <p className="phead-sub rv">{sub}</p>}
      {children}
    </header>
  );
}
