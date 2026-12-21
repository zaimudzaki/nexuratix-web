import type { IconId } from "@/lib/content";

export const paths: Record<IconId, string> = {
  page: "M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 15h6",
  tag: "M3 12l9-9h8v8l-9 9zM15.5 8.5h.01",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  scan: "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M7 12h10",
  wallet: "M3 7h18v12H3zM3 7l3-3h12M16 13h2",
  badge: "M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8 9.5 8z",
  band: "M3 9h18v6H3zM8 9v6M16 9v6",
  share: "M18 8a3 3 0 1 0 0-.1M6 15a3 3 0 1 0 0-.1M18 21a3 3 0 1 0 0-.1M8.6 13.5l6.8-4M8.6 16.5l6.8 4",
  chat: "M4 5h16v11H9l-5 4z",
  pixel: "M4 4h4v4H4zM10 4h4v4h-4zM16 10h4v4h-4zM10 10h4v4h-4zM4 16h4v4H4zM16 16h4v4h-4z",
  spark: "M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5L21 21",
  cart: "M3 5h2l2.4 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 9H6M10 21h.01M17 21h.01",
  ticket: "M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 0 0-4V4H3zM14 4v12",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
};

export default function Icon({ id }: { id: IconId }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[id]} />
    </svg>
  );
}
