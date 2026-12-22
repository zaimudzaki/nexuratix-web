import { t } from "@/lib/i18n";

/** Judul tab & deskripsi halaman. React 19 otomatis memindahkan <title>/<meta> ke <head>. */
const DEFAULT_TITLE = "Nexuratix | Event Experience & Tech Solutions";
const DEFAULT_DESC = t(
  "Nexuratix: temukan event dan amankan tiketmu. Nexuraverse: partner teknologi untuk experience dan growth event creator.",
  "Nexuratix: discover events and secure your tickets. Nexuraverse: the tech partner for event creator experience and growth.",
);

export default function Seo({ title = DEFAULT_TITLE, description = DEFAULT_DESC }: { title?: string; description?: string }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
    </>
  );
}
