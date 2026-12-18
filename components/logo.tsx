import Link from "next/link";

/**
 * SahajBooks mark — the supplied silver "S" glyph on its dark tile.
 * Served from /sahajbooks-logo.svg so it stays cacheable and crisp at any size.
 */
export function LogoMark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <img
      src="/sahajbooks-logo.svg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={`shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

export function Logo({
  size = 28,
  className = "",
  textClassName = "",
}: {
  size?: number;
  className?: string;
  textClassName?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="SahajBooks — home"
      className={`site-logo inline-flex items-center gap-2.5 text-ink transition-opacity hover:opacity-70 ${className}`}
    >
      <LogoMark size={size} />
      <span
        className={`logotype text-[19px] ${textClassName}`}
      >
        SahajBooks
      </span>
    </Link>
  );
}
