/**
 * The one icon set used by the product mockups and the marketing sections.
 * 16×16 line glyphs, drawn with a single path each so they stay crisp at the
 * small sizes the dashboards use.
 */

export type IconName =
  | "grid"
  | "book"
  | "users"
  | "vat"
  | "calendar"
  | "chart"
  | "mail"
  | "wallet"
  | "receipt"
  | "folder"
  | "spark"
  | "search"
  | "bell"
  | "help"
  | "up"
  | "down"
  | "check"
  | "plus"
  | "arrow"
  | "shield"
  | "clock"
  | "send"
  | "phone"
  | "pin"
  | "quote";

const PATHS: Record<IconName, string> = {
  grid: "M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z",
  book: "M3 2h7a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2zM3 12h9",
  users: "M7 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM1.5 14a5.5 5.5 0 0 1 11 0M11 7.5a2 2 0 1 0 1.5-3.4M12.5 14a4.6 4.6 0 0 0-1-2.8",
  vat: "M2 13 13 2M3.5 2.5h1M4 4.5h1M10.5 11.5h1M11 13.5h1M2 2h3v3H2zM11 11h3v3h-3z",
  calendar: "M2 4h12v10H2zM2 7h12M5 2v3M11 2v3",
  chart: "M2 14V2M2 14h12M5 11V7M8 11V4M11 11V8",
  mail: "M1.5 3h13v10h-13zM1.5 3.5 8 8.5l6.5-5",
  wallet: "M1.5 4h11a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1zM1.5 4V3a1 1 0 0 1 1-1h9M11 8.5h1.5",
  receipt: "M3 2h10v12l-2.5-1.6L8 14l-2.5-1.6L3 14zM5.5 5.5h5M5.5 8.5h5",
  folder: "M1.5 4h4.5l1.5 2h7v8h-13z",
  spark: "M8 1v3M8 12v3M1 8h3M12 8h3M3 3l2 2M11 11l2 2M13 3l-2 2M5 11l-2 2",
  search: "M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM11 11l3 3",
  bell: "M8 2a4 4 0 0 0-4 4v3l-1.5 3h11L12 9V6a4 4 0 0 0-4-4zM6.5 14a1.6 1.6 0 0 0 3 0",
  help: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM6.2 6.2a1.9 1.9 0 1 1 2.6 1.8c-.6.3-.8.8-.8 1.5M8 11.6v.4",
  up: "M8 13V3M3.5 7 8 2.5 12.5 7",
  down: "M8 3v10M3.5 9 8 13.5 12.5 9",
  check: "M2.5 8.5 6 12l7.5-8",
  plus: "M8 2v12M2 8h12",
  arrow: "M3 8h10M9 4l4 4-4 4",
  shield: "M8 1.5 13 3v5.2c0 3-2.1 5.3-5 6.3-2.9-1-5-3.3-5-6.3V3z",
  clock: "M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM8 4.5V8l2.5 1.5",
  send: "M14 2 7 14l-1.5-5.5L2 7z",
  phone:
    "M3 2.5h2.2l1 3-1.4 1.1a9 9 0 0 0 4.6 4.6l1.1-1.4 3 1v2.2c0 .8-.7 1.5-1.5 1.5A11.5 11.5 0 0 1 1.5 4c0-.8.7-1.5 1.5-1.5z",
  pin: "M8 14s4.5-4.6 4.5-8A4.5 4.5 0 0 0 3.5 6c0 3.4 4.5 8 4.5 8zM8 7.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z",
  quote: "M3 11h3V7H3.5C3.5 5.4 4.4 4.4 6 4V2C3.4 2.4 2 4.3 2 7.2V11zM10 11h3V7H10.5C10.5 5.4 11.4 4.4 13 4V2c-2.6.4-4 2.3-4 5.2V11z",
};

export function Icon({
  name,
  size = 14,
  strokeWidth = 1.4,
  className = "",
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
