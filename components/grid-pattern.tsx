/**
 * A dashed grid wash used behind a card. The pattern id is passed in so several
 * instances can live on one page without colliding.
 */

export function GridPattern({
  id,
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  className = "",
}: {
  id: string;
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: string;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      style={{ width: "100%", height: "100%" }}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={strokeDasharray}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
    </svg>
  );
}
